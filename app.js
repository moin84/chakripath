'use strict';

const categories = window.GOVT_PREP_DATA;
const examGuides = window.GOVT_EXAM_GUIDES;
const main = document.querySelector('#main');
const nav = document.querySelector('#navigation');
const search = document.querySelector('#search');
const searchInput = document.querySelector('#search-input');
const numberFormat = new Intl.NumberFormat('bn-BD', { maximumFractionDigits: 2 });
const storageKey = 'chakripath.progress.v1';
const jobTypes = [
  ['govt', 'সরকারি চাকরি', 'shield', 'সরকারি নিয়োগের পদ ধরে প্রস্তুতি নিন।'],
  ['private', 'বেসরকারি চাকরি', 'work', 'এই বিভাগে পদের প্রস্তুতি যোগ হলে এখানে দেখা যাবে।'],
];
const navigation = [
  ['home', 'home', 'পদের প্রস্তুতি'],
  ['exams', 'exam', 'সিলেবাস'],
  ['papers', 'archive', 'বিগত প্রশ্ন'],
  ['practice', 'target', 'প্র্যাকটিস'],
  ['mock', 'clock', 'মক টেস্ট'],
  ['study', 'book', 'রেফারেন্স ও পড়ার পরিকল্পনা'],
  ['progress', 'chart', 'আমার অগ্রগতি'],
];
const icons = {
  exam: '<path d="M7 3h7l4 4v14H6V3zM13 3v5h5M9 12h6m-6 4h6"></path>',
  archive: '<path d="M4 4h16v4H4zM6 8v12h12V8m-8 4h4"/>',
  work: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V4h8v3M3 12h18m-11 0v3h4v-3"/>',
  book: '<path d="M12 7v14M3 4h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5v15h-5a4 4 0 0 0-4 2 4 4 0 0 0-4-2H3z"/>',
  home: '<path d="m3 10 9-7 9 7v10H3zM9 20v-6h6v6"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  pen: '<path d="m4 16-1 5 5-1L20 8l-4-4zM14 6l4 4M4 16l4 4"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  chart: '<path d="M4 4v16h16M8 16v-4m4 4V8m4 8v-6"/>',
  search: '<circle cx="11" cy="11" r="6"/><path d="m16 16 4 4"/>',
  chevron: '<path d="m9 6 6 6-6 6"/>',
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  back: '<path d="M20 12H5m6 6-6-6 6-6"/>',
  code: '<path d="m8 6-6 6 6 6m8-12 6 6-6 6M14 4l-4 16"/>',
  globe: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
  external: '<path d="M13 5h6v6m0-6-9 9m8-1v6H5V6h6"/>',
  shield: '<path d="M12 3 20 6v6c0 5-4 8-8 10-4-2-8-5-8-10V6zM8 12l3 3 5-5"/>',
  play: '<path d="m9 5 11 7-11 7z"/>',
};
const letters = ['ক', 'খ', 'গ', 'ঘ'];
const questionLabel = { mcq: 'MCQ', written: 'লিখিত' };
let storageOk = true;
let state = readState();
let practice = { index: 0, picked: null, checked: false, ids: [] };
let writtenPage = 0;
let showMockReview = false;
let current;
let category;
let topics;
let record;

function readState() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '{}');
    return saved && typeof saved === 'object' && !Array.isArray(saved) ? saved : {};
  } catch {
    storageOk = false;
    return {};
  }
}

function saveState() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
  } catch {
    storageOk = false;
  }
}

function icon(name) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
}

function h(value) {
  return String(value ?? '').replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);
}

function url(view, filter = '', id = category?.id) {
  return '#' + [id, view === 'catalog' ? '' : view, filter].filter(Boolean).map(encodeURIComponent).join('/');
}

function parseRoute() {
  let fields;
  try {
    fields = location.hash.slice(1).split('/').map(decodeURIComponent);
  } catch {
    fields = [];
  }
  const [id, view, filter = ''] = fields;
  const active = categories.find(item => item.id === id);
  if (active) {
    const valid = [...navigation.map(item => item[0]), 'written', 'search'].includes(view);
    return { category: active, sector: active.sector, view: valid ? view : 'home', filter };
  }
  if (id === 'search') return { view: 'search', filter: view || '' };
  const sector = jobTypes.find(([key]) => key === id)?.[0];
  return { view: 'catalog', sector, filter: '' };
}

function button(label, href, style = 'subtle', symbol = '') {
  return `<a class="btn ${style}" href="${h(href)}">${symbol ? icon(symbol) : ''}${h(label)}</a>`;
}

function external(label, href) {
  return `<a href="${h(href)}" target="_blank" rel="noopener noreferrer">${h(label)} ${icon('external')}</a>`;
}

function bn(value) {
  return numberFormat.format(value);
}

function groupOf(question) {
  return topics.get(question.topic).group;
}

function filtered(type, filter = '') {
  return category.questions.filter(question => !question.mockOnly && question.type === type && (
    !filter || filter === question.topic || filter === groupOf(question) ||
    (filter === 'wrong' && record.attempts[question.id] === false) ||
    filter === question.id
  ));
}

