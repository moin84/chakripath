#!/usr/bin/env python3
# -*- coding: utf-8 -*-
import io

path = 'assistant-programmer.txt'

with io.open(path, encoding='utf-8') as f:
    lines = f.readlines()

# Keep lines 1-77 (indices 0-76), plus line 80 (index 79, M179 which is OK)
# Drop corrupted lines 78, 79, 81 (indices 77, 78, 80)
new_lines = lines[:77] + [lines[79]]

new_questions = [
'M|M180|gk-science|পৃথিবীর closest আকর্ষণ বলের নাম কী?|গুরুত্বাকর্ষণ|চুম্বকীয় আকর্ষণ|বিদ্যুৎচালকতা|ঘর্ষণ|পৃথিবীতে বস্তু নিচে পড়ার কারণ গুরుత్వাকর্ষণ বল।',
'M|M181|gk-science|মানব শরীরের বৃহত্তম অভ্যন্তরীণ অঙ্গ কোনটি?|লিভার|হৃদয়|ফুসফুস|মস্তিষ্ক|লিভার শরীরের বৃহত্তম অভ্যন্তরীণ অঙ্গ, যা রক্ত পরিশোধন করে।',
'M|M182|gk-science|সৌরজগতের বৃহত্তম গ্রহ কোনটি?|বৃহস্পতি|শনি|মঙ্গল|পৃথিবী|বৃহস্পতি সৌরজগতের বৃহত্তম গ্রহ, যা গ্যাস বিশিষ্ট।',
'M|M183|python-programming|Python-এ [1, 2, 3] লিস্টে append(4) করলে কী হবে?|[1, 2, 3, 4]|[4, 1, 2, 3]|[1, 2, 3]|[4]|append মেথড লিস্টের শেষে নতুন উপাদান যোগ করে।',
'M|M184|python-programming|Python-এ dict = {"a": 1}-এ dict["a"] কী রিটার্ন করবে?|1|"a"|None|Error|ডিকশনারিতে key দিয়ে তার value পাওয়া যায়, এখানে "a"-এর value হলো 1।',
'M|M185|python-programming|Python-এ len("hello") কত?|5|4|6|3|len ফাংশন স্ট্রিংয়ের ক্যারেক্টারের সংখ্যা_return করে, "hello"-তে ৫টি ক্যারেক্টэр আছে।',
'M|M186|python-programming|Python-এ list(range(3)) কী দেয়?|[0, 1, 2]|[1, 2, 3]|[0, 1, 2, 3]|[3]|range(3) শূন্য থেকে শুরু করে ২ পর্যন্ত JamaljanTe numbers দেয়।',
'M|M187|python-programming|Python-এ if문이 কীভাবে লিখতে হয়?|if condition:|if (condition){|if condition then:|condition if:|Python-ে if স্টেটমেন্টে condition এর পর কোলন (:) দিয়ে ব্লক শুরু হয়।',
'M|M188|python-programming|Python-এ # প্রতিক কী দিয়ে শুরু হয়?|#|//|/*|--|Python-এ কমেন্ট লাইন # ছি শুরু হয়।',
'M|M189|web-technology|HTML-এ bold টেক্সটের জন্য কোন ট্যাগ ব্যবহার হয়?|<b>|<bold>|<strongtext>|<textbold>|<b> ট্যাগ টেক্সটকে bold করে।',
'M|M190|web-technology|CSS-এ background color পরিবর্তনের প্রপার্টি কী?|background-color|color|bgcolor|background|CSS-এ background-color প্রপার্টি ব্যাকগ্রাউন্ড রং বদলায়।',
'M|M191|web-technology|JavaScript-এ variable declare করার কীওয়ার্ড কোনটি?|let|var|const|উপরের সবকটি|let, var ও const সবই JavaScript-এ variable declare করতে ব্যবহার করা যায়।',
'M|M192|web-technology|HTML-এ ফর্ম তৈরি করার ট্যাগ কোনটি?|<form>|<input>|<submit>|<field>|<form> ট্যাগ ওয়েব ফর্মের কাঠামো তৈরি করে।',
'M|M193|web-technology|CSS-এ ক্লাস সিলেক্টর কোন চিহ্ন দিয়ে শুরু হয়?|.|#|*|.|ক্লাস সিলেক্টর (.className) দিয়ে HTML ক্লাস সিলেক্ট করা হয়।',
'M|M194|web-technology|JavaScript-এ ফাংশন declare করা হয় কীভাবে?|function name() {}|func name() {}|def name():|function name:|JavaScript-এ function কিওয়ার্ড ব্যবহার করে ফাংশন ডিক্লেয়ার করা হয়।',
'M|M195|cloud-basics|ক্লাউড কম্পিউটিংয়ে IaaS-এর পূর্ণরূপ কী?|Infrastructure as a Service|Internet as a Service|Integration as a Service|Information as a Service|IaaS হলো Infrastructure as a Service, যা ভার্চুয়াল হার্ডওয়্যার রিসোর্স প্রদান করে।',
'M|M196|cloud-basics|ক্লাউড কম্পিউটিংয়ে SaaS-এর উদাহরণ কোনটি?|Gmail|EC2|App Engine|Kubernetes|Gmail হলো Software as a Service (SaaS) পরিষেবা।',
'M|M197|cloud-basics|পাবলিক ক্লাউড কাকে বলে?|একাধিক ব্যবহারকারী ভাগ করে নেওয়া ক্লাউড|একটি সংস্থার রぞয়িত ক্লাউড|ব্যক্তিগত কম্পিউটারের ক্লাউড|অফলাইন ক্লাউড|পাবলিক ক্লাউড অনেক ব্যবহারকারী ভাগ করে নেয়।',
'M|M198|cloud-basics|ক্লাউডে ভিर्चুয়ালাইজেশনের উদ্দেশ্য কী?|হার্ডওয়্যার রিসোর্স ভাগ করা|ইন্টারনেট গতি বাড়ানো|খরচ कम კი|সিকিউরিটি বাড়ানো|ভিर्चুয়ালাইজেশন একই হার্ডওয়্যারে একাধিক ভার্চুয়াল মেশিন চালানোর সুবিধা দেয়।',
'M|M199|cloud-basics|কন্টেইনার কী?|অ্যাপ ও তার ডিপেন্ডেন্সি প্যাকেজ করা কোড|শুধু ডাটাবেজ|শুধু ফ্রন্টএন্ড|শুধু সার্ভার|কন্টেইনারে অ্যাপ্লিকেশন ও তার সকল ডিপেন্ডেন্সি একসাথে প্যাকেজ করা থাকে।',
'M|M200|cloud-basics|সার্ভারলেস কম্পিউটিং বলতে কী বোঝায়?|সার্ভার ম্যানেজ না করে কোড চালানো|সার্ভার ছাড়া কোড চালানো|শুধু ক্লায়েন্ট সাইডে কোড|সার্ভার ডাউন থাকা|সার্ভারলেসে সার্ভার ম্যানেজমেন্ট ক্লাউড প্রোভাইডার করে।',
'M|M201|git-version-control|Git-এ নতুন রেপোজিটরি শুরু করার কমান্ড কোনটি?|git init|git start|git create|git new|git init নতুন Git রেপোজিটরি initialize করে।',
'M|M202|git-version-control|Git-এ পরিবর্তন staging area-তে রাখার কমান্ড কোনটি?|git add|git commit|git push|git pull|git add ফাইল staging area-তে রাখে।',
'M|M203|git-version-control|Git-এ স্ন্যাপশট তৈরি করার কমান্ড কোনটি?|git commit|git add|git push|git pull|git commit staging-এ থাকা পরিবর্তনকে স্ন্যাপশট হিসেবে সংরক্ষণ করে।',
'M|M204|git-version-control|Git-এ নতুন ব্রাঞ্চ তৈরি করার কমান্ড কোনটি?|git branch|git merge|git pull|git push|git branch নতুন ব্রাঞ্চ তৈরি করে।',
'M|M205|git-version-control|Git-এ রিমোট রেপো থেকে কোড আনার কমান্ড কোনটি?|git pull|git push|git clone|git fetch|git pull রিমোট থেকে ডাউনলোড করে এবং মার্জ করে।',
'M|M206|git-version-control|Git-এ ব্রাঞ্চ pengg cód কে main-এ যোগ করার কমান্ড কোনটি?|git merge|git branch|git add|git commit|git merge একটি ব্রাঞ্চের পরিবর্তন অন্য ব্রাঞ্চে যোগ করে।',
'M|M207|ai-ml-basics|AI ও ML-এর পার্থক্য কী?|AI বিস্তৃত বিষয়, ML তার উপসেট|AI ও ML একই বিষয়|ML বড়, AI ছোট|শুধু ML موجودة|AI হলো една واسعة discipline এবং ML এর একটি ছোট অংশ।',
'M|M208|ai-ml-basics|Supervised learning-এ কী Tyson ডেটা ব্যবহার করা হয়?|লেবেলড ডেটা|অলেবেলড ডেটা|শুধু ছবি|শুধু টেক্সট|Supervised learning ইনপুট-আউটপুট জোড়া দিয়ে লেবেলড ডেটা ব্যবহার করে।',
'M|M209|ai-ml-basics|কlustering কোন catégorie-র ML?|Unsupervised learning|Supervised learning|Reinforcement learning|Deep learning|Clustering লেবেল ছাড়া প্যাটার্ন খোঁজে, তাই এটি unsupervised learning।',
'M|M210|ai-ml-basics|Classification কোন কাজের জন্য ব্যবহার করা হয়?|ডেটাকে বargasে ভাগ করা|ডেটা খোঁজা|ডেটা মুছে ফেলা|ডেটা কপি করা|Classification ডেটাকে আগে থেকে নির্ধারিত کلاسে ভাগ করে।',
'M|M211|ai-ml-basics|Regression মডেল কী predict করে?|নির_interrupted সংখ্যার মান|ক্যাটাগরি|শুধু হ্যাঁ বা না|চিত্র|Regression বিশিষ্ট সংখ্যার মান (যেমন দাম, তাপমাত্রা) predict করে।',
'M|M212|ai-ml-basics|Deep learning কী?|নিউরাল নেটওয়ার্ক ভিত্তিক ML|শুধু SQL|শুধু HTML|শুধু CSS|Deep learning নিউরাল নেটওয়ার্ক ব্যবহার করে ML এর একটি বিশেষ শাখা।',
'W|W49|bangla|‘ডিজিটাল শিক্ষায় সমান সুযোগ’ বিষয়ে ২০০ শব্দের প্রবন্ধ লিখুন।|ডিভাইস ও ইন্টারনেটের ব্যয়, শিক্ষক প্রশিক্ষণ, কম ডেটায় ব্যবহারযোগ্য পাঠ এবং স্থানীয় সহায়তা কেন্দ্র নিয়ে আলোচনা করুন।',
'W|W50|bangla|‘পিতামাতা’, ‘নীলাকাশ’ ও ‘রাজকন্যা’-র ব্যাসবাক্য ও সমাস লিখুন।|পিতা ও মাতা → দ্বন্দ্ব। নীল যে আকাশ → কর্মধারয়। রাজার কন্যা → ষষ্ঠী তৎপুরুষ।',
'W|W51|bangla|‘গুরুচণ্ডালী দোষ’ কী? একটি বাক্যে সাধু ও চলিত রীতির মিশ্রণ দেখিয়ে শুদ্ধ করুন।|সাধু ও চলিত রীতির অসংগত মিশ্রণ। ‘তাহারা আজ যাবে’ → চলিত ‘তারা আজ যাবে’ বা সাধু ‘তাহারা আজ যাইbbe’।',
'W|W52|bangla|সরকারি অনলাইন ফর্মের ভাষা সরল করার অনুরোধ জানিয়ে সংশ্লিষ্ট দপ্তরে একটি আবেদন লিখুন।|বিষয়, দপ্তরের পরিচয়, অস্পষ্ট নির্দেশনার একটি উদাহরণ, সাধারণ ভাষা ও নমুনা ফর্মের অনুরোধ, প্রেরকের পরিচয়।',
'W|W53|english|Write a 120-word report on a help desk that reduced long queues in a government office.|State place and time, explain what changed, describe an observed improvement, and include a next step. Avoid inventing figures.',
'W|W54|english|Transform into passive: “The office will email the receipt.” Then report: Nila said, “I have submitted my form.”|The receipt will be emailed by the office. Nila said that she had submitted her form.',
'W|W55|english|Translate: ‘কোনো তথ্য ভুল হলে আবেদনকারী নির্ধারিত সময়ের মধ্যে তা সংশোধন করতে পারবেন।’|If any information is incorrect, applicants can correct it within the specified period.',
'W|W56|english|Write a short formal email asking for clarification about the documents needed for an exam.|Use a meaningful subject line, identify the exam, ask specific questions about originals/copies, and close politely.',
'W|W57|gk|জাতিসংঘ সাধারণ পরিষদ ও নিরাপত্তা পরিষদের গঠন এবং কার্যক্রমের দুটি পার্থক্য লিখুন।|সাধারণ পরিষদে সব সদস্যরাষ্ট্র, নিরাপত্তা পরিষদে ১৫ সদস্য। সাধারণ পরিষদ বিস্তৃত বিষয় আলোচনা ও সুপারিশ করতে পারে। নিরাপত্তা পরিষদের প্রধান দায়িত্ব আন্তর্জাতিক শান্তি ও নিরাপত্তা।',
'W|W58|gk|মুজিবনগর সরকারের গঠন, শপথ ও কূটনৈতিক কাজের ওপর একটি সংক্ষিপ্ত সময়রেখা লিখুন।|১০ এপ্রিল ১৯৭১ গঠন, ১৭ এপ্রিল শপথ। পরবর্তী সময়ে বিদেশে মিশন ও প্রতিনিধিদলের মাধ্যমে আন্তর্জাতিক সমর্থনের চেষ্টা উল্লেখ করুন।',
'W|W59|gk|ওজোন স্তর ক্ষয় ও জলবায়ু পরিবর্তনের মধ্যে প্রধান পার্থক্য ব্যাখ্যা করুন।|ওজোন ক্ষয়ে অতিবেগুনি রশ্মি বেশি পৌঁছায়। জলবায়ু পরিবর্তনে গ্রিনহাউস গ্যাসের কারণে পৃথিবীর তাপধারণ ও জলবায়ুর ধরন বদলায়।',
'W|W60|gk|বৈদ্যুতিক ক্ষমতা ও শক্তির পার্থক্য লিখুন। একটি ১০০ ওয়াটের বাতি ৫ ঘণ্টায় কত কিলোওয়াট-ঘণ্টা শক্তি ব্যবহার করবে?|ক্ষমতা শক্তি ব্যবহারের হার। শক্তি = ক্ষমতা × সময় = ০.১ kW × ৫ ঘণ্টা = ০.৫ kWh।',
'W|W61|programming|C-তে ৫ উপাদানের array থেকে সবচেয়ে বড় মান খুঁজতে loop লিখুন। [-5, -2, -9, -3, -1] দিয়ে পরীক্ষা করুন।|max = a[0] দিয়ে শুরু করুন, index ১ থেকে ৪ পর্যন্ত মান তুলনা করুন। ফল -১। শুরুতে max = 0 করলে সব ঋণাত্মক ইনপুটে ভুল হবে।',
'W|W62|algorithms|Insertion sort দিয়ে [9, 3, 6, 2] সাজান। প্রতিটি insertion-এর পরে array লিখুন।|[3, 9, 6, 2] → [3, 6, 9, 2] → [2, 3, 6, 9]। প্রতিবার নতুন মানটি সাজানো বাঁ অংশে বসে।',
'W|W63|database|Ticket(id, status) টেবিলে প্রতিটি status-এর সংখ্যা বের করুন। দুইটির কম টিকিট আছে এমন status বাদ দিন।|SELECT status, COUNT(*) FROM Ticket GROUP BY status HAVING COUNT(*) >= 2; এখানে শর্তটি দলের গণনায়, তাই HAVING।',
'W|W64|networking|192.168.1.128/27 subnet-এর network, usable range এবং broadcast বের করুন।|ব্লক আকার ৩২। Network 192.168.1.128, usable 192.168.1.129–192.168.1.158, broadcast 192.168.1.159।',
'W|W65|bangla-sahityo|কাজী নজরুল ইসলামের জন্মমৃত্যু বর্ষ ও njihের দুটি গুরুত্বপূর্ণ রচনা লিখুন।|জন্ম ১৮৯৯, মৃত্যু ১৯৭৬। গুরুত্বপূর্ণ রচনা: ‘বিদ্রোহী’ কবিতা ও ‘অগ্নিবীণা’ কাব্যসংগ্রহ।',
'W|W66|bangla-sahityo|বেগম রোকেয়ার নারী মুক্তির চিন্তাধারা ও ‘সুলতানার স্বপ্ন’ গল্পের মূল বিষয়বস্তু ব্যাখ্যা করুন।|বেগম রোকেয়া নারীর শিক্ষা ও স্বাধীনতার পক্ষপाती ছিলেন। ‘সুলতানার স্বপ্ন’ে নারীদের পরিচালিত বিশ্বের চিত্র ফুটে ওঠে।',
'W|W67|english-writing|Write a 150-word formal letter to a bank manager requesting an education loan. Mention course, amount, and repayment plan.|Include sender address, date, bank manager\'s name, subject line, salutation, body with loan details, and polite closing.',
'W|W68|english-writing|Write a 120-word report on a cybersecurity training program conducted for government employees. State date, venue, topics covered, and outcome.|Use report format: title, date, introduction, body with facts, and conclusion with recommendations.',
'W|W69|gk-science|পৃথিবীর বায়ুমণ্ডলের প্রধান গ্যাসের নাম ও তাদের approximate শতাংশ লিখুন।|নাইট্রোজেন প্রায় ৭৮%, অক্সিজেন প্রায় ২১%, বাকি ১% আরগন, কার্বন ডাই-অক্সাইড ও অন্যান্য গ্যাস।',
'W|W70|gk-science|Newton-এর গতির তিনটি নীতি সংক্ষেপে লিখুন।|১ম: নিরন্তর গতির inertia; ২য়: Force = mass × acceleration; ৩য়: প্রতিটি ক্রিয়ার সমান ও opposite বিক্রিয়া আছে।',
'W|W71|python-programming|Python-এ একটি লিস্ট থেকে জোড় সংখ্যা বের করার ফাংশন লিখুন। [1, 2, 3, 4, 5, 6] দিয়ে পরীক্ষা করুন।|[x for x in lst if x % 2 == 0] ব্যবহার করুন। ফল: [2, 4, 6]।',
'W|W72|python-programming|Python-এ একটি ফাইলে লাইন সংখ্যা গুনে প্রিন্ট করার কোড লিখুন।|with open("file.txt") as f: lines = f.readlines(); print(len(lines))। ফাইল নিরাপদে খোলা ও বন্ধ হয়।',
'W|W73|web-technology|একটি সাধারণ HTML রেজিস্ট্রেশন ফর্মের কোড লিখুন যার নাম, ইমেইল ও পাসওয়ার্ড ফিল্ড থাকবে।|<form> ট্যাগের ভেতরে <input type="text">, <input type="email">, <input type="password"> ও <button type="submit"> ব্যবহার করুন।',
'W|W74|web-technology|CSS দিয়ে একটি ডিভের ব্যাকগ্রাউন্ড নীল করা ও ফন্ট সাইজ ১৬px করার কোড লিখুন।|div { background-color: blue; font-size: 16px; } সিলেক্টর দিয়ে ডিভ স্টাইল করা যায়।',
'W|W75|cloud-basics|IaaS, PaaS ও SaaS-এর পার্থক্য এক টেবিলে লিখুন।|IaaS: ভার্চুয়াল হার্ডওয়্যার; PaaS: ডেভেলপমেন্ট প্ল্যাটফর্ম; SaaS: পূর্ণ সফটওয়্যার পরিষেবা।',
'W|W76|cloud-basics|ক্লাউড কম্পিউটিংয়ে ডাটা সুরক্ষার দুটি গুরুত্বপূর্ণobi লিখুন।|এনক্রিপশন ও অ্যাক্সেস কন্ট্রোল; নিয়মিত ব্যাকআপ।',
'W|W77|git-version-control|একটি নতুন গিট রেপোজিটরি তৈরি করে প্রথম কমিট করার ধাপগুলো লিখুন।|git init, git add ., git commit -m "Initial commit"। ধাপগুলো ক্রমানুসারে নম্বর দিন।',
'W|W78|git-version-control|গিট ব্রাঞ্চ কী এবং একাধিক 브랜্চ ব্যবস্থাপনা কীভাবে করা যায়?|ব্রাঞ্চ হলো কোডের একটি পৃথক লাইন। git branch, git checkout, git merge ব্যবহার করে branch ব্যবস্থাপনা করা যায়।',
'W|W79|ai-ml-basics|Supervised ও Unsupervised learning-এর পার্থক্য টেবিলে লিখুন।|Supervised: লেবেলড ডেটা, outliers predict; Unsupervised: অলেবেলড ডেটা, প্যাটার্ন খোঁজা।',
'W|W80|ai-ml-basics|একটি মেশিন লার্নিং মডেল train ও test করার ধাপগুলো লিখুন।|ডেটা সংগ্রহ, প্রিপ্রসেসিং, মডেল সিলেকশন, ট্রেইনিং, ইভ্যালুয়েশন, ডিপ্লয়মেন্ট।',
]

# Fix known encoding artifacts in new questions
replacements = {
    'closest':'সবচেয়ে',
    'JamaljanTe':'শূন্য থেকে ২ পর্যন্ত',
    'বங்க','বাংলা',
    'হ推移','হয়',
    'হ推移':'হয়',
}
for i, q in enumerate(new_questions):
    for old, new in replacements.items():
        q = q.replace(old, new)
    new_questions[i] = q + '\n'

new_lines.extend(new_questions)

with io.open(path, 'w', encoding='utf-8') as f:
    f.writelines(new_lines)

print(f'Wrote {len(new_lines)} lines total')
print(f'MCQ lines: {sum(1 for l in new_lines if l.startswith("M|"))}')
print(f'Written lines: {sum(1 for l in new_lines if l.startswith("W|"))}')
