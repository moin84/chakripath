"""Validate category data and build the question bundle used by index.html."""

import argparse
import json
import re
from pathlib import Path
from random import Random
from urllib.parse import urlsplit

SITE = Path(__file__).resolve().parents[1]
TAGS = r"\[([MW]\d{2}[A-Z]?)\]"
CHOICE = r"\(([কখগঘ])\) "
LABELS = "কখগঘ"


def require(condition, message):
    if not condition:
        raise ValueError(message)


def untag(text):
    return re.sub(TAGS, "", text).rstrip("· ").strip()


def topic_for(number, ends):
    return next(topic for end, topic in ends if number <= end)


def read_markdown(path):
    content = path.read_text()
    mcq, keys, written, answers, _ = re.split(
        r'<a id="(?:mcq-key|written|written-key|past-papers)"></a>', content
    )
    sources = dict(re.findall(r"^\[([MW]\d{2}[A-Z]?)\]: (https://\S+)$", content, re.M))
    key = dict(re.findall(r"(M\d+) \| ([কখগঘ]) — [^|]+", keys))
    questions = []

    def base(identifier, topic, prompt):
        tags = re.findall(TAGS, prompt)
        require(all(tag in sources for tag in tags), f"{identifier}: missing source")
        return {
            "id": identifier,
            "topic": topic,
            "prompt": untag(prompt),
            "sources": [sources[tag] for tag in tags],
        }

    mcq_topics = [
        (20, "bangla"), (40, "english"), (60, "gk"), (71, "programming"),
        (78, "algorithms"), (84, "database"), (91, "networking"),
        (97, "systems"), (100, "software"),
    ]
    mcq_rows = re.findall(r"^\*\*(M\d+)\.\*\* ([^\n]+)\n\n([^\n]+)", mcq, re.M)
    require(len(mcq_rows) == len(key), "MCQ question and answer counts differ")
    for identifier, prompt, line in mcq_rows:
        parts = re.split(CHOICE, line)
        require("".join(parts[1::2]) == LABELS, f"{identifier}: invalid choices")
        choices = [choice.strip().removesuffix("·").strip() for choice in parts[2::2]]
        entry = base(identifier, topic_for(int(identifier[1:]), mcq_topics), prompt)
        questions.append(dict(entry, type="mcq", options=choices, answer=LABELS.index(key[identifier])))

    written_topics = [
        (8, "bangla"), (16, "english"), (24, "gk"), (30, "programming"),
        (34, "algorithms"), (37, "database"), (42, "networking"),
        (47, "systems"), (48, "software"),
    ]
    answer_map = dict(re.findall(r"^\| (W\d+) \| (.+?) \|$", answers, re.M))
    blocks = r"^\*\*(W\d+)\.\*\* ([\s\S]+?)(?=\n(?:\*\*W\d+\.\*\*|### |## )|\Z)"
    answer_map.update((identifier, value.strip()) for identifier, value in re.findall(blocks, answers, re.M))
    written_rows = re.findall(blocks, written, re.M)
    require(len(written_rows) == len(answer_map), "Written question and answer counts differ")
    for identifier, prompt in written_rows:
        entry = base(identifier, topic_for(int(identifier[1:]), written_topics), prompt.strip())
        questions.append(dict(entry, type="written", explanation=answer_map[identifier]))
    return questions


def read_original(path):
    for number, raw_line in enumerate(path.read_text().splitlines(), 1):
        if not raw_line.strip() or raw_line.startswith("#"):
            continue
        parts = [field.strip() for field in raw_line.split("|")]
        kind = parts[0]
        require(kind in {"M", "W"} and len(parts) == (9 if kind == "M" else 5),
                f"{path.name}:{number}: invalid field count")
        _, identifier, topic, prompt, *values = parts
        entry = dict(id=identifier, topic=topic, prompt=prompt, sources=[], explanation=values[-1])
        if kind == "M":
            choices = values[:4]
            correct = choices[0]
            Random(identifier).shuffle(choices)
            yield dict(entry, type="mcq", options=choices, answer=choices.index(correct))
        else:
            yield dict(entry, type="written")