function pageTitle(title, description) {
  return `<header class="page-title"><h1>${h(title)}</h1><p>${h(description)}</p></header>`;
}

function draw() {
  const route = parseRoute();
  if (current?.view !== route.view || current?.filter !== route.filter || category !== route.category) {
    practice = { index: 0, picked: null, checked: false, ids: [] };
    writtenPage = 0;
    showMockReview = false;
  }
  current = route;
  category = route.category;
  topics = new Map((category?.topics || []).map(topic => [topic.id, topic]));
  record = category ? state[category.id] ||= { attempts: {}, drafts: {}, mock: null, lastResult: null } : null;
  if (record?.mock && !record.mock.result && record.mock.deadline <= Date.now()) finishMock(false);

  const sector = jobTypes.find(([id]) => id === route.sector);
  const activeView = route.view === 'written' ? 'practice' : route.view;
  const viewLabel = navigation.find(([view]) => view === activeView)?.[2];
  document.title = [route.view === 'search' ? 'খোঁজ' : viewLabel, category?.name || sector?.[1], 'চাকরিপাঠ'].filter(Boolean).join(' · ');
  document.querySelector('#brand').href = '#';
  document.querySelector('#brand-icon').innerHTML = icon('book');
  document.querySelector('#search-icon').innerHTML = icon('search');
  document.querySelector('#breadcrumb').innerHTML = `<a href="#">চাকরিপাঠ</a>` + (sector ?
    `${icon('chevron')}${category ? `<a href="#${sector[0]}">${sector[1]}</a>${icon('chevron')}<span>${h(category.name)}</span>` : `<span>${sector[1]}</span>`}` : '');
  const typeLinks = jobTypes.map(([id, label, symbol]) =>
    `<a class="nav-link" href="#${id}"${!category && route.sector === id ? ' aria-current="page"' : ''}>${icon(symbol)}${label}</a>`).join('');
  const roleLinks = category ? navigation.map(([view, symbol, label]) =>
    `<a class="nav-link" href="${url(view)}"${view === activeView ? ' aria-current="page"' : ''}>${icon(symbol)}${label}</a>`).join('') : '';
  nav.innerHTML = typeLinks + roleLinks;
  document.querySelector('#sidebar-footer').innerHTML = category ?
    external(category.patternLabel || 'পরীক্ষার সরকারি নথি', category.patternSource) : '';
  const storageNote = storageOk ? 'অগ্রগতি এই ব্রাউজারে সংরক্ষিত হয়।' : 'ব্রাউজারে অগ্রগতি সংরক্ষণ করা যাচ্ছে না।';
  document.querySelector('#page-footer').textContent = category ? `তথ্য পর্যালোচনা ${category.reviewed} · ${storageNote}` : '';
  searchInput.value = route.view === 'search' ? route.filter : '';
  renderMain();
}

function renderMain() {
  const views = {
    catalog: catalogPage, home: homePage, study: studyPage, exams: examsPage, papers: papersPage,
    practice: practicePage, written: writtenPageContent, mock: mockPage, progress: progressPage, search: searchPage,
  };
  main.innerHTML = views[current.view]();
  updateTimer();
}

function catalogPage() {
  const selected = jobTypes.find(([id]) => id === current.sector);
  if (!selected) return `<section class="hero">
    <div class="hero-content">
      <h1>চাকরির <span>প্রস্তুতি</span></h1>
      <p>পদ বেছে সিলেবাস দেখুন, বিগত প্রশ্ন পড়ুন আর সময় ধরে মক টেস্ট দিন।</p>
    </div>
  </section>
  <section class="category-grid" aria-label="চাকরির ধরন">${jobTypes.map(([id, label, symbol, description]) => `
    <a class="category-card" href="#${id}">
      <div class="category-info"><span class="tile-icon green">${icon(symbol)}</span><div><h2>${label}</h2><p>${description}</p></div></div>
      <span class="arrow">${icon('arrow')}</span>
    </a>`).join('')}</section>`;
  const [id, label, symbol] = selected;
  const roles = categories.filter(item => item.sector === id);
  return pageTitle(label, roles.length ? 'যে পদের জন্য প্রস্তুতি নিতে চান, সেটি বেছে নিন।' : 'এখনও কোনো পদের প্রস্তুতি যোগ হয়নি।') +
    (roles.length ? `<div class="category-grid">${roles.map(item => `<a class="category-card" href="${url('home', '', item.id)}">
      <div class="category-info"><span class="tile-icon green">${icon(symbol)}</span><div><h2>${h(item.name)}</h2><p>${h(item.exam)}</p></div></div>
      <span class="arrow">${icon('arrow')}</span>
    </a>`).join('')}</div>` : '');
}

function guidesFor(id) {
  return examGuides.filter(exam => (exam.role || exam.practiceCategory) === id);
}

function homePage() {
  const descriptions = {
    exams: 'নিয়োগভেদে পরীক্ষার ধাপ, বিষয়, সময় ও নম্বর দেখুন।',
    papers: 'সাল ও নিয়োগ ধরে প্রকাশিত প্রশ্নপত্র দেখুন।',
    practice: 'ব্যাখ্যাসহ MCQ এবং উত্তর-সংকেতসহ লিখিত প্রশ্ন।',
    mock: `আলাদা প্রশ্নে ${bn(category.mock.minutes)} মিনিটের পরীক্ষা ও ফলাফল।`,
    study: 'বিষয়ভিত্তিক পাঠ, নির্ভরযোগ্য উৎস ও পড়ার ধাপ।',
  };
  return pageTitle(category.name, category.exam) +
    `<div class="exam-grid">${navigation.filter(([view]) => descriptions[view]).map(([view, symbol, label]) => `
      <a class="panel exam-card" href="${url(view)}">
        <span class="tile-icon green">${icon(symbol)}</span>
        <h2>${label}</h2><p class="muted">${descriptions[view]}</p>
        <span class="arrow">${icon('arrow')}</span>
      </a>`).join('')}</div>`;
}

function examsPage() {
  const guides = guidesFor(category.id);
  const selected = guides.find(exam => exam.id === current.filter);
  if (selected || guides.length === 1) return examDetail(selected || guides[0]);
  return pageTitle('সিলেবাস', `${category.name} · নিয়োগকারী সংস্থা ও পরীক্ষার সাল মিলিয়ে কাঠামো বেছে নিন।`) +
    `<div class="exam-grid">${guides.map(exam => `<a class="panel exam-card" href="${url('exams', exam.id)}">
      <span class="eyebrow">${h(exam.authority)}</span>
      <h2>${h(exam.title)}</h2>
      <p class="muted">${h(exam.scope)}</p>
      <span class="exam-card-link">সিলেবাস ও পরীক্ষার ধাপ ${icon('arrow')}</span>
    </a>`).join('')}</div>`;
}

function papersPage() {
  const guides = guidesFor(category.id).filter(exam => exam.pastPapers?.length);
  const selected = guides.find(exam => exam.id === current.filter);
  return pageTitle('বিগত বছরের প্রশ্ন', category.name) +
    (selected ? `<div class="actions exam-back">${button('সব নিয়োগের প্রশ্ন', url('papers'), 'subtle', 'back')}</div>` : '') +
    `<div class="content-stack">${(selected ? [selected] : guides).map(exam => pastPapersSection(exam)).join('')}</div>`;
}

function examDetail(exam) {
  const [exampleType, prompt, answer] = exam.example;
  return (guidesFor(category.id).length > 1 ? `<div class="actions exam-back">${button('সব নিয়োগের সিলেবাস', url('exams'), 'subtle', 'back')}</div>` : '') +
    pageTitle(exam.title, `${exam.authority} · ${exam.scope}`) +
    (exam.pastPapers?.length ? `<div class="actions exam-back">${button('এই নিয়োগের বিগত প্রশ্ন', url('papers', exam.id), 'subtle', 'archive')}</div>` : '') +
    `<section class="panel exam-overview">
      <div><h2>পরীক্ষা কীভাবে হয়</h2><p>${h(exam.procedure)}</p></div>
      <div><h2>কেন্দ্র ও আসনবিন্যাস</h2><p>${h(exam.center)}</p></div>
    </section>
    <section>
      <header class="section-head"><div><h2>ধাপ ও মানবণ্টন</h2><p>এই তথ্য উপরে উল্লেখ করা নিয়োগচক্রের জন্য। নিজের পরীক্ষার বিজ্ঞপ্তি মিলিয়ে নিন।</p></div></header>
      <div class="content-stack">${exam.stages.map(examStage).join('')}</div>
    </section>
    <section class="panel">
      <h2>কী পড়বেন ও কোথা থেকে শুরু করবেন</h2>
      <ul class="resource-list exam-resources">${exam.study.map(([title, focus, source]) => `
        <li><strong>${h(title)}</strong><p>${h(focus)}</p>${external('পড়ার উৎস', source)}</li>`).join('')}
      </ul>
      ${exam.practiceCategory ? `<div class="actions">${button('বিষয়ভিত্তিক পড়ার গাইড', url('study', '', exam.practiceCategory), 'subtle', 'book')}${button('প্রশ্ন অনুশীলন', url('practice', '', exam.practiceCategory), 'primary', 'target')}</div>` : ''}
    </section>
    <section class="panel">
      <header class="section-head"><div><h2>প্রশ্ন কেমন হয়</h2><p>${h(exampleType)} · নিজে চেষ্টা করার জন্য নমুনা</p></div></header>
      <p>${h(prompt)}</p>
      ${exam.options ? `<ol class="read-list" type="a">${exam.options.map(option => `<li>${h(option)}</li>`).join('')}</ol>` : ''}
      <details><summary>উত্তর-সংকেত দেখুন</summary><div class="example answer-text">${h(answer)}</div></details>
    </section>
    <section class="panel">
      <h2>বিজ্ঞপ্তি ও প্রশ্নের উৎস</h2>
      <ul class="resource-list exam-resources">${exam.sources.map(([title, href]) =>
        `<li>${external(title, href)}</li>`).join('')}</ul>
    </section>`;
}