def load_category(category):
    groups = {group["id"] for group in category["groups"]}
    topics = {topic["id"]: topic["group"] for topic in category["topics"]}
    require(unique_ids(category["topics"]), f"{category['id']}: duplicate topic")
    require(set(topics.values()) <= groups, f"{category['id']}: unknown group")
    for topic in category["topics"]:
        require(all(topic[key] for key in ("read", "lesson", "example", "sources")), topic["id"])
        for _, url, _ in topic["sources"]:
            require(urlsplit(url).scheme == "https", f"Invalid source: {url}")
    questions = []
    if category.get("bank"):
        bank = SITE / category["bank"]
        if bank.exists() or not category.get("bankSnapshot"):
            questions = read_markdown(bank)
        else:
            questions = json.loads((SITE / "data" / category["bankSnapshot"]).read_text())
    questions.extend(read_original(SITE / "data" / category["questionFile"]))
    require(unique_ids(questions), f"{category['id']}: duplicate question ID")
    counts = dict.fromkeys(groups, 0)
    for question in questions:
        identifier = question["id"]
        require(question["prompt"] and question["topic"] in topics, f"{identifier}: incomplete question")
        if question["type"] == "mcq":
            choices = question["options"]
            require(len(set(choices)) == 4 and all(choices), f"{identifier}: invalid choices")
            counts[topics[question["topic"]]] += 1
        else:
            require(question["explanation"], f"{identifier}: missing answer")
    require(all(group in counts and count > 0 and counts[group] >= count
                for group, count in category["mock"]["distribution"].items()),
            f"{category['id']}: insufficient questions for mock")
    return dict(category, questions=questions)


def unique_ids(entries):
    return len({entry["id"] for entry in entries}) == len(entries)


def load_exams(categories):
    exams = json.loads((SITE / "data" / "exams.json").read_text())
    category_ids = {category["id"] for category in categories}
    require(exams and unique_ids(exams), "Exam IDs must be present and unique")
    for exam in exams:
        identifier = exam["id"]
        require(exam["group"] in {"bb", "combined", "govt"}, f"{identifier}: unknown exam group")
        require(all(exam[key] for key in ("title", "authority", "scope", "center", "procedure",
                                         "stages", "study", "example", "sources")), identifier)
        if "practiceCategory" in exam:
            require(exam["practiceCategory"] in category_ids, f"{identifier}: unknown practice category")
        links = [url for _, url in exam["sources"]]
        links.extend(url for _, _, url in exam["study"])
        for paper in exam.get("pastPapers", []):
            require(all(paper.get(key) for key in ("date", "type", "url")),
                    f"{identifier}: incomplete past paper")
            if "sample" in paper:
                require(len(paper["sample"]) == 2 and all(paper["sample"]),
                        f"{identifier}: past-paper sample needs a question and answer")
            links.append(paper["url"])
        require(all(urlsplit(url).scheme == "https" and urlsplit(url).hostname for url in links),
                f"{identifier}: source must have an HTTPS URL")
        for stage in exam["stages"]:
            subjects = stage.get("subjects")
            if subjects:
                require(sum(marks for _, marks in subjects) == stage.get("marks"),
                        f"{identifier}: incorrect marks total for {stage['name']}")
    return exams


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--check", action="store_true", help="Fail if the saved bundle is stale")
    args = parser.parse_args()
    categories = json.loads((SITE / "data" / "categories.json").read_text())
    require(categories and unique_ids(categories), "Category IDs must be present and unique")
    data = [load_category(category) for category in categories]
    bundle = "window.GOVT_PREP_DATA = " + json.dumps(data, ensure_ascii=False, indent=2) + ";\n"
    exams = load_exams(data)
    bundle += "window.GOVT_EXAM_GUIDES = " + json.dumps(exams, ensure_ascii=False, indent=2) + ";\n"
    destination = SITE / "data" / "content.js"
    if args.check:
        require(destination.exists() and destination.read_text() == bundle, "Rebuild data/content.js")
    else:
        destination.write_text(bundle)
    for category in data:
        mcq_count = sum(question["type"] == "mcq" for question in category["questions"])
        print(f"{category['id']}: {mcq_count} MCQ, {len(category['questions']) - mcq_count} written")
    print(f"{len(exams)} exam guides")


if __name__ == "__main__":
    main()