function pastPapersSection(exam) {
  return `<section class="panel">
    <h2>${h(exam.authority)}</h2>
    <ul class="resource-list exam-resources">${exam.pastPapers.map(({ date, type, url, sample }) => `
      <li>
        ${url ? external(`${date} · ${type} প্রশ্নপত্র`, url) : `<strong>${h(date)} · ${h(type)}</strong>`}
        ${sample ? `<details><summary>বাছাই করা প্রশ্ন ও সমাধান</summary><p>${h(sample[0])}</p><div class="example answer-text">${h(sample[1])}</div></details>` : ''}
      </li>`).join('')}
    </ul>
  </section>`;
}

function examStage(stage) {
  const facts = [
    stage.marks && `${bn(stage.marks)} নম্বর`,
    stage.minutes && (stage.minutes % 60 === 0 ? `${bn(stage.minutes / 60)} ঘণ্টা` : `${bn(stage.minutes)} মিনিট`),
    stage.penalty !== undefined && `প্রতি ভুলে ${bn(stage.penalty)} নম্বর কাটা`,
    stage.date,
  ].filter(Boolean);
  return `<article class="panel exam-stage">
    <h3>${h(stage.name)}</h3>
    ${facts.length ? `<p class="muted">${facts.map(h).join(' · ')}</p>` : ''}
    ${stage.subjects ? `<details class="exam-distribution"><summary>বিষয়ভিত্তিক নম্বর দেখুন</summary>
      <table aria-label="${h(stage.name)} মানবণ্টন"><thead><tr><th scope="col">বিষয়</th><th scope="col">নম্বর</th></tr></thead>
      <tbody>${stage.subjects.map(([subject, marks]) =>
        `<tr><th scope="row">${h(subject)}</th><td>${bn(marks)}</td></tr>`
      ).join('')}</tbody></table></details>` : ''}
    ${stage.note ? `<p>${h(stage.note)}</p>` : ''}
  </article>`;
}

function tabs(view, extras = []) {
  const type = view === 'practice' ? 'mcq' : view === 'written' ? 'written' : null;
  const groups = type ? category.groups.filter(group => filtered(type, group.id).length) : category.groups;
  const list = [['', 'সব বিষয়'], ...groups.map(group => [group.id, group.name]), ...extras];
  const active = list.some(([id]) => id === current.filter) ? current.filter : topics.get(current.filter)?.group;
  return `<nav class="tab-list" aria-label="বিষয় বাছাই">${list.map(([id, label]) =>
    `<a class="tab" href="${url(view, id)}"${active === id ? ' aria-current="page"' : ''}>${h(label)}</a>`
  ).join('')}</nav>`;
}

function studyPage() {
  const shown = category.topics.filter(topic => !current.filter || [topic.id, topic.group].includes(current.filter));
  return pageTitle('রেফারেন্স ও পড়ার পরিকল্পনা', category.name) +
    (!current.filter ? `<section class="panel"><h2>কীভাবে পড়বেন</h2>
      <ol class="read-list">${category.studyPlan.map(step => `<li>${h(step)}</li>`).join('')}</ol>
    </section>` : '') +
    tabs('study') + `<div class="content-stack">${shown.map((topic, index) => `
      <details class="panel"${index === 0 ? ' open' : ''}>
        <summary>${h(topic.title)} ${icon('chevron')}</summary>
        <div class="detail-body">
          <h3>কী পড়বেন</h3><ul class="read-list">${topic.read.map(item => `<li>${h(item)}</li>`).join('')}</ul>
          <h3>মূল ধারণা</h3><p>${h(topic.lesson)}</p><div class="example">${h(topic.example)}</div>
          <h3>কোথা থেকে পড়বেন</h3><ul class="resource-list">${topic.sources.map(([label, href, chapters]) =>
            `<li>${external(label, href)}<small>${h(chapters)}</small></li>`
          ).join('')}</ul>
          <div class="actions">${filtered('mcq', topic.id).length ? button('সম্পর্কিত MCQ', url('practice', topic.id), 'primary', 'target') : ''}${filtered('written', topic.id).length ? button('লিখিত প্রশ্ন', url('written', topic.id), 'subtle', 'pen') : ''}</div>
        </div>
      </details>`).join('') || empty('এই বিষয়ের পাঠ পাওয়া যায়নি।', 'study')}</div>`;
}

function richText(text) {
  return String(text).split(/(~~~[a-z]*\n[\s\S]*?\n~~~)/gi).map((part, index) => {
    if (index % 2) return `<pre><code>${h(part.replace(/^~~~[a-z]*\n|\n~~~$/gi, ''))}</code></pre>`;
    return h(part)
      .replace(/\[([^\]\n]+)\]\((https:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>')
      .replace(/`([^`\n]+)`/g, '<code>$1</code>')
      .replace(/^> /gm, '')
      .trim();
  }).join('');
}

function questionSources(question) {
  if (!question.sources.length) return '';
  return `<div class="source-links">বিগত প্রশ্নের ভিত্তিতে তৈরি · ${question.sources.map((source, index) =>
    external(question.sources.length === 1 ? 'উৎস' : `উৎস ${bn(index + 1)}`, source)
  ).join('')}</div>`;
}

function options(question, selected, reviewed, disabled = false) {
  return `<div class="options" role="radiogroup" aria-label="একটি উত্তর বাছুন">${question.options.map((answer, index) => {
    const result = reviewed && index === question.answer ? ' correct'
      : reviewed && selected === index ? ' incorrect' : '';
    return `<label class="option${result}"><input type="radio" name="answer" value="${index}"${selected === index ? ' checked' : ''}${disabled ? ' disabled' : ''}><span>${letters[index]}. ${richText(answer)}</span></label>`;
  }).join('')}</div>`;
}

function empty(message, view) {
  return `<div class="panel"><p>${h(message)}</p>${button('সব দেখুন', url(view))}</div>`;
}

function practiceMode() {
  return `<nav class="tab-list" aria-label="অনুশীলনের ধরন">
    <a class="tab" href="${url('practice')}"${current.view === 'practice' ? ' aria-current="page"' : ''}>বহুনির্বাচনী (MCQ)</a>
    <a class="tab" href="${url('written')}"${current.view === 'written' ? ' aria-current="page"' : ''}>লিখিত</a>
  </nav>`;
}

function practicePage() {
  const matches = filtered('mcq', current.filter);
  if (!practice.ids.length) practice.ids = matches.map(question => question.id);
  const list = practice.ids.map(id => category.questions.find(question => question.id === id));
  const title = pageTitle('MCQ অনুশীলন', 'উত্তর বেছে যাচাই করুন। ভুল প্রশ্ন পরে আবার অনুশীলন করতে পারবেন।');
  const filters = practiceMode() + tabs('practice', [['wrong', 'ভুল প্রশ্ন']]);
  if (!list.length) return title + filters + empty('এই তালিকায় এখন কোনো প্রশ্ন নেই।', 'practice');
  const question = list[practice.index];
  const feedback = practice.checked ? `<p id="answer-feedback" tabindex="-1" role="status" class="feedback${practice.picked === question.answer ? '' : ' incorrect'}">
      <strong>${practice.picked === question.answer ? 'সঠিক উত্তর।' : 'সঠিক উত্তর'} </strong>
      ${richText(question.options[question.answer])}${question.explanation ? `<br>${richText(question.explanation)}` : ''}
    </p>` : '';
  return title + filters + `<article class="panel quiz">
    <div class="row"><span class="eyebrow">${h(topics.get(question.topic).title)}</span><span class="muted">${bn(practice.index + 1)} / ${bn(list.length)} · ${question.id}</span></div>
    ${progressTrack(practice.index + 1, list.length)}
    <h2 class="quiz-question">${richText(question.prompt)}</h2>
    <form id="practice-form">
      ${options(question, practice.picked, practice.checked, practice.checked)}
      ${feedback}
      <div class="actions"><button class="btn primary"${practice.picked === null || practice.checked ? ' disabled' : ''}>উত্তর যাচাই</button>
      ${button('এই পাঠটি পড়ুন', url('study', question.topic), 'subtle', 'book')}</div>
    </form>
    ${questionSources(question)}
    <div class="row pager"><button class="btn subtle" data-action="practice-prev"${practice.index === 0 ? ' disabled' : ''}>${icon('back')} আগের প্রশ্ন</button>
    <button class="btn subtle" data-action="practice-next"${practice.index + 1 === list.length ? ' disabled' : ''}>পরের প্রশ্ন ${icon('arrow')}</button></div>
  </article>`;
}

function writtenPageContent() {
  const list = filtered('written', current.filter);
  const pageSize = 6;
  const pages = Math.ceil(list.length / pageSize);
  return pageTitle('লিখিত অনুশীলন', 'আগে নিজের উত্তর লিখুন, তারপর উত্তর-সংকেতের সঙ্গে মিলিয়ে দেখুন।') + practiceMode() + tabs('written') +
    (list.length ? `<div class="content-stack">${list.slice(writtenPage * pageSize, (writtenPage + 1) * pageSize).map((question, index) =>
      `<details class="panel"${index === 0 ? ' open' : ''}>
        <summary><span><span class="eyebrow">${question.id} · ${h(topics.get(question.topic).title)}</span><br>${h(question.prompt.split('\n')[0].slice(0, 115))}${question.prompt.length > 115 ? '…' : ''}</span>${icon('chevron')}</summary>
        <div class="detail-body"><div class="question-text">${richText(question.prompt)}</div>
          <label for="draft-${question.id}">নিজের উত্তর</label><textarea id="draft-${question.id}" data-draft="${question.id}" maxlength="12000">${h(record.drafts[question.id])}</textarea>
          <details><summary>উত্তর-সংকেত দেখুন</summary><div class="example answer-text">${richText(question.explanation)}</div></details>
          ${questionSources(question)}
        </div>
      </details>`).join('')}</div>
      <div class="row pager"><button class="btn subtle" data-action="written-prev"${writtenPage === 0 ? ' disabled' : ''}>আগের পাতা</button><span>${bn(writtenPage + 1)} / ${bn(pages)}</span><button class="btn subtle" data-action="written-next"${writtenPage + 1 === pages ? ' disabled' : ''}>পরের পাতা</button></div>`
      : empty('এই তালিকায় লিখিত প্রশ্ন নেই।', 'written'));
}

function progressTrack(value, max) {
  return `<div class="progress-track" role="progressbar" aria-label="অগ্রগতি" aria-valuenow="${value}" aria-valuemin="0" aria-valuemax="${max}"><span style="width:${max ? value / max * 100 : 0}%"></span></div>`;
}

function stat(value, name) {
  return `<div class="panel stat"><strong>${bn(value)}</strong><span class="muted">${h(name)}</span></div>`;
}

function mockSize() {
  return Object.values(category.mock.distribution).reduce((total, count) => total + count, 0);
}

function shuffle(list) {
  const items = [...list];
  for (let index = items.length - 1; index > 0; index -= 1) {
    const other = Math.floor(Math.random() * (index + 1));
    [items[index], items[other]] = [items[other], items[index]];
  }
  return items;
}

function startMock() {
  const { distribution, minutes, penalty } = category.mock;
  const pool = category.questions.filter(question => question.mockOnly);
  const ids = Object.entries(distribution).flatMap(([group, count]) =>
    shuffle(pool.filter(question => groupOf(question) === group)).slice(0, count).map(question => question.id)
  );
  record.mock = { ids, answers: {}, index: 0, deadline: Date.now() + minutes * 60000, penalty, result: null };
  showMockReview = false;
  saveState();
  renderMain();
  main.focus();
}

function finishMock(render = true) {
  const test = record.mock;
  if (!test || test.result) return;
  const byId = new Map(category.questions.map(question => [question.id, question]));
  let correct = 0;
  let incorrect = 0;
  const breakdown = {};
  for (const id of test.ids) {
    const question = byId.get(id);
    if (!question) continue;
    const summary = breakdown[groupOf(question)] ||= { correct: 0, incorrect: 0, blank: 0 };
    const answer = test.answers[id];
    if (answer === undefined) {
      summary.blank += 1;
    } else if (answer === question.answer) {
      correct += 1;
      summary.correct += 1;
      if (!question.mockOnly) record.attempts[id] = true;
    } else {
      incorrect += 1;
      summary.incorrect += 1;
      if (!question.mockOnly) record.attempts[id] = false;
    }
  }
  test.result = { correct, incorrect, blank: test.ids.length - correct - incorrect, score: correct - (test.penalty ?? category.mock.penalty) * incorrect, breakdown, date: new Date().toISOString() };
  record.lastResult = test.result;
  saveState();
  if (render && current.view === 'mock') {
    renderMain();
    main.focus();
  }
}

function mockPage() {
  const title = pageTitle('মক টেস্ট', category.mock.label);
  const test = record.mock;
  if (!test) return title + `<section class="panel quiz"><h2>সময় ধরে বহুনির্বাচনী পরীক্ষা</h2>
    <p class="muted">${bn(mockSize())} প্রশ্ন · ${bn(category.mock.minutes)} মিনিট · সঠিক উত্তরে ১ নম্বর · প্রতি ভুলে ${bn(category.mock.penalty)} নম্বর কাটা হবে।</p>
    <p class="muted">সময় শেষ হলে পরীক্ষা জমা হবে। তারপর স্কোর ও উত্তর দেখা যাবে।</p>
    <ul class="read-list">${category.groups.filter(group => category.mock.distribution[group.id]).map(group => `<li>${h(group.name)} · ${bn(category.mock.distribution[group.id])} প্রশ্ন</li>`).join('')}</ul>
    <div class="actions"><button class="btn primary" data-action="mock-start">${icon('play')} পরীক্ষা শুরু করুন</button></div>
    <div class="source-links">${button('পূর্ণ পরীক্ষার সিলেবাস', url('exams'), 'subtle', 'exam')}</div></section>`;
  if (test.result) return title + mockResults(test);
  const questions = test.ids.map(id => category.questions.find(question => question.id === id));
  const question = questions[test.index];
  if (questions.some(item => !item)) {
    return title + `<div class="panel"><p>প্রশ্নব্যাংক হালনাগাদ হয়েছে। নতুন প্রশ্ন সেট দিয়ে পরীক্ষা শুরু করুন।</p><button class="btn primary" data-action="mock-start">নতুন পরীক্ষা</button></div>`;
  }
  return title + `<article class="panel quiz">
    <div class="row"><span class="eyebrow">প্রশ্ন ${bn(test.index + 1)} / ${bn(test.ids.length)} · উত্তর দিয়েছেন ${bn(Object.keys(test.answers).length)}টি</span><span id="timer" class="timer" aria-label="অবশিষ্ট সময়"></span></div>
    <h2 class="quiz-question">${richText(question.prompt)}</h2><div id="mock-options">${options(question, test.answers[question.id], false)}</div>
    <div class="row">
      <div class="actions"><button class="btn subtle" data-action="mock-jump" data-index="${test.index - 1}"${test.index === 0 ? ' disabled' : ''}>আগের</button>
      <button class="btn subtle" data-action="mock-jump" data-index="${test.index + 1}"${test.index + 1 === test.ids.length ? ' disabled' : ''}>পরের</button>
      <button class="btn subtle" data-action="mock-clear"${test.answers[question.id] === undefined ? ' disabled' : ''}>উত্তর সরান</button></div>
      <button class="btn primary" data-action="mock-submit">পরীক্ষা জমা দিন</button>
    </div>
    <details><summary>সব প্রশ্নের নম্বর দেখুন</summary><div class="navigator">${test.ids.map((id, index) =>
      `<button data-action="mock-jump" data-index="${index}" class="${test.answers[id] !== undefined ? 'answered' : ''}"${index === test.index ? ' aria-current="step"' : ''} aria-label="প্রশ্ন ${bn(index + 1)}${test.answers[id] !== undefined ? ', উত্তর দেওয়া হয়েছে' : ''}">${bn(index + 1)}</button>`
    ).join('')}</div></details>
  </article>
  <dialog id="confirm-submit"><p>এই পরীক্ষা জমা দিয়ে ফলাফল দেখতে চান?</p><form method="dialog" class="actions">
    <button class="btn subtle" value="cancel">পরীক্ষায় ফিরুন</button><button class="btn primary" value="submit" data-action="mock-finish">জমা দিন</button>
  </form></dialog>`;
}

function mockResults(test) {
  const result = test.result;
  return `<section class="content-stack">
    <div class="panel"><div class="row"><h2>প্রাপ্ত নম্বর ${bn(result.score)} / ${bn(test.ids.length)}</h2>
      <div class="actions"><button class="btn subtle" data-action="mock-review">${showMockReview ? 'উত্তর লুকান' : 'উত্তর মিলিয়ে দেখুন'}</button><button class="btn primary" data-action="mock-start">নতুন পরীক্ষা</button></div>
    </div></div>
    <div class="stats-grid">${stat(result.correct, 'সঠিক')}${stat(result.incorrect, 'ভুল')}${stat(result.blank, 'উত্তর দেননি')}</div>
    <div class="panel"><h2>বিষয়ভিত্তিক ফল</h2><ul class="read-list">${category.groups.map(group => {
      const row = result.breakdown[group.id];
      return row ? `<li>${h(group.name)} · সঠিক ${bn(row.correct)}, ভুল ${bn(row.incorrect)}, ফাঁকা ${bn(row.blank)}</li>` : '';
    }).join('')}</ul></div>
    ${showMockReview ? test.ids.map((id, index) => {
      const question = category.questions.find(row => row.id === id);
      if (!question) return '';
      const picked = test.answers[id];
      return `<article class="panel"><h3>${bn(index + 1)}. ${richText(question.prompt)}</h3><p>
        আপনার উত্তর · ${picked === undefined ? 'উত্তর দেননি' : richText(question.options[picked])}<br>
        সঠিক উত্তর · ${richText(question.options[question.answer])}${question.explanation ? `<br>${richText(question.explanation)}` : ''}</p>${questionSources(question)}</article>`;
    }).join('') : ''}
  </section>`;
}

function progressPage() {
  const mcq = filtered('mcq').filter(question => Object.hasOwn(record.attempts, question.id));
  const correct = mcq.filter(question => record.attempts[question.id]).length;
  const drafts = filtered('written').filter(question => record.drafts[question.id]?.trim()).length;
  const recent = record.lastResult;
  return pageTitle('আমার অগ্রগতি', 'প্রশ্নের সর্বশেষ উত্তর দিয়ে ভুলের তালিকা তৈরি হয়।') +
    `<div class="stats-grid">${stat(mcq.length, 'MCQ চেষ্টা করেছেন')}${stat(correct, 'শেষবার সঠিক')}${stat(drafts, 'লিখিত খসড়া')}</div>
    <section class="panel"><h2>বিষয়ভিত্তিক অনুশীলন</h2><div class="quick-links">${category.groups.map(group => {
      const done = mcq.filter(question => groupOf(question) === group.id).length;
      return `<a href="${url('practice', group.id)}"><strong>${h(group.name)}</strong><span class="muted">${bn(done)} / ${bn(filtered('mcq', group.id).length)}</span><span class="arrow">${icon('arrow')}</span></a>`;
    }).join('')}</div></section>
    <section class="panel">
      <h2>শেষ মডেল টেস্ট</h2><p class="muted">${recent ? `নম্বর ${bn(recent.score)} · সঠিক ${bn(recent.correct)} · ভুল ${bn(recent.incorrect)}` : 'এখনও কোনো মডেল টেস্ট জমা দেননি।'}</p>
      <div class="actions">${button('মডেল টেস্ট', url('mock'), 'primary', 'clock')}${button(`ভুল প্রশ্ন দেখুন (${bn(mcq.length - correct)})`, url('practice', 'wrong'), 'subtle', 'target')}</div>
    </section>`;
}

function searchPage() {
  const query = current.filter.trim().toLocaleLowerCase('bn');
  const matches = value => query && value.toLocaleLowerCase('bn').includes(query);
  const roles = category ? [category] : categories;
  const roleHits = category ? [] : roles.filter(item => matches(`${item.name} ${item.exam}`));
  const examHits = roles.flatMap(item => guidesFor(item.id)
    .filter(exam => matches(`${exam.title} ${exam.authority} ${exam.scope}`))
    .map(exam => [item.id, exam]));
  const lessonHits = (category?.topics || []).filter(topic => matches([topic.title, ...topic.read, topic.lesson].join(' ')));
  const hits = (category?.questions || []).filter(question => !question.mockOnly && matches(`${question.id} ${question.prompt}`));
  const count = roleHits.length + examHits.length + lessonHits.length + hits.length;
  return pageTitle('খোঁজের ফল', `“${current.filter}” · ${bn(count)}টি ফল`) +
    `<div class="content-stack">${roleHits.map(item =>
      `<a class="panel row" href="${url('home', '', item.id)}"><strong>${h(item.name)}</strong>${icon('arrow')}</a>`
    ).join('')}${examHits.map(([id, exam]) =>
      `<a class="panel row" href="${url('exams', exam.id, id)}"><strong>${h(exam.title)} · ${h(exam.authority)}</strong>${icon('arrow')}</a>`
    ).join('')}${lessonHits.map(topic =>
      `<a class="panel row" href="${url('study', topic.id)}"><strong>${h(topic.title)}</strong>${icon('arrow')}</a>`
    ).join('')}${hits.map(question =>
      `<a class="panel row" href="${url(question.type === 'mcq' ? 'practice' : 'written', question.id)}">
        <strong>${question.id} · ${questionLabel[question.type]} · ${h(question.prompt.split('\n')[0].slice(0, 155))}</strong>${icon('arrow')}
      </a>`
    ).join('')}${!count ? `<div class="panel"><p>অন্য শব্দ বা প্রশ্নের আইডি দিয়ে খুঁজে দেখুন।</p></div>` : ''}</div>`;
}

function updateTimer() {
  const test = record?.mock;
  if (!test || test.result) return;
  const total = Math.max(0, Math.ceil((test.deadline - Date.now()) / 1000));
  if (total === 0) {
    finishMock();
    return;
  }
  const timer = document.querySelector('#timer');
  if (timer) {
    const minutes = new Intl.NumberFormat('bn-BD', { minimumIntegerDigits: 2 });
    timer.textContent = `${minutes.format(Math.floor(total / 60))}:${minutes.format(total % 60)}`;
  }
}

main.addEventListener('input', event => {
  const draft = event.target.dataset.draft;
  if (draft) {
    if (event.target.value.trim()) record.drafts[draft] = event.target.value;
    else delete record.drafts[draft];
    saveState();
    return;
  }
  if (event.target.name !== 'answer') return;
  const choice = Number(event.target.value);
  if (current.view === 'practice') {
    practice.picked = choice;
    main.querySelector('#practice-form button').disabled = false;
  } else if (current.view === 'mock' && record.mock && !record.mock.result) {
    if (record.mock.deadline <= Date.now()) {
      finishMock();
      return;
    }
    record.mock.answers[record.mock.ids[record.mock.index]] = choice;
    const expanded = main.querySelector('details')?.open;
    saveState();
    renderMain();
    if (expanded) main.querySelector('details').open = true;
    main.querySelector('input:checked')?.focus({ preventScroll: true });
  }
});

main.addEventListener('submit', event => {
  if (event.target.id !== 'practice-form') return;
  event.preventDefault();
  if (practice.checked || practice.picked === null) return;
  const question = category.questions.find(item => item.id === practice.ids[practice.index]);
  practice.checked = true;
  record.attempts[question.id] = practice.picked === question.answer;
  saveState();
  renderMain();
  main.querySelector('#answer-feedback')?.focus({ preventScroll: true });
});

main.addEventListener('click', event => {
  const control = event.target.closest('button[data-action]');
  if (!control) return;
  const action = control.dataset.action;
  if (action === 'mock-start') {
    startMock();
    return;
  }
  if (action === 'mock-submit') {
    main.querySelector('#confirm-submit').showModal();
    return;
  }
  if (action === 'mock-finish') {
    event.preventDefault();
    main.querySelector('#confirm-submit').close();
    finishMock();
    return;
  }
  const expanded = main.querySelector('details')?.open;
  switch (action) {
    case 'practice-prev':
    case 'practice-next':
      practice.index += action === 'practice-prev' ? -1 : 1;
      practice.picked = null;
      practice.checked = false;
      break;
    case 'written-prev':
    case 'written-next':
      writtenPage += action === 'written-prev' ? -1 : 1;
      break;
    case 'mock-jump':
      record.mock.index = Number(control.dataset.index);
      saveState();
      break;
    case 'mock-clear':
      delete record.mock.answers[record.mock.ids[record.mock.index]];
      saveState();
      break;
    case 'mock-review':
      showMockReview = !showMockReview;
      break;
    default:
      return;
  }
  renderMain();
  if (expanded && action.startsWith('mock-')) {
    const details = main.querySelector('details');
    if (details) details.open = true;
  }
  main.focus({ preventScroll: true });
  if (action.startsWith('written-')) window.scrollTo(0, 0);
});

search.addEventListener('submit', event => {
  event.preventDefault();
  const query = searchInput.value.trim();
  if (query) location.hash = url('search', query);
});

window.addEventListener('hashchange', () => {
  if (location.hash === '#main') return;
  draw();
  window.scrollTo(0, 0);
  main.focus({ preventScroll: true });
});

draw();
setInterval(updateTimer, 1000);
