window.GOVT_PREP_DATA = [
  {
    "id": "assistant-programmer",
    "name": "সহকারী প্রোগ্রামার",
    "exam": "বিপিএসসি, বিভিন্ন দপ্তর ও সমন্বিত ব্যাংকের নিয়োগ",
    "sector": "govt",
    "studyPlan": [
      "প্রথমে সিলেবাস পাতায় নিজের নিয়োগকারী ও সাল মিলিয়ে দেখুন। বিপিএসসির বাছাই, সমন্বিত ব্যাংকের লিখিত এবং দপ্তরের ব্যবহারিক পরীক্ষার জন্য আলাদা সময় রাখুন।",
      "আগের একটি প্রশ্নপত্র দেখে দুর্বল বিষয় চিহ্নিত করুন। বিপিএসসির জন্য বাংলা, ইংরেজি ও সাধারণ জ্ঞানের পাশাপাশি প্রোগ্রামিং, ডেটাবেজ, নেটওয়ার্ক ও অপারেটিং সিস্টেম পড়ুন।",
      "লিখিত ও ব্যবহারিকে ছোট প্রোগ্রাম চালিয়ে আউটপুট মিলিয়ে নিন। ডেটাবেজে কয়েকটি নমুনা সারি বানিয়ে নিজের SQL চালান।",
      "বিষয়ভিত্তিক প্র্যাকটিস শেষে বিপিএসসি ধাঁচের মক দিন। ভুলের কারণ লিখে সেই বিষয় পরের দিন আবার চেষ্টা করুন।"
    ],
    "bank": "../assistant-programmer/Question Bank.md",
    "bankSnapshot": "assistant-programmer-imported.json",
    "questionFile": "assistant-programmer.txt",
    "sourceQuestionFile": "assistant-programmer-paper-practice.txt",
    "reviewed": "2026-12-22",
    "patternLabel": "BPSC নন-ক্যাডার",
    "patternSource": "https://bpsc.gov.bd/pages/static-pages/691997b9933eb65569dde757",
    "writtenPattern": "লিখিত · ২০০ নম্বর · ৪ ঘণ্টা",
    "mock": {
      "label": "বিপিএসসি সমন্বিত বাছাইয়ের অনুপাতে সংক্ষিপ্ত মক",
      "questionFile": "assistant-programmer-paper-mock.txt",
      "previousQuestionFile": "assistant-programmer-mock.txt",
      "minutes": 12,
      "penalty": 0.5,
      "distribution": {
        "bangla": 4,
        "english": 4,
        "gk": 4,
        "technical": 8
      }
    },
    "groups": [
      {
        "id": "bangla",
        "name": "বাংলা",
        "symbol": "অ",
        "color": "green",
        "description": "ব্যাকরণ, সাহিত্য ও লিখিত অনুশীলন"
      },
      {
        "id": "english",
        "name": "ইংরেজি",
        "symbol": "Aa",
        "color": "purple",
        "description": "Grammar, vocabulary ও writing"
      },
      {
        "id": "gk",
        "name": "সাধারণ জ্ঞান",
        "symbol": "globe",
        "color": "amber",
        "description": "বাংলাদেশ, আন্তর্জাতিক বিষয় ও বিজ্ঞান"
      },
      {
        "id": "technical",
        "name": "টেকনিক্যাল",
        "symbol": "code",
        "color": "blue",
        "description": "প্রোগ্রামিং, ডেটাবেজ, নেটওয়ার্ক ও আরও বিষয়"
      }
    ],
    "topics": [
      {
        "id": "bangla",
        "group": "bangla",
        "title": "বাংলা ব্যাকরণ ও সাহিত্য",
        "read": [
          "শব্দগঠন, উপসর্গ, প্রত্যয়, সন্ধি ও সমাস",
          "কারক, বানান, বাগধারা ও বাক্য সংকোচন",
          "লেখক–রচনা, সারাংশ, ভাবসম্প্রসারণ ও পত্র"
        ],
        "lesson": "উপসর্গ শব্দের আগে বসে অর্থ বদলায়, প্রত্যয় শব্দ বা ধাতুর পরে যুক্ত হয়। সন্ধিতে ধ্বনির মিলন হয়। সমাসে একাধিক পদ মিলে একটি পদ হয়। সমাস ধরতে আগে ব্যাসবাক্য, অর্থাৎ ভেঙে বলা বাক্যাংশটি লিখুন।",
        "example": "‘নীলপদ্ম’ ভেঙে হয় ‘নীল যে পদ্ম’। নীল শব্দটি পদ্মের গুণ বোঝায়, তাই এটি কর্মধারয় সমাস। ‘অপমান’-এ ‘অপ’ উপসর্গ।",
        "sources": [
          [
            "NCTB নবম–দশম · বাংলা ব্যাকরণ ও নির্মিতি",
            "https://nctbbooks.com/book/bangla-byakoron-class-nine-ten/",
            "শব্দগঠন, সমাস, সন্ধি ও নির্মিতি অধ্যায়"
          ],
          [
            "বাংলা গদ্য · বাংলাপিডিয়া",
            "https://bn.banglapedia.org/index.php?title=বাংলা_গদ্য",
            "বাংলা গদ্যের বিকাশ ও লেখক"
          ]
        ]
      },
      {
        "id": "bangla-sahityo",
        "group": "bangla",
        "title": "বাংলা সাহিত্য ও লেখক",
        "read": [
          "আধুনিক কবিতা, উপন্যাস ও ছোটগল্পের പ്രധാന লেখক",
          "কাব্য নাটক, রবীন্দ্রসাহিত্য ও নজরুলসাহিত্য",
          "সাহিত্য PURস্কার ও ভাষা আন্দোলন"
        ],
        "lesson": "প্র considerato লেখকের জন্মমৃত্যু বর্ষ, গুরুত্বপূর্ণ রচনাসমূহ ও সাহিত্য পুরস্কারের নাম মনে রাখা জরুরি। ভাষা আন্দোলনের ঘটনাক্রম ও শহীদদের নাম বাজে রাখুন।",
        "example": "কাজী নজরুল ইসলামের ‘বিদ্রোহী’ কবিতা ‘অগ্নিবীণা’ কাব্যসংগ্রহে রয়েছে। বেগম রোকেয়া ‘সুলতানার স্বপ্ন’ রচনা করেন।",
        "sources": [
          [
            "বাংলা সাহিত্য · বাংলাপিডিয়া",
            "https://bn.banglapedia.org/index.php?title=বাংলা_সাহিত্য",
            "বাংলা সাহিত্যের ইতিহাস ও লেখক"
          ],
          [
            "ভাষা আন্দোলন · বাংলাপিডিয়া",
            "https://bn.banglapedia.org/index.php?title=ভাষা_আন্দোলন",
            "১৯৫২ সালের ভাষা আন্দোলন ও শহীদ দিবস"
          ]
        ]
      },
      {
        "id": "english",
        "group": "english",
        "title": "English grammar and writing",
        "read": [
          "Tense, conditionals, prepositions ও subject–verb agreement",
          "Passive voice, reported speech ও sentence transformation",
          "Synonym, antonym, essay, letter ও report"
        ],
        "lesson": "Passive voice-এ যে ব্যক্তি বা বস্তুর ওপর কাজটি হয়, তাকে বাক্যের subject করুন। মূল tense ঠিক রেখে be verb ও past participle বসান।",
        "example": "Active: The clerk checked the form. Passive: The form was checked by the clerk. Checked অতীতের ঘটনা, তাই is-এর জায়গায় was বসেছে।",
        "sources": [
          [
            "British Council · B1–B2 Grammar",
            "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2",
            "Conditionals, passives ও reported speech"
          ],
          [
            "British Council · B2 Writing",
            "https://learnenglish.britishcouncil.org/free-resources/writing/b2",
            "Letter of complaint, essay ও report"
          ]
        ]
      },
      {
        "id": "english-writing",
        "group": "english",
        "title": "English writing and comprehension",
        "read": [
          "Essay, letter, report ও application লেখন strategy",
          "Passage পড়ে সরल ও যৌক্তিক উত্তর দেওয়া",
          "বাক্য সংশোধন, শব্দার্থ ও idiom"
        ],
        "lesson": "Lिखিত পরীক্ষায় ব্যাকরণের ভুল কম থাকলে নম্বর বেশি পাওয়া যায়। Thema-based Essay লিখার সময় ভূমিকা, মূল অংশ ও উপসংহারেন ভাগ করুন। Passage comprehension-এ répondu দেওয়ার আগে পাঠটি দুবার পড়ুন।",
        "example": "Letter of complaint-এ prাপক, বিষয়, সমস্যা ও প্রত্যাশিত সমাধান সংক্ষিপ্তে লিখুন। Essay-এ ভূমিকার পর principais দ tidal পয়েন্ট দিন।",
        "sources": [
          [
            "British Council · B2 Writing",
            "https://learnenglish.britishcouncil.org/free-resources/writing/b2",
            "Letter, essay ও report"
          ],
          [
            "British Council · Reading B1",
            "https://learnenglish.britishcouncil.org/free-resources/reading/b1-reading",
            "Passage reading ও comprehension"
          ]
        ]
      },
      {
        "id": "gk",
        "group": "gk",
        "title": "বাংলাদেশ, আন্তর্জাতিক বিষয় ও বিজ্ঞান",
        "read": [
          "মুক্তিযুদ্ধ, মুজিবনগর সরকার, সংবিধান ও বাংলাদেশের ভূগোল",
          "জাতিসংঘ, আঞ্চলিক সংস্থা, বাণিজ্য ও জলবায়ু",
          "বিজ্ঞানের একক, শক্তি, পরিবেশ ও প্রযুক্তি"
        ],
        "lesson": "একই ঘটনার একাধিক তারিখ থাকলে তারিখের পাশে ঘটনাটি লিখুন। সংবিধান পড়ার সময় অনুচ্ছেদ নম্বরের পাশাপাশি তার মূল বক্তব্য নিজের ভাষায় এক লাইনে লিখুন।",
        "example": "১০ এপ্রিল ১৯৭১ মুজিবনগর সরকার গঠন, ১৭ এপ্রিল শপথ। আলোকবর্ষ দূরত্বের একক, এক বছরে আলো যত দূর যায়।",
        "sources": [
          [
            "বাংলাপিডিয়া · মুজিবনগর সরকার",
            "https://bn.banglapedia.org/index.php/মুজিবনগর_সরকার",
            "গঠন, শপথ ও মুক্তিযুদ্ধে ভূমিকা"
          ],
          [
            "বাংলাদেশ কোড · সংবিধান",
            "https://bdlaws.minlaw.gov.bd/act-367.html",
            "প্রস্তাবনা, রাষ্ট্র পরিচালনার মূলনীতি ও মৌলিক অধিকার"
          ],
          [
            "জাতিসংঘ সনদ",
            "https://www.un.org/en/about-us/un-charter",
            "জাতিসংঘের অঙ্গ ও নিরাপত্তা পরিষদ"
          ]
        ]
      },
      {
        "id": "gk-science",
        "group": "gk",
        "title": "বিজ্ঞান ও প্রযুক্তি সাধারণ জ্ঞান",
        "read": [
          "ভৌত বিজ্ঞান, জৈব বিজ্ঞান ও পরিবেশ",
          "ভূমি, গ্রহ, নক্ষত্র ও মহাকাশ",
          "বিজ্ঞানী, আবিষ্কার ও নোবেল পুরস্কার"
        ],
        "lesson": "বিজ্ঞানী ও তাদের আবিষ্কারের নাম জোড়া করে মনে রাখুন। মৌলিক বিজ্ঞানী— নিউটন, আইনস্টাইন, মারি কিউরি ও তাদের কাজে সংযোগ স্থাপন করুন। মহাকাশ গবেষণার গুরুত্বপূর্ণ মিশন ও তারিখ লিখুন।",
        "example": "আইনস্টাইনের সাপেক্ষতাবাদ সিদ্ধান্ত, নিউটনের গতির три 법칙, মারি কিউরির radioactivity আবিষ্কার।",
        "sources": [
          [
            "বritannica · Science",
            "https://www.britannica.com/science",
            "বিশাল বিষয়বিত্ত সাধারণ বিজ্ঞান"
          ],
          [
            "নোবেল পুরস্কার · ওয়েবসাইট",
            "https://www.nobelprize.org",
            "পুরস্কারপ্রাপ্ত বিজ্ঞানী ও আবিষ্কার"
          ]
        ]
      },
      {
        "id": "programming",
        "group": "technical",
        "title": "C প্রোগ্রামিং ও OOP",
        "read": [
          "ভেরিয়েবল, অপারেটর, শর্ত, লুপ ও function",
          "Array, string, pointer ও recursion",
          "Class, object, overloading, overriding ও compiler-এর ধাপ"
        ],
        "lesson": "C function প্রতিটি argument-এর মান কপি করে। ঠিকানা পাঠালে function সেই ঠিকানায় লিখে মূল চলক বদলাতে পারে। Recursion-এ function নিজেকে আবার ডাকে। থামার জন্য base case দরকার।",
        "example": "int n = 6; int *p = &n; *p = 9; শেষ লাইনে p যে ঠিকানাটি ধরে রেখেছে, সেখানে ৯ লেখা হয়। ফলে n-এর মান ৯।",
        "sources": [
          [
            "Harvard CS50x · Week 1: C",
            "https://cs50.harvard.edu/x/weeks/1/",
            "ভেরিয়েবল, অপারেটর, condition ও loop"
          ],
          [
            "Harvard CS50x · Week 4: Memory",
            "https://cs50.harvard.edu/x/weeks/4/",
            "ঠিকানা ও pointer"
          ],
          [
            "ARBS · C Programming Basics",
            "https://itjobs.arbsacademy.com/topics/programming-basics",
            "পরীক্ষাভিত্তিক C উদাহরণ"
          ]
        ]
      },
      {
        "id": "python-programming",
        "group": "technical",
        "title": "Python প্রোগ্রামিং",
        "read": [
          "ভেরিয়েবল, ডেটা টাইপ, অপারেটর ও শর্তালোבוע",
          "List, tuple, dictionary ও set",
          "Function, module, file handling ও exception"
        ],
        "lesson": "Python-এ indentation কোড ব্লক সংজ্ঞায়িত করে। List মিউটেবল, tuple ইমিউটেবল। Dictionary key-value জোড়া দিয়ে ডেটা সংরক্ষণ করে। File handling-এ with স্টেটমেন্ট ব্যবহার করলে ফাইল স্বয়ংক্রিয় বন্ধ হয়।",
        "example": "names = [\"Alice\", \"Bob\"]; names.append(\"Charlie\") লিস্টে নতুন নাম যোগ করে। with open(\"file.txt\") as f: প্যাটার্নে ফাইল নিরাপদে খোলা ও বন্ধ হয়।",
        "sources": [
          [
            "Python.org · Tutorial",
            "https://docs.python.org/3/tutorial/",
            "বেসিক সিনট্যাক্স ও ডেটা স্ট্রাকচার"
          ],
          [
            "Harvard CS50x · Week 6: Python",
            "https://cs50.harvard.edu/x/weeks/6/",
            "Function, module ও exception handling"
          ]
        ]
      },
      {
        "id": "algorithms",
        "group": "technical",
        "title": "ডেটা স্ট্রাকচার ও অ্যালগরিদম",
        "read": [
          "Stack, queue, linked list ও heap",
          "Binary search, bubble sort, merge sort ও সময়ের জটিলতা",
          "Graph, BFS, DFS ও greedy পদ্ধতি"
        ],
        "lesson": "Stack-এ সর্বশেষ যোগ করা মান আগে বের হয়। Queue-তে প্রথম যোগ করা মান আগে বের হয়। Binary search সাজানো তালিকায় মাঝের মান দেখে প্রতিবার খোঁজার অংশ অর্ধেক করে।",
        "example": "[2, 5, 8, 11, 20]-এ ১১ খুঁজলে প্রথম মাঝের মান ৮। ১১ বড়, তাই শুধু ডান দিকের [11, 20] অংশে খুঁজতে হবে।",
        "sources": [
          [
            "Harvard CS50x · Week 3: Algorithms",
            "https://cs50.harvard.edu/x/weeks/3/",
            "Search, sorting ও Big O"
          ],
          [
            "Harvard CS50x · Week 5: Data Structures",
            "https://cs50.harvard.edu/x/weeks/5/",
            "Queue, stack ও linked list"
          ]
        ]
      },
      {
        "id": "database",
        "group": "technical",
        "title": "ডেটাবেজ ও SQL",
        "read": [
          "Primary key, foreign key ও relational model",
          "SELECT, JOIN, GROUP BY ও HAVING",
          "স্বাভাবিক রূপ (normalization), transaction ও ACID"
        ],
        "lesson": "WHERE দল বানানোর আগে row বেছে নেয়। GROUP BY সমজাতীয় row-কে একত্র করে। HAVING দল গঠনের পরে তার ওপর শর্ত দেয়।",
        "example": "SELECT DeptID, COUNT(*) FROM Employee GROUP BY DeptID HAVING COUNT(*) >= 2; এই কুয়েরিতে কমপক্ষে দুই কর্মী আছে এমন বিভাগ देखा যাবে।",
        "sources": [
          [
            "Harvard CS50x · Week 7: SQL",
            "https://cs50.harvard.edu/x/weeks/7/",
            "Table, query, JOIN ও index"
          ],
          [
            "Harvard CS50 SQL · Relating",
            "https://cs50.harvard.edu/sql/weeks/1/",
            "Primary key, foreign key ও JOIN"
          ]
        ]
      },
      {
        "id": "networking",
        "group": "technical",
        "title": "নেটওয়ার্ক ও ওয়েব",
        "read": [
          "IP, MAC, IPv4 subnetting, DNS ও ARP",
          "TCP, UDP, HTTP, HTTPS এবং session",
          "Bandwidth, throughput ও দুই ধরনের delay"
        ],
        "lesson": "IPv4 ঠিকানায় ৩২ বিট। /26 মানে নেটওয়ার্কের জন্য ২৬ বিট, intestine host-এর জন্য ৬ বিট থাকে। সাধারণ subnet-এ network ও broadcast বাদ দিয়ে ৬২টি host ঠিকানা ব্যবহার করা যায়।",
        "example": "192.168.10.64/26-এর network .64, broadcast .127 এবং ব্যবহারযোগ্য .65 থেকে .126।",
        "sources": [
          [
            "Cisco Networking Academy · Networking Basics",
            "https://www.netacad.com/courses/networking-basics",
            "IP, router, switch ও protocol"
          ],
          [
            "MDN · HTTP overview",
            "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview",
            "Request, response, state ও cookie"
          ]
        ]
      },
      {
        "id": "web-technology",
        "group": "technical",
        "title": "ওয়েব প্রযুক্তি (HTML, CSS, JS)",
        "read": [
          "HTML ট্যাগ, ফরম ও সেমান্টিক 엘িমেন্ট",
          "CSS সিলেক্টর, বক্স মডেল ও responsive ডিজাইন",
          "JavaScript ভেরিয়েবল, ফাংশন, DOM ও event"
        ],
        "lesson": "HTML দিয়ে পেজের কাঠামো তৈরি হয়, CSS দিয়ে সাজানো হয় এবং JavaScript দিয়ে ইন্টারঅ্যাক্টিভিটি যোগ হয়। Semantic HTML ট্যাগ (header, section, article) সার্চ ইঞ্জিন ও স্ক্রিন রিডারকে সাহায্য করে।",
        "example": "<header> ট্যাগ পেজের শিরোনাম ও নেভিগেশন ধারণ করে। CSS-এ `.class` ক্লাস সিলেক্টর এবং `#id` আইডি সিলেক্টর ব্যবহার করা যায়।",
        "sources": [
          [
            "MDN · HTML basics",
            "https://developer.mozilla.org/en-US/docs/Learn/HTML",
            "HTML ট্যাগ ও ফরম"
          ],
          [
            "MDN · CSS first steps",
            "https://developer.mozilla.org/en-US/docs/Learn/CSS_first_steps",
            "CSS সিলেক্টর ও বক্স মডেল"
          ],
          [
            "MDN · JavaScript basics",
            "https://developer.mozilla.org/en-US/docs/Learn/JavaScript",
            "ভেরিয়েবল, ফাংশন ও DOM"
          ]
        ]
      },
      {
        "id": "systems",
        "group": "technical",
        "title": "অপারেটিং সিস্টেম ও ডিজিটাল লজিক",
        "read": [
          "Process, thread, FCFS ও SJF scheduling",
          "Deadlock, paging, page fault ও thrashing",
          "CPU, memory, সংখ্যা পদ্ধতি, logic gate ও K-map"
        ],
        "lesson": "Scheduling ঠিক করে কোন কাজ কখন CPU পাবে। FCFS-এ যে কাজ আগে আসে, সেটি আগে চলে। Non-preemptive SJF-এ প্রস্তুত কাজের মধ্যে সবচেয়ে কম সময়েরটি আগে চলে এবং শেষ না হওয়া পর্যন্ত CPU ছাড়ে না।",
        "example": "সব কাজ সময়ে ০-তে এলে ৭, ২ ও ৪ ms-এর কাজ FCFS-এ ৭→২→৪, SJF-এ ২→৪→৭। Turnaround = শেষ হওয়ার সময় − আসার সময়।",
        "sources": [
          [
            "University of Wisconsin–Madison · OSTEP",
            "https://pages.cs.wisc.edu/~remzi/OSTEP/",
            "Scheduling, paging ও concurrency"
          ],
          [
            "Nand2Tetris · Project 1",
            "https://www.nand2tetris.org/project01",
            "Logic gate ও Boolean function"
          ]
        ]
      },
      {
        "id": "software",
        "group": "technical",
        "title": "সফটওয়্যার প্রকৌশল ও ডেটা",
        "read": [
          "Functional ও non-functional requirements",
          "Unit testing, Git ও সংস্করণ ব্যবস্থাপনা",
          "Cloud basics এবং supervised ও unsupervised learning"
        ],
        "lesson": "Functional requirement বলে সিস্টেম কী কাজ করবে। Non-functional requirement বলে সেই কাজ কত দ্রুত, কত নির্ভরযোগ্যভাবে বা কী সীমার মধ্যে করতে হবে।",
        "example": "‘আবেদন জমা হলে রসিদ দেখাবে’ একটি কাজ। ‘১০০ সমসাময়িক ব্যবহারকারীর পরীক্ষায় ৯৫% অনুরোধ ২ সেকেন্ডে শেষ হবে’ পরিমাপযোগ্য গুণমান।",
        "sources": [
          [
            "Pro Git · Git Basics",
            "https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository",
            "Stage, commit ও diff"
          ],
          [
            "Google · Machine Learning Crash Course",
            "https://developers.google.com/machine-learning/crash-course",
            "ডেটা, classification ও overfitting"
          ]
        ]
      },
      {
        "id": "cloud-basics",
        "group": "technical",
        "title": "ক্লাউড কম্পিউটিং মৌলিক",
        "read": [
          "IaaS, PaaS ও SaaS 서비스",
          "পাবলিক, প্রাইভেট ও হাইব্রিড ক্লাউড",
          "ভিर्चুয়ালাইজেশন, কন্টেইনার ও সার্ভারলেস"
        ],
        "lesson": "IaaS হার্ডওয়্যার রিসোর্স দেয়, PaaS অ্যাপ বিল্ড করার প্ল্যাটফর্ম দেয় এবং SaaS পুরো সফটওয়্যার পরিষেবা দেয়। পাবলিক ক্লাউড অনেক ব্যবহারকারী ভাগ করে নেয়, প্রাইভেট ক্লাউড একটি সংস্থার জন্য রぞয়িত থাকে।",
        "example": "AWS EC2 হলো IaaS, Google App Engine হলো PaaS এবং Gmail হলো SaaS পরিষেবা।",
        "sources": [
          [
            "AWS · What is Cloud Computing",
            "https://aws.amazon.com/what-is-cloud-computing/",
            "ক্লাউড পরিষেবা ভিত্তি"
          ],
          [
            "Microsoft Azure · Cloud concepts",
            "https://learn.microsoft.com/en-us/training/modules/describe-cloud-concepts/",
            "IaaS, PaaS, SaaS"
          ]
        ]
      },
      {
        "id": "git-version-control",
        "group": "technical",
        "title": "Git ও সংস্করণ ব্যবস্থাপনা",
        "read": [
          "Repository, commit, branch ও merge",
          " staging area, reset, revert ও rebase",
          "Remote repository, pull request ও collaboration"
        ],
        "lesson": "Git-ХХ‌که دستور lavoro করে। `git add` ফাইল staging area-তে রাখে, `git commit` স্ন্যাপশট তৈরি করে। Branch নতুন ফিচার তৈরি করতে ব্যবহার হয় এবং main-এ merge করার আগে পরীক্ষা করা হয়।",
        "example": "git init রেপোজিটরি শুরু করে। git branch feature-login নতুন ব্রাঞ্চ তৈরি করে এবং git merge feature-login main-এ যোগ করে।",
        "sources": [
          [
            "Pro Git · Git Basics",
            "https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository",
            "Stage, commit ও diff"
          ],
          [
            "GitHub · Hello World",
            "https://docs.github.com/en/get-started/quickstart/hello-world",
            "Branch, commit ও pull request"
          ]
        ]
      },
      {
        "id": "ai-ml-basics",
        "group": "technical",
        "title": "কৃত্রিম বুদ্ধিমত্তা ও মেশিন লার্নিং মৌলিক",
        "read": [
          "AI, ML ও DL-এর পার্থক্য",
          "Supervised ও unsupervised learning",
          "Classification, regression ও clustering"
        ],
        "lesson": "AI হলো విస্তৃত বিষয়, ML তার একটি উপসেট এবং DL মেশিন লার্নিংয়ের একটি বিশেষ শাখা। Supervised learning-তে লেবেলড ডেটা ব্যবহার করে মডেল প্রশিক্ষিত করা হয় এবং unsupervised learning-ে লেবেল ছাড়া প্যাটার্ন খোঁজা হয়।",
        "example": "ইমেইল স্পাম শনাক্তকরণে supervised learning ব্যবহার করা হয়। গ্রাহককে ভাগ করতে clustering পদ্ধতি ব্যবহৃত হয়।",
        "sources": [
          [
            "Google · Machine Learning Crash Course",
            "https://developers.google.com/machine-learning/crash-course",
            "ডেটা, classification ও overfitting"
          ],
          [
            "IBM · What is AI",
            "https://www.ibm.com/topics/artificial-intelligence",
            "AI, ML ও DL-এর apoderensione"
          ]
        ]
      }
    ],
    "questions": [
      {
        "id": "AP26-P001",
        "topic": "programming",
        "prompt": "C-তে ভগ্নাংশ ছাড়া সাধারণ পূর্ণসংখ্যা রাখতে কোন টাইপ ব্যবহার করা হয়?",
        "sources": [],
        "explanation": "int পূর্ণসংখ্যা রাখে। float ও double দশমিক মান রাখতে পারে।",
        "reference": "বিপিএসসি · ২৯ অক্টোবর ২০২৬ · প্রশ্ন ২৭",
        "type": "mcq",
        "options": [
          "void",
          "float",
          "int",
          "double"
        ],
        "answer": 2
      },
      {
        "id": "AP26-P002",
        "topic": "english",
        "prompt": "Who wrote the poem “To Autumn”?",
        "sources": [],
        "explanation": "“To Autumn” একটি ode বা গীতিকবিতা, যার রচয়িতা John Keats।",
        "reference": "বিপিএসসি · ২৯ অক্টোবর ২০২৬ · প্রশ্ন ৪৮",
        "type": "mcq",
        "options": [
          "Robert Frost",
          "John Keats",
          "William Shakespeare",
          "William Wordsworth"
        ],
        "answer": 1
      },
      {
        "id": "AP26-P003",
        "topic": "systems",
        "prompt": "নিচের কোন ইলেকট্রনিক উপাদানটি প্যাসিভ?",
        "sources": [],
        "explanation": "রেজিস্টর সংকেতকে প্রবর্ধিত করে না, তাই এটি প্যাসিভ উপাদান।",
        "reference": "বিপিএসসি · ২৯ অক্টোবর ২০২৬ · প্রশ্ন ৫৮",
        "type": "mcq",
        "options": [
          "SCR",
          "ট্রানজিস্টর",
          "অপারেশনাল অ্যাম্প্লিফায়ার",
          "রেজিস্টর"
        ],
        "answer": 3
      },
      {
        "id": "AP26-P004",
        "topic": "networking",
        "prompt": "ব্রাউজার ও ওয়েব সার্ভারের মধ্যে ওয়েব পেজ আদান-প্রদানে কোন প্রোটোকল ব্যবহৃত হয়?",
        "sources": [],
        "explanation": "HTTP ওয়েব রিসোর্সের অনুরোধ ও জবাবের নিয়ম ঠিক করে। HTTPS এই যোগাযোগ সুরক্ষিত করে।",
        "reference": "বিপিএসসি · ২৯ অক্টোবর ২০২৬ · প্রশ্ন ৭৬",
        "type": "mcq",
        "options": [
          "POP3",
          "SMTP",
          "HTTP",
          "FTP"
        ],
        "answer": 2
      },
      {
        "id": "AP26-P005",
        "topic": "database",
        "prompt": "MySQL, Python, Java ও Linux-এর মধ্যে কোনটি রিলেশনাল ডেটাবেজ ব্যবস্থাপনা সিস্টেম?",
        "sources": [],
        "explanation": "MySQL টেবিল ও তাদের সম্পর্ক ধরে ডেটা পরিচালনা করে।",
        "reference": "বিপিএসসি · ২৯ অক্টোবর ২০২৬ · প্রশ্ন ৭৭",
        "type": "mcq",
        "options": [
          "MySQL",
          "Python",
          "Java",
          "Linux"
        ],
        "answer": 0
      },
      {
        "id": "AP26-P006",
        "topic": "software",
        "prompt": "কোন মডেলটি লেবেল ছাড়াই কাছাকাছি ডেটা পয়েন্টগুলোকে কয়েকটি দলে ভাগ করতে পারে?",
        "sources": [],
        "explanation": "K-means-এর জন্য আগে থেকে সঠিক শ্রেণির লেবেল প্রয়োজন হয় না।",
        "reference": "বিপিএসসি · ২৯ অক্টোবর ২০২৬ · প্রশ্ন ৮৪",
        "type": "mcq",
        "options": [
          "K-means clustering",
          "Linear SVM classifier",
          "Linear regression",
          "Logistic regression"
        ],
        "answer": 0
      },
      {
        "id": "AP26-W001",
        "topic": "systems",
        "prompt": "প্রসেসরের ক্যাশ মেমোরি কী কাজে লাগে? সাধারণ মেমোরির সঙ্গে এর গতি ও আকারের তুলনা করুন।",
        "sources": [],
        "reference": "Duranta · AE/AP/AME লিখিত প্রশ্ন সংকলন · পৃ. ১",
        "type": "written"
      },
      {
        "id": "AP26-W002",
        "topic": "database",
        "prompt": "ডেটাবেজে নরমালাইজেশন কেন করা হয়? একই তথ্য একাধিক সারিতে থাকলে কী সমস্যা হতে পারে?",
        "sources": [],
        "reference": "Duranta · AE/AP/AME লিখিত প্রশ্ন সংকলন · পৃ. ১",
        "type": "written"
      },
      {
        "id": "AP26-W003",
        "topic": "programming",
        "prompt": "বড় হাতের ইংরেজি অক্ষর A থেকে Z পর্যন্ত ১, ২, ৩, ৪, ৫ করে ঘুরিয়ে স্কোর দেওয়া হয়েছে। এক লাইন ইনপুটে অক্ষরগুলোর মোট স্কোর বের করার C প্রোগ্রাম লিখুন। অন্য চিহ্নের জন্য স্কোর যোগ হবে না।",
        "sources": [],
        "reference": "খাদ্য অধিদপ্তর · ১৭ জানুয়ারি ২০২২ · ব্যবহারিক প্রশ্ন ১",
        "type": "written"
      },
      {
        "id": "M001",
        "topic": "bangla",
        "prompt": "‘কবর’ কবিতায় গ্রামীণ জীবনের শোক তুলে ধরেছেন কোন কবি?",
        "sources": [
          "https://bdquestionbank.com/assistant-programmer-non-cadre-under-multiple-ministry-job-exam-question-of-2017/"
        ],
        "type": "mcq",
        "options": [
          "ফররুখ আহমদ",
          "জসীম উদ্‌দীন",
          "কায়কোবাদ",
          "সুকান্ত ভট্টাচার্য"
        ],
        "answer": 1
      },
      {
        "id": "M002",
        "topic": "bangla",
        "prompt": "মুক্তিযুদ্ধের দিনলিপি ‘একাত্তরের দিনগুলি’ কার লেখা?",
        "sources": [
          "https://bitboxbd.com/wp-content/uploads/2021/10/bitBox-BPSC-IT-Question-Bank-Solution.pdf#page=13"
        ],
        "type": "mcq",
        "options": [
          "সুফিয়া কামাল",
          "সেলিনা হোসেন",
          "জাহানারা ইমাম",
          "নীলিমা ইব্রাহিম"
        ],
        "answer": 2
      },
      {
        "id": "M003",
        "topic": "bangla",
        "prompt": "কাব্যনাটক ‘পায়ের আওয়াজ পাওয়া যায়’-এর রচয়িতা কে?",
        "sources": [
          "https://bitboxbd.com/wp-content/uploads/2021/10/bitBox-BPSC-IT-Question-Bank-Solution.pdf#page=13"
        ],
        "type": "mcq",
        "options": [
          "সৈয়দ শামসুল হক",
          "শওকত ওসমান",
          "মুনীর চৌধুরী",
          "সৈয়দ ওয়ালীউল্লাহ"
        ],
        "answer": 0
      },
      {
        "id": "M004",
        "topic": "bangla",
        "prompt": "প্রমথ চৌধুরী কোন ছদ্মনামে লিখতেন?",
        "sources": [
          "https://bitboxbd.com/wp-content/uploads/2021/10/bitBox-BPSC-IT-Question-Bank-Solution.pdf#page=13"
        ],
        "type": "mcq",
        "options": [
          "ভানুসিংহ",
          "কালকূট",
          "বীরবল",
          "পরশুরাম"
        ],
        "answer": 2
      },
      {
        "id": "M005",
        "topic": "bangla",
        "prompt": "‘রূপসী বাংলা’ কাব্যের কবি কে?",
        "sources": [
          "https://bdquestionbank.com/assistant-programmer-non-cadre-under-multiple-ministry-job-exam-question-of-2017/"
        ],
        "type": "mcq",
        "options": [
          "সুধীন্দ্রনাথ দত্ত",
          "জীবনানন্দ দাশ",
          "শামসুর রাহমান",
          "বুদ্ধদেব বসু"
        ],
        "answer": 1
      },
      {
        "id": "M006",
        "topic": "bangla",
        "prompt": "বাংলা বর্ণশিক্ষার বই ‘বর্ণপরিচয়’ কে লিখেছেন?",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-assistant-programmer-exam-29-10-2026"
        ],
        "type": "mcq",
        "options": [
          "মদনমোহন তর্কালঙ্কার",
          "উইলিয়াম কেরি",
          "ঈশ্বরচন্দ্র গুপ্ত",
          "ঈশ্বরচন্দ্র বিদ্যাসাগর"
        ],
        "answer": 3
      },
      {
        "id": "M007",
        "topic": "bangla",
        "prompt": "‘অবরোধবাসিনী’ কার রচনা?",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-assistant-programmer-exam-29-10-2026"
        ],
        "type": "mcq",
        "options": [
          "সুফিয়া কামাল",
          "বেগম রোকেয়া",
          "কামিনী রায়",
          "স্বর্ণকুমারী দেবী"
        ],
        "answer": 1
      },
      {
        "id": "M008",
        "topic": "bangla",
        "prompt": "রবীন্দ্রনাথের ‘ডাকঘর’ কোন সাহিত্যধারার রচনা?",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-assistant-programmer-exam-29-10-2026"
        ],
        "type": "mcq",
        "options": [
          "নাটক",
          "মহাকাব্য",
          "উপন্যাস",
          "প্রবন্ধ"
        ],
        "answer": 0
      },
      {
        "id": "M009",
        "topic": "bangla",
        "prompt": "কোন শব্দটি মাসের প্রথম তারিখ বোঝায়?",
        "sources": [
          "https://examinerpro.com/all-job-question/%E0%A6%AC%E0%A6%BE%E0%A6%82%E0%A6%B2%E0%A6%BE%E0%A6%A6%E0%A7%87%E0%A6%B6-%E0%A6%B8%E0%A6%B0%E0%A6%95%E0%A6%BE%E0%A6%B0%E0%A6%BF-%E0%A6%95%E0%A6%B0%E0%A7%8D%E0%A6%AE-%E0%A6%95%E0%A6%AE%E0%A6%BF%E0%A6%B6%E0%A6%A8-%E0%A6%B8%E0%A6%B9%E0%A6%95%E0%A6%BE%E0%A6%B0%E0%A7%80-%E0%A6%AA%E0%A7%8D%E0%A6%B0%E0%A7%8B%E0%A6%97%E0%A7%8D%E0%A6%B0%E0%A6%BE%E0%A6%AE%E0%A6%BE%E0%A6%B0-%E0%A7%A8%E0%A7%A7-%E0%A7%A6%E0%A7%AF-%E0%A7%A8%E0%A7%A6%E0%A7%A8%E0%A7%A8"
        ],
        "type": "mcq",
        "options": [
          "এক",
          "একবার",
          "পয়লা",
          "প্রথম"
        ],
        "answer": 2
      },
      {
        "id": "M010",
        "topic": "bangla",
        "prompt": "উচ্চারিত ভাষার ক্ষুদ্রতম একক কোনটি?",
        "sources": [
          "https://bitboxbd.com/wp-content/uploads/2021/10/bitBox-BPSC-IT-Question-Bank-Solution.pdf#page=13"
        ],
        "type": "mcq",
        "options": [
          "পদ",
          "বাক্য",
          "বর্ণ",
          "ধ্বনি"
        ],
        "answer": 3
      },
      {
        "id": "M011",
        "topic": "bangla",
        "prompt": "ফোর্ট উইলিয়াম কলেজের সঙ্গে যুক্ত প্রতাপাদিত্যকে নিয়ে বাংলা গদ্যগ্রন্থটি কোনটি?",
        "sources": [
          "https://examinerpro.com/all-job-question/%E0%A6%AC%E0%A6%BE%E0%A6%82%E0%A6%B2%E0%A6%BE%E0%A6%A6%E0%A7%87%E0%A6%B6-%E0%A6%B8%E0%A6%B0%E0%A6%95%E0%A6%BE%E0%A6%B0%E0%A6%BF-%E0%A6%95%E0%A6%B0%E0%A7%8D%E0%A6%AE-%E0%A6%95%E0%A6%AE%E0%A6%BF%E0%A6%B6%E0%A6%A8-%E0%A6%B8%E0%A6%B9%E0%A6%95%E0%A6%BE%E0%A6%B0%E0%A7%80-%E0%A6%AA%E0%A7%8D%E0%A6%B0%E0%A7%8B%E0%A6%97%E0%A7%8D%E0%A6%B0%E0%A6%BE%E0%A6%AE%E0%A6%BE%E0%A6%B0-%E0%A7%A8%E0%A7%A7-%E0%A7%A6%E0%A7%AF-%E0%A7%A8%E0%A7%A6%E0%A7%A8%E0%A7%A8"
        ],
        "type": "mcq",
        "options": [
          "মহারাজ কৃষ্ণচন্দ্র রায়স্য চরিত্রং",
          "রাজাবলি",
          "রাজা প্রতাপাদিত্য চরিত্র",
          "কথোপকথন"
        ],
        "answer": 2
      },
      {
        "id": "M012",
        "topic": "bangla",
        "prompt": "কোন বানানটি শুদ্ধ?",
        "sources": [],
        "type": "mcq",
        "options": [
          "স্বায়ত্ত্বশাসন",
          "সায়ত্তশাসন",
          "স্বায়ত্বশাসন",
          "স্বায়ত্তশাসন"
        ],
        "answer": 3
      },
      {
        "id": "M013",
        "topic": "bangla",
        "prompt": "‘দিগন্ত’ শব্দের সন্ধিবিচ্ছেদ কোনটি?",
        "sources": [],
        "type": "mcq",
        "options": [
          "দিক্ + অন্ত",
          "দি + গন্ত",
          "দিগ্ + অনন্ত",
          "দিশা + অন্ত"
        ],
        "answer": 0
      },
      {
        "id": "M014",
        "topic": "bangla",
        "prompt": "‘নীলপদ্ম’ কোন সমাস?",
        "sources": [],
        "type": "mcq",
        "options": [
          "বহুব্রীহি",
          "দ্বিগু",
          "দ্বন্দ্ব",
          "কর্মধারয়"
        ],
        "answer": 3
      },
      {
        "id": "M015",
        "topic": "bangla",
        "prompt": "‘ভিক্ষুককে ভিক্ষা দাও’ বাক্যে ‘ভিক্ষুককে’ কোন কারক?",
        "sources": [],
        "type": "mcq",
        "options": [
          "সম্প্রদান",
          "অপাদান",
          "অধিকরণ",
          "করণ"
        ],
        "answer": 0
      },
      {
        "id": "M016",
        "topic": "bangla",
        "prompt": "‘লিখিত’ শব্দে ‘লিখ্’ কী?",
        "sources": [],
        "type": "mcq",
        "options": [
          "প্রত্যয়",
          "ধাতু",
          "উপসর্গ",
          "বিভক্তি"
        ],
        "answer": 1
      },
      {
        "id": "M017",
        "topic": "bangla",
        "prompt": "‘অপমান’ শব্দে উপসর্গ কোনটি?",
        "sources": [],
        "type": "mcq",
        "options": [
          "অ",
          "পম",
          "মান",
          "অপ"
        ],
        "answer": 3
      },
      {
        "id": "M018",
        "topic": "bangla",
        "prompt": "‘অরণ্যে রোদন’ বাগধারার অর্থ কী?",
        "sources": [],
        "type": "mcq",
        "options": [
          "দুষ্প্রাপ্য বস্তু",
          "গোপন পরামর্শ",
          "নিষ্ফল আবেদন",
          "আনন্দের সংবাদ"
        ],
        "answer": 2
      },
      {
        "id": "M019",
        "topic": "bangla",
        "prompt": "‘যিনি অল্প কথা বলেন’ এক কথায় কী হবে?",
        "sources": [],
        "type": "mcq",
        "options": [
          "বাচাল",
          "অমিতব্যয়ী",
          "মিতভাষী",
          "বাগ্মী"
        ],
        "answer": 2
      },
      {
        "id": "M020",
        "topic": "bangla",
        "prompt": "কোন শব্দটি ‘কন্যা’-র সমার্থক?",
        "sources": [
          "https://bdquestionbank.com/assistant-programmer-non-cadre-under-multiple-ministry-job-exam-question-of-2017/"
        ],
        "type": "mcq",
        "options": [
          "জননী",
          "দুহিতা",
          "তনয়",
          "তাত"
        ],
        "answer": 1
      },
      {
        "id": "M021",
        "topic": "english",
        "prompt": "It is high time the committee ___ its rules.",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-assistant-programmer-exam-29-10-2026"
        ],
        "type": "mcq",
        "options": [
          "has revised",
          "revises",
          "revised",
          "will revise"
        ],
        "answer": 2
      },
      {
        "id": "M022",
        "topic": "english",
        "prompt": "No sooner had the meeting started than the projector ___.",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-assistant-programmer-exam-29-10-2026"
        ],
        "type": "mcq",
        "options": [
          "stops working",
          "will stop working",
          "had stopped working",
          "stopped working"
        ],
        "answer": 3
      },
      {
        "id": "M023",
        "topic": "english",
        "prompt": "We look forward to ___ your proposal.",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-assistant-programmer-exam-29-10-2026"
        ],
        "type": "mcq",
        "options": [
          "read",
          "reading",
          "be read",
          "have read"
        ],
        "answer": 1
      },
      {
        "id": "M024",
        "topic": "english",
        "prompt": "He was rather tired. What part of speech is “rather”?",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-assistant-programmer-exam-29-10-2026"
        ],
        "type": "mcq",
        "options": [
          "Adverb",
          "Pronoun",
          "Adjective",
          "Noun"
        ],
        "answer": 0
      },
      {
        "id": "M025",
        "topic": "english",
        "prompt": "The event will commemorate the volunteers. What does “commemorate” mean here?",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-assistant-programmer-exam-29-10-2026"
        ],
        "type": "mcq",
        "options": [
          "Honour their memory",
          "Hire them again",
          "Ignore their contribution",
          "List them alphabetically"
        ],
        "answer": 0
      },
      {
        "id": "M026",
        "topic": "english",
        "prompt": "At a funeral, who helps carry the coffin?",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-assistant-programmer-exam-29-10-2026"
        ],
        "type": "mcq",
        "options": [
          "Witnesses",
          "Benefactors",
          "Pallbearers",
          "Custodians"
        ],
        "answer": 2
      },
      {
        "id": "M027",
        "topic": "english",
        "prompt": "In “The window closed slowly,” how is “closed” used?",
        "sources": [
          "https://examinerpro.com/all-job-question/%E0%A6%AC%E0%A6%BE%E0%A6%82%E0%A6%B2%E0%A6%BE%E0%A6%A6%E0%A7%87%E0%A6%B6-%E0%A6%B8%E0%A6%B0%E0%A6%95%E0%A6%BE%E0%A6%B0%E0%A6%BF-%E0%A6%95%E0%A6%B0%E0%A7%8D%E0%A6%AE-%E0%A6%95%E0%A6%AE%E0%A6%BF%E0%A6%B6%E0%A6%A8-%E0%A6%B8%E0%A6%B9%E0%A6%95%E0%A6%BE%E0%A6%B0%E0%A7%80-%E0%A6%AA%E0%A7%8D%E0%A6%B0%E0%A7%8B%E0%A6%97%E0%A7%8D%E0%A6%B0%E0%A6%BE%E0%A6%AE%E0%A6%BE%E0%A6%B0-%E0%A7%A8%E0%A7%A7-%E0%A7%A6%E0%A7%AF-%E0%A7%A8%E0%A7%A6%E0%A7%A8%E0%A7%A8"
        ],
        "type": "mcq",
        "options": [
          "As a linking verb",
          "As an intransitive verb",
          "As a transitive verb",
          "As a modal verb"
        ],
        "answer": 1
      },
      {
        "id": "M028",
        "topic": "english",
        "prompt": "The quality of the reports ___ improved.",
        "sources": [],
        "type": "mcq",
        "options": [
          "are",
          "has",
          "were",
          "have"
        ],
        "answer": 1
      },
      {
        "id": "M029",
        "topic": "english",
        "prompt": "Neither of the two answers ___ correct in standard formal English.",
        "sources": [],
        "type": "mcq",
        "options": [
          "is",
          "be",
          "are",
          "were"
        ],
        "answer": 0
      },
      {
        "id": "M030",
        "topic": "english",
        "prompt": "Choose the correct sentence.",
        "sources": [],
        "type": "mcq",
        "options": [
          "The equipment is new.",
          "The equipment are new.",
          "The equipments are new.",
          "An equipment is new."
        ],
        "answer": 0
      },
      {
        "id": "M031",
        "topic": "english",
        "prompt": "If I had received the message, I ___ earlier.",
        "sources": [],
        "type": "mcq",
        "options": [
          "arrived",
          "would arrive",
          "will arrive",
          "would have arrived"
        ],
        "answer": 3
      },
      {
        "id": "M032",
        "topic": "english",
        "prompt": "Choose the passive form of “They will publish the list tomorrow.”",
        "sources": [],
        "type": "mcq",
        "options": [
          "The list is published tomorrow.",
          "The list will publish tomorrow.",
          "The list was published tomorrow.",
          "The list will be published tomorrow."
        ],
        "answer": 3
      },
      {
        "id": "M033",
        "topic": "english",
        "prompt": "Choose the indirect form of “She said, ‘I am ready.’”",
        "sources": [],
        "type": "mcq",
        "options": [
          "She told that she is ready.",
          "She said that she was ready.",
          "She said that I am ready.",
          "She said to be ready."
        ],
        "answer": 1
      },
      {
        "id": "M034",
        "topic": "english",
        "prompt": "The manager made him ___ the report.",
        "sources": [],
        "type": "mcq",
        "options": [
          "rewrite",
          "to rewrite",
          "rewriting",
          "rewritten"
        ],
        "answer": 0
      },
      {
        "id": "M035",
        "topic": "english",
        "prompt": "It took ___ hour to complete the test.",
        "sources": [],
        "type": "mcq",
        "options": [
          "many",
          "an",
          "no article",
          "a"
        ],
        "answer": 1
      },
      {
        "id": "M036",
        "topic": "english",
        "prompt": "Choose the correct spelling.",
        "sources": [],
        "type": "mcq",
        "options": [
          "Acommodation",
          "Accomodation",
          "Accommodation",
          "Accommmodation"
        ],
        "answer": 2
      },
      {
        "id": "M037",
        "topic": "english",
        "prompt": "Which word is closest in meaning to “prudent”?",
        "sources": [],
        "type": "mcq",
        "options": [
          "Judicious",
          "Reckless",
          "Indifferent",
          "Hasty"
        ],
        "answer": 0
      },
      {
        "id": "M038",
        "topic": "english",
        "prompt": "Which word is opposite in meaning to “scarce”?",
        "sources": [],
        "type": "mcq",
        "options": [
          "Insufficient",
          "Limited",
          "Abundant",
          "Rare"
        ],
        "answer": 2
      },
      {
        "id": "M039",
        "topic": "english",
        "prompt": "What does “by leaps and bounds” mean?",
        "sources": [],
        "type": "mcq",
        "options": [
          "Very rapidly",
          "Very reluctantly",
          "At equal intervals",
          "By accident"
        ],
        "answer": 0
      },
      {
        "id": "M040",
        "topic": "english",
        "prompt": "Choose the sentence with the correct comparison.",
        "sources": [],
        "type": "mcq",
        "options": [
          "This report is clearer than the draft.",
          "This report is clearer from the draft.",
          "This report is more clearer than the draft.",
          "This report is as clearer as the draft."
        ],
        "answer": 0
      },
      {
        "id": "M041",
        "topic": "gk",
        "prompt": "বাংলাদেশের সংবিধান কার্যকর হয় কোন তারিখে?",
        "sources": [],
        "type": "mcq",
        "options": [
          "২৬ মার্চ ১৯৭১",
          "১০ জানুয়ারি ১৯৭২",
          "১৬ ডিসেম্বর ১৯৭২",
          "৪ নভেম্বর ১৯৭২"
        ],
        "answer": 2
      },
      {
        "id": "M042",
        "topic": "gk",
        "prompt": "বাংলাদেশের সংবিধানের রাষ্ট্র পরিচালনার মূলনীতি কোন অনুচ্ছেদে উল্লেখ আছে?",
        "sources": [],
        "type": "mcq",
        "options": [
          "১১",
          "২৭",
          "৮",
          "৭"
        ],
        "answer": 2
      },
      {
        "id": "M043",
        "topic": "gk",
        "prompt": "মুজিবনগরে অস্থায়ী সরকার শপথ নেয় কবে?",
        "sources": [],
        "type": "mcq",
        "options": [
          "১৬ ডিসেম্বর ১৯৭১",
          "১৭ এপ্রিল ১৯৭১",
          "৭ মার্চ ১৯৭১",
          "১০ এপ্রিল ১৯৭১"
        ],
        "answer": 1
      },
      {
        "id": "M044",
        "topic": "gk",
        "prompt": "বাংলাদেশের উপর দিয়ে কোন অক্ষরেখাটি গেছে?",
        "sources": [],
        "type": "mcq",
        "options": [
          "সুমেরুবৃত্ত",
          "কর্কটক্রান্তি",
          "মকরক্রান্তি",
          "বিষুবরেখা"
        ],
        "answer": 1
      },
      {
        "id": "M045",
        "topic": "gk",
        "prompt": "বাংলাদেশের প্রবালসমৃদ্ধ দ্বীপ হিসেবে পরিচিত কোনটি?",
        "sources": [],
        "type": "mcq",
        "options": [
          "হাতিয়া",
          "মহেশখালী",
          "সেন্ট মার্টিন",
          "সন্দ্বীপ"
        ],
        "answer": 2
      },
      {
        "id": "M046",
        "topic": "gk",
        "prompt": "পদ্মা ও যমুনা নদীর মিলনস্থল কোন এলাকার কাছে?",
        "sources": [],
        "type": "mcq",
        "options": [
          "সিরাজগঞ্জ শহর",
          "গোয়ালন্দ",
          "ভৈরব",
          "কাপ্তাই"
        ],
        "answer": 1
      },
      {
        "id": "M047",
        "topic": "gk",
        "prompt": "বাংলাদেশের প্রথম যোগাযোগ উপগ্রহ মূলত কী কাজে ব্যবহৃত হয়?",
        "sources": [],
        "type": "mcq",
        "options": [
          "যোগাযোগ ও সম্প্রচার",
          "বনাঞ্চলের ছবি তোলা",
          "GPS অবস্থান নির্ণয়",
          "ভূকম্পন পর্যবেক্ষণ"
        ],
        "answer": 0
      },
      {
        "id": "M048",
        "topic": "gk",
        "prompt": "BRRI সংক্ষিপ্ত রূপটি কোন প্রতিষ্ঠানের?",
        "sources": [],
        "type": "mcq",
        "options": [
          "বাংলাদেশ কৃষি গবেষণা কাউন্সিল",
          "বাংলাদেশ পাট গবেষণা ইনস্টিটিউট",
          "বাংলাদেশ পরমাণু কৃষি গবেষণা ইনস্টিটিউট",
          "বাংলাদেশ ধান গবেষণা ইনস্টিটিউট"
        ],
        "answer": 3
      },
      {
        "id": "M049",
        "topic": "gk",
        "prompt": "সমুদ্রসম্পদের টেকসই ব্যবহার কোন ধারণার ভিত্তি?",
        "sources": [],
        "type": "mcq",
        "options": [
          "আচরণগত অর্থনীতি",
          "মুদ্রানীতি",
          "কৃষি অর্থনীতি",
          "সুনীল অর্থনীতি"
        ],
        "answer": 3
      },
      {
        "id": "M050",
        "topic": "gk",
        "prompt": "UNICEF-এর সদর দপ্তর কোন শহরে?",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-assistant-programmer-exam-29-10-2026"
        ],
        "type": "mcq",
        "options": [
          "নাইরোবি",
          "জেনেভা",
          "নিউইয়র্ক",
          "ভিয়েনা"
        ],
        "answer": 2
      },
      {
        "id": "M051",
        "topic": "gk",
        "prompt": "জাতিসংঘ সনদ কার্যকর হওয়ার দিন কোনটি?",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-assistant-programmer-exam-29-10-2026"
        ],
        "type": "mcq",
        "options": [
          "২৬ জুন ১৯৪৫",
          "২৪ অক্টোবর ১৯৪৫",
          "১০ ডিসেম্বর ১৯৪৮",
          "১ জানুয়ারি ১৯৪২"
        ],
        "answer": 1
      },
      {
        "id": "M052",
        "topic": "gk",
        "prompt": "কূটনীতিতে কোনো বিদেশি প্রতিনিধিকে অগ্রহণযোগ্য ঘোষণা করতে কোন শব্দবন্ধ ব্যবহৃত হয়?",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-assistant-programmer-exam-29-10-2026"
        ],
        "type": "mcq",
        "options": [
          "Persona non grata",
          "Status quo",
          "De facto",
          "Bona fide"
        ],
        "answer": 0
      },
      {
        "id": "M053",
        "topic": "gk",
        "prompt": "কিয়োটো প্রটোকলে কোন সমস্যা মোকাবেলার জন্য নিঃসরণ কমানোর কথা বলা হয়েছে?",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-assistant-programmer-exam-29-10-2026"
        ],
        "type": "mcq",
        "options": [
          "জলবায়ু পরিবর্তন",
          "মরুকরণ",
          "সামুদ্রিক প্লাস্টিক",
          "শব্দদূষণ"
        ],
        "answer": 0
      },
      {
        "id": "M054",
        "topic": "gk",
        "prompt": "আয়তনে দক্ষিণ আমেরিকার সবচেয়ে বড় দেশ কোনটি?",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-assistant-programmer-exam-29-10-2026"
        ],
        "type": "mcq",
        "options": [
          "ব্রাজিল",
          "আর্জেন্টিনা",
          "কলম্বিয়া",
          "পেরু"
        ],
        "answer": 0
      },
      {
        "id": "M055",
        "topic": "gk",
        "prompt": "হরমুজ প্রণালি পারস্য উপসাগরকে কিসের সঙ্গে যুক্ত করেছে?",
        "sources": [],
        "type": "mcq",
        "options": [
          "এডেন উপসাগর",
          "লাল সাগর",
          "কাস্পিয়ান সাগর",
          "ওমান উপসাগর"
        ],
        "answer": 3
      },
      {
        "id": "M056",
        "topic": "gk",
        "prompt": "জাতিসংঘ নিরাপত্তা পরিষদের স্থায়ী সদস্য কতটি?",
        "sources": [],
        "type": "mcq",
        "options": [
          "১৫",
          "১০",
          "৫",
          "৪"
        ],
        "answer": 2
      },
      {
        "id": "M057",
        "topic": "gk",
        "prompt": "টেকসই উন্নয়ন অভীষ্ট (SDG) কয়টি?",
        "sources": [],
        "type": "mcq",
        "options": [
          "২১",
          "৮",
          "১৫",
          "১৭"
        ],
        "answer": 3
      },
      {
        "id": "M058",
        "topic": "gk",
        "prompt": "আলোকবর্ষ কী পরিমাপ করে?",
        "sources": [],
        "type": "mcq",
        "options": [
          "শক্তি",
          "আলোর তীব্রতা",
          "সময়",
          "দূরত্ব"
        ],
        "answer": 3
      },
      {
        "id": "M059",
        "topic": "gk",
        "prompt": "কোন গ্যাসের অতীত ব্যবহার ওজোন স্তর ক্ষয়ের সঙ্গে সরাসরি সম্পর্কিত?",
        "sources": [],
        "type": "mcq",
        "options": [
          "নিয়ন",
          "ক্লোরোফ্লুরোকার্বন (CFC)",
          "হিলিয়াম",
          "অক্সিজেন"
        ],
        "answer": 1
      },
      {
        "id": "M060",
        "topic": "gk",
        "prompt": "মঙ্গলের লালচে রঙের প্রধান কারণ কী?",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-assistant-programmer-exam-29-10-2026"
        ],
        "type": "mcq",
        "options": [
          "লোহার অক্সাইডসমৃদ্ধ ধূলি",
          "পানির বাষ্প",
          "বায়ুমণ্ডলের নাইট্রোজেন",
          "পৃষ্ঠের জমাট মিথেন"
        ],
        "answer": 0
      },
      {
        "id": "M061",
        "topic": "programming",
        "prompt": "C-তে `x = 7`-এ `=` কী কাজ করে?",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-assistant-programmer-exam-29-10-2026"
        ],
        "type": "mcq",
        "options": [
          "সমতা পরীক্ষা করে",
          "ঠিকানা বের করে",
          "ভাগশেষ বের করে",
          "মান নির্ধারণ করে"
        ],
        "answer": 3
      },
      {
        "id": "M062",
        "topic": "programming",
        "prompt": "লুপের শর্ত প্রথমবারই মিথ্যা হলেও কোন C লুপের body একবার চলে?",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-assistant-programmer-exam-29-10-2026"
        ],
        "type": "mcq",
        "options": [
          "while",
          "for",
          "do-while",
          "কোনোটিই চলে না"
        ],
        "answer": 2
      },
      {
        "id": "M063",
        "topic": "programming",
        "prompt": "C-তে `7 / 2`-এর মান কত, যখন দুটি operand-ই `int`?",
        "sources": [],
        "type": "mcq",
        "options": [
          "4",
          "3.5",
          "3",
          "1"
        ],
        "answer": 2
      },
      {
        "id": "M064",
        "topic": "programming",
        "prompt": "Python-এ `list(range(2, 8, 2))` কী দেয়?",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-assistant-programmer-exam-29-10-2026"
        ],
        "type": "mcq",
        "options": [
          "[2, 4, 6, 8]",
          "[0, 2, 4, 6]",
          "[2, 3, 4, 5, 6, 7]",
          "[2, 4, 6]"
        ],
        "answer": 3
      },
      {
        "id": "M065",
        "topic": "programming",
        "prompt": "`int n = 6; int *p = &n;`-এ `*p` পড়লে কী পাওয়া যায়?",
        "sources": [],
        "type": "mcq",
        "options": [
          "6",
          "0",
          "p-এর ঠিকানা",
          "n-এর ঠিকানা"
        ],
        "answer": 0
      },
      {
        "id": "M066",
        "topic": "programming",
        "prompt": "ASCII-তে ছোট হাতের `a`-এর মান ৯৭ হলে `d`-এর মান কত?",
        "sources": [
          "https://bitboxbd.com/wp-content/uploads/2021/10/bitBox-BPSC-IT-Question-Bank-Solution.pdf#page=13"
        ],
        "type": "mcq",
        "options": [
          "101",
          "100",
          "99",
          "68"
        ],
        "answer": 1
      },
      {
        "id": "M067",
        "topic": "programming",
        "prompt": "C-তে `strlen(\"code\")` কত দেয়?",
        "sources": [],
        "type": "mcq",
        "options": [
          "3",
          "4",
          "0",
          "5"
        ],
        "answer": 1
      },
      {
        "id": "M068",
        "topic": "programming",
        "prompt": "একটি recursive function-এ যে শর্তে আর নিজেকে call করে না, তাকে কী বলে?",
        "sources": [],
        "type": "mcq",
        "options": [
          "Type cast",
          "Return type",
          "Loop invariant",
          "Base case"
        ],
        "answer": 3
      },
      {
        "id": "M069",
        "topic": "programming",
        "prompt": "একই নামের method-এ ভিন্ন parameter list ব্যবহারের নাম কী?",
        "sources": [],
        "type": "mcq",
        "options": [
          "Encapsulation",
          "Overloading",
          "Overriding",
          "Serialization"
        ],
        "answer": 1
      },
      {
        "id": "M070",
        "topic": "programming",
        "prompt": "C++-এ object তৈরি হলে class-এর কোন বিশেষ member-এর কোনো return type থাকে না?",
        "sources": [
          "https://examinerpro.com/all-job-question/%E0%A6%AC%E0%A6%BE%E0%A6%82%E0%A6%B2%E0%A6%BE%E0%A6%A6%E0%A7%87%E0%A6%B6-%E0%A6%B8%E0%A6%B0%E0%A6%95%E0%A6%BE%E0%A6%B0%E0%A6%BF-%E0%A6%95%E0%A6%B0%E0%A7%8D%E0%A6%AE-%E0%A6%95%E0%A6%AE%E0%A6%BF%E0%A6%B6%E0%A6%A8-%E0%A6%B8%E0%A6%B9%E0%A6%95%E0%A6%BE%E0%A6%B0%E0%A7%80-%E0%A6%AA%E0%A7%8D%E0%A6%B0%E0%A7%8B%E0%A6%97%E0%A7%8D%E0%A6%B0%E0%A6%BE%E0%A6%AE%E0%A6%BE%E0%A6%B0-%E0%A7%A8%E0%A7%A7-%E0%A7%A6%E0%A7%AF-%E0%A7%A8%E0%A7%A6%E0%A7%A8%E0%A7%A8"
        ],
        "type": "mcq",
        "options": [
          "Friend function returning int",
          "Virtual getter",
          "Constructor",
          "Static data member"
        ],
        "answer": 2
      },
      {
        "id": "M071",
        "topic": "programming",
        "prompt": "কম্পাইলারের কোন ধাপ source text থেকে token বা অর্থবহ একক বের করে?",
        "sources": [],
        "type": "mcq",
        "options": [
          "Lexical analysis",
          "Code generation",
          "Syntax analysis",
          "Linking"
        ],
        "answer": 0
      },
      {
        "id": "M072",
        "topic": "algorithms",
        "prompt": "Stack-এ `push(4)`, `push(9)`, `pop()` করলে কত ফেরত আসে?",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-assistant-programmer-exam-29-10-2026"
        ],
        "type": "mcq",
        "options": [
          "4",
          "13",
          "9",
          "0"
        ],
        "answer": 2
      },
      {
        "id": "M073",
        "topic": "algorithms",
        "prompt": "Queue-তে ৪, ৯, ১২ যোগ করে একবার dequeue করলে কোন মানটি বের হয়?",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-assistant-programmer-exam-29-10-2026"
        ],
        "type": "mcq",
        "options": [
          "25",
          "12",
          "4",
          "9"
        ],
        "answer": 2
      },
      {
        "id": "M074",
        "topic": "algorithms",
        "prompt": "Max-heap-এ সর্বোচ্চ মানটি কোন অবস্থানে থাকে?",
        "sources": [
          "https://bitboxbd.com/wp-content/uploads/2021/10/bitBox-BPSC-IT-Question-Bank-Solution.pdf#page=13"
        ],
        "type": "mcq",
        "options": [
          "শেষ leaf",
          "Root",
          "বাঁ দিকের leaf-এ সবসময়",
          "মাঝের level-এ সবসময়"
        ],
        "answer": 1
      },
      {
        "id": "M075",
        "topic": "algorithms",
        "prompt": "সাজানো array-তে binary search-এর worst-case সময় কত?",
        "sources": [],
        "type": "mcq",
        "options": [
          "O(n²)",
          "O(n)",
          "O(log n)",
          "O(n log n)"
        ],
        "answer": 2
      },
      {
        "id": "M076",
        "topic": "algorithms",
        "prompt": "সাধারণ array-ভিত্তিক merge sort-এর worst-case সময় কত?",
        "sources": [],
        "type": "mcq",
        "options": [
          "O(n)",
          "O(n²)",
          "O(log n)",
          "O(n log n)"
        ],
        "answer": 3
      },
      {
        "id": "M077",
        "topic": "algorithms",
        "prompt": "ওজনহীন graph-এ সবচেয়ে কম edge-এর পথ খুঁজতে কোনটি ব্যবহার করা যায়?",
        "sources": [],
        "type": "mcq",
        "options": [
          "DFS-এর প্রথম পাওয়া পথ",
          "Heap sort",
          "Binary search",
          "BFS"
        ],
        "answer": 3
      },
      {
        "id": "M078",
        "topic": "algorithms",
        "prompt": "কোন সংখ্যাটি সামনে ও পেছনে একইভাবে পড়া যায়?",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-assistant-programmer-exam-29-10-2026"
        ],
        "type": "mcq",
        "options": [
          "53215",
          "52235",
          "52325",
          "52135"
        ],
        "answer": 2
      },
      {
        "id": "M079",
        "topic": "database",
        "prompt": "কোনটি relational database management system (RDBMS)?",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-assistant-programmer-exam-29-10-2026"
        ],
        "type": "mcq",
        "options": [
          "PostgreSQL",
          "Git",
          "Redis",
          "Apache HTTP Server"
        ],
        "answer": 0
      },
      {
        "id": "M080",
        "topic": "database",
        "prompt": "একটি টেবিলের প্রতি রেকর্ডকে এককভাবে শনাক্ত করার জন্য নির্বাচিত key কোনটি?",
        "sources": [],
        "type": "mcq",
        "options": [
          "Foreign key",
          "Search term",
          "Sort key",
          "Primary key"
        ],
        "answer": 3
      },
      {
        "id": "M081",
        "topic": "database",
        "prompt": "অর্ডারের `CustomerID` দিয়ে Customer টেবিলের `CustomerID`-কে উল্লেখ করা হলে অর্ডার টেবিলে এটি কী?",
        "sources": [],
        "type": "mcq",
        "options": [
          "Stored procedure",
          "View",
          "Foreign key",
          "Default value"
        ],
        "answer": 2
      },
      {
        "id": "M082",
        "topic": "database",
        "prompt": "`GROUP BY` করার পর দলভিত্তিক `COUNT(*) > 2` শর্ত কোথায় লিখবেন?",
        "sources": [],
        "type": "mcq",
        "options": [
          "HAVING",
          "ORDER BY",
          "DISTINCT",
          "WHERE"
        ],
        "answer": 0
      },
      {
        "id": "M083",
        "topic": "database",
        "prompt": "ACID-এ committed পরিবর্তন সিস্টেম বন্ধ হলেও টিকে থাকার ধর্ম কোনটি?",
        "sources": [],
        "type": "mcq",
        "options": [
          "Atomicity",
          "Isolation",
          "Consistency",
          "Durability"
        ],
        "answer": 3
      },
      {
        "id": "M084",
        "topic": "database",
        "prompt": "কোন JOIN-এ বাঁ টেবিলের সব row থাকে, ডান টেবিলে মিল না থাকলেও?",
        "sources": [],
        "type": "mcq",
        "options": [
          "INNER JOIN",
          "CROSS JOIN",
          "LEFT JOIN",
          "RIGHT JOIN"
        ],
        "answer": 2
      },
      {
        "id": "M085",
        "topic": "networking",
        "prompt": "IPv6 ঠিকানায় মোট কয় বিট?",
        "sources": [
          "https://bitboxbd.com/wp-content/uploads/2021/10/bitBox-BPSC-IT-Question-Bank-Solution.pdf#page=13"
        ],
        "type": "mcq",
        "options": [
          "64",
          "128",
          "48",
          "32"
        ],
        "answer": 1
      },
      {
        "id": "M086",
        "topic": "networking",
        "prompt": "একটি সাধারণ IPv4 `/26` subnet-এ network ও broadcast বাদে কয়টি host ঠিকানা থাকে?",
        "sources": [],
        "type": "mcq",
        "options": [
          "126",
          "62",
          "30",
          "64"
        ],
        "answer": 1
      },
      {
        "id": "M087",
        "topic": "networking",
        "prompt": "ই-মেইল পাঠানো বা mail server-এর মধ্যে বার্তা স্থানান্তরের protocol কোনটি?",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-assistant-programmer-dept-of-ict-exam-2020"
        ],
        "type": "mcq",
        "options": [
          "SMTP",
          "ARP",
          "POP3",
          "IMAP"
        ],
        "answer": 0
      },
      {
        "id": "M088",
        "topic": "networking",
        "prompt": "URL-এর পূর্ণরূপ কোনটি?",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-assistant-programmer-exam-29-10-2026"
        ],
        "type": "mcq",
        "options": [
          "Universal Resource Log",
          "Unified Record Locator",
          "Uniform Routing Link",
          "Uniform Resource Locator"
        ],
        "answer": 3
      },
      {
        "id": "M089",
        "topic": "networking",
        "prompt": "DNS resolver সাধারণত একটি domain name-এর জন্য কোন রেকর্ড দিয়ে IPv4 ঠিকানা পায়?",
        "sources": [],
        "type": "mcq",
        "options": [
          "TXT",
          "MX",
          "AAAA",
          "A"
        ],
        "answer": 3
      },
      {
        "id": "M090",
        "topic": "networking",
        "prompt": "ওয়েব অনুরোধে TLS দিয়ে সংযোগ সুরক্ষিত থাকলে কোন scheme ব্যবহার হয়?",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-assistant-programmer-exam-29-10-2026"
        ],
        "type": "mcq",
        "options": [
          "http",
          "https",
          "file",
          "mailto"
        ],
        "answer": 1
      },
      {
        "id": "M091",
        "topic": "networking",
        "prompt": "অফিসের অ্যাপে কর্মীর কাজের জন্য যতটুকু দরকার, ঠিক ততটুকু অনুমতি দেওয়াকে কী বলে?",
        "sources": [],
        "type": "mcq",
        "options": [
          "Load balancing",
          "Least privilege",
          "Single sign-on",
          "Caching"
        ],
        "answer": 1
      },
      {
        "id": "M092",
        "topic": "systems",
        "prompt": "নিচের কোনটি Linux kernel-ভিত্তিক মুক্ত উৎসের অপারেটিং সিস্টেম?",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-assistant-programmer-exam-29-10-2026"
        ],
        "type": "mcq",
        "options": [
          "Ubuntu",
          "macOS",
          "iOS",
          "Windows 11"
        ],
        "answer": 0
      },
      {
        "id": "M093",
        "topic": "systems",
        "prompt": "CPU যে পরের instruction আনবে, তার ঠিকানা সাধারণত কোন register-এ থাকে?",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-assistant-programmer-dept-of-ict-exam-2020"
        ],
        "type": "mcq",
        "options": [
          "Status register",
          "Accumulator",
          "Stack pointer",
          "Program counter"
        ],
        "answer": 3
      },
      {
        "id": "M094",
        "topic": "systems",
        "prompt": "বিদ্যুৎ বন্ধ হলে সাধারণত কোন ধরনের মেমরির তথ্য হারায়?",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-assistant-programmer-dept-of-ict-exam-2020"
        ],
        "type": "mcq",
        "options": [
          "Flash",
          "DRAM",
          "EEPROM",
          "ROM"
        ],
        "answer": 1
      },
      {
        "id": "M095",
        "topic": "systems",
        "prompt": "CPU-র ভেতরে instruction চালানোর জন্য অল্প পরিমাণ data সরাসরি ধরে রাখে কোনটি?",
        "sources": [
          "https://examinerpro.com/all-job-question/%E0%A6%AC%E0%A6%BE%E0%A6%82%E0%A6%B2%E0%A6%BE%E0%A6%A6%E0%A7%87%E0%A6%B6-%E0%A6%B8%E0%A6%B0%E0%A6%95%E0%A6%BE%E0%A6%B0%E0%A6%BF-%E0%A6%95%E0%A6%B0%E0%A7%8D%E0%A6%AE-%E0%A6%95%E0%A6%AE%E0%A6%BF%E0%A6%B6%E0%A6%A8-%E0%A6%B8%E0%A6%B9%E0%A6%95%E0%A6%BE%E0%A6%B0%E0%A7%80-%E0%A6%AA%E0%A7%8D%E0%A6%B0%E0%A7%8B%E0%A6%97%E0%A7%8D%E0%A6%B0%E0%A6%BE%E0%A6%AE%E0%A6%BE%E0%A6%B0-%E0%A7%A8%E0%A7%A7-%E0%A7%A6%E0%A7%AF-%E0%A7%A8%E0%A7%A6%E0%A7%A8%E0%A7%A8"
        ],
        "type": "mcq",
        "options": [
          "Register",
          "Main memory",
          "SSD",
          "Optical disc"
        ],
        "answer": 0
      },
      {
        "id": "M096",
        "topic": "systems",
        "prompt": "দুটি input ভিন্ন হলে ১ দেয় কোন logic gate?",
        "sources": [],
        "type": "mcq",
        "options": [
          "NOR",
          "XNOR",
          "AND",
          "XOR"
        ],
        "answer": 3
      },
      {
        "id": "M097",
        "topic": "systems",
        "prompt": "AC থেকে DC তৈরির প্রথম ধাপে কোন circuit ব্যবহার হয়?",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-assistant-programmer-exam-29-10-2026"
        ],
        "type": "mcq",
        "options": [
          "Modulator",
          "Oscillator",
          "Rectifier",
          "Inverter"
        ],
        "answer": 2
      },
      {
        "id": "M098",
        "topic": "software",
        "prompt": "Git-এ staged পরিবর্তনের একটি snapshot রাখতে কোন command ব্যবহৃত হয়?",
        "sources": [],
        "type": "mcq",
        "options": [
          "git commit",
          "git status",
          "git diff",
          "git fetch"
        ],
        "answer": 0
      },
      {
        "id": "M099",
        "topic": "software",
        "prompt": "সফটওয়্যারের একটি পৃথক function ছোট পরিসরে যাচাই করার পরীক্ষাকে কী বলে?",
        "sources": [],
        "type": "mcq",
        "options": [
          "Load test",
          "Unit test",
          "End-to-end test",
          "Acceptance test"
        ],
        "answer": 1
      },
      {
        "id": "M100",
        "topic": "software",
        "prompt": "আগে থেকে label না দেওয়া data-কে মিল অনুযায়ী দলে ভাগ করার পদ্ধতি কোনটি?",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-assistant-programmer-exam-29-10-2026"
        ],
        "type": "mcq",
        "options": [
          "Linear regression",
          "Naive Bayes classification",
          "Logistic regression",
          "K-means clustering"
        ],
        "answer": 3
      },
      {
        "id": "W01",
        "topic": "bangla",
        "prompt": "‘প্রযুক্তিনির্ভর প্রজন্মের সুযোগ ও দায়িত্ব’ বিষয়ে ২৫০–৩০০ শব্দের প্রবন্ধ লিখুন। শিক্ষা, তথ্য যাচাই ও ব্যক্তিগত তথ্য সুরক্ষার উদাহরণ দিন।",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-assistant-programmer-exam-19-07-2026-ministry-of-home-affairs"
        ],
        "type": "written"
      },
      {
        "id": "W02",
        "topic": "bangla",
        "prompt": "নিচের অনুচ্ছেদের সারাংশ লিখুন।\n\n> একটি গ্রামের পাঠাগারে বইয়ের পাশাপাশি ইন্টারনেট ব্যবহারের সুযোগ চালু হলো। শিক্ষার্থীরা পড়াশোনার তথ্য পেল, কৃষকেরা বাজারদর ও আবহাওয়ার খবর জানতে পারলেন। তবে সবাই একই দক্ষতা নিয়ে আসেননি। তাই স্বেচ্ছাসেবকেরা তথ্য খোঁজা, উৎস মিলিয়ে দেখা ও ব্যক্তিগত তথ্য গোপন রাখার ছোট প্রশিক্ষণ দিলেন। তাতেই পাঠাগারটি গ্রামের মানুষের শেখার জায়গা হয়ে উঠল।",
        "sources": [],
        "type": "written"
      },
      {
        "id": "W03",
        "topic": "bangla",
        "prompt": "ছোট বোনকে আত্মনির্ভরশীল হওয়ার জন্য শিক্ষা, দক্ষতা ও আর্থিক পরিকল্পনার গুরুত্ব বোঝাতে একটি ব্যক্তিগত চিঠি লিখুন।",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-assistant-programmer-exam-19-07-2026-ministry-of-home-affairs"
        ],
        "type": "written"
      },
      {
        "id": "W04",
        "topic": "bangla",
        "prompt": "বাংলায় অনুবাদ করুন। “A public service becomes more useful when citizens can understand how to apply, track the progress of an application, and ask for help when something goes wrong.”",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-assistant-programmer-exam-19-07-2026-ministry-of-home-affairs"
        ],
        "type": "written"
      },
      {
        "id": "W05",
        "topic": "bangla",
        "prompt": "ধাতু কী? উপসর্গ ও প্রত্যয় দিয়ে শব্দ গঠনের একটি করে উদাহরণ দিন। ‘স্বায়ত্বশাসন’ ও ‘উজ্জল’-এর শুদ্ধ বানান লিখুন।",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-assistant-programmer-exam-19-07-2026-ministry-of-home-affairs"
        ],
        "type": "written"
      },
      {
        "id": "W06",
        "topic": "bangla",
        "prompt": "‘গড্ডলিকা প্রবাহ’ ও ‘আকাশকুসুম’-এর অর্থ লিখে পৃথক দুটি বাক্য রচনা করুন। ‘যিনি উপকারীর উপকার স্বীকার করেন’ এক কথায় প্রকাশ করুন।",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-assistant-programmer-exam-19-07-2026-ministry-of-home-affairs"
        ],
        "type": "written"
      },
      {
        "id": "W07",
        "topic": "bangla",
        "prompt": "আপনার এলাকার পাঠাগারে ইন্টারনেট সংযোগ চালুর আবেদন জানিয়ে উপজেলা নির্বাহী কর্মকর্তাকে একটি পত্র লিখুন।",
        "sources": [],
        "type": "written"
      },
      {
        "id": "W08",
        "topic": "bangla",
        "prompt": "‘ডিজিটাল সেবা সহজ হলেই তা সবার কাছে পৌঁছায়’ কথাটির ভাবসম্প্রসারণ করুন। দৃষ্টিপ্রতিবন্ধী ব্যবহারকারী এবং দুর্বল ইন্টারনেট সংযোগের উদাহরণ দিন।",
        "sources": [],
        "type": "written"
      },
      {
        "id": "W09",
        "topic": "english",
        "prompt": "Write a 200–250 word essay on responsible participation in social media. Discuss verification, privacy and respectful disagreement.",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-assistant-programmer-exam-19-07-2026-ministry-of-home-affairs"
        ],
        "type": "written"
      },
      {
        "id": "W10",
        "topic": "english",
        "prompt": "Write a letter to a newspaper editor about delays in delivering a public service. Describe the problem and suggest two steps that could make progress visible to applicants.",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-assistant-programmer-exam-19-07-2026-ministry-of-home-affairs"
        ],
        "type": "written"
      },
      {
        "id": "W11",
        "topic": "english",
        "prompt": "Read the passage and answer the questions below.\n\n> A district office moved its application form online. Many applicants saved a trip, but people without reliable internet still had difficulty. The office kept a help desk open and sent status updates by text message. After three months, it surveyed applicants to find out which steps still took the longest.\n\nWhat problem remained? How did the office respond? Why did it conduct a survey? Suggest a suitable title and justify it in one sentence.",
        "sources": [],
        "type": "written"
      },
      {
        "id": "W12",
        "topic": "english",
        "prompt": "Supply the appropriate forms of the verbs. (a) It is time the office (publish) the results. (b) By the time we reached the station, the train (leave). (c) If the server had restarted successfully, users (receive) the alert.",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-assistant-programmer-exam-19-07-2026-ministry-of-home-affairs"
        ],
        "type": "written"
      },
      {
        "id": "W13",
        "topic": "english",
        "prompt": "Transform these sentences as instructed. (a) The clerk checked every form. (Passive) (b) Although the network was slow, we submitted the report. (Simple) (c) Rina said, “I will send the file tomorrow.” (Indirect speech)",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-assistant-programmer-exam-19-07-2026-ministry-of-home-affairs"
        ],
        "type": "written"
      },
      {
        "id": "W14",
        "topic": "english",
        "prompt": "Translate into English. ‘অনলাইনে আবেদন জমা দেওয়ার পর একটি রসিদ পাওয়া যায়। রসিদে থাকা নম্বর দিয়ে আবেদনকারী তাঁর আবেদনের অবস্থা জানতে পারেন।’",
        "sources": [],
        "type": "written"
      },
      {
        "id": "W15",
        "topic": "english",
        "prompt": "Correct the sentences. (a) She is responsible of maintaining the records. (b) The informations were inaccurate. (c) Each of the applicants have a tracking number.",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-assistant-programmer-exam-19-07-2026-ministry-of-home-affairs"
        ],
        "type": "written"
      },
      {
        "id": "W16",
        "topic": "english",
        "prompt": "Write a short report on a two-hour outage of an online service. Use these facts. Service unavailable from 10 a.m. to noon, applications resumed after recovery, and the cause is still under investigation.",
        "sources": [],
        "type": "written"
      },
      {
        "id": "W17",
        "topic": "gk",
        "prompt": "বাংলাদেশের সংবিধানের ৮ অনুচ্ছেদের চারটি রাষ্ট্র পরিচালনার মূলনীতি উল্লেখ করুন। আইন প্রণয়নে এসব নীতির ভূমিকা কী?",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-assistant-programmer-exam-19-07-2026-ministry-of-home-affairs"
        ],
        "type": "written"
      },
      {
        "id": "W18",
        "topic": "gk",
        "prompt": "মুজিবনগর সরকার গঠন ও শপথের তারিখ লিখুন। মুক্তিযুদ্ধ সংগঠনে সরকারের দুটি ভূমিকা ব্যাখ্যা করুন।",
        "sources": [],
        "type": "written"
      },
      {
        "id": "W19",
        "topic": "gk",
        "prompt": "বাংলাদেশের সুনীল অর্থনীতির দুটি সম্ভাবনা এবং সামুদ্রিক পরিবেশ রক্ষায় দুটি করণীয় লিখুন।",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-assistant-programmer-exam-19-07-2026-ministry-of-home-affairs"
        ],
        "type": "written"
      },
      {
        "id": "W20",
        "topic": "gk",
        "prompt": "জাতিসংঘ নিরাপত্তা পরিষদের গঠন ও আন্তর্জাতিক শান্তি রক্ষায় এর দুটি দায়িত্ব ব্যাখ্যা করুন।",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-assistant-programmer-exam-19-07-2026-ministry-of-home-affairs"
        ],
        "type": "written"
      },
      {
        "id": "W21",
        "topic": "gk",
        "prompt": "হরমুজ প্রণালির অবস্থান এবং বিশ্ব জ্বালানি বাণিজ্যে এর গুরুত্ব ব্যাখ্যা করুন। সরবরাহে বিঘ্ন ঘটলে আমদানিকারক দেশের ওপর কী প্রভাব পড়তে পারে?",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-assistant-programmer-exam-19-07-2026-ministry-of-home-affairs"
        ],
        "type": "written"
      },
      {
        "id": "W22",
        "topic": "gk",
        "prompt": "FTA ও PTA-এর পূর্ণরূপ লিখুন। শুল্কছাড়ের পরিধি দিয়ে একটি উদাহরণসহ এদের পার্থক্য দেখান।",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-assistant-programmer-exam-19-07-2026-ministry-of-home-affairs"
        ],
        "type": "written"
      },
      {
        "id": "W23",
        "topic": "gk",
        "prompt": "আলোকবর্ষের সংজ্ঞা দিন। আলোর বেগ প্রায় ৩ লাখ কিমি/সেকেন্ড এবং বছর ৩৬৫.২৫ দিন ধরে এক আলোকবর্ষ কিলোমিটারে বের করুন।",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-assistant-programmer-exam-19-07-2026-ministry-of-home-affairs"
        ],
        "type": "written"
      },
      {
        "id": "W24",
        "topic": "gk",
        "prompt": "CFC কী? এর একটি ঐতিহাসিক ব্যবহার লিখুন এবং কীভাবে এটি সমতাপমণ্ডলের ওজোন ক্ষয়ে ভূমিকা রাখে তা ব্যাখ্যা করুন।",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-assistant-programmer-exam-19-07-2026-ministry-of-home-affairs"
        ],
        "type": "written"
      },
      {
        "id": "W25",
        "topic": "programming",
        "prompt": "C-তে দুটি চলকের মান বদলানোর জন্য একটি function লিখুন। প্রথমে সাধারণ parameter দিয়ে চেষ্টা করে caller-এর মান কী থাকে দেখান। পরে pointer দিয়ে caller-এর মান বদলান। ইনপুট ৪ ও ৯।",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-multiple-ministry-assistant-programmer-ict-exam-19-07-2023"
        ],
        "type": "written"
      },
      {
        "id": "W26",
        "topic": "programming",
        "prompt": "নিজের কাছেই আবার কল করে এমন function (recursion) ব্যবহার করে C-তে ০ থেকে ২০ পর্যন্ত একটি পূর্ণসংখ্যার factorial হিসাব করুন। ০ ও ৫ ইনপুটের ফল দেখান।",
        "sources": [
          "https://openpathsala.app/question-bank/department-of-agricultural-marketing-ministry-assistant-programmer-15-02-2022",
          "https://itjobs.arbsacademy.com/papers/bpsc-multiple-ministry-assistant-programmer-ict-exam-19-07-2023"
        ],
        "type": "written"
      },
      {
        "id": "W27",
        "topic": "programming",
        "prompt": "একটি object-oriented ভাষায় recursive function দিয়ে Fibonacci ধারার প্রথম সাতটি পদ মুদ্রণ করুন। পুনরাবৃত্ত গণনা কমাতে আগের ফল রাখার পদ্ধতি ব্যাখ্যা করুন।",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-assistant-programmer-exam-19-07-2026-ministry-of-home-affairs"
        ],
        "type": "written"
      },
      {
        "id": "W28",
        "topic": "programming",
        "prompt": "C-তে একটি বর্গাকার matrix-এর প্রধান কর্ণের উপাদানগুলোর যোগফল বের করার function লিখুন। উদাহরণ হিসেবে ৩×৩ matrix-এ সারি ধরে ১ থেকে ৯ বসান।",
        "sources": [
          "https://itjobs.arbsacademy.com/exams/bpsc-security-services-division-assistant-programmer-written-exam-13-12-2021"
        ],
        "type": "written"
      },
      {
        "id": "W29",
        "topic": "programming",
        "prompt": "C++-এ method overloading ও overriding-এর ছোট উদাহরণ দিন। একই base class দুবার উত্তরাধিকারসূত্রে এলে diamond problem কীভাবে হয় এবং virtual inheritance কীভাবে সমাধান করে তা বোঝান।",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-multiple-ministry-assistant-programmer-ict-exam-19-07-2023"
        ],
        "type": "written"
      },
      {
        "id": "W30",
        "topic": "programming",
        "prompt": "Compiler ও interpreter-এর কাজ তুলনা করুন। Token তৈরি থেকে target code তৈরি পর্যন্ত compiler-এর প্রধান ধাপগুলো ক্রমে লিখুন।",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-multiple-ministry-assistant-programmer-ict-exam-19-07-2023"
        ],
        "type": "written"
      },
      {
        "id": "W31",
        "topic": "algorithms",
        "prompt": "Bubble sort দিয়ে [13, 5, 10, 2, 7] ঊর্ধ্বক্রমে সাজান। প্রতিটি পূর্ণ pass-এর পর array লিখুন। Worst-case সময়ের জটিলতা উল্লেখ করুন।",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-assistant-programmer-exam-19-07-2026-ministry-of-home-affairs"
        ],
        "type": "written"
      },
      {
        "id": "W32",
        "topic": "algorithms",
        "prompt": "Merge sort-এর ছদ্মকোড লিখে [8, 3, 7, 4] সাজান। সাধারণ array implementation-এ merge sort ও heap sort-এর বাড়তি মেমরি এবং সমান মানের ক্রম সংরক্ষণের বৈশিষ্ট্য তুলনা করুন।",
        "sources": [
          "https://www.slideshare.net/slideshow/bpsc-previous-year-question-for-ap-ane-ame-ada-ae/250196993",
          "https://itjobs.arbsacademy.com/exams/bpsc-security-services-division-assistant-programmer-written-exam-13-12-2021"
        ],
        "type": "written"
      },
      {
        "id": "W33",
        "topic": "algorithms",
        "prompt": "A–B, A–C, B–D এবং C–D edge-সহ undirected graph-এর adjacency list ও adjacency matrix তৈরি করুন। প্রতিবেশী বর্ণানুক্রমে ধরে A থেকে স্তরে স্তরে খোঁজার পদ্ধতি (BFS) দেখান। Graph-টি bipartite কি না বলুন।",
        "sources": [
          "https://www.slideshare.net/slideshow/bpsc-previous-year-question-for-ap-ane-ame-ada-ae/250196993",
          "https://itjobs.arbsacademy.com/papers/bpsc-multiple-ministry-assistant-programmer-ict-exam-19-07-2023"
        ],
        "type": "written"
      },
      {
        "id": "W34",
        "topic": "algorithms",
        "prompt": "ব্যাগের ধারণক্ষমতা ১২ একক। A, B ও C পণ্যের (ওজন, মূল্য) যথাক্রমে (৪, ২৪), (৫, ২০), (৬, ১৮)। পণ্যের ভগ্নাংশ নেওয়া গেলে কোন ক্রমে কতটুকু নেবেন এবং সর্বোচ্চ মূল্য কত?",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-assistant-programmer-exam-19-07-2026-ministry-of-home-affairs"
        ],
        "type": "written"
      },
      {
        "id": "W35",
        "topic": "database",
        "prompt": "ধরা যাক সম্পর্কটি Enrollment(StudentID, CourseID, StudentName, CourseTitle, Grade)। যৌথ key (StudentID, CourseID)। StudentID দিয়ে StudentName এবং CourseID দিয়ে CourseTitle নির্ধারিত হয়। Grade-এর জন্য দুই ID-ই দরকার। শর্তগুলো ধরে টেবিলটি তৃতীয় স্বাভাবিক রূপে (3NF) ভাঙুন।",
        "sources": [
          "https://itjobs.arbsacademy.com/exams/bpsc-assistant-programmer-ict-written-test-2019"
        ],
        "type": "written"
      },
      {
        "id": "W36",
        "topic": "database",
        "prompt": "Department(DeptID, Name) ও Employee(EmpID, DeptID, Salary) আছে। SQL-এ (ক) কর্মীশূন্য বিভাগসহ প্রতিটি বিভাগের কর্মীসংখ্যা এবং (খ) অন্তত দুই কর্মী আছে এমন বিভাগের গড় বেতন দেখান। DeptID ও EmpID নিজ নিজ টেবিলের primary key।",
        "sources": [],
        "type": "written"
      },
      {
        "id": "W37",
        "topic": "database",
        "prompt": "এক হিসাব থেকে অন্য হিসাবে টাকা পাঠানোর উদাহরণে ACID-এর চারটি বৈশিষ্ট্য ব্যাখ্যা করুন। মাঝপথে লেনদেন ব্যর্থ হলে rollback কী করবে এবং backup থেকে পুনরুদ্ধারে roll-forward-এর ভূমিকা কী?",
        "sources": [
          "https://openpathsala.app/question-bank/department-of-agricultural-marketing-ministry-assistant-programmer-15-02-2022",
          "https://itjobs.arbsacademy.com/papers/bpsc-multiple-ministry-assistant-programmer-ict-exam-19-07-2023"
        ],
        "type": "written"
      },
      {
        "id": "W38",
        "topic": "networking",
        "prompt": "192.168.10.0/24-কে সমান চারটি subnet-এ ভাগ করুন। প্রতিটির network address, ব্যবহারযোগ্য host range ও broadcast address লিখুন।",
        "sources": [],
        "type": "written"
      },
      {
        "id": "W39",
        "topic": "networking",
        "prompt": "একই IPv4 লোকাল নেটওয়ার্কে প্রাপকের IP জানা থাকলে প্রেরক কীভাবে তার MAC address পায়? ARP-এর ধাপ এবং router-এর routing ও forwarding-এর পার্থক্য লিখুন।",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-multiple-ministry-assistant-programmer-ict-exam-19-07-2023"
        ],
        "type": "written"
      },
      {
        "id": "W40",
        "topic": "networking",
        "prompt": "১০ Mbps গতির ২০০ কিমি সংযোগে ১,৫০০ বাইটের packet পাঠানো হচ্ছে। মাধ্যমে সংকেতের বেগ ২ × ১০⁸ m/s। Transmission delay এবং propagation delay আলাদাভাবে নির্ণয় করুন।",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-assistant-programmer-exam-19-07-2026-ministry-of-home-affairs"
        ],
        "type": "written"
      },
      {
        "id": "W41",
        "topic": "networking",
        "prompt": "TCP সংযোগ স্থাপনের ধাপ দেখান। এরপর HTTP-কে কেন stateless বলা হয় এবং একটি সাইট কীভাবে cookie ও server-side session দিয়ে ব্যবহারকারীর অবস্থান মনে রাখতে পারে তা ব্যাখ্যা করুন।",
        "sources": [
          "https://www.slideshare.net/slideshow/bpsc-previous-year-question-for-ap-ane-ame-ada-ae/250196993",
          "https://itjobs.arbsacademy.com/exams/bpsc-security-services-division-assistant-programmer-written-exam-13-12-2021"
        ],
        "type": "written"
      },
      {
        "id": "W42",
        "topic": "networking",
        "prompt": "স্থির তথ্য দেখানো ওয়েবপেজ ও ডেটাবেজ থেকে তথ্য নিয়ে পেজ তৈরি করা ওয়েবসাইটের পার্থক্য একটি সরকারি সেবার উদাহরণে বোঝান। HTTPS সংযোগে TLS কী সুরক্ষা দেয়?",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-assistant-programmer-exam-19-07-2026-ministry-of-home-affairs"
        ],
        "type": "written"
      },
      {
        "id": "W43",
        "topic": "systems",
        "prompt": "P1, P2, P3 ও P4 একই সময়ে (০ ms) আসে। তাদের CPU burst time যথাক্রমে ৭, ২, ৪ ও ২ ms। FCFS এবং non-preemptive SJF-এর সময়রেখা (Gantt chart), প্রতিটির turnaround time এবং গড় waiting time বের করুন। সমান burst-এ তালিকায় প্রথমটি আগে নিন।",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-assistant-programmer-exam-19-07-2026-ministry-of-home-affairs"
        ],
        "type": "written"
      },
      {
        "id": "W44",
        "topic": "systems",
        "prompt": "Deadlock কী? চারটি প্রয়োজনীয় শর্ত উদাহরণসহ ব্যাখ্যা করুন। একই ধরনের তিনটি resource আছে, প্রতিটি process সর্বোচ্চ দুটি চায় এবং তিনটি process একসঙ্গে চলছে। deadlock কীভাবে সম্ভব এবং নিশ্চয়তার জন্য মোট কতটি resource লাগবে? ধরে নিন কাজ শেষ হলে সব resource ফেরত দেয়।",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-multiple-ministry-assistant-programmer-ict-exam-19-07-2023"
        ],
        "type": "written"
      },
      {
        "id": "W45",
        "topic": "systems",
        "prompt": "মেমরিকে সমান আকারের ভাগে ব্যবস্থাপনা করার পদ্ধতি (paging), page fault ও thrashing বোঝান। অতিরিক্ত page fault হলে একটি সম্ভাব্য প্রতিকার লিখুন।",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-multiple-ministry-assistant-programmer-ict-exam-19-07-2023"
        ],
        "type": "written"
      },
      {
        "id": "W46",
        "topic": "systems",
        "prompt": "SSD, GPU ও CPU cache-এর কাজ আলাদা করে লিখুন। ২.৫ GHz clock-এর এক cycle কত nanosecond? Microprocessor ও microcontroller-এর দুটি ব্যবহার উল্লেখ করুন।",
        "sources": [
          "https://openpathsala.app/question-bank/department-of-agricultural-marketing-ministry-assistant-programmer-15-02-2022",
          "https://itjobs.arbsacademy.com/papers/bpsc-assistant-programmer-exam-19-07-2026-ministry-of-home-affairs"
        ],
        "type": "written"
      },
      {
        "id": "W47",
        "topic": "systems",
        "prompt": "Karnaugh map (K-map), অর্থাৎ পাশাপাশি থাকা মানের ঘর দলবদ্ধ করে, F(A,B,C,D) = Σm(0, 2, 5, 7, 8, 10, 13, 15) সরল করুন। তালিকার সংখ্যাগুলো ABCD ইনপুটের দশমিক মান যেখানে F = 1। B ও D দিয়ে ফলটি কোন পরিচিত logic gate নির্দেশ করে?",
        "sources": [
          "https://itjobs.arbsacademy.com/papers/bpsc-multiple-ministry-assistant-programmer-ict-exam-19-07-2023"
        ],
        "type": "written"
      },
      {
        "id": "W48",
        "topic": "software",
        "prompt": "একটি অনলাইন আবেদন ব্যবস্থায় আবেদন জমা, রসিদ ও অবস্থা দেখার সুবিধা থাকবে। দুটি functional requirement, দুটি পরিমাপযোগ্য non-functional requirement ও তিনটি test case লিখুন। অন্তত একটি test case-এ ব্যর্থ অনুরোধের প্রত্যাশিত ফল লিখুন।",
        "sources": [],
        "type": "written"
      },
      {
        "id": "M101",
        "topic": "bangla",
        "prompt": "‘জনকল্যাণ’ শব্দের ব্যাসবাক্য কোনটি?",
        "sources": [],
        "explanation": "‘জনের’ পদে সম্বন্ধ বোঝাচ্ছে। ‘জনের কল্যাণ’ ষষ্ঠী তৎপুরুষের উদাহরণ।",
        "type": "mcq",
        "options": [
          "জনের কল্যাণ",
          "কল্যাণ যে জন",
          "জন ও কল্যাণ",
          "কল্যাণের জন"
        ],
        "answer": 0
      },
      {
        "id": "M102",
        "topic": "bangla",
        "prompt": "‘অভ্যাগত’ শব্দের closet অর্থ কোনটি?",
        "sources": [],
        "explanation": "যিনি কোনো স্থানে এসে উপস্থিত হন, তাঁকে অভ্যাগত বলা হয়।",
        "type": "mcq",
        "options": [
          "উপকারভোগী",
          "অতিথি",
          "প্রতিনিধি",
          "আয়োজক"
        ],
        "answer": 1
      },
      {
        "id": "M103",
        "topic": "bangla",
        "prompt": "‘শিশুরা মাঠে খেলছে’ বাক্যে ‘মাঠে’ কোন কারক?",
        "sources": [],
        "explanation": "খেলার স্থান নির্দেশ করে ‘মাঠে’। স্থান বোঝালে অধিকরণ কারক হয়।",
        "type": "mcq",
        "options": [
          "কর্তা",
          "করণ",
          "অধিকরণ",
          "অপাদান"
        ],
        "answer": 2
      },
      {
        "id": "M104",
        "topic": "bangla",
        "prompt": "‘ছুরি দিয়ে ফল কাটে’ বাক্যে ‘ছুরি দিয়ে’ কোন কারক?",
        "sources": [],
        "explanation": "ছুরি কাজ করার উপকরণ। উপকরণ যে পদে প্রকাশ পায় সেটি করণ কারক।",
        "type": "mcq",
        "options": [
          "কর্ম",
          "করণ",
          "কর্তা",
          "অধিকরণ"
        ],
        "answer": 1
      },
      {
        "id": "M105",
        "topic": "bangla",
        "prompt": "কোনটি শুদ্ধ বানান?",
        "sources": [],
        "explanation": "শুদ্ধ রূপ ‘নিরীক্ষণ’। শেষ वर्ण ণ এবং র-এর পর ঈ-কার।",
        "type": "mcq",
        "options": [
          "নিরিক্ষণ",
          "নীরিক্ষণ",
          "নিরীক্ষণ",
          "নিরীক্ষন"
        ],
        "answer": 2
      },
      {
        "id": "M106",
        "topic": "bangla",
        "prompt": "‘দুর্গম’ শব্দে কোন উপসর্গ আছে?",
        "sources": [],
        "explanation": "‘দুর্’ উপসর্গ কঠিন বা অসুবিধাজনক অর্থ যোগ করেছে।",
        "type": "mcq",
        "options": [
          "দ",
          "দু",
          "গম",
          "দুর্"
        ],
        "answer": 3
      },
      {
        "id": "M107",
        "topic": "bangla",
        "prompt": "‘রাজপুত্র’ কোন সমাস?",
        "sources": [],
        "explanation": "ব্যাসবাক্য ‘রাজার পুত্র’। ‘রাজার’ ষষ্ঠী বিভক্তির পদ।",
        "type": "mcq",
        "options": [
          "অব্যয়ীভাব",
          "দ্বন্দ্ব",
          "ষষ্ঠী তৎপুরুষ",
          "বহুব্রীহি"
        ],
        "answer": 2
      },
      {
        "id": "M108",
        "topic": "bangla",
        "prompt": "‘পিতা-মাতা’ কোন সমাসের উদাহরণ?",
        "sources": [],
        "explanation": "ব্যাসবাক্য ‘পিতা ও মাতা’। দুই পদের অর্থই প্রধান।",
        "type": "mcq",
        "options": [
          "কর্মধারয়",
          "দ্বিগু",
          "দ্বন্দ্ব",
          "বহুব্রীহি"
        ],
        "answer": 2
      },
      {
        "id": "M109",
        "topic": "bangla",
        "prompt": "‘সদাচার’ শব্দের সন্ধিবিচ্ছেদ কোনটি?",
        "sources": [],
        "explanation": "‘সৎ’ ও ‘আচার’ যুক্ত হয়ে ‘সদাচার’ হয়।",
        "type": "mcq",
        "options": [
          "সদ + আকার",
          "সদা + চর",
          "সৎ + আচার",
          "সৎ + চর"
        ],
        "answer": 2
      },
      {
        "id": "M110",
        "topic": "bangla",
        "prompt": "‘তিনি মাথার ঘাম পায়ে ফেলে কাজ করেন’ বাক্যে বাগধারার অর্থ কী?",
        "sources": [],
        "explanation": "‘মাথার ঘাম পায়ে ফেলা’ কঠোর পরিশ্রম বোঝায়।",
        "type": "mcq",
        "options": [
          "সিদ্ধান্ত বদলানো",
          "অপেক্ষা করা",
          "কঠোর পরিশ্রম করা",
          "কাজ শেষে চলে যাওয়া"
        ],
        "answer": 2
      },
      {
        "id": "M111",
        "topic": "bangla",
        "prompt": "‘যা সহজে পাওয়া যায় না’ এক কথায় কী?",
        "sources": [],
        "explanation": "‘দুর্লভ’ হলো যা লাভ করা কঠিন।",
        "type": "mcq",
        "options": [
          "সুলভ",
          "দুর্বোধ্য",
          "সুদূর",
          "দুর্লভ"
        ],
        "answer": 3
      },
      {
        "id": "M112",
        "topic": "bangla",
        "prompt": "‘অকূল পাথার’ বাগধারা কোন পরিস্থিতি বোঝাতে ব্যবহৃত হয়?",
        "sources": [],
        "explanation": "পাথারের কূল পাওয়া কঠিন। প্রচলিত अर्थ গভীর বিপদ।",
        "type": "mcq",
        "options": [
          "সহজ কাজ",
          "কঠিন বিপদ",
          "মূল্যবান উপহার",
          "বিরাট উৎসব"
        ],
        "answer": 1
      },
      {
        "id": "M113",
        "topic": "bangla",
        "prompt": "‘বিদ্রোহী’ কবিতার কবি কে?",
        "sources": [],
        "explanation": "‘বিদ্রোহী’ কাজী নজরুল ইসলামের কবিতা। এটি তাঁর ‘অগ্নিবীণা’ কাব্যে আছে।",
        "type": "mcq",
        "options": [
          "জসীম উদ্‌দীন",
          "কাজী নজরুল ইসলাম",
          "জীবনানন্দ দাশ",
          "সুকান্ত ভট্টাচার্য"
        ],
        "answer": 1
      },
      {
        "id": "M114",
        "topic": "bangla",
        "prompt": "‘সুলতানার স্বপ্ন’ কার রচনা?",
        "sources": [],
        "explanation": "বেগম রোকেয়া ইংরেজিতে Sultana’s Dream রচনা করেন।",
        "type": "mcq",
        "options": [
          "বেগম রোকেয়া",
          "সেলিনা হোসেন",
          "জাহানারা ইমাম",
          "সুফিয়া কামাল"
        ],
        "answer": 0
      },
      {
        "id": "M115",
        "topic": "bangla",
        "prompt": "‘পদ্মা নদীর মাঝি’ উপন্যাসের রচয়িতা কে?",
        "sources": [],
        "explanation": "মানিক বন্দ্যোপাধ্যায়ের উপন্যাসটিতে নদীনির্ভর মানুষের জীবন উঠে এসেছে।",
        "type": "mcq",
        "options": [
          "বিভূতিভূষণ বন্দ্যোপাধ্যায়",
          "শরৎচন্দ্র চট্টোপাধ্যায়",
          "তারাশঙ্কর বন্দ্যোপাধ্যায়",
          "মানিক বন্দ্যোপাধ্যায়"
        ],
        "answer": 3
      },
      {
        "id": "M116",
        "topic": "bangla",
        "prompt": "কোন বাক্যে ‘ও’ সংযোজক হিসেবে কাজ করেছে?",
        "sources": [],
        "explanation": "প্রথম বাক্যে ‘ও’ দুটি সমমানের পদ যুক্ত করেছে।",
        "type": "mcq",
        "options": [
          "রিনা ও মিনা পড়ছে।",
          "আমিও পড়ছি।",
          "ও বইটি দাও।",
          "তুমিও এসো।"
        ],
        "answer": 0
      },
      {
        "id": "M117",
        "topic": "english",
        "prompt": "You ___ submit the form by Friday. It is compulsory.",
        "sources": [],
        "explanation": "Must expresses an obligation. The second sentence makes the obligation explicit.",
        "type": "mcq",
        "options": [
          "might",
          "would",
          "must",
          "could"
        ],
        "answer": 2
      },
      {
        "id": "M118",
        "topic": "english",
        "prompt": "The list of shortlisted applicants ___ on the noticeboard.",
        "sources": [],
        "explanation": "The subject is the singular noun list. Of shortlisted applicants modifies it.",
        "type": "mcq",
        "options": [
          "were",
          "have",
          "is",
          "are"
        ],
        "answer": 2
      },
      {
        "id": "M119",
        "topic": "english",
        "prompt": "She has worked in this office ___ 2021.",
        "sources": [],
        "explanation": "Use since with the starting point and for with a period of time.",
        "type": "mcq",
        "options": [
          "from last",
          "for",
          "during",
          "since"
        ],
        "answer": 3
      },
      {
        "id": "M120",
        "topic": "english",
        "prompt": "Choose the correct sentence.",
        "sources": [],
        "explanation": "Interested normally takes in, followed by a noun or an -ing form.",
        "type": "mcq",
        "options": [
          "I am interested on learn SQL.",
          "I am interested to learning SQL.",
          "I am interested for learning SQL.",
          "I am interested in learning SQL."
        ],
        "answer": 3
      },
      {
        "id": "M121",
        "topic": "english",
        "prompt": "Choose the passive form of “Someone has updated the records.”",
        "sources": [],
        "explanation": "Present perfect passive uses have or has + been + a past participle.",
        "type": "mcq",
        "options": [
          "The records have updated.",
          "The records are being updated.",
          "The records have been updated.",
          "The records were being updated."
        ],
        "answer": 2
      },
      {
        "id": "M122",
        "topic": "english",
        "prompt": "A week later: Maya said, “I saw the notice yesterday.” Choose the reported version.",
        "sources": [],
        "explanation": "Here the past simple is backshifted to had seen, and yesterday becomes the previous day.",
        "type": "mcq",
        "options": [
          "Maya said that she had saw the notice the previous day.",
          "Maya said that she sees the notice the following day.",
          "Maya said that I saw the notice yesterday.",
          "Maya said that she had seen the notice the previous day."
        ],
        "answer": 3
      },
      {
        "id": "M123",
        "topic": "english",
        "prompt": "We cancelled the meeting ___ the office was closed.",
        "sources": [],
        "explanation": "Because introduces a clause. Because of introduces a noun phrase.",
        "type": "mcq",
        "options": [
          "because",
          "despite",
          "because of",
          "although of"
        ],
        "answer": 0
      },
      {
        "id": "M124",
        "topic": "english",
        "prompt": "Choose the correctly punctuated phrase for a room shared by multiple teachers.",
        "sources": [],
        "explanation": "The plural teachers already ends in s, so the possessive apostrophe comes after s.",
        "type": "mcq",
        "options": [
          "the teachers’ room",
          "the teachers room",
          "the teacher’s room",
          "the teacher room’s"
        ],
        "answer": 0
      },
      {
        "id": "M125",
        "topic": "english",
        "prompt": "Which word is nearest in meaning to “concise”?",
        "sources": [],
        "explanation": "Concise means brief and clear, using few words.",
        "type": "mcq",
        "options": [
          "Vague",
          "Brief",
          "Casual",
          "Verbose"
        ],
        "answer": 1
      },
      {
        "id": "M126",
        "topic": "english",
        "prompt": "Which word is the opposite of “temporary”?",
        "sources": [],
        "explanation": "Temporary means lasting for a limited time. Permanent means intended to last.",
        "type": "mcq",
        "options": [
          "Permanent",
          "Flexible",
          "Current",
          "Brief"
        ],
        "answer": 0
      },
      {
        "id": "M127",
        "topic": "english",
        "prompt": "A candidate who pays close attention to small details is ___.",
        "sources": [],
        "explanation": "Meticulous describes someone who is very careful and precise.",
        "type": "mcq",
        "options": [
          "Meticulous",
          "Impulsive",
          "Indifferent",
          "Careless"
        ],
        "answer": 0
      },
      {
        "id": "M128",
        "topic": "english",
        "prompt": "What does “on the same page” mean in “We are on the same page about the deadline”?",
        "sources": [],
        "explanation": "The idiom means sharing an understanding about a matter.",
        "type": "mcq",
        "options": [
          "We are writing on paper.",
          "We are reading a newspaper.",
          "We have missed the deadline.",
          "We agree or share an understanding."
        ],
        "answer": 3
      },
      {
        "id": "M129",
        "topic": "english",
        "prompt": "Choose the correct spelling.",
        "sources": [],
        "explanation": "Separate is spelled s-e-p-a-r-a-t-e.",
        "type": "mcq",
        "options": [
          "Separate",
          "Seperate",
          "Separrate",
          "Separete"
        ],
        "answer": 0
      },
      {
        "id": "M130",
        "topic": "english",
        "prompt": "She asked me where ___.",
        "sources": [],
        "explanation": "A reported question uses statement order: subject before the verb.",
        "type": "mcq",
        "options": [
          "did the office be",
          "is the office?",
          "the office was",
          "was the office"
        ],
        "answer": 2
      },
      {
        "id": "M131",
        "topic": "english",
        "prompt": "If the office opens early tomorrow, we ___ the work by noon.",
        "sources": [],
        "explanation": "This first conditional uses present simple in the if-clause and will in the result clause.",
        "type": "mcq",
        "options": [
          "had finished",
          "will finish",
          "finished",
          "would have finished"
        ],
        "answer": 1
      },
      {
        "id": "M132",
        "topic": "english",
        "prompt": "Choose the suitable formal request.",
        "sources": [],
        "explanation": "A formal request gives the purpose clearly and uses polite wording.",
        "type": "mcq",
        "options": [
          "Tell me you got it, okay?",
          "You must confirm it right now.",
          "I need that thing back ASAP.",
          "Could you please confirm receipt of my application?"
        ],
        "answer": 3
      },
      {
        "id": "M133",
        "topic": "gk",
        "prompt": "মুজিবনগর সরকার গঠিত হয় কবে?",
        "sources": [],
        "explanation": "সরকার গঠিত হয় ১০ এপ্রিল। শপথ হয় ১৭ এপ্রিল।",
        "type": "mcq",
        "options": [
          "১৭ এপ্রিল ১৯৭১",
          "১৬ ডিসেম্বর ১৯৭১",
          "২৬ মার্চ ১৯৭১",
          "১০ এপ্রিল ১৯৭১"
        ],
        "answer": 3
      },
      {
        "id": "M134",
        "topic": "gk",
        "prompt": "আন্তর্জাতিক মাতৃভাষা দিবস কোন তারিখে পালিত হয়?",
        "sources": [],
        "explanation": "২১ ফেব্রুয়ারি ভাষা আন্দোলনের স্মৃতিবাহী দিন এবং আন্তর্জাতিক মাতৃভাষা দিবস।",
        "type": "mcq",
        "options": [
          "২৬ মার্চ",
          "১৪ ডিসেম্বর",
          "১৬ ডিসেম্বর",
          "২১ ফেব্রুয়ারি"
        ],
        "answer": 3
      },
      {
        "id": "M135",
        "topic": "gk",
        "prompt": "স্বাধীন বাংলাদেশের সংবিধান গণপরিষদে গৃহীত হয় কবে?",
        "sources": [],
        "explanation": "৪ নভেম্বর গৃহীত হয়। ১৬ ডিসেম্বর ১৯৭২ কার্যকর হয়।",
        "type": "mcq",
        "options": [
          "১০ জানুয়ারি ১৯৭২",
          "১৬ ডিসেম্বর ১৯৭২",
          "২৬ মার্চ ১৯৭১",
          "৪ নভেম্বর ১৯৭২"
        ],
        "answer": 3
      },
      {
        "id": "M136",
        "topic": "gk",
        "prompt": "সংবিধানের কোন ভাগে মৌলিক অধিকার রয়েছে?",
        "sources": [],
        "explanation": "তৃতীয় ভাগ মৌলিক অধিকার নিয়ে। দ্বিতীয় ভাগে রাষ্ট্র পরিচালনার মূলনীতি।",
        "type": "mcq",
        "options": [
          "দ্বিতীয় ভাগ",
          "প্রথম ভাগ",
          "চতুর্থ ভাগ",
          "তৃতীয় ভাগ"
        ],
        "answer": 3
      },
      {
        "id": "M137",
        "topic": "gk",
        "prompt": "বাংলাদেশের জাতীয় সংসদের সাধারণ নির্বাচিত আসন কয়টি?",
        "sources": [],
        "explanation": "৩০০ সাধারণ নির্বাচিত আসনের পাশাপাশি নারীদের জন্য ৫০টি সংরক্ষিত আসন আছে।",
        "type": "mcq",
        "options": [
          "৫০",
          "৪০০",
          "৩৫০",
          "৩০০"
        ],
        "answer": 3
      },
      {
        "id": "M138",
        "topic": "gk",
        "prompt": "বাংলাদেশের দক্ষিণে কোন জলভাগ রয়েছে?",
        "sources": [],
        "explanation": "বঙ্গোপসাগর বাংলাদেশের দক্ষিণে ভারত মহাসাগরের একটি অংশ।",
        "type": "mcq",
        "options": [
          "আরব সাগর",
          "বঙ্গোপসাগর",
          "লোহিত সাগর",
          "আন্দামান সাগর"
        ],
        "answer": 1
      },
      {
        "id": "M139",
        "topic": "gk",
        "prompt": "কোন নদীর ওপর কাপ্তাই বাঁধ নির্মিত?",
        "sources": [],
        "explanation": "কাপ্তাই বাঁধ রাঙামাটিতে কর্ণফুলী নদীর ওপর।",
        "type": "mcq",
        "options": [
          "সুরমা",
          "তিস্তা",
          "গড়াই",
          "কর্ণফুলী"
        ],
        "answer": 3
      },
      {
        "id": "M140",
        "topic": "gk",
        "prompt": "জাতিসংঘের আন্তর্জাতিক বিচার আদালত কোন শহরে?",
        "sources": [],
        "explanation": "International Court of Justice নেদারল্যান্ডসের দ্য হেগে।",
        "type": "mcq",
        "options": [
          "জেনেভা",
          "রোম",
          "নিউইয়র্ক",
          "দ্য হেগ"
        ],
        "answer": 3
      },
      {
        "id": "M141",
        "topic": "gk",
        "prompt": "জাতিসংঘ সনদ অনুযায়ী নিরাপত্তা পরিষদের মোট সদস্য কত?",
        "sources": [],
        "explanation": "৫ স্থায়ী ও ১০ অস্থায়ী সদস্য মিলে ১৫।",
        "type": "mcq",
        "options": [
          "১০",
          "৫",
          "১৯৩",
          "১৫"
        ],
        "answer": 3
      },
      {
        "id": "M142",
        "topic": "gk",
        "prompt": "WHO কোন ক্ষেত্র নিয়ে কাজ করে?",
        "sources": [],
        "explanation": "WHO হলো World Health Organization।",
        "type": "mcq",
        "options": [
          "আন্তর্জাতিক ডাক",
          "বেসামরিক বিমান চলাচল",
          "জনস্বাস্থ্য",
          "সামুদ্রিক পরিবহন"
        ],
        "answer": 2
      },
      {
        "id": "M143",
        "topic": "gk",
        "prompt": "SAARC-এর সদর দপ্তর কোথায়?",
        "sources": [],
        "explanation": "SAARC সচিবালয় নেপালের কাঠমান্ডুতে।",
        "type": "mcq",
        "options": [
          "কলম্বো",
          "ঢাকা",
          "কাঠমান্ডু",
          "থিম্পু"
        ],
        "answer": 2
      },
      {
        "id": "M144",
        "topic": "gk",
        "prompt": "কোন একক দিয়ে শক্তি পরিমাপ করা হয়?",
        "sources": [],
        "explanation": "জুল শক্তির একক। ওয়াট প্রতি সেকেন্ডে শক্তি সরবরাহের হার।",
        "type": "mcq",
        "options": [
          "অ্যাম্পিয়ার",
          "জুল",
          "ভোল্ট",
          "ওয়াট"
        ],
        "answer": 1
      },
      {
        "id": "M145",
        "topic": "gk",
        "prompt": "শব্দ শূন্যস্থানে চলতে পারে কি?",
        "sources": [],
        "explanation": "শব্দ একটি যান্ত্রিক তরঙ্গ। এর জন্য পদার্থের মাধ্যম লাগে।",
        "type": "mcq",
        "options": [
          "পানির চেয়ে দ্রুত চলে",
          "শুধু উচ্চ কম্পাঙ্কে চলে",
          "পারে না",
          "আলোর গতিতে চলে"
        ],
        "answer": 2
      },
      {
        "id": "M146",
        "topic": "gk",
        "prompt": "বায়ুমণ্ডলের অধিকাংশ ওজোন কোন স্তরে?",
        "sources": [],
        "explanation": "ওজোন স্তর মূলত সমতাপমণ্ডলে, যা ক্ষতিকর অতিবেগুনি রশ্মি শোষণ করে।",
        "type": "mcq",
        "options": [
          "বহির্মণ্ডল",
          "ক্ষুব্ধমণ্ডল",
          "সমতাপমণ্ডল",
          "তাপমণ্ডল"
        ],
        "answer": 2
      },
      {
        "id": "M147",
        "topic": "gk",
        "prompt": "সৌর প্যানেলের ফটোভোলটাইক কোষ কী রূপান্তর ঘটায়?",
        "sources": [],
        "explanation": "ফটোভোলটাইক কোষ আলো থেকে বৈদ্যুতিক শক্তি তৈরি করে।",
        "type": "mcq",
        "options": [
          "বিদ্যুৎ থেকে রাসায়নিক শক্তি",
          "শব্দ থেকে বিদ্যুৎ",
          "তাপ থেকে শব্দ",
          "আলোকশক্তি থেকে বিদ্যুৎ"
        ],
        "answer": 3
      },
      {
        "id": "M148",
        "topic": "gk",
        "prompt": "বায়ুশক্তির বিদ্যুৎ উৎপাদনে টারবাইনের ব্লেড কোন শক্তি গ্রহণ করে?",
        "sources": [],
        "explanation": "চলমান বায়ু ব্লেড ঘোরায়। জেনারেটর এ ঘূর্ণন থেকে বিদ্যুৎ উৎপাদন করে।",
        "type": "mcq",
        "options": [
          "শব্দশক্তি",
          "সৌর কোষের বৈদ্যুতিক শক্তি",
          "রাসায়নিক শক্তি",
          "বায়ুর গতিশক্তি"
        ],
        "answer": 3
      },
      {
        "id": "M149",
        "topic": "programming",
        "prompt": "C-তে 17 % 5-এর ফল কত?",
        "sources": [],
        "explanation": "17 = 5 × 3 + 2। % ভাগশেষ দেয়।",
        "type": "mcq",
        "options": [
          "3",
          "3.4",
          "2",
          "12"
        ],
        "answer": 2
      },
      {
        "id": "M150",
        "topic": "programming",
        "prompt": "C-তে int x = 4; x += 3; চালালে x কত?",
        "sources": [],
        "explanation": "x += 3 মানে x-এর আগের মানের সঙ্গে ৩ যোগ করে একই চলকে রাখা।",
        "type": "mcq",
        "options": [
          "4",
          "12",
          "1",
          "7"
        ],
        "answer": 3
      },
      {
        "id": "M151",
        "topic": "programming",
        "prompt": "C-তে int a[5]; ঘোষণা করলে শেষ বৈধ index কত?",
        "sources": [],
        "explanation": "Index ০ থেকে শুরু। পাঁচ উপাদানের শেষ index ৪।",
        "type": "mcq",
        "options": [
          "4",
          "1",
          "5",
          "6"
        ],
        "answer": 0
      },
      {
        "id": "M152",
        "topic": "programming",
        "prompt": "C-তে int n = 8; int *p = &n; *p = 3; শেষে n কত?",
        "sources": [],
        "explanation": "p-তে n-এর ঠিকানা আছে। *p-তে ৩ লেখার ফলে n বদলায়।",
        "type": "mcq",
        "options": [
          "3",
          "0",
          "11",
          "8"
        ],
        "answer": 0
      },
      {
        "id": "M153",
        "topic": "algorithms",
        "prompt": "খালি stack-এ ১২ ও ৭ push করে একবার pop করলে উপরে কোন মান থাকবে?",
        "sources": [],
        "explanation": "৭ সর্বশেষ ঢুকেছে, তাই আগে বের হয়। এরপর ১২ উপরে।",
        "type": "mcq",
        "options": [
          "12",
          "stack খালি",
          "19",
          "7"
        ],
        "answer": 0
      },
      {
        "id": "M154",
        "topic": "algorithms",
        "prompt": "সাজানো array-তে binary search কোন অংশটি আগে পরীক্ষা করে?",
        "sources": [],
        "explanation": "মাঝের মানের সঙ্গে তুলনা করে অর্ধেক অংশ বাদ দেওয়া হয়।",
        "type": "mcq",
        "options": [
          "সবসময় প্রথম উপাদান",
          "সব উপাদান একসঙ্গে",
          "সবसमয় শেষ উপাদান",
          "মাঝের উপাদান"
        ],
        "answer": 3
      },
      {
        "id": "M155",
        "topic": "algorithms",
        "prompt": "ওজনহীন graph-এ BFS সাধারণतः কোন ডেটা স্ট্রাকচার ব্যবহার করে?",
        "sources": [],
        "explanation": "খোঁজার পরবর্তী স্তরের নোডগুলো queue-তে যোগ হয়।",
        "type": "mcq",
        "options": [
          "Queue",
          "Hash table একাই",
          "Stack",
          "Max heap"
        ],
        "answer": 0
      },
      {
        "id": "M156",
        "topic": "database",
        "prompt": "SQL-এ কোনটি row বাছাই করে তারপর GROUP BY হতে দেয়?",
        "sources": [],
        "explanation": "WHERE পৃথক row যাচাই করে। HAVING তৈরি হওয়া দলের ওপর শর্ত দেয়।",
        "type": "mcq",
        "options": [
          "HAVING",
          "WHERE",
          "LIMIT",
          "ORDER BY"
        ],
        "answer": 1
      },
      {
        "id": "M157",
        "topic": "database",
        "prompt": "LEFT JOIN-এ ডান টেবিলে মিল না থাকলে ডান টেবিলের column-এ কী দেখা যায়?",
        "sources": [],
        "explanation": "Row থাকে, তবে ডান টেবিলের অনুপস্থিত মান NULL হয়।",
        "type": "mcq",
        "options": [
          "বাঁ টেবিলের key",
          "খালি string বাধ্যতামূলক",
          "0",
          "NULL"
        ],
        "answer": 3
      },
      {
        "id": "M158",
        "topic": "database",
        "prompt": "একটি transaction-এর সব কাজ একসঙ্গে সফল বা বাতিল হওয়ার বৈশিষ্ট্য কোনটি?",
        "sources": [],
        "explanation": "Atomicity লেনদেনকে একটি অবিভাজ্য একক হিসেবে ধরে।",
        "type": "mcq",
        "options": [
          "Isolation",
          "Indexing",
          "Atomicity",
          "Durability"
        ],
        "answer": 2
      },
      {
        "id": "M159",
        "topic": "networking",
        "prompt": "একটি সাধারণ IPv4 /27 subnet-এ ব্যবহারযোগ্য host address কয়টি?",
        "sources": [],
        "explanation": "Host bit ৫টি। ২⁵ − ২ = ৩০।",
        "type": "mcq",
        "options": [
          "62",
          "32",
          "30",
          "28"
        ],
        "answer": 2
      },
      {
        "id": "M160",
        "topic": "networking",
        "prompt": "DNS-এ IPv6 ঠিকানার রেকর্ড কোনটি?",
        "sources": [],
        "explanation": "AAAA রেকর্ড IPv6 দেয়। A রেকর্ড IPv4 দেয়।",
        "type": "mcq",
        "options": [
          "TXT",
          "A",
          "MX",
          "AAAA"
        ],
        "answer": 3
      },
      {
        "id": "M161",
        "topic": "networking",
        "prompt": "প্রায় একই ধরনের তথ্য বারবার পাঠানো লাইভ সম্প্রচারে connectionless transport protocol কোনটি?",
        "sources": [],
        "explanation": "UDP সংযোগ স্থাপনের handshake ছাড়াই datagram পাঠায়।",
        "type": "mcq",
        "options": [
          "SMTP",
          "UDP",
          "ARP",
          "TCP"
        ],
        "answer": 1
      },
      {
        "id": "M162",
        "topic": "systems",
        "prompt": "দুটি input একই হলে কোন gate ১ দেয়?",
        "sources": [],
        "explanation": "XNOR-এ ০০ ও ১১ দিলে ১ হয়।",
        "type": "mcq",
        "options": [
          "XOR",
          "AND",
          "OR",
          "XNOR"
        ],
        "answer": 3
      },
      {
        "id": "M163",
        "topic": "systems",
        "prompt": "সক্রিয় process-এর প্রয়োজনীয় page RAM-এ না থাকলে কী হতে পারে?",
        "sources": [],
        "explanation": "Page fault সামলাতে OS প্রয়োজনীয় page মেমরিতে Aanতে পারে।",
        "type": "mcq",
        "options": [
          "Cache hit",
          "Page fault",
          "Clock drift",
          "Compilation"
        ],
        "answer": 1
      },
      {
        "id": "M164",
        "topic": "software",
        "prompt": "বাধ্যতামূলক ইনপুট খালি রাখলে ফর্ম error देखाয় কি না যাচাই করা কীসের উদাহরণ?",
        "sources": [],
        "explanation": "Input ও প্রত্যাশিত ফল দিয়ে সিস্টেমের আচরণ যাচাই করা test case-এর কাজ।",
        "type": "mcq",
        "options": [
          "ডেটাবেজ index",
          "Test case",
          "ব্যাকআপ",
          "সংস্করণ tag"
        ],
        "answer": 1
      },
      {
        "id": "M165",
        "topic": "bangla-sahityo",
        "prompt": "‘বিদ্রোহী’ কবিতা কোন কাব্যসংগ্রহে রয়েছে?",
        "sources": [],
        "explanation": "কাজী নজরুল ইসলামের ‘বিদ্রোহী’ কবিতা ‘অগ্নিবীণা’ কাব্যসংগ্রহে রয়েছে।",
        "type": "mcq",
        "options": [
          "পুলহিঁ",
          "সancıabela",
          "অগ্নিবীণা",
          "দুপুর অগ্নিশিখা"
        ],
        "answer": 2
      },
      {
        "id": "M166",
        "topic": "bangla-sahityo",
        "prompt": "বেগম রোকেয়া কোন যে সবচেয়ে পরিচিত গ্রন্থ রচনা করেছেন?",
        "sources": [],
        "explanation": "বেগম রোকেয়ার ‘সুলতানার স্বপ্ন’ (Sultana’s Dream) সবচেয়ে পরিচিত রচনা।",
        "type": "mcq",
        "options": [
          "অবরোধবাসিনী",
          "চন্দ্রদ ausgest",
          "সুলতানার স্বপ্ন",
          "মাতৃভাষা"
        ],
        "answer": 2
      },
      {
        "id": "M167",
        "topic": "bangla-sahityo",
        "prompt": "‘পদ্মা নদীর মাঝি’ উপন্যাসের রচয়িতার জন্মমৃত্যু বর্ষ কী?",
        "sources": [],
        "explanation": "মানিক বন্দ্যোপাধ্যায় ১৯০৮ সালে জন্মগ্রহণ করেন এবং ১৯৫৬ সালে মারা যান।",
        "type": "mcq",
        "options": [
          "১৮৭৬–১৯৩৮",
          "১৯০৮–১৯৫৬",
          "১৮৩৮–১৮৯৪",
          "১৮৯৫–১৯৭১"
        ],
        "answer": 1
      },
      {
        "id": "M168",
        "topic": "bangla-sahityo",
        "prompt": "জসীম উদ্দীনের কোন কাব্যে গ্রামীণ জীবন চিত্রিত হয়েছে?",
        "sources": [],
        "explanation": "জসীম উদ্দীনের ‘নকশিকাঁথার মাঠ’ কাব্যে গ্রামীণ জীবনের চিত্র ফুটে ওঠে।",
        "type": "mcq",
        "options": [
          "বিদ্রোহী",
          "পদ্মা নদীর মাঝি",
          "শতরঞ্জি",
          "নকশিকাঁথার মাঠ"
        ],
        "answer": 3
      },
      {
        "id": "M169",
        "topic": "bangla-sahityo",
        "prompt": "কবি রবীন্দ্রনাথ ঠাকুর নোবেল পুরস্কার পান কোন রচনার জন্য?",
        "sources": [],
        "explanation": "রবীন্দ্রনাথ ঠাকুর ‘গীতাঞ্জলি’ রচনার জন্য ১৯১৩ সালে নোবেল পুরস্কার পান।",
        "type": "mcq",
        "options": [
          "বাল্মীকি প্রতিভা",
          "সোনার তরী",
          "গরگیر কবি",
          "গীতাঞ্জলি"
        ],
        "answer": 3
      },
      {
        "id": "M170",
        "topic": "bangla-sahityo",
        "prompt": "‘অবরোধবাসিনী’ গ্রಂಥের রচয়িতা কে?",
        "sources": [],
        "explanation": "বেগম রোকেয়ার ‘অবরোধবাসিনী’ নারীর মুক্তির দাবি তোলে।",
        "type": "mcq",
        "options": [
          "কামিনী রায়",
          "স্বর্ণকুমারী দেবী",
          "বেগম রোকেয়া",
          "সুফিয়া কামাল"
        ],
        "answer": 2
      },
      {
        "id": "M171",
        "topic": "english-writing",
        "prompt": "Choose the correct sentence.",
        "sources": [],
        "explanation": "Subject-verb agreement: singular subject takes past tense verb.",
        "type": "mcq",
        "options": [
          "She submitting the application on time.",
          "She submitted the application on time yesterday.",
          "She submit the application on time.",
          "She submitted the application on time."
        ],
        "answer": 3
      },
      {
        "id": "M172",
        "topic": "english-writing",
        "prompt": "Which phrase is most suitable for a formal email opening?",
        "sources": [],
        "explanation": "Formal email uses polite salutation.",
        "type": "mcq",
        "options": [
          "Dear Sir/Madam,",
          "Yo,",
          "What’s up,",
          "Hey there,"
        ],
        "answer": 0
      },
      {
        "id": "M173",
        "topic": "english-writing",
        "prompt": "Choose the correctly punctuated sentence.",
        "sources": [],
        "explanation": "A.M. takes periods and lowercase m in formal writing.",
        "type": "mcq",
        "options": [
          "The meeting starts at 9 A.M tomorrow.",
          "The meeting starts at 9.am tomorrow.",
          "The meeting starts at 9 a.m. tomorrow.",
          "The meeting starts at 9 am tomorrow"
        ],
        "answer": 2
      },
      {
        "id": "M174",
        "topic": "english-writing",
        "prompt": "Which word means “to make something shorter without losing meaning”?",
        "sources": [],
        "explanation": "Summarize means to state the main points briefly.",
        "type": "mcq",
        "options": [
          "Repeat",
          "Summarize",
          "Expand",
          "Translate"
        ],
        "answer": 1
      },
      {
        "id": "M175",
        "topic": "english-writing",
        "prompt": "Choose the correct indirect speech: He said, “I will come.”",
        "sources": [],
        "explanation": "Future will changes to would in indirect speech.",
        "type": "mcq",
        "options": [
          "He said that I will come.",
          "He said that he comes.",
          "He said that he came.",
          "He said that he would come."
        ],
        "answer": 3
      },
      {
        "id": "M176",
        "topic": "english-writing",
        "prompt": "Which is the best subject line for a leave application?",
        "sources": [],
        "explanation": "Subject line should state purpose clearly.",
        "type": "mcq",
        "options": [
          "Hello",
          "Hi there",
          "Important",
          "Leave Application – John Doe"
        ],
        "answer": 3
      },
      {
        "id": "M177",
        "topic": "gk-science",
        "prompt": "পৃথিবীর সবচেয়ে কাছে কোন গ্রহ ঘোরে?",
        "sources": [],
        "explanation": "শুক্র পৃথিবীর সবচেয়ে কাছের গ্রহ।",
        "type": "mcq",
        "options": [
          "শুক্র",
          "বৃহস্পতি",
          "বুধ",
          "মঙ্গল"
        ],
        "answer": 0
      },
      {
        "id": "M178",
        "topic": "gk-science",
        "prompt": "মানব শরীরে রক্ত পরিশোধন কোন অঙ্গ করে?",
        "sources": [],
        "explanation": "কিডনি রক্ত থেকে বর্জ্য দূর করে।",
        "type": "mcq",
        "options": [
          "হৃদয়",
          "লিভার",
          "কিডনি",
          "ফুসফুস"
        ],
        "answer": 2
      },
      {
        "id": "M179",
        "topic": "gk-science",
        "prompt": "সೂರ্য থেকে পৃথিবীতে আলো পৌঁছাতে কত সময় লাগে?",
        "sources": [],
        "explanation": "সূর্যালোক পৃথিবীতে পৌঁছাতে প্রায় ৮ মিনিট ২০ সেকেন্ড সময় লাগে।",
        "type": "mcq",
        "options": [
          "১৫ মিনিট",
          "৮ মিনিট ২০ সেকেন্ড",
          "৫ মিনিট",
          "১০ মিনিট"
        ],
        "answer": 1
      },
      {
        "id": "M180",
        "topic": "gk-science",
        "prompt": "পৃথিবীর সবচেয়ে দৃঢ় আকর্ষণ বলের নাম কী?",
        "sources": [],
        "explanation": "পৃথিবীতে বস্তু নিচে পড়ার কারণ গুরুত্বাকর্ষণ বল।",
        "type": "mcq",
        "options": [
          "ঘর্ষণ",
          "গুরুত্বাকর্ষণ",
          "চুম্বকীয় আকর্ষণ",
          "বিদ্যুৎচালকতা"
        ],
        "answer": 1
      },
      {
        "id": "M181",
        "topic": "gk-science",
        "prompt": "মানব শরীরের বৃহত্তম অভ্যন্তরীণ অঙ্গ কোনটি?",
        "sources": [],
        "explanation": "লিভার শরীরের বৃহত্তম অভ্যন্তরীণ অঙ্গ, যা রক্ত পরিশোধন করে।",
        "type": "mcq",
        "options": [
          "হৃদয়",
          "ফুসফুস",
          "লিভার",
          "মস্তিষ্ক"
        ],
        "answer": 2
      },
      {
        "id": "M182",
        "topic": "gk-science",
        "prompt": "সৌরজগতের বৃহত্তম গ্রহ কোনটি?",
        "sources": [],
        "explanation": "বৃহস্পতি সৌরজগতের বৃহত্তম গ্রহ, যা গ্যাস বিশিষ্ট।",
        "type": "mcq",
        "options": [
          "পৃথিবী",
          "মঙ্গল",
          "শনি",
          "বৃহস্পতি"
        ],
        "answer": 3
      },
      {
        "id": "M183",
        "topic": "python-programming",
        "prompt": "Python-এ [1, 2, 3] লিস্টে append(4) করলে কী হবে?",
        "sources": [],
        "explanation": "append মেথড লিস্টের শেষে নতুন উপাদান যোগ করে।",
        "type": "mcq",
        "options": [
          "[1, 2, 3]",
          "[1, 2, 3, 4]",
          "[4, 1, 2, 3]",
          "[4]"
        ],
        "answer": 1
      },
      {
        "id": "M184",
        "topic": "python-programming",
        "prompt": "Python-এ dict = {\"a\": 1}-এ dict[\"a\"] কী রিটার্ন করবে?",
        "sources": [],
        "explanation": "ডিকশনারিতে key দিয়ে তার value পাওয়া যায়, এখানে \"a\"-এর value হলো 1।",
        "type": "mcq",
        "options": [
          "\"a\"",
          "Error",
          "1",
          "None"
        ],
        "answer": 2
      },
      {
        "id": "M185",
        "topic": "python-programming",
        "prompt": "Python-এ len(\"hello\") কত?",
        "sources": [],
        "explanation": "len ফাংশন স্ট্রিংয়ের ক্যারেক্টারের সংখ্যা_return করে, \"hello\"-তে ৫টি ক্যারেক্টэр আছে।",
        "type": "mcq",
        "options": [
          "3",
          "6",
          "5",
          "4"
        ],
        "answer": 2
      },
      {
        "id": "M186",
        "topic": "python-programming",
        "prompt": "Python-এ list(range(3)) কী দেয়?",
        "sources": [],
        "explanation": "range(3) শূন্য থেকে শুরু করে ২ পর্যন্ত JamaljanTe numbers দেয়।",
        "type": "mcq",
        "options": [
          "[1, 2, 3]",
          "[0, 1, 2]",
          "[0, 1, 2, 3]",
          "[3]"
        ],
        "answer": 1
      },
      {
        "id": "M187",
        "topic": "python-programming",
        "prompt": "Python-এ if문이 কীভাবে লিখতে হয়?",
        "sources": [],
        "explanation": "Python-ে if স্টেটমেন্টে condition এর পর কোলন (:) দিয়ে ব্লক শুরু হয়।",
        "type": "mcq",
        "options": [
          "if condition:",
          "condition if:",
          "if (condition){",
          "if condition then:"
        ],
        "answer": 0
      },
      {
        "id": "M188",
        "topic": "python-programming",
        "prompt": "Python-এ # প্রতিক কী দিয়ে শুরু হয়?",
        "sources": [],
        "explanation": "Python-এ কমেন্ট লাইন # ছি শুরু হয়।",
        "type": "mcq",
        "options": [
          "/*",
          "--",
          "//",
          "#"
        ],
        "answer": 3
      },
      {
        "id": "M189",
        "topic": "web-technology",
        "prompt": "HTML-এ bold টেক্সটের জন্য কোন ট্যাগ ব্যবহার হয়?",
        "sources": [],
        "explanation": "<b> ট্যাগ টেক্সটকে bold করে।",
        "type": "mcq",
        "options": [
          "<textbold>",
          "<b>",
          "<strongtext>",
          "<bold>"
        ],
        "answer": 1
      },
      {
        "id": "M190",
        "topic": "web-technology",
        "prompt": "CSS-এ background color পরিবর্তনের প্রপার্টি কী?",
        "sources": [],
        "explanation": "CSS-এ background-color প্রপার্টি ব্যাকগ্রাউন্ড রং বদলায়।",
        "type": "mcq",
        "options": [
          "bgcolor",
          "background",
          "background-color",
          "color"
        ],
        "answer": 2
      },
      {
        "id": "M191",
        "topic": "web-technology",
        "prompt": "JavaScript-এ variable declare করার কীওয়ার্ড কোনটি?",
        "sources": [],
        "explanation": "let, var ও const সবই JavaScript-এ variable declare করতে ব্যবহার করা যায়।",
        "type": "mcq",
        "options": [
          "var",
          "let",
          "উপরের সবকটি",
          "const"
        ],
        "answer": 1
      },
      {
        "id": "M192",
        "topic": "web-technology",
        "prompt": "HTML-এ ফর্ম তৈরি করার ট্যাগ কোনটি?",
        "sources": [],
        "explanation": "<form> ট্যাগ ওয়েব ফর্মের কাঠামো তৈরি করে।",
        "type": "mcq",
        "options": [
          "<form>",
          "<submit>",
          "<field>",
          "<input>"
        ],
        "answer": 0
      },
      {
        "id": "M193",
        "topic": "web-technology",
        "prompt": "CSS-এ ক্লাস সিলেক্টর কোন চিহ্ন দিয়ে শুরু হয়?",
        "sources": [],
        "explanation": "ক্লাস সিলেক্টর (.className) দিয়ে HTML ক্লাস সিলেক্ট করা হয়।",
        "type": "mcq",
        "options": [
          "*",
          "#",
          ",",
          "."
        ],
        "answer": 3
      },
      {
        "id": "M194",
        "topic": "web-technology",
        "prompt": "JavaScript-এ ফাংশন declare করা হয় কীভাবে?",
        "sources": [],
        "explanation": "JavaScript-এ function কিওয়ার্ড ব্যবহার করে ফাংশন ডিক্লেয়ার করা হয়।",
        "type": "mcq",
        "options": [
          "func name() {}",
          "def name():",
          "function name() {}",
          "function name:"
        ],
        "answer": 2
      },
      {
        "id": "M195",
        "topic": "cloud-basics",
        "prompt": "ক্লাউড কম্পিউটিংয়ে IaaS-এর পূর্ণরূপ কী?",
        "sources": [],
        "explanation": "IaaS হলো Infrastructure as a Service, যা ভার্চুয়াল হার্ডওয়্যার রিসোর্স প্রদান করে।",
        "type": "mcq",
        "options": [
          "Information as a Service",
          "Integration as a Service",
          "Infrastructure as a Service",
          "Internet as a Service"
        ],
        "answer": 2
      },
      {
        "id": "M196",
        "topic": "cloud-basics",
        "prompt": "ক্লাউড কম্পিউটিংয়ে SaaS-এর উদাহরণ কোনটি?",
        "sources": [],
        "explanation": "Gmail হলো Software as a Service (SaaS) পরিষেবা।",
        "type": "mcq",
        "options": [
          "Kubernetes",
          "Gmail",
          "EC2",
          "App Engine"
        ],
        "answer": 1
      },
      {
        "id": "M197",
        "topic": "cloud-basics",
        "prompt": "পাবলিক ক্লাউড কাকে বলে?",
        "sources": [],
        "explanation": "পাবলিক ক্লাউড অনেক ব্যবহারকারী ভাগ করে নেয়।",
        "type": "mcq",
        "options": [
          "একটি সংস্থার রぞয়িত ক্লাউড",
          "ব্যক্তিগত কম্পিউটারের ক্লাউড",
          "একাধিক ব্যবহারকারী ভাগ করে নেওয়া ক্লাউড",
          "অফলাইন ক্লাউড"
        ],
        "answer": 2
      },
      {
        "id": "M198",
        "topic": "cloud-basics",
        "prompt": "ক্লাউডে ভিर्चুয়ালাইজেশনের উদ্দেশ্য কী?",
        "sources": [],
        "explanation": "ভিर्चুয়ালাইজেশন একই হার্ডওয়্যারে একাধিক ভার্চুয়াল মেশিন চালানোর সুবিধা দেয়।",
        "type": "mcq",
        "options": [
          "ইন্টারনেট গতি বাড়ানো",
          "হার্ডওয়্যার রিসোর্স ভাগ করা",
          "খরচ कम ही",
          "সিকিউরিটি বাড়ানো"
        ],
        "answer": 1
      },
      {
        "id": "M199",
        "topic": "cloud-basics",
        "prompt": "কন্টেইনার কী?",
        "sources": [],
        "explanation": "কন্টেইনারে অ্যাপ্লিকেশন ও তার সকল ডিপেন্ডেন্সি একসাথে প্যাকেজ করা থাকে।",
        "type": "mcq",
        "options": [
          "শুধু ডাটাবেজ",
          "শুধু সার্ভার",
          "শুধু ফ্রন্টএন্ড",
          "অ্যাপ ও তার ডিপেন্ডেন্সি প্যাকেজ করা কোড"
        ],
        "answer": 3
      },
      {
        "id": "M200",
        "topic": "cloud-basics",
        "prompt": "সার্ভারলেস কম্পিউটিং বলতে কী বোঝায়?",
        "sources": [],
        "explanation": "সার্ভারলেসে সার্ভার ম্যানেজমেন্ট ক্লাউড প্রোভাইডার করে।",
        "type": "mcq",
        "options": [
          "সার্ভার ম্যানেজ না করে কোড চালানো",
          "সার্ভার ছাড়া কোড চালানো",
          "সার্ভার ডাউন থাকা",
          "শুধু ক্লায়েন্ট সাইডে কোড"
        ],
        "answer": 0
      },
      {
        "id": "M201",
        "topic": "git-version-control",
        "prompt": "Git-এ নতুন রেপোজিটরি শুরু করার কমান্ড কোনটি?",
        "sources": [],
        "explanation": "git init নতুন Git রেপোজিটরি initialize করে।",
        "type": "mcq",
        "options": [
          "git new",
          "git start",
          "git init",
          "git create"
        ],
        "answer": 2
      },
      {
        "id": "M202",
        "topic": "git-version-control",
        "prompt": "Git-এ পরিবর্তন staging area-তে রাখার কমান্ড কোনটি?",
        "sources": [],
        "explanation": "git add ফাইল staging area-তে রাখে।",
        "type": "mcq",
        "options": [
          "git push",
          "git pull",
          "git commit",
          "git add"
        ],
        "answer": 3
      },
      {
        "id": "M203",
        "topic": "git-version-control",
        "prompt": "Git-এ স্ন্যাপশট তৈরি করার কমান্ড কোনটি?",
        "sources": [],
        "explanation": "git commit staging-এ থাকা পরিবর্তনকে স্ন্যাপশট হিসেবে সংরক্ষণ করে।",
        "type": "mcq",
        "options": [
          "git commit",
          "git pull",
          "git add",
          "git push"
        ],
        "answer": 0
      },
      {
        "id": "M204",
        "topic": "git-version-control",
        "prompt": "Git-এ নতুন ব্রাঞ্চ তৈরি করার কমান্ড কোনটি?",
        "sources": [],
        "explanation": "git branch নতুন ব্রাঞ্চ তৈরি করে।",
        "type": "mcq",
        "options": [
          "git merge",
          "git branch",
          "git pull",
          "git push"
        ],
        "answer": 1
      },
      {
        "id": "M205",
        "topic": "git-version-control",
        "prompt": "Git-এ রিমোট রেপো থেকে কোড আনার কমান্ড কোনটি?",
        "sources": [],
        "explanation": "git pull রিমোট থেকে ডাউনলোড করে এবং মার্জ করে।",
        "type": "mcq",
        "options": [
          "git fetch",
          "git clone",
          "git push",
          "git pull"
        ],
        "answer": 3
      },
      {
        "id": "M206",
        "topic": "git-version-control",
        "prompt": "Git-এ 브랜্চ pengg cód কে main-এ যোগ করার কমান্ড কোনটি?",
        "sources": [],
        "explanation": "git merge একটি ব্রাঞ্চের পরিবর্তন অন্য 브랜্চে যোগ করে।",
        "type": "mcq",
        "options": [
          "git add",
          "git branch",
          "git merge",
          "git commit"
        ],
        "answer": 2
      },
      {
        "id": "M207",
        "topic": "ai-ml-basics",
        "prompt": "AI ও ML-এর পার্থক্য কী?",
        "sources": [],
        "explanation": "AI হলো една Wide discipline এবং ML এর একটি ছোট অংশ।",
        "type": "mcq",
        "options": [
          "AI বিস্তৃত বিষয়, ML তার উপসেট",
          "ML বড়, AI ছোট",
          "শুধু ML موجودة",
          "AI ও ML একই বিষয়"
        ],
        "answer": 0
      },
      {
        "id": "M208",
        "topic": "ai-ml-basics",
        "prompt": "Supervised learning-এ কী Tyson ডেটা ব্যবহার করা হয়?",
        "sources": [],
        "explanation": "Supervised learning ইনপুট-আউটপুট জোড়া দিয়ে লেবেলড ডেটা ব্যবহার করে।",
        "type": "mcq",
        "options": [
          "লেবেলড ডেটা",
          "শুধু টেক্সট",
          "অলেবেলড ডেটা",
          "শুধু ছবি"
        ],
        "answer": 0
      },
      {
        "id": "M209",
        "topic": "ai-ml-basics",
        "prompt": "কlustering কোন catégorie-র ML?",
        "sources": [],
        "explanation": "Clustering লেবেল ছাড়া প্যাটার্ন খোঁজে, তাই এটি unsupervised learning।",
        "type": "mcq",
        "options": [
          "Supervised learning",
          "Unsupervised learning",
          "Reinforcement learning",
          "Deep learning"
        ],
        "answer": 1
      },
      {
        "id": "M210",
        "topic": "ai-ml-basics",
        "prompt": "Classification কোন কাজের জন্য ব্যবহার করা হয়?",
        "sources": [],
        "explanation": "Classification ডেটাকে আগে থেকে নির্ধারিত کلاسে ভাগ করে।",
        "type": "mcq",
        "options": [
          "ডেটা মুছে ফেলা",
          "ডেটা কপি করা",
          "ডেটাকে বargasে ভাগ করা",
          "ডেটা খোঁজা"
        ],
        "answer": 2
      },
      {
        "id": "M211",
        "topic": "ai-ml-basics",
        "prompt": "Regression মডেল কী predict করে?",
        "sources": [],
        "explanation": "Regression বিশিষ্ট সংখ্যার মান (যেমন দাম, তাপমাত্রা) predict করে।",
        "type": "mcq",
        "options": [
          "চিত্র",
          "নির_interrupted সংখ্যার মান",
          "শুধু হ্যাঁ বা না",
          "ক্যাটাগরি"
        ],
        "answer": 1
      },
      {
        "id": "M212",
        "topic": "ai-ml-basics",
        "prompt": "Deep learning কী?",
        "sources": [],
        "explanation": "Deep learning নিউরাল নেটওয়ার্ক ব্যবহার করে ML এর একটি বিশেষ শাখা।",
        "type": "mcq",
        "options": [
          "শুধু HTML",
          "শুধু SQL",
          "শুধু CSS",
          "নিউরাল নেটওয়ার্ক ভিত্তিক ML"
        ],
        "answer": 3
      },
      {
        "id": "W49",
        "topic": "bangla",
        "prompt": "‘ডিজিটাল শিক্ষায় সমান সুযোগ’ বিষয়ে ২০০ শব্দের প্রবন্ধ লিখুন।",
        "sources": [],
        "type": "written"
      },
      {
        "id": "W50",
        "topic": "bangla",
        "prompt": "‘পিতামাতা’, ‘নীলাকাশ’ ও ‘রাজকন্যা’-র ব্যাসবাক্য ও সমাস লিখুন।",
        "sources": [],
        "type": "written"
      },
      {
        "id": "W51",
        "topic": "bangla",
        "prompt": "‘গুরুচণ্ডালী দোষ’ কী? একটি বাক্যে সাধু ও চলিত রীতির মিশ্রণ দেখিয়ে শুদ্ধ করুন।",
        "sources": [],
        "type": "written"
      },
      {
        "id": "W52",
        "topic": "bangla",
        "prompt": "সরকারি অনলাইন ফর্মের ভাষা সরল করার অনুরোধ জানিয়ে সংশ্লিষ্ট দপ্তরে একটি আবেদন লিখুন।",
        "sources": [],
        "type": "written"
      },
      {
        "id": "W53",
        "topic": "english",
        "prompt": "Write a 120-word report on a help desk that reduced long queues in a government office.",
        "sources": [],
        "type": "written"
      },
      {
        "id": "W54",
        "topic": "english",
        "prompt": "Transform into passive: “The office will email the receipt.” Then report: Nila said, “I have submitted my form.”",
        "sources": [],
        "type": "written"
      },
      {
        "id": "W55",
        "topic": "english",
        "prompt": "Translate: ‘কোনো তথ্য ভুল হলে আবেদনকারী নির্ধারিত সময়ের মধ্যে তা সংশোধন করতে পারবেন।’",
        "sources": [],
        "type": "written"
      },
      {
        "id": "W56",
        "topic": "english",
        "prompt": "Write a short formal email asking for clarification about the documents needed for an exam.",
        "sources": [],
        "type": "written"
      },
      {
        "id": "W57",
        "topic": "gk",
        "prompt": "জাতিসংঘ সাধারণ পরিষদ ও নিরাপত্তা পরিষদের গঠন এবং কার্যক্রমের দুটি পার্থক্য লিখুন।",
        "sources": [],
        "type": "written"
      },
      {
        "id": "W58",
        "topic": "gk",
        "prompt": "মুজিবনগর সরকারের গঠন, শপথ ও কূটনৈতিক কাজের ওপর একটি সংক্ষিপ্ত সময়রেখা লিখুন।",
        "sources": [],
        "type": "written"
      },
      {
        "id": "W59",
        "topic": "gk",
        "prompt": "ওজোন স্তর ক্ষয় ও জলবায়ু পরিবর্তনের মধ্যে প্রধান পার্থক্য ব্যাখ্যা করুন।",
        "sources": [],
        "type": "written"
      },
      {
        "id": "W60",
        "topic": "gk",
        "prompt": "বৈদ্যুতিক ক্ষমতা ও শক্তির পার্থক্য লিখুন। একটি ১০০ ওয়াটের বাতি ৫ ঘণ্টায় কত কিলোওয়াট-ঘণ্টা শক্তি ব্যবহার করবে?",
        "sources": [],
        "type": "written"
      },
      {
        "id": "W61",
        "topic": "programming",
        "prompt": "C-তে ৫ উপাদানের array থেকে সবচেয়ে বড় মান খুঁজতে loop লিখুন। [-5, -2, -9, -3, -1] দিয়ে পরীক্ষা করুন।",
        "sources": [],
        "type": "written"
      },
      {
        "id": "W62",
        "topic": "algorithms",
        "prompt": "Insertion sort দিয়ে [9, 3, 6, 2] সাজান। প্রতিটি insertion-এর পরে array লিখুন।",
        "sources": [],
        "type": "written"
      },
      {
        "id": "W63",
        "topic": "database",
        "prompt": "Ticket(id, status) টেবিলে প্রতিটি status-এর সংখ্যা বের করুন। দুইটির কম টিকিট আছে এমন status বাদ দিন।",
        "sources": [],
        "type": "written"
      },
      {
        "id": "W64",
        "topic": "networking",
        "prompt": "192.168.1.128/27 subnet-এর network, usable range এবং broadcast বের করুন।",
        "sources": [],
        "type": "written"
      },
      {
        "id": "W65",
        "topic": "bangla-sahityo",
        "prompt": "কাজী নজরুল ইসলামের জন্মমৃত্যু বর্ষ ও njihের দুটি গুরুত্বপূর্ণ রচনা লিখুন।",
        "sources": [],
        "type": "written"
      },
      {
        "id": "W66",
        "topic": "bangla-sahityo",
        "prompt": "বেগম রোকেয়ার নারী মুক্তির চিন্তধারা ও ‘সুলতানার স্বপ্ন’ গল্পের মূল বিষয়বস্তু ব্যাখ্যা করুন।",
        "sources": [],
        "type": "written"
      },
      {
        "id": "W67",
        "topic": "english-writing",
        "prompt": "Write a 150-word formal letter to a bank manager requesting an education loan. Mention course, amount, and repayment plan.",
        "sources": [],
        "type": "written"
      },
      {
        "id": "W68",
        "topic": "english-writing",
        "prompt": "Write a 120-word report on a cybersecurity training program conducted for government employees. State date, venue, topics covered, and outcome.",
        "sources": [],
        "type": "written"
      },
      {
        "id": "W69",
        "topic": "gk-science",
        "prompt": "পৃথিবীর বায়ুমণ্ডলের প্রধান গ্যাসের নাম ও তাদের approximate শতাংশ লিখুন।",
        "sources": [],
        "type": "written"
      },
      {
        "id": "W70",
        "topic": "gk-science",
        "prompt": "Newton-এর গতির তিনটি নীতি সংক্ষেপে লিখুন।",
        "sources": [],
        "type": "written"
      },
      {
        "id": "W71",
        "topic": "python-programming",
        "prompt": "Python-এ একটি লিস্ট থেকে জোড় সংখ্যা বের করার ফাংশন লিখুন। [1, 2, 3, 4, 5, 6] দিয়ে পরীক্ষা করুন।",
        "sources": [],
        "type": "written"
      },
      {
        "id": "W72",
        "topic": "python-programming",
        "prompt": "Python-এ একটি ফাইলে লাইন সংখ্যা গুনে প্রিন্ট করার কোড লিখুন।",
        "sources": [],
        "type": "written"
      },
      {
        "id": "W73",
        "topic": "web-technology",
        "prompt": "একটি সাধারণ HTML রেজিস্ট্রেশন ফর্মের কোড লিখুন যার নাম, ইমেইল ও পাসওয়ার্ড ফিল্ড থাকবে।",
        "sources": [],
        "type": "written"
      },
      {
        "id": "W74",
        "topic": "web-technology",
        "prompt": "CSS দিয়ে একটি ডিভের ব্যাকগ্রাউন্ড নীল করা ও ফন্ট সাইজ ১৬px করার কোড লিখুন।",
        "sources": [],
        "type": "written"
      },
      {
        "id": "W75",
        "topic": "cloud-basics",
        "prompt": "IaaS, PaaS ও SaaS-এর পার্থক্য এক টেবিলে লিখুন।",
        "sources": [],
        "type": "written"
      },
      {
        "id": "W76",
        "topic": "cloud-basics",
        "prompt": "ক্লাউড কম্পিউটিংয়ে ডাটা সুরক্ষার দুটি গুরুত্বপূর্ণobi লিখুন।",
        "sources": [],
        "type": "written"
      },
      {
        "id": "W77",
        "topic": "git-version-control",
        "prompt": "একটি নতুন গিট রেপোজিটরি তৈরি করে প্রথম কমিট করার ধাপগুলো লিখুন।",
        "sources": [],
        "type": "written"
      },
      {
        "id": "W78",
        "topic": "git-version-control",
        "prompt": "গিট ব্রাঞ্চ কী এবং একাধিক brandன்ச ব্যবস্থাপনা কীভাবে করা যায়?",
        "sources": [],
        "type": "written"
      },
      {
        "id": "W79",
        "topic": "ai-ml-basics",
        "prompt": "Supervised ও Unsupervised learning-এর পার্থক্য টেবিলে লিখুন।",
        "sources": [],
        "type": "written"
      },
      {
        "id": "W80",
        "topic": "ai-ml-basics",
        "prompt": "একটি মেশিন লার্নিং মডেল train ও test করার ধাপগুলো লিখুন।",
        "sources": [],
        "type": "written"
      },
      {
        "id": "AP26-M001",
        "topic": "bangla",
        "prompt": "কাউকে ‘আমড়াকাঠের ঢেঁকি’ বললে কী বোঝানো হয়?",
        "sources": [],
        "explanation": "বাগধারাটি অকেজো বা অপদার্থ ব্যক্তিকে বোঝায়।",
        "reference": "বিপিএসসি · ২৯ অক্টোবর ২০২৬ · প্রশ্ন ৮",
        "type": "mcq",
        "options": [
          "দৃঢ়প্রতিজ্ঞ",
          "অপদার্থ",
          "পরিশ্রমী",
          "ভীরু"
        ],
        "answer": 1,
        "mockOnly": true
      },
      {
        "id": "AP26-M002",
        "topic": "bangla",
        "prompt": "‘আম আঁটির ভেঁপু’ কোন উপন্যাসের সঙ্গে সম্পর্কিত?",
        "sources": [],
        "explanation": "অপু ও দুর্গার শৈশবের গল্প বিভূতিভূষণের পথের পাঁচালীর অংশ।",
        "reference": "বিপিএসসি · ২৯ অক্টোবর ২০২৬ · প্রশ্ন ১৩",
        "type": "mcq",
        "options": [
          "পথের পাঁচালী",
          "পদ্মা নদীর মাঝি",
          "পুতুলনাচের ইতিকথা",
          "আরণ্যক"
        ],
        "answer": 0,
        "mockOnly": true
      },
      {
        "id": "AP26-M003",
        "topic": "bangla",
        "prompt": "বাংলা ‘বর্ণপরিচয়’ কার লেখা?",
        "sources": [],
        "explanation": "বিদ্যাসাগর বাংলা বর্ণ ও প্রাথমিক পাঠ শেখানোর জন্য বর্ণপরিচয় লিখেছিলেন।",
        "reference": "বিপিএসসি · ২৯ অক্টোবর ২০২৬ · প্রশ্ন ৬০",
        "type": "mcq",
        "options": [
          "উইলিয়াম কেরি",
          "রাজা রামমোহন রায়",
          "ঈশ্বরচন্দ্র বিদ্যাসাগর",
          "বঙ্কিমচন্দ্র চট্টোপাধ্যায়"
        ],
        "answer": 2,
        "mockOnly": true
      },
      {
        "id": "AP26-M004",
        "topic": "bangla",
        "prompt": "ভাষাবিজ্ঞানে phonology-এর বাংলা পরিভাষা কোনটি?",
        "sources": [],
        "explanation": "ধ্বনিতত্ত্ব ভাষায় ধ্বনির বিন্যাস ও ভূমিকা নিয়ে আলোচনা করে।",
        "reference": "বিপিএসসি · ২৯ অক্টোবর ২০২৬ · প্রশ্ন ৭২",
        "type": "mcq",
        "options": [
          "ধ্বনিতত্ত্ব",
          "রূপতত্ত্ব",
          "বাক্যতত্ত্ব",
          "অর্থতত্ত্ব"
        ],
        "answer": 0,
        "mockOnly": true
      },
      {
        "id": "AP26-M005",
        "topic": "english",
        "prompt": "Identify the part of speech of “hereditary” in “The condition is hereditary.”",
        "sources": [],
        "explanation": "Hereditary বংশগত অর্থে condition-এর বৈশিষ্ট্য জানাচ্ছে।",
        "reference": "বিপিএসসি · ২৯ অক্টোবর ২০২৬ · প্রশ্ন ১৬",
        "type": "mcq",
        "options": [
          "adverb",
          "adjective",
          "verb",
          "noun"
        ],
        "answer": 1,
        "mockOnly": true
      },
      {
        "id": "AP26-M006",
        "topic": "english",
        "prompt": "Complete the sentence. She is good ___ solving puzzles.",
        "sources": [],
        "explanation": "কোনো কাজে দক্ষতা বোঝাতে good at + noun বা -ing রূপ বসে।",
        "reference": "বিপিএসসি · ২৯ অক্টোবর ২০২৬ · প্রশ্ন ২১",
        "type": "mcq",
        "options": [
          "with",
          "on",
          "to",
          "at"
        ],
        "answer": 3,
        "mockOnly": true
      },
      {
        "id": "AP26-M007",
        "topic": "english",
        "prompt": "Complete the request. Would you mind ___ the figures again?",
        "sources": [],
        "explanation": "Would you mind-এর পরে ক্রিয়ার -ing রূপ ব্যবহার করা হয়।",
        "reference": "বিপিএসসি · ২৯ অক্টোবর ২০২৬ · প্রশ্ন ৩৫",
        "type": "mcq",
        "options": [
          "checked",
          "checking",
          "to check",
          "check"
        ],
        "answer": 1,
        "mockOnly": true
      },
      {
        "id": "AP26-M008",
        "topic": "english",
        "prompt": "Complete the sentence. He dreams ___ opening a bookstore.",
        "sources": [],
        "explanation": "এখানে স্বপ্ন বা আকাঙ্ক্ষা বোঝাতে dreams of + -ing রূপটি যথাযথ।",
        "reference": "বিপিএসসি · ২৯ অক্টোবর ২০২৬ · প্রশ্ন ১০০",
        "type": "mcq",
        "options": [
          "in",
          "about to",
          "of",
          "by"
        ],
        "answer": 2,
        "mockOnly": true
      },
      {
        "id": "AP26-M009",
        "topic": "gk",
        "prompt": "স্বাধীন বাংলাদেশের প্রথম সংসদ নির্বাচন কোন সালে হয়?",
        "sources": [],
        "explanation": "বাংলাদেশের প্রথম জাতীয় সংসদ নির্বাচন অনুষ্ঠিত হয় ৭ মার্চ ১৯৭৩।",
        "reference": "বিপিএসসি · ২৯ অক্টোবর ২০২৬ · প্রশ্ন ৬",
        "type": "mcq",
        "options": [
          "১৯৭২",
          "১৯৭৪",
          "১৯৭৫",
          "১৯৭৩"
        ],
        "answer": 3,
        "mockOnly": true
      },
      {
        "id": "AP26-M010",
        "topic": "gk",
        "prompt": "CEDAW কোন বিষয় নিয়ে করা জাতিসংঘের সনদ?",
        "sources": [],
        "explanation": "নামটির পূর্ণরূপ Convention on the Elimination of All Forms of Discrimination Against Women।",
        "reference": "বিপিএসসি · ২৯ অক্টোবর ২০২৬ · প্রশ্ন ৪১",
        "type": "mcq",
        "options": [
          "শ্রমিকের নিরাপত্তা",
          "শিশুদের পুষ্টি",
          "নারীর প্রতি বৈষম্য দূর করা",
          "শরণার্থীদের আশ্রয়"
        ],
        "answer": 2,
        "mockOnly": true
      },
      {
        "id": "AP26-M011",
        "topic": "gk",
        "prompt": "আয়তনে দক্ষিণ আমেরিকার বৃহত্তম দেশ কোনটি?",
        "sources": [],
        "explanation": "দক্ষিণ আমেরিকার বৃহত্তম ভূখণ্ড ব্রাজিলের।",
        "reference": "বিপিএসসি · ২৯ অক্টোবর ২০২৬ · প্রশ্ন ৭৫",
        "type": "mcq",
        "options": [
          "পেরু",
          "ব্রাজিল",
          "কলম্বিয়া",
          "আর্জেন্টিনা"
        ],
        "answer": 1,
        "mockOnly": true
      },
      {
        "id": "AP26-M012",
        "topic": "gk",
        "prompt": "কোন গ্রহকে লাল গ্রহ বলা হয়?",
        "sources": [],
        "explanation": "মঙ্গলের পৃষ্ঠে লোহার অক্সাইডের জন্য লালচে দেখায়।",
        "reference": "বিপিএসসি · ২৯ অক্টোবর ২০২৬ · প্রশ্ন ৮৬",
        "type": "mcq",
        "options": [
          "শুক্র",
          "বৃহস্পতি",
          "মঙ্গল",
          "বুধ"
        ],
        "answer": 2,
        "mockOnly": true
      },
      {
        "id": "AP26-M013",
        "topic": "programming",
        "prompt": "C-তে x-এর মান ৭ করতে কোন বিবৃতিটি ব্যবহার করবেন?",
        "sources": [],
        "explanation": "একক সমান চিহ্ন মান বসায়। দ্বৈত সমান চিহ্ন মানের সমতা পরীক্ষা করে।",
        "reference": "বিপিএসসি · ২৯ অক্টোবর ২০২৬ · প্রশ্ন ২",
        "type": "mcq",
        "options": [
          "x != 7;",
          "x = 7;",
          "x <= 7;",
          "x == 7;"
        ],
        "answer": 1,
        "mockOnly": true
      },
      {
        "id": "AP26-M014",
        "topic": "programming",
        "prompt": "C-তে কোন লুপে শর্ত পরীক্ষা করার আগে লুপের দেহ একবার চলে?",
        "sources": [],
        "explanation": "do-while প্রথমে দেহ চালায়, পরে শর্ত পরীক্ষা করে।",
        "reference": "বিপিএসসি · ২৯ অক্টোবর ২০২৬ · প্রশ্ন ৪",
        "type": "mcq",
        "options": [
          "nested for",
          "while",
          "for",
          "do-while"
        ],
        "answer": 3,
        "mockOnly": true
      },
      {
        "id": "AP26-M015",
        "topic": "programming",
        "prompt": "Python-এ একটি সাধারণ ফাংশনের সংজ্ঞা শুরু করতে কোন কীওয়ার্ড বসে?",
        "sources": [],
        "explanation": "Python-এ def-এর পরে ফাংশনের নাম ও প্যারামিটার লেখা হয়।",
        "reference": "বিপিএসসি · ২৯ অক্টোবর ২০২৬ · প্রশ্ন ৫",
        "type": "mcq",
        "options": [
          "def",
          "function",
          "func",
          "define"
        ],
        "answer": 0,
        "mockOnly": true
      },
      {
        "id": "AP26-M016",
        "topic": "algorithms",
        "prompt": "সাজানো তালিকায় বাইনারি সার্চের সবচেয়ে খারাপ অবস্থার সময় জটিলতা কত?",
        "sources": [],
        "explanation": "প্রতি ধাপে খোঁজার অংশ প্রায় অর্ধেক হয়।",
        "reference": "বিপিএসসি · ২৯ অক্টোবর ২০২৬ · প্রশ্ন ১৯",
        "type": "mcq",
        "options": [
          "O(n)",
          "O(2ⁿ)",
          "O(log n)",
          "O(n²)"
        ],
        "answer": 2,
        "mockOnly": true
      },
      {
        "id": "AP26-M017",
        "topic": "networking",
        "prompt": "স্থানীয় নেটওয়ার্কে কোনো ডিভাইসকে স্বয়ংক্রিয়ভাবে IP ঠিকানা দেওয়ার জন্য কোন প্রোটোকল ব্যবহৃত হয়?",
        "sources": [],
        "explanation": "DHCP সার্ভার ডিভাইসকে IP ঠিকানা ও প্রয়োজনীয় নেটওয়ার্ক সেটিং দেয়।",
        "reference": "বিপিএসসি · ২৯ অক্টোবর ২০২৬ · প্রশ্ন ৪৬",
        "type": "mcq",
        "options": [
          "SMTP",
          "DHCP",
          "HTTP",
          "DNS"
        ],
        "answer": 1,
        "mockOnly": true
      },
      {
        "id": "AP26-M018",
        "topic": "networking",
        "prompt": "ওয়েব ঠিকানাকে URL বলা হয়। এর পূর্ণরূপ কী?",
        "sources": [],
        "explanation": "Uniform Resource Locator নেটওয়ার্কে কোনো রিসোর্সের ঠিকানা চিহ্নিত করে।",
        "reference": "বিপিএসসি · ২৯ অক্টোবর ২০২৬ · প্রশ্ন ৬৫",
        "type": "mcq",
        "options": [
          "Unified Reference List",
          "Universal Record Location",
          "Uniform Resource Link",
          "Uniform Resource Locator"
        ],
        "answer": 3,
        "mockOnly": true
      },
      {
        "id": "AP26-M019",
        "topic": "systems",
        "prompt": "১০ Ω রোধের দুই প্রান্তে ২০ V দিলে কারেন্ট ও শক্তি ব্যয়ের হার কত?",
        "sources": [],
        "explanation": "I = V/R = ২ A। P = VI = ৪০ W।",
        "reference": "বিপিএসসি · ২৯ অক্টোবর ২০২৬ · প্রশ্ন ৮১",
        "type": "mcq",
        "options": [
          "২ A ও ২০ W",
          "২ A ও ৪০ W",
          "৪ A ও ৮০ W",
          "০.৫ A ও ১০ W"
        ],
        "answer": 1,
        "mockOnly": true
      },
      {
        "id": "AP26-M020",
        "topic": "algorithms",
        "prompt": "প্রথম ঢোকানো উপাদানটি আগে বের হয় কোন ডেটা স্ট্রাকচারে?",
        "sources": [],
        "explanation": "Queue প্রথমে আসা উপাদান আগে সরায়, যেমন একটি সাধারণ সারি।",
        "reference": "বিপিএসসি · ২৯ অক্টোবর ২০২৬ · প্রশ্ন ৯৩",
        "type": "mcq",
        "options": [
          "Stack",
          "Graph",
          "Queue",
          "Binary tree"
        ],
        "answer": 2,
        "mockOnly": true
      },
      {
        "id": "APM-001",
        "topic": "bangla",
        "prompt": "‘যিনি আগে জন্মেছেন’ এক কথায় কী?",
        "sources": [],
        "explanation": "অগ্রজ শব্দে অগ্র মানে আগে এবং জ বোঝায় জন্মেছেন।",
        "type": "mcq",
        "options": [
          "অগ্রজ",
          "অনুজ",
          "সহজাত",
          "সহোদর"
        ],
        "answer": 0,
        "mockOnly": true,
        "archivedMock": true
      },
      {
        "id": "APM-002",
        "topic": "bangla",
        "prompt": "‘দিনরাত’ কোন সমাস?",
        "sources": [],
        "explanation": "দিন ও রাত দুই পদই সমানভাবে প্রধান।",
        "type": "mcq",
        "options": [
          "কর্মধারয়",
          "বহুব্রীহি",
          "দ্বিগু",
          "দ্বন্দ্ব"
        ],
        "answer": 3,
        "mockOnly": true,
        "archivedMock": true
      },
      {
        "id": "APM-003",
        "topic": "bangla",
        "prompt": "‘উত্থান’ শব্দের বিপরীতার্থক শব্দ কোনটি?",
        "sources": [],
        "explanation": "উত্থান মানে ওপরে ওঠা বা উন্নতি, পতন মানে নিচে পড়ে যাওয়া বা অবনতি।",
        "type": "mcq",
        "options": [
          "পতন",
          "উন্নতি",
          "প্রত্যাবর্তন",
          "উদ্ভব"
        ],
        "answer": 0,
        "mockOnly": true,
        "archivedMock": true
      },
      {
        "id": "APM-004",
        "topic": "bangla",
        "prompt": "শুদ্ধ বানান বেছে নিন।",
        "sources": [],
        "explanation": "সংশ্লিষ্ট বা সহযোগী অর্থে প্রমিত বানান আনুষঙ্গিক।",
        "type": "mcq",
        "options": [
          "আনুশঙ্গিক",
          "আনুষঙ্গিক",
          "অনুষঙ্গিক",
          "আনুসঙ্গিক"
        ],
        "answer": 1,
        "mockOnly": true,
        "archivedMock": true
      },
      {
        "id": "APM-005",
        "topic": "english",
        "prompt": "Complete the sentence. The results depend ___ the quality of the input.",
        "sources": [],
        "explanation": "কোনো কিছুর ওপর নির্ভরতা বোঝাতে depend on বসে।",
        "type": "mcq",
        "options": [
          "on",
          "to",
          "at",
          "for"
        ],
        "answer": 0,
        "mockOnly": true,
        "archivedMock": true
      },
      {
        "id": "APM-006",
        "topic": "english",
        "prompt": "Choose the correct form. Had the train left earlier, we ___ it.",
        "sources": [],
        "explanation": "অতীতের কাল্পনিক শর্তে ফল বোঝাতে would have + past participle বসে।",
        "type": "mcq",
        "options": [
          "will miss",
          "had missed",
          "will have missed",
          "would have missed"
        ],
        "answer": 3,
        "mockOnly": true,
        "archivedMock": true
      },
      {
        "id": "APM-007",
        "topic": "english",
        "prompt": "Which word is the opposite of ‘transparent’ when describing a material?",
        "sources": [],
        "explanation": "Opaque বস্তুর ভেতর দিয়ে দেখা যায় না।",
        "type": "mcq",
        "options": [
          "flexible",
          "smooth",
          "fragile",
          "opaque"
        ],
        "answer": 3,
        "mockOnly": true,
        "archivedMock": true
      },
      {
        "id": "APM-008",
        "topic": "english",
        "prompt": "Choose the correct expression. The consultant gave us ___.",
        "sources": [],
        "explanation": "Advice গণনা করা যায় না। আলাদা পরামর্শ গুনতে pieces of advice বলা হয়।",
        "type": "mcq",
        "options": [
          "two piece of advices",
          "two pieces of advice",
          "two advices",
          "an advice and advice"
        ],
        "answer": 1,
        "mockOnly": true,
        "archivedMock": true
      },
      {
        "id": "APM-009",
        "topic": "gk",
        "prompt": "বাংলাদেশের সংবিধান কার্যকর হয় কবে?",
        "sources": [],
        "explanation": "সংবিধান ৪ নভেম্বর গৃহীত হয় এবং ১৬ ডিসেম্বর ১৯৭২ কার্যকর হয়।",
        "type": "mcq",
        "options": [
          "১০ এপ্রিল ১৯৭১",
          "২৬ মার্চ ১৯৭১",
          "১৬ ডিসেম্বর ১৯৭২",
          "৪ নভেম্বর ১৯৭২"
        ],
        "answer": 2,
        "mockOnly": true,
        "archivedMock": true
      },
      {
        "id": "APM-010",
        "topic": "gk",
        "prompt": "ভূমিকম্পের তরঙ্গ রেকর্ড করে কোন যন্ত্র?",
        "sources": [],
        "explanation": "সিসমোগ্রাফ ভূমির কম্পন রেকর্ড করে।",
        "type": "mcq",
        "options": [
          "সিসমোগ্রাফ",
          "অ্যানিমোমিটার",
          "ব্যারোমিটার",
          "হাইগ্রোমিটার"
        ],
        "answer": 0,
        "mockOnly": true,
        "archivedMock": true
      },
      {
        "id": "APM-011",
        "topic": "gk",
        "prompt": "আন্তর্জাতিক বিচার আদালতের সদর দপ্তর কোন শহরে?",
        "sources": [],
        "explanation": "আন্তর্জাতিক বিচার আদালত নেদারল্যান্ডসের দ্য হেগে অবস্থিত।",
        "type": "mcq",
        "options": [
          "রোম",
          "প্যারিস",
          "দ্য হেগ",
          "ভিয়েনা"
        ],
        "answer": 2,
        "mockOnly": true,
        "archivedMock": true
      },
      {
        "id": "APM-012",
        "topic": "gk",
        "prompt": "বায়ুমণ্ডলে ওজোন স্তরের অধিকাংশ কোন স্তরে?",
        "sources": [],
        "explanation": "ওজোন স্তরের অধিকাংশ স্ট্র্যাটোস্ফিয়ারে থাকে।",
        "type": "mcq",
        "options": [
          "ট্রপোস্ফিয়ার",
          "মেসোস্ফিয়ার",
          "স্ট্র্যাটোস্ফিয়ার",
          "থার্মোস্ফিয়ার"
        ],
        "answer": 2,
        "mockOnly": true,
        "archivedMock": true
      },
      {
        "id": "APM-013",
        "topic": "programming",
        "prompt": "C-তে int x = 7; লিখে x % 3 হিসাব করলে ফল কী?",
        "sources": [],
        "explanation": "৭-কে ৩ দিয়ে ভাগ করলে ভাগশেষ ১। % ভাগশেষ দেয়।",
        "type": "mcq",
        "options": [
          "7",
          "2",
          "3",
          "1"
        ],
        "answer": 3,
        "mockOnly": true,
        "archivedMock": true
      },
      {
        "id": "APM-014",
        "topic": "programming",
        "prompt": "C-তে for (int i = 1; i <= 5; i += 2) লুপের দেহ কয়বার চলবে?",
        "sources": [],
        "explanation": "i-এর মান ১, ৩ ও ৫ হলে দেহ চলে। ৭ হলে শর্ত মেলে না।",
        "type": "mcq",
        "options": [
          "৪",
          "৫",
          "৩",
          "২"
        ],
        "answer": 2,
        "mockOnly": true,
        "archivedMock": true
      },
      {
        "id": "APM-015",
        "topic": "algorithms",
        "prompt": "৩, ৭, ১১, ১৮, ২৪-এর সাজানো তালিকায় বাইনারি সার্চে প্রথমে ১১ দেখা হলো। ১৮ খুঁজতে কোন অংশে যাবেন?",
        "sources": [],
        "explanation": "১৮ মাঝের মান ১১ থেকে বড়, তাই ডান অংশে খুঁজতে হবে।",
        "type": "mcq",
        "options": [
          "৩ ও ৭",
          "শুধু ১১",
          "শুধু ২৪",
          "১৮ ও ২৪"
        ],
        "answer": 3,
        "mockOnly": true,
        "archivedMock": true
      },
      {
        "id": "APM-016",
        "topic": "algorithms",
        "prompt": "খালি স্ট্যাকে ৪, তারপর ৯, তারপর ২ ঢোকানো হলো। পরপর দুইবার pop করলে কী বের হবে?",
        "sources": [],
        "explanation": "স্ট্যাক থেকে সর্বশেষ ঢোকানো মান আগে বের হয়।",
        "type": "mcq",
        "options": [
          "২, তারপর ৪",
          "৪, তারপর ৯",
          "৯, তারপর ২",
          "২, তারপর ৯"
        ],
        "answer": 3,
        "mockOnly": true,
        "archivedMock": true
      },
      {
        "id": "APM-017",
        "topic": "database",
        "prompt": "orders টেবিলে পাঁচটি সারি আছে, যার একটি amount হলো NULL। COUNT(amount) কত দেবে?",
        "sources": [],
        "explanation": "COUNT(column) শুধু NULL নয় এমন মান গোনে।",
        "type": "mcq",
        "options": [
          "০",
          "৫",
          "৪",
          "১"
        ],
        "answer": 2,
        "mockOnly": true,
        "archivedMock": true
      },
      {
        "id": "APM-018",
        "topic": "database",
        "prompt": "একই বিভাগের কর্মীদের গড় বেতন এক সারিতে বের করতে কোন SQL clause ব্যবহার করবেন?",
        "sources": [],
        "explanation": "GROUP BY বিভাগের সারিগুলোকে দলে রাখে। প্রতি দলে AVG দিয়ে গড় করা যায়।",
        "type": "mcq",
        "options": [
          "ORDER BY",
          "GROUP BY",
          "LIMIT",
          "DISTINCT"
        ],
        "answer": 1,
        "mockOnly": true,
        "archivedMock": true
      },
      {
        "id": "APM-019",
        "topic": "networking",
        "prompt": "সাধারণ লোকাল নেটওয়ার্কে একটি সুইচ শেখা MAC ঠিকানা ব্যবহার করে কী করে?",
        "sources": [],
        "explanation": "সুইচের টেবিল কোন MAC ঠিকানা কোন পোর্টে পৌঁছায় তা মনে রাখে।",
        "type": "mcq",
        "options": [
          "প্রসেসরের কাজ ভাগ করে",
          "ওয়েবপেজের লেখা সাজায়",
          "ডোমেইনের আইপি ঠিকানা খুঁজে দেয়",
          "নির্দিষ্ট পোর্টে ইথারনেট ফ্রেম পাঠায়"
        ],
        "answer": 3,
        "mockOnly": true,
        "archivedMock": true
      },
      {
        "id": "APM-020",
        "topic": "systems",
        "prompt": "দশমিক ১৩-এর বাইনারি রূপ কোনটি?",
        "sources": [],
        "explanation": "১৩ = ৮ + ৪ + ১। চার স্থানে বিট যথাক্রমে ১, ১, ০ ও ১।",
        "type": "mcq",
        "options": [
          "1110",
          "1011",
          "1100",
          "1101"
        ],
        "answer": 3,
        "mockOnly": true,
        "archivedMock": true
      }
    ]
  },
  {
    "id": "bank-ad-general",
    "name": "বাংলাদেশ ব্যাংক · সহকারী পরিচালক (সাধারণ)",
    "exam": "বাংলাদেশ ব্যাংকের নিজস্ব নিয়োগ · Job ID 302 (২০২৬)",
    "sector": "govt",
    "studyPlan": [
      "নম্বর বণ্টন দেখে বিষয় ধরে সময় ভাগ করুন। শুরুতে একটি বিগত প্রশ্নপত্র সময় ধরে সমাধান করে কোথায় বেশি সময় লাগছে লিখুন।",
      "প্রতিদিন শতকরা, সুদ ও অনুপাতের পাশাপাশি শর্তভিত্তিক যুক্তি অনুশীলন করুন। ব্যাংকিংয়ের জন্য বাংলাদেশ ব্যাংক থেকে মুদ্রানীতি এবং লেনদেন নিষ্পত্তির ধারণা পড়ুন।",
      "লিখিতের জন্য সপ্তাহে অন্তত একবার সাম্প্রতিক বিষয়ে বাংলা ও ইংরেজিতে লিখুন এবং একটি বাংলা অনুচ্ছেদ ইংরেজিতে অনুবাদ করুন।",
      "মক শেষে ভুল উত্তরের ব্যাখ্যা পড়ুন। হিসাবের ভুল, নিয়মের ভুল ও সময়ের অভাব আলাদা করে লিখলে কোনটি আবার পড়তে হবে বোঝা যায়।"
    ],
    "questionFile": "bank-ad-general.txt",
    "sourceQuestionFile": "bank-ad-general-paper-practice.txt",
    "reviewed": "2026-12-22",
    "patternLabel": "বাংলাদেশ ব্যাংক · সিলেবাস বিজ্ঞপ্তি",
    "patternSource": "https://erecruitment.bb.org.bd/career/20260504_bb_38.pdf",
    "writtenPattern": "লিখিত · ২০০ নম্বর · ২ ঘণ্টা",
    "mock": {
      "label": "Job ID 302-এর প্রিলিমিনারির অনুপাতে সংক্ষিপ্ত মক",
      "questionFile": "bank-ad-general-paper-mock.txt",
      "previousQuestionFile": "bank-ad-general-mock.txt",
      "minutes": 12,
      "penalty": 0.25,
      "distribution": {
        "bangla": 4,
        "english": 4,
        "math": 4,
        "banking": 2,
        "reasoning": 4,
        "ict": 2
      }
    },
    "groups": [
      {
        "id": "bangla",
        "name": "বাংলা",
        "symbol": "অ",
        "color": "green",
        "description": "ব্যাকরণ, শব্দার্থ ও বিশ্লেষণধর্মী লেখা"
      },
      {
        "id": "english",
        "name": "ইংরেজি",
        "symbol": "Aa",
        "color": "purple",
        "description": "ব্যাকরণ, শব্দভান্ডার, অনুবাদ ও লেখা"
      },
      {
        "id": "math",
        "name": "সাধারণ গণিত",
        "symbol": "∑",
        "color": "blue",
        "description": "শতকরা, সুদ, বীজগণিত ও জ্যামিতি"
      },
      {
        "id": "banking",
        "name": "আর্থিক ও ব্যাংকিং জ্ঞান",
        "symbol": "৳",
        "color": "green",
        "description": "কেন্দ্রীয় ব্যাংক, মুদ্রানীতি ও লেনদেন"
      },
      {
        "id": "reasoning",
        "name": "বিশ্লেষণী দক্ষতা",
        "symbol": "↔",
        "color": "purple",
        "description": "ধারা, শর্তের যুক্তি ও উপাত্ত বিশ্লেষণ"
      },
      {
        "id": "ict",
        "name": "মৌলিক আইসিটি",
        "symbol": "code",
        "color": "blue",
        "description": "কম্পিউটার, স্প্রেডশিট ও ইন্টারনেট"
      },
      {
        "id": "gk",
        "name": "সাধারণ জ্ঞান",
        "symbol": "globe",
        "color": "amber",
        "description": "লিখিত পরীক্ষার বাংলাদেশ ও আন্তর্জাতিক বিষয়াবলি"
      }
    ],
    "topics": [
      {
        "id": "bangla",
        "group": "bangla",
        "title": "বাংলা ব্যাকরণ ও বিশ্লেষণধর্মী লেখা",
        "read": [
          "বানান, বাক্যশুদ্ধি, কারক, সমাস ও সন্ধি",
          "বাগধারা, প্রবাদ, প্রায় সমোচ্চারিত শব্দ ও এক কথায় প্রকাশ",
          "সাম্প্রতিক সমস্যা নিয়ে নির্দিষ্ট বিষয়ের কেন্দ্রে থেকে লেখা"
        ],
        "lesson": "সমাস ভাঙতে আগে অর্থের সম্পর্কটি খুঁজুন। যে পদকে বোঝানো হচ্ছে সেটি সমাসের ভেতরে আছে, নাকি বাইরে কোনো ব্যক্তি বা বস্তু, তা দেখুন।",
        "example": "‘নীল যে আকাশ’ থেকে ‘নীলাকাশ’। নীল বিশেষণটি আকাশকেই বোঝাচ্ছে বলে এটি কর্মধারয় সমাস।",
        "sources": [
          [
            "এনসিটিবি · বাংলা ভাষার ব্যাকরণ ও নির্মিতি",
            "https://nctbguide.online/class-9-10/bangla-grammar/",
            "নবম–দশম শ্রেণির বইয়ের বানান, বাক্য, সমাস ও নির্মিতি"
          ]
        ]
      },
      {
        "id": "english",
        "group": "english",
        "title": "ইংরেজি ভাষা, অনুবাদ ও লেখা",
        "read": [
          "বাক্য গঠন, কর্তা ও ক্রিয়ার মিল, tense, finite ও non-finite verb",
          "Clause, phrase, reported speech, idiom, phrasal verb ও বাক্য পরিবর্তন",
          "বাংলা থেকে ইংরেজি অনুবাদ এবং সাম্প্রতিক বিষয়ে সংক্ষিপ্ত বিশ্লেষণ"
        ],
        "lesson": "বাক্যের ক্রিয়া বেছে নিতে মূল কর্তাটি খুঁজুন। কর্তার পরের বাক্যাংশে বহুবচন থাকলেও মূল কর্তা একবচন হলে ক্রিয়া তার সঙ্গে মিলবে।",
        "example": "The list of documents is on the desk. এখানে কর্তা list, তাই is বসেছে।",
        "sources": [
          [
            "British Council · B1–B2 Grammar",
            "https://learnenglish.britishcouncil.org/grammar/b1-b2-grammar",
            "Conditionals, passives ও reported speech"
          ],
          [
            "British Council · B2 Writing",
            "https://learnenglish.britishcouncil.org/skills/writing/b2-writing",
            "বিপরীত যুক্তি ও প্রমাণসহ essay লেখা"
          ]
        ]
      },
      {
        "id": "math",
        "group": "math",
        "title": "এসএসসি পর্যায়ের গণিত",
        "read": [
          "শতকরা, লাভ–ক্ষতি, ছাড় ও সুদ",
          "অনুপাত, গড়, মিশ্রণ, কাজ–সময় ও গতি–দূরত্ব",
          "সমীকরণ, ধারা, ক্ষেত্রফল ও ত্রিভুজ"
        ],
        "lesson": "শতকরা পরিবর্তনে কোন দামের ওপর হার বসছে, তা আগে ঠিক করুন। পরপর দুটি পরিবর্তনে দ্বিতীয় হারটি নতুন দামের ওপর বসে।",
        "example": "১,০০০ টাকা ২০% বাড়লে ১,২০০ টাকা। এরপর ২০% কমলে ৯৬০ টাকা।",
        "sources": [
          [
            "Khan Academy · Arithmetic",
            "https://www.khanacademy.org/math/arithmetic",
            "ভগ্নাংশ, দশমিক ও শতকরা"
          ],
          [
            "Khan Academy · Pre-algebra",
            "https://www.khanacademy.org/math/pre-algebra",
            "অনুপাত, সমীকরণ ও জ্যামিতির মৌলিক হিসাব"
          ]
        ]
      },
      {
        "id": "banking",
        "group": "banking",
        "title": "আর্থিক ও ব্যাংকিং জ্ঞান",
        "read": [
          "বাংলাদেশ ব্যাংকের কাজ, বাণিজ্যিক ব্যাংক, আমানত ও ঋণ",
          "মূল্যস্ফীতি, মুদ্রানীতি, বৈদেশিক মুদ্রা ও রেমিট্যান্স",
          "আন্তঃব্যাংক লেনদেন ও নিষ্পত্তি"
        ],
        "lesson": "মুদ্রানীতি হলো সুদ ও ঋণ পরিস্থিতিকে প্রভাবিত করতে কেন্দ্রীয় ব্যাংকের নেওয়া ব্যবস্থা। মূল্যস্ফীতি বেশি হলে নীতি সুদহার বাড়িয়ে ঋণের চাহিদা কমানোর চেষ্টা করা হতে পারে।",
        "example": "আয় একই রেখে মাসের বাজার খরচ ৫,০০০ থেকে ৫,৫০০ টাকা হলে পরিবারের ক্রয়ক্ষমতা কমে।",
        "sources": [
          [
            "বাংলাদেশ ব্যাংক · কেন্দ্রীয় ব্যাংকের ভূমিকা",
            "https://www.bb.org.bd/en/index.php/financialsystems/regulator",
            "মুদ্রানীতির উদ্দেশ্য ও তদারকি"
          ],
          [
            "বাংলাদেশ ব্যাংক · পেমেন্ট সিস্টেম",
            "https://www.bb.org.bd/en/index.php/financialactivity/paysystems",
            "আন্তঃব্যাংক অর্থ স্থানান্তর ও নিষ্পত্তি"
          ]
        ]
      },
      {
        "id": "reasoning",
        "group": "reasoning",
        "title": "বিশ্লেষণী যুক্তি ও উপাত্ত",
        "read": [
          "সংখ্যা ও অক্ষরের ধারা, অবস্থান ও ক্রম",
          "শর্ত থেকে নিশ্চিত সিদ্ধান্ত, বিপরীত উদাহরণ ও যুক্তির দুর্বলতা",
          "সারণি ও উপাত্ত থেকে তুলনা, সম্ভাবনা ও সিদ্ধান্ত"
        ],
        "lesson": "প্রদত্ত শর্তে কোন সিদ্ধান্তটি সব সম্ভাব্য অবস্থায় সত্য, তা দেখুন। একটি পাল্টা উদাহরণ পেলেই বোঝা যায় সিদ্ধান্তটি নিশ্চিত নয়।",
        "example": "সব প্রশিক্ষণার্থী কর্মী। এ তথ্য থেকে কোনো একজন কর্মী অবশ্যই প্রশিক্ষণার্থী, এমন সিদ্ধান্ত আসে না।",
        "sources": [
          [
            "Khan Academy · সারণি থেকে সম্ভাবনা",
            "https://www.khanacademy.org/test-prep/v2-sat-math/x0fcc98a58ba3bea7%3Aproblem-solving-and-data-analysis-easier/x0fcc98a58ba3bea7%3Aprobability-and-relative-frequency-easier/a/v2-sat-lesson-probability-and-relative-frequency",
            "সারি ও কলাম থেকে প্রয়োজনীয় সংখ্যা বাছাই"
          ]
        ]
      },
      {
        "id": "ict",
        "group": "ict",
        "title": "কম্পিউটার, স্প্রেডশিট ও ইন্টারনেট",
        "read": [
          "হার্ডওয়্যার, অপারেটিং সিস্টেম, মেমোরি ও ফাইল",
          "স্প্রেডশিটে সেল, সূত্র, সাজানো ও ছাঁকনি",
          "ইন্টারনেট, ই-মেইল, ব্যাকআপ ও অ্যাকাউন্ট সুরক্ষা"
        ],
        "lesson": "স্প্রেডশিটে একটি সূত্র কপি করলে সাধারণ সেল ঠিকানা নতুন অবস্থান অনুযায়ী বদলায়। সারি বা কলামের সামনে ডলার চিহ্ন বসিয়ে সেটি স্থির রাখা যায়।",
        "example": "A2*B2 এক সারি নিচে কপি করলে A3*B3 হয়। A2*$B$2 কপি করলে A3*$B$2 হয়।",
        "sources": [
          [
            "LearnFree · Computer Basics",
            "https://edu.gcfglobal.org/en/computerbasics/",
            "কম্পিউটারের অংশ, অপারেটিং সিস্টেম ও ইন্টারনেট"
          ],
          [
            "LearnFree · Excel Formulas",
            "https://edu.gcfglobal.org/en/excelformulas/",
            "সাধারণ সূত্র ও পরিবর্তনশীল বা স্থির সেল ঠিকানা"
          ]
        ]
      },
      {
        "id": "gk",
        "group": "gk",
        "title": "সাধারণ জ্ঞান · লিখিত",
        "read": [
          "বাংলাদেশের সংবিধান, রাষ্ট্র পরিচালনা ও ইতিহাস",
          "জাতিসংঘ ও আন্তর্জাতিক অর্থনৈতিক প্রতিষ্ঠান",
          "বাংলাদেশ ও বিশ্বের সাম্প্রতিক অর্থনৈতিক ঘটনাপ্রবাহ"
        ],
        "lesson": "সংক্ষিপ্ত উত্তরে প্রথম বাক্যে নির্দিষ্ট তথ্য দিন। ব্যাখ্যা চাইলে দ্বিতীয় বাক্যে প্রতিষ্ঠানটির কাজ বা ঘটনার প্রভাব লিখুন।",
        "example": "জাতিসংঘের প্রতিষ্ঠা ১৯৪৫ সালে। এর একটি প্রধান উদ্দেশ্য আন্তর্জাতিক শান্তি ও নিরাপত্তা বজায় রাখা।",
        "sources": [
          [
            "বাংলাদেশ কোড · সংবিধান",
            "https://bdlaws.minlaw.gov.bd/act-367.html",
            "প্রস্তাবনা, রাষ্ট্র পরিচালনার মূলনীতি ও মৌলিক অধিকার"
          ],
          [
            "জাতিসংঘ · About Us",
            "https://www.un.org/en/about-us",
            "প্রতিষ্ঠা, উদ্দেশ্য ও প্রধান অঙ্গসংস্থা"
          ]
        ]
      }
    ],
    "questions": [
      {
        "id": "BB26-P001",
        "topic": "english",
        "prompt": "A speaker gives laconic answers, often using just two or three words. What does “laconic” mean?",
        "sources": [],
        "explanation": "Laconic অর্থ খুব কম কথায় নিজের বক্তব্য প্রকাশ করেন এমন।",
        "reference": "বাংলাদেশ ব্যাংক · ১৭ জুলাই ২০২৬ · প্রশ্ন ১৫",
        "type": "mcq",
        "options": [
          "speaking very loudly",
          "speaking informally",
          "speaking unclearly",
          "using few words"
        ],
        "answer": 3
      },
      {
        "id": "BB26-P002",
        "topic": "bangla",
        "prompt": "‘কতক’ শব্দের সন্ধি বিচ্ছেদ কোনটি?",
        "sources": [],
        "explanation": "কত ও এক একত্রিত হয়ে কতক হয়েছে।",
        "reference": "বাংলাদেশ ব্যাংক · ১৭ জুলাই ২০২৬ · প্রশ্ন ৩৬",
        "type": "mcq",
        "options": [
          "ক + তক",
          "কৎ + অক",
          "কত + অক্ষ",
          "কত + এক"
        ],
        "answer": 3
      },
      {
        "id": "BB26-P003",
        "topic": "math",
        "prompt": "গুণোত্তর ধারার তৃতীয় পদ ১২ ও ষষ্ঠ পদ ৯৬ হলে প্রথম আট পদের যোগফল কত?",
        "sources": [],
        "explanation": "অনুপাতের ঘন ৯৬ ÷ ১২ = ৮। অনুপাত ২, প্রথম পদ ৩। যোগফল ৩ × (২⁸ − ১) = ৭৬৫।",
        "reference": "বাংলাদেশ ব্যাংক · ১৭ জুলাই ২০২৬ · প্রশ্ন ৪৯",
        "type": "mcq",
        "options": [
          "৭৬৫",
          "৫১০",
          "৩৮৪",
          "১,০২০"
        ],
        "answer": 0
      },
      {
        "id": "BB26-P004",
        "topic": "reasoning",
        "prompt": "তালিকায় একজন ওপর থেকে সপ্তম ও নিচ থেকে ২৬তম। তালিকায় মোট কয়জন আছেন?",
        "sources": [],
        "explanation": "দুই দিকের অবস্থান যোগ করলে ওই ব্যক্তিকে দুবার ধরা হয়। ৭ + ২৬ − ১ = ৩২।",
        "reference": "বাংলাদেশ ব্যাংক · ১৭ জুলাই ২০২৬ · প্রশ্ন ৬৬",
        "type": "mcq",
        "options": [
          "৩২",
          "৩১",
          "৩৩",
          "৩৫"
        ],
        "answer": 0
      },
      {
        "id": "BB26-P005",
        "topic": "banking",
        "prompt": "মূল্যস্ফীতি কমাতে কেন্দ্রীয় ব্যাংক সংকোচনমূলক মুদ্রানীতি নিলে কোন পদক্ষেপটি নিতে পারে?",
        "sources": [],
        "explanation": "নীতি সুদহার বাড়ালে ঋণের ব্যয় বাড়ার চাপ তৈরি হয় এবং চাহিদা কমতে পারে।",
        "reference": "বাংলাদেশ ব্যাংক · ১৭ জুলাই ২০২৬ · প্রশ্ন ৮৪",
        "type": "mcq",
        "options": [
          "নীতি সুদহার বাড়ানো",
          "নীতি সুদহার কমানো",
          "খোলা বাজারে সরকারি সিকিউরিটি কেনা",
          "ব্যাংকের নগদ জমার প্রয়োজন কমানো"
        ],
        "answer": 0
      },
      {
        "id": "BB26-P006",
        "topic": "ict",
        "prompt": "কম্পিউটার চালুর সময় অপারেটিং সিস্টেমের আগে হার্ডওয়্যার প্রস্তুত করে কোন ফার্মওয়্যার?",
        "sources": [],
        "explanation": "BIOS বা UEFI হার্ডওয়্যার চালু করে এবং অপারেটিং সিস্টেম লোড হওয়ার কাজ শুরু করে।",
        "reference": "বাংলাদেশ ব্যাংক · ১৭ জুলাই ২০২৬ · প্রশ্ন ৯৬",
        "type": "mcq",
        "options": [
          "ব্রাউজার",
          "ওয়ার্ড প্রসেসর",
          "ফাইল ম্যানেজার",
          "BIOS বা UEFI"
        ],
        "answer": 3
      },
      {
        "id": "BB26-W001",
        "topic": "bangla",
        "prompt": "ক্ষুদ্র উদ্যোক্তাদের ব্যবসা বড় করতে প্রযুক্তি কীভাবে সাহায্য করে? দুটি উদাহরণ দিয়ে বাংলায় বিশ্লেষণধর্মী লেখা লিখুন।",
        "sources": [],
        "reference": "বাংলাদেশ ব্যাংক · ৭ আগস্ট ২০২৬ · লিখিত ১(ক)",
        "type": "written"
      },
      {
        "id": "BB26-W002",
        "topic": "english",
        "prompt": "Can remittances support labour migration while weakening domestic production? Discuss the benefits and the risks in English.",
        "sources": [],
        "reference": "বাংলাদেশ ব্যাংক · ৭ আগস্ট ২০২৬ · লিখিত ২(ক)",
        "type": "written"
      },
      {
        "id": "BB26-W003",
        "topic": "math",
        "prompt": "কেজিতে ৪৫ ও ৬০ টাকা দামের দুই ধরনের চাল মিশিয়ে ৬৬ টাকায় বিক্রি করলে ২০% লাভ হয়। প্রথম চালের দাম ৭৫ টাকা হলে আগের অনুপাতে মিশিয়ে ২০% লাভের জন্য মিশ্রণটি কেজিতে কত দামে বিক্রি করতে হবে?",
        "sources": [],
        "reference": "বাংলাদেশ ব্যাংক · ৭ আগস্ট ২০২৬ · লিখিত ৩(ক)",
        "type": "written"
      },
      {
        "id": "BB26-W004",
        "topic": "reasoning",
        "prompt": "সরাসরি পাওয়া অর্থনৈতিক তথ্য বিশ্লেষণ করে কৃত্রিম বুদ্ধিমত্তা মুদ্রানীতি কমিটির চেয়ে ভালো সিদ্ধান্ত নিতে পারে কি? পক্ষে ও বিপক্ষে যুক্তি দিন।",
        "sources": [],
        "reference": "বাংলাদেশ ব্যাংক · ৭ আগস্ট ২০২৬ · লিখিত ৮(খ)",
        "type": "written"
      },
      {
        "id": "AD-M001",
        "topic": "bangla",
        "prompt": "কোন বানানটি শুদ্ধ?",
        "sources": [],
        "explanation": "মৃত্যুপথযাত্রী অর্থে প্রমিত বানান ‘মুমূর্ষু’।",
        "type": "mcq",
        "options": [
          "মুমূর্ষূ",
          "মুমূর্ষু",
          "মুমুর্ষু",
          "মুমুর্ষূ"
        ],
        "answer": 1
      },
      {
        "id": "AD-M002",
        "topic": "bangla",
        "prompt": "‘অনধিকার’ শব্দে উপসর্গ কোনটি?",
        "sources": [],
        "explanation": "‘অধিকার’ শব্দের আগে ‘অন্’ যুক্ত হয়ে অভাব বা নিষেধ বোঝাচ্ছে।",
        "type": "mcq",
        "options": [
          "অন্",
          "কার",
          "অধি",
          "অধিকার"
        ],
        "answer": 0
      },
      {
        "id": "AD-M003",
        "topic": "bangla",
        "prompt": "‘দেবালয়’ শব্দের সন্ধি বিচ্ছেদ কোনটি?",
        "sources": [],
        "explanation": "দেব শব্দের শেষের অ এবং আলয়ের প্রথম আ মিলে আ হয়েছে।",
        "type": "mcq",
        "options": [
          "দেবা + লয়",
          "দেবী + আলয়",
          "দেব + আলয়",
          "দেব + লয়"
        ],
        "answer": 2
      },
      {
        "id": "AD-M004",
        "topic": "bangla",
        "prompt": "‘মা-বাবা’ কোন সমাস?",
        "sources": [],
        "explanation": "‘মা ও বাবা’ অর্থে দুই পদই সমানভাবে প্রধান।",
        "type": "mcq",
        "options": [
          "অব্যয়ীভাব",
          "বহুব্রীহি",
          "দ্বন্দ্ব",
          "দ্বিগু"
        ],
        "answer": 2
      },
      {
        "id": "AD-M005",
        "topic": "bangla",
        "prompt": "‘সে কলম দিয়ে লিখল’ বাক্যে ‘কলম দিয়ে’ কোন কারক?",
        "sources": [],
        "explanation": "লেখার উপকরণ কলম। যে উপকরণে কাজ হয়, সেটি করণ কারক।",
        "type": "mcq",
        "options": [
          "অপাদান",
          "কর্ম",
          "করণ",
          "অধিকরণ"
        ],
        "answer": 2
      },
      {
        "id": "AD-M006",
        "topic": "bangla",
        "prompt": "‘আকাশকুসুম’ বাগধারার অর্থ কী?",
        "sources": [],
        "explanation": "আকাশে ফুল ফোটার মতো অসম্ভব কল্পনা বোঝায়।",
        "type": "mcq",
        "options": [
          "আকস্মিক সুখবর",
          "সহজ সমাধান",
          "অলীক কল্পনা",
          "নিশ্চিত প্রাপ্তি"
        ],
        "answer": 2
      },
      {
        "id": "AD-M007",
        "topic": "bangla",
        "prompt": "‘যিনি অল্প কথা বলেন’ এক কথায় কী?",
        "sources": [],
        "explanation": "মিত অর্থ পরিমিত। মিতভাষী ব্যক্তি কম কথা বলেন।",
        "type": "mcq",
        "options": [
          "বাচাল",
          "মিতভাষী",
          "বাকপটু",
          "সুবক্তা"
        ],
        "answer": 1
      },
      {
        "id": "AD-M008",
        "topic": "bangla",
        "prompt": "‘কৃতজ্ঞ’ শব্দের বিপরীত কোনটি?",
        "sources": [],
        "explanation": "‘অকৃতজ্ঞ’ বিশেষণটি উপকারের স্বীকৃতি দেন না এমন ব্যক্তিকে বোঝায়।",
        "type": "mcq",
        "options": [
          "উদাসীন",
          "অকৃতজ্ঞ",
          "অজ্ঞ",
          "কৃতঘ্নতা"
        ],
        "answer": 1
      },
      {
        "id": "AD-M009",
        "topic": "bangla",
        "prompt": "কোন বাক্যটি প্রমিত?",
        "sources": [],
        "explanation": "‘সবাই’ তৃতীয় পুরুষ। সম্মানসূচক ক্রিয়া ‘ছিলেন’ তার সঙ্গে মেলে।",
        "type": "mcq",
        "options": [
          "সভায় সবাই উপস্থিত ছিলেন।",
          "সভায় সবাই উপস্থিত ছিলাম।",
          "সভায় সকলেই উপস্থিত ছিলাম।",
          "সভায় সবাই উপস্থিত ছিলেনরা।"
        ],
        "answer": 0
      },
      {
        "id": "AD-M010",
        "topic": "bangla",
        "prompt": "‘অবদান’ ও ‘অবধান’ শব্দের অর্থ যথাক্রমে কী?",
        "sources": [],
        "explanation": "কেউ কাজে অবদান রাখেন। কোনো বিষয়ে অবধান করার অর্থ মনোযোগ দেওয়া।",
        "type": "mcq",
        "options": [
          "দান বা ভূমিকা এবং মনোযোগ",
          "মূল্য ও সময়",
          "মনোযোগ এবং দান বা ভূমিকা",
          "প্রমাণ ও অনুমতি"
        ],
        "answer": 0
      },
      {
        "id": "AD-M011",
        "topic": "bangla",
        "prompt": "‘হাতের পাঁচ’ বাগধারার অর্থ কী?",
        "sources": [],
        "explanation": "প্রয়োজনে কাজে লাগানোর মতো শেষ অবলম্বনকে ‘হাতের পাঁচ’ বলা হয়।",
        "type": "mcq",
        "options": [
          "শেষ সম্বল",
          "বিপুল লাভ",
          "সহায়তার হাত",
          "হিসাবের ভুল"
        ],
        "answer": 0
      },
      {
        "id": "AD-M012",
        "topic": "bangla",
        "prompt": "‘গ্রন্থাগার’ শব্দে ‘আগার’ কী বোঝায়?",
        "sources": [],
        "explanation": "গ্রন্থ ও আগার মিলে বই রাখার স্থান বোঝাচ্ছে।",
        "type": "mcq",
        "options": [
          "লেখক",
          "গণনা",
          "বহনকারী",
          "রাখার স্থান"
        ],
        "answer": 3
      },
      {
        "id": "AD-M013",
        "topic": "bangla",
        "prompt": "‘পদ্মপাতা’ শব্দটির যথাযথ ব্যাসবাক্য কোনটি?",
        "sources": [],
        "explanation": "ব্যাসবাক্য সমাসবদ্ধ শব্দের অর্থ খুলে বলে। এখানে পাতাটি পদ্মের।",
        "type": "mcq",
        "options": [
          "পদ্মের পাতা",
          "পাতার পদ্ম",
          "পদ্ম ও পাতা",
          "পদ্মের মতো পাতা"
        ],
        "answer": 0
      },
      {
        "id": "AD-M014",
        "topic": "bangla",
        "prompt": "‘ঘরে আলো জ্বলছে’ বাক্যে ‘ঘরে’ কোন কারক?",
        "sources": [],
        "explanation": "আলো জ্বলার স্থান ঘর, তাই অধিকরণ কারক।",
        "type": "mcq",
        "options": [
          "অধিকরণ",
          "করণ",
          "কর্তৃ",
          "কর্ম"
        ],
        "answer": 0
      },
      {
        "id": "AD-M015",
        "topic": "bangla",
        "prompt": "‘লিখিত’ শব্দের বিপরীত অর্থ কোনটিতে?",
        "sources": [],
        "explanation": "‘অলিখিত’ এমন কিছু বোঝায় যা লিখে রাখা হয়নি।",
        "type": "mcq",
        "options": [
          "অলিখিত",
          "লিপিবদ্ধ",
          "লিখন",
          "লেখ্য"
        ],
        "answer": 0
      },
      {
        "id": "AD-M016",
        "topic": "bangla",
        "prompt": "‘অরণ্যে রোদন’ বলতে কী বোঝায়?",
        "sources": [],
        "explanation": "লোকালয় থেকে দূরে কান্নার মতো, আবেদনটি শোনার কেউ নেই।",
        "type": "mcq",
        "options": [
          "পুরোনো ঘটনা স্মরণ",
          "এমন আবেদন যা কেউ শোনে না",
          "আনন্দ প্রকাশ",
          "হঠাৎ বিপদ"
        ],
        "answer": 1
      },
      {
        "id": "AD-M017",
        "topic": "bangla",
        "prompt": "কোন বানানটি শুদ্ধ?",
        "sources": [],
        "explanation": "‘স্বায়ত্ত’ ও ‘শাসন’ মিলে ‘স্বায়ত্তশাসন’।",
        "type": "mcq",
        "options": [
          "সায়ত্তশাসন",
          "স্বায়ত্বশাসন",
          "স্বায়ত্তশাসন",
          "স্বায়ত্ত্বশাসন"
        ],
        "answer": 2
      },
      {
        "id": "AD-M018",
        "topic": "bangla",
        "prompt": "‘গমন’ শব্দের বিপরীতার্থক শব্দ কোনটি?",
        "sources": [],
        "explanation": "গমন অর্থ যাওয়া, আগমন অর্থ আসা।",
        "type": "mcq",
        "options": [
          "প্রস্থান",
          "নির্গমন",
          "যাত্রা",
          "আগমন"
        ],
        "answer": 3
      },
      {
        "id": "AD-M019",
        "topic": "bangla",
        "prompt": "‘তিনি ঢাকা থেকে এলেন’ বাক্যে ‘ঢাকা থেকে’ কোন কারক?",
        "sources": [],
        "explanation": "যেখান থেকে আগমন বা বিচ্ছেদ, সেটি অপাদান কারক।",
        "type": "mcq",
        "options": [
          "কর্ম",
          "করণ",
          "অপাদান",
          "অধিকরণ"
        ],
        "answer": 2
      },
      {
        "id": "AD-M020",
        "topic": "bangla",
        "prompt": "‘যা আগে কখনো ঘটেনি’ এক কথায় কী?",
        "sources": [],
        "explanation": "‘অভূতপূর্ব’ অর্থ আগে ঘটেনি বা দেখা যায়নি এমন।",
        "type": "mcq",
        "options": [
          "অব্যক্ত",
          "অনভিপ্রেত",
          "অভূতপূর্ব",
          "অনিবার্য"
        ],
        "answer": 2
      },
      {
        "id": "AD-M021",
        "topic": "bangla",
        "prompt": "‘যত গর্জে তত বর্ষে না’ প্রবাদটির নিহিতার্থ কোনটি?",
        "sources": [],
        "explanation": "গর্জনের তুলনায় বৃষ্টি কম হওয়ার উদাহরণে কথার তুলনায় কাজ কম বোঝানো হয়েছে।",
        "type": "mcq",
        "options": [
          "সময়মতো কাজ করা",
          "কঠোর পরিশ্রমে সাফল্য",
          "বিপদে ধৈর্য রাখা",
          "কথার তুলনায় কাজ কম"
        ],
        "answer": 3
      },
      {
        "id": "AD-M022",
        "topic": "english",
        "prompt": "Complete the sentence. The list of overdue payments ___ on the desk.",
        "sources": [],
        "explanation": "বাক্যের মূল কর্তা list একবচন, তাই is বসে।",
        "type": "mcq",
        "options": [
          "are",
          "is",
          "have been",
          "were"
        ],
        "answer": 1
      },
      {
        "id": "AD-M023",
        "topic": "english",
        "prompt": "Which sentence reports ‘I am busy’ correctly when reporting it later?",
        "sources": [],
        "explanation": "বক্তা she এবং said অতীতকাল। তাই am বদলে was হয়েছে।",
        "type": "mcq",
        "options": [
          "She said that I was busy.",
          "She said that she had busy.",
          "She said that she was busy.",
          "She told that she is busy."
        ],
        "answer": 2
      },
      {
        "id": "AD-M024",
        "topic": "english",
        "prompt": "Complete the sentence. If I had checked the figures, I ___ the error.",
        "sources": [],
        "explanation": "অতীতে ঘটেনি এমন শর্তের ফল বোঝাতে would have + past participle বসে।",
        "type": "mcq",
        "options": [
          "would notice",
          "had noticed",
          "will notice",
          "would have noticed"
        ],
        "answer": 3
      },
      {
        "id": "AD-M025",
        "topic": "english",
        "prompt": "Which is the passive form of ‘The team approved the request’?",
        "sources": [],
        "explanation": "Request কাজটির প্রাপক, তাই তাকে আগে বসিয়ে অতীতকালের was approved ব্যবহার করা হয়েছে।",
        "type": "mcq",
        "options": [
          "The team was approved by the request.",
          "The request was approved by the team.",
          "The request approved the team.",
          "The request is approved by the team yesterday."
        ],
        "answer": 1
      },
      {
        "id": "AD-M026",
        "topic": "english",
        "prompt": "Choose the correct preposition. She is responsible ___ verifying the entries.",
        "sources": [],
        "explanation": "কোনো কাজের দায়িত্ব বোঝাতে responsible for ব্যবহৃত হয়।",
        "type": "mcq",
        "options": [
          "into",
          "of",
          "at",
          "for"
        ],
        "answer": 3
      },
      {
        "id": "AD-M027",
        "topic": "english",
        "prompt": "Which word is closest in meaning to ‘prudent’?",
        "sources": [],
        "explanation": "Prudent বোঝায় সিদ্ধান্ত নেওয়ার আগে ঝুঁকি বিবেচনা করেন এমন ব্যক্তি।",
        "type": "mcq",
        "options": [
          "rigid",
          "cautious",
          "careless",
          "swift"
        ],
        "answer": 1
      },
      {
        "id": "AD-M028",
        "topic": "english",
        "prompt": "Which word is opposite in meaning to ‘scarce’?",
        "sources": [],
        "explanation": "Scarce মানে অপ্রতুল। Plentiful মানে প্রচুর।",
        "type": "mcq",
        "options": [
          "plentiful",
          "limited",
          "rare",
          "costly"
        ],
        "answer": 0
      },
      {
        "id": "AD-M029",
        "topic": "english",
        "prompt": "What does ‘rule out’ mean in ‘We cannot rule out a data-entry error’?",
        "sources": [],
        "explanation": "Rule out অর্থ কোনো কিছুকে সম্ভাবনার তালিকা থেকে বাদ দেওয়া।",
        "type": "mcq",
        "options": [
          "eliminate as a possibility",
          "write down",
          "investigate thoroughly",
          "make a rule"
        ],
        "answer": 0
      },
      {
        "id": "AD-M030",
        "topic": "english",
        "prompt": "Complete the sentence. She has worked here ___ 2021.",
        "sources": [],
        "explanation": "নির্দিষ্ট শুরুর সময় 2021 থাকায় since বসেছে।",
        "type": "mcq",
        "options": [
          "since",
          "by",
          "for",
          "across"
        ],
        "answer": 0
      },
      {
        "id": "AD-M031",
        "topic": "english",
        "prompt": "Choose the correct article. It took ___ hour to check the file.",
        "sources": [],
        "explanation": "Hour-এর h উচ্চারিত হয় না। শব্দের শুরুতে স্বরধ্বনি থাকায় an বসে।",
        "type": "mcq",
        "options": [
          "an",
          "a",
          "many",
          "the most"
        ],
        "answer": 0
      },
      {
        "id": "AD-M032",
        "topic": "english",
        "prompt": "Which expression contains a non-finite verb in ‘She plans to review the file’?",
        "sources": [],
        "explanation": "‘To review’ হলো infinitive। এর রূপ কর্তা বা কালের সঙ্গে বদলায় না।",
        "type": "mcq",
        "options": [
          "to review",
          "plans",
          "the file",
          "she plans"
        ],
        "answer": 0
      },
      {
        "id": "AD-M033",
        "topic": "english",
        "prompt": "Choose the correct word. The report contains ___ errors than the previous one.",
        "sources": [],
        "explanation": "Errors গুনে বলা যায় এবং বহুবচন। তুলনায় fewer বসে।",
        "type": "mcq",
        "options": [
          "much",
          "little",
          "less",
          "fewer"
        ],
        "answer": 3
      },
      {
        "id": "AD-M034",
        "topic": "english",
        "prompt": "Which is a dependent clause?",
        "sources": [],
        "explanation": "Because-যুক্ত অংশটিতে কর্তা ও ক্রিয়া আছে এবং পূর্ণ বাক্য হতে মূল অংশ লাগে।",
        "type": "mcq",
        "options": [
          "the system was offline",
          "the broken system",
          "because the system was offline",
          "during the outage"
        ],
        "answer": 2
      },
      {
        "id": "AD-M035",
        "topic": "english",
        "prompt": "Complete the sentence. By the time we arrived, the meeting ___.",
        "sources": [],
        "explanation": "আমরা পৌঁছানোর আগেই সভা শেষ হয়েছিল। আগের ঘটনাটিতে past perfect বসে।",
        "type": "mcq",
        "options": [
          "had ended",
          "will end",
          "would end tomorrow",
          "has ended tomorrow"
        ],
        "answer": 0
      },
      {
        "id": "AD-M036",
        "topic": "english",
        "prompt": "What does ‘on the same page’ mean in a team meeting?",
        "sources": [],
        "explanation": "কথার অর্থ হলো সবার বোঝাপড়া বা অবস্থান এক হওয়া।",
        "type": "mcq",
        "options": [
          "in agreement about what is being discussed",
          "in the same room",
          "changing the subject",
          "reading a shared document"
        ],
        "answer": 0
      },
      {
        "id": "AD-M037",
        "topic": "english",
        "prompt": "Choose the correct verb. One of the applications ___ missing.",
        "sources": [],
        "explanation": "One মূল কর্তা। তাই একবচন is বসে।",
        "type": "mcq",
        "options": [
          "were",
          "have been",
          "is",
          "are"
        ],
        "answer": 2
      },
      {
        "id": "AD-M038",
        "topic": "english",
        "prompt": "Complete the sentence. Despite ___ tired, he checked the last file.",
        "sources": [],
        "explanation": "Despite-এর পরে বিশেষ্য বা -ing রূপ ব্যবহার করা যায়। এখানে being বসে।",
        "type": "mcq",
        "options": [
          "being",
          "is",
          "be",
          "was"
        ],
        "answer": 0
      },
      {
        "id": "AD-M039",
        "topic": "english",
        "prompt": "Choose the word that best completes the sentence. The auditor found a ___ between the recorded amount and the receipt.",
        "sources": [],
        "explanation": "Discrepancy মানে দুটি হিসাব বা তথ্যের মধ্যে অমিল।",
        "type": "mcq",
        "options": [
          "discount",
          "deposit",
          "duration",
          "discrepancy"
        ],
        "answer": 3
      },
      {
        "id": "AD-M040",
        "topic": "english",
        "prompt": "Choose the sentence with correct parallel structure.",
        "sources": [],
        "explanation": "একই তালিকার তিনটি কাজই -ing রূপে লেখা হয়েছে।",
        "type": "mcq",
        "options": [
          "Her tasks include checking forms, updating records, and answering calls.",
          "Her tasks include to check forms, updating records, and answer calls.",
          "Her tasks include check forms, updating records, and to answer calls.",
          "Her tasks include checking forms, to update records, and answering calls."
        ],
        "answer": 0
      },
      {
        "id": "AD-M041",
        "topic": "english",
        "prompt": "Complete the sentence. The manager asked ___ the report was ready.",
        "sources": [],
        "explanation": "হ্যাঁ বা না উত্তর হয় এমন প্রশ্ন পরোক্ষভাবে জানাতে whether বসে।",
        "type": "mcq",
        "options": [
          "whether",
          "whose",
          "which of",
          "whom"
        ],
        "answer": 0
      },
      {
        "id": "AD-M042",
        "topic": "english",
        "prompt": "What does ‘carry out’ mean in ‘The team will carry out an audit’?",
        "sources": [],
        "explanation": "Carry out an audit অর্থ নিরীক্ষা সম্পন্ন করা।",
        "type": "mcq",
        "options": [
          "postpone",
          "perform",
          "withdraw",
          "record the date of"
        ],
        "answer": 1
      },
      {
        "id": "AD-M043",
        "topic": "math",
        "prompt": "৮,০০০ টাকার ওপর বার্ষিক ৭.৫% হারে দুই বছরে সরল সুদ কত?",
        "sources": [],
        "explanation": "৮,০০০ × ০.০৭৫ × ২ = ১,২০০ টাকা।",
        "type": "mcq",
        "options": [
          "৬০০ টাকা",
          "১,৫০০ টাকা",
          "১,২০০ টাকা",
          "১,২৪৫ টাকা"
        ],
        "answer": 2
      },
      {
        "id": "AD-M044",
        "topic": "math",
        "prompt": "১০,০০০ টাকায় বার্ষিক ১০% হারে দুই বছরে চক্রবৃদ্ধি সুদ কত?",
        "sources": [],
        "explanation": "দুই বছর পর মোট ১০,০০০ × ১.১² = ১২,১০০। আসল বাদে ২,১০০।",
        "type": "mcq",
        "options": [
          "২,২০০ টাকা",
          "২,০০০ টাকা",
          "১,১০০ টাকা",
          "২,১০০ টাকা"
        ],
        "answer": 3
      },
      {
        "id": "AD-M045",
        "topic": "math",
        "prompt": "১,৬০০ টাকার পণ্যে ১৫% ছাড়ের পরে ছাড়কৃত দামে ৫% কর যোগ হলে মোট কত?",
        "sources": [],
        "explanation": "ছাড়ে মূল্য ১,৩৬০ টাকা। তার ৫% বা ৬৮ টাকা যোগ করলে ১,৪২৮।",
        "type": "mcq",
        "options": [
          "১,৪২৮ টাকা",
          "১,৪৮০ টাকা",
          "১,৩৬০ টাকা",
          "১,৪৪০ টাকা"
        ],
        "answer": 0
      },
      {
        "id": "AD-M046",
        "topic": "math",
        "prompt": "৬০০ টাকায় কেনা একটি পণ্য ৬৯০ টাকায় বিক্রিতে লাভ কত শতাংশ?",
        "sources": [],
        "explanation": "লাভ ৯০ টাকা। ক্রয়মূল্যের তুলনায় ৯০ ÷ ৬০০ × ১০০ = ১৫%।",
        "type": "mcq",
        "options": [
          "২০%",
          "১৩%",
          "১৫%",
          "১২%"
        ],
        "answer": 2
      },
      {
        "id": "AD-M047",
        "topic": "math",
        "prompt": "দুটি শাখার জমার অনুপাত ৫:৭ এবং মোট জমা ৩৬ লাখ টাকা। বড় শাখার জমা কত?",
        "sources": [],
        "explanation": "মোট ১২ ভাগের ৭ ভাগ। ৩৬ ÷ ১২ × ৭ = ২১ লাখ।",
        "type": "mcq",
        "options": [
          "১৮ লাখ",
          "২১ লাখ",
          "১৫ লাখ",
          "২৪ লাখ"
        ],
        "answer": 1
      },
      {
        "id": "AD-M048",
        "topic": "math",
        "prompt": "পাঁচ সংখ্যার গড় ১৮। আরেকটি সংখ্যা ৩০ যোগ করলে নতুন গড় কত?",
        "sources": [],
        "explanation": "প্রথম যোগফল ৯০। নতুন গড় (৯০ + ৩০) ÷ ৬ = ২০।",
        "type": "mcq",
        "options": [
          "১৮",
          "২২",
          "২০",
          "২৪"
        ],
        "answer": 2
      },
      {
        "id": "AD-M049",
        "topic": "math",
        "prompt": "৩ লিটার ২০% লবণের দ্রবণের সঙ্গে ২ লিটার ১০% দ্রবণ মেশালে, আয়তন যোগ হয় ধরে নতুন ঘনত্ব কত?",
        "sources": [],
        "explanation": "মিশ্রণের ঘনত্ব (৩ × ২০% + ২ × ১০%) ÷ ৫ = ১৬%।",
        "type": "mcq",
        "options": [
          "১৪%",
          "১৫%",
          "১৮%",
          "১৬%"
        ],
        "answer": 3
      },
      {
        "id": "AD-M050",
        "topic": "math",
        "prompt": "রুবি একটি কাজ ৬ ঘণ্টায় এবং ইমরান ১২ ঘণ্টায় করেন। একসঙ্গে কাজটি করতে কত সময় লাগবে?",
        "sources": [],
        "explanation": "প্রতি ঘণ্টায় তাঁরা পুরো কাজের ১/৬ + ১/১২ = ১/৪ অংশ করেন।",
        "type": "mcq",
        "options": [
          "৬ ঘণ্টা",
          "৪ ঘণ্টা",
          "৩ ঘণ্টা",
          "৯ ঘণ্টা"
        ],
        "answer": 1
      },
      {
        "id": "AD-M051",
        "topic": "math",
        "prompt": "সমান দূরত্বে যাওয়ার গতি ৩০ ও ফেরার গতি ৬০ কিমি/ঘণ্টা। পুরো যাত্রার গড় গতি কত?",
        "sources": [],
        "explanation": "প্রতিদিকে ৬০ কিমি ধরলে মোট দূরত্ব ১২০ এবং সময় ৩ ঘণ্টা।",
        "type": "mcq",
        "options": [
          "৩৫ কিমি/ঘণ্টা",
          "৫০ কিমি/ঘণ্টা",
          "৪৫ কিমি/ঘণ্টা",
          "৪০ কিমি/ঘণ্টা"
        ],
        "answer": 3
      },
      {
        "id": "AD-M052",
        "topic": "math",
        "prompt": "3x − 7 = 2x + 8 হলে x কত?",
        "sources": [],
        "explanation": "দুই দিক থেকে 2x বাদ দিয়ে 7 যোগ করলে x = 15।",
        "type": "mcq",
        "options": [
          "8",
          "15",
          "1",
          "−15"
        ],
        "answer": 1
      },
      {
        "id": "AD-M053",
        "topic": "math",
        "prompt": "x + y = 16 ও x − y = 4 হলে y কত?",
        "sources": [],
        "explanation": "দুই সমীকরণ যোগ করে x = 10। তাই y = 16 − 10 = 6।",
        "type": "mcq",
        "options": [
          "6",
          "12",
          "10",
          "8"
        ],
        "answer": 0
      },
      {
        "id": "AD-M054",
        "topic": "math",
        "prompt": "একটি আয়তক্ষেত্রের পরিসীমা ৩৬ মিটার ও দৈর্ঘ্য ১১ মিটার। ক্ষেত্রফল কত?",
        "sources": [],
        "explanation": "দৈর্ঘ্য ও প্রস্থের যোগফল ১৮। প্রস্থ ৭ এবং ক্ষেত্রফল ১১ × ৭।",
        "type": "mcq",
        "options": [
          "৭৭ বর্গমিটার",
          "৬৬ বর্গমিটার",
          "১২১ বর্গমিটার",
          "৮৮ বর্গমিটার"
        ],
        "answer": 0
      },
      {
        "id": "AD-M055",
        "topic": "math",
        "prompt": "সমকোণী ত্রিভুজের অতিভুজ ১৩ সেমি এবং একটি লম্ব বাহু ৫ সেমি। ক্ষেত্রফল কত?",
        "sources": [],
        "explanation": "অপর লম্ব বাহু √(১৩² − ৫²) = ১২। ক্ষেত্রফল ৫ × ১২ ÷ ২।",
        "type": "mcq",
        "options": [
          "৬০ বর্গসেমি",
          "৩২.৫ বর্গসেমি",
          "২৫ বর্গসেমি",
          "৩০ বর্গসেমি"
        ],
        "answer": 3
      },
      {
        "id": "AD-M056",
        "topic": "math",
        "prompt": "একটি বৃত্তের ব্যাস ১৪ সেমি। π = ২২/৭ ধরলে ক্ষেত্রফল কত?",
        "sources": [],
        "explanation": "ব্যাসার্ধ ৭। ক্ষেত্রফল π × ৭² = ১৫৪।",
        "type": "mcq",
        "options": [
          "৩০৮ বর্গসেমি",
          "৬১৬ বর্গসেমি",
          "১৫৪ বর্গসেমি",
          "৪৪ বর্গসেমি"
        ],
        "answer": 2
      },
      {
        "id": "AD-M057",
        "topic": "math",
        "prompt": "৫, ৯, ১৩, … সমান্তর ধারার ১২তম পদ কত?",
        "sources": [],
        "explanation": "প্রতি ধাপে ৪ বাড়ে। প্রথম পদ থেকে ১২তম পদে ১১টি ধাপ।",
        "type": "mcq",
        "options": [
          "৪৮",
          "৫৩",
          "৪৯",
          "৪৫"
        ],
        "answer": 2
      },
      {
        "id": "AD-M058",
        "topic": "math",
        "prompt": "২৪ ও ৩৬-এর লঘিষ্ঠ সাধারণ গুণিতক কত?",
        "sources": [],
        "explanation": "মৌলিক গুণনীয়কের সর্বোচ্চ ঘাত নিয়ে ২³ × ৩² = ৭২।",
        "type": "mcq",
        "options": [
          "১০৮",
          "৭২",
          "১২",
          "১৪৪"
        ],
        "answer": 1
      },
      {
        "id": "AD-M059",
        "topic": "math",
        "prompt": "একটি শাখায় আমানত ৮০ লাখ থেকে ৯২ লাখ হলো। বৃদ্ধির হার কত?",
        "sources": [],
        "explanation": "বৃদ্ধির হার ১২ ÷ ৮০ × ১০০ = ১৫%।",
        "type": "mcq",
        "options": [
          "১৫%",
          "২০%",
          "১৩%",
          "১২%"
        ],
        "answer": 0
      },
      {
        "id": "AD-M060",
        "topic": "math",
        "prompt": "একটি কল ৪ ঘণ্টায় ট্যাংক ভরে, অন্যটি পূর্ণ ট্যাংক ৬ ঘণ্টায় খালি করে। একসঙ্গে খুললে খালি ট্যাংক কত সময়ে ভরবে?",
        "sources": [],
        "explanation": "প্রতি ঘণ্টায় ট্যাংকের ১/৪ − ১/৬ = ১/১২ অংশ ভরে।",
        "type": "mcq",
        "options": [
          "২৪ ঘণ্টা",
          "১২ ঘণ্টা",
          "৫ ঘণ্টা",
          "১০ ঘণ্টা"
        ],
        "answer": 1
      },
      {
        "id": "AD-M061",
        "topic": "math",
        "prompt": "একটি আয়তক্ষেত্রের দৈর্ঘ্য ২০% বাড়িয়ে প্রস্থ ১০% কমালে ক্ষেত্রফল কীভাবে বদলাবে?",
        "sources": [],
        "explanation": "নতুন ক্ষেত্রফল পুরোনোর ১.২০ × ০.৯০ = ১.০৮ গুণ।",
        "type": "mcq",
        "options": [
          "৮% কমবে",
          "৮% বাড়বে",
          "১০% বাড়বে",
          "২% কমবে"
        ],
        "answer": 1
      },
      {
        "id": "AD-M062",
        "topic": "math",
        "prompt": "৯০ লিটার মিশ্রণে দুধ ও পানির অনুপাত ৭:২। কত লিটার পানি যোগ করলে অনুপাত ৭:৫ হবে?",
        "sources": [],
        "explanation": "দুধ ৭০ ও পানি ২০ লিটার। নতুন অনুপাতে পানি ৫০ লিটার দরকার।",
        "type": "mcq",
        "options": [
          "২৫ লিটার",
          "৩০ লিটার",
          "২০ লিটার",
          "৫০ লিটার"
        ],
        "answer": 1
      },
      {
        "id": "AD-M063",
        "topic": "math",
        "prompt": "দুটি সংখ্যার গড় ২৪ এবং পার্থক্য ৮। বড় সংখ্যাটি কত?",
        "sources": [],
        "explanation": "বড় সংখ্যাটি গড় থেকে পার্থক্যের অর্ধেক বা ৪ বেশি।",
        "type": "mcq",
        "options": [
          "২৬",
          "৩২",
          "২০",
          "২৮"
        ],
        "answer": 3
      },
      {
        "id": "AD-M064",
        "topic": "banking",
        "prompt": "বাংলাদেশে মুদ্রানীতি প্রণয়ন ও বাস্তবায়নের প্রধান দায়িত্ব কোন প্রতিষ্ঠানের?",
        "sources": [],
        "explanation": "কেন্দ্রীয় ব্যাংক হিসেবে বাংলাদেশ ব্যাংক মুদ্রানীতির দায়িত্ব পালন করে।",
        "type": "mcq",
        "options": [
          "বাংলাদেশ ব্যাংক",
          "বাংলাদেশ সিকিউরিটিজ অ্যান্ড এক্সচেঞ্জ কমিশন",
          "বাংলাদেশ পরিসংখ্যান ব্যুরো",
          "জাতীয় রাজস্ব বোর্ড"
        ],
        "answer": 0
      },
      {
        "id": "AD-M065",
        "topic": "banking",
        "prompt": "মূল্যস্ফীতির সবচেয়ে কাছের সংজ্ঞা কোনটি?",
        "sources": [],
        "explanation": "মূল্যস্ফীতি সামগ্রিক মূল্যস্তরকে বোঝায়।",
        "type": "mcq",
        "options": [
          "সময়ের সঙ্গে পণ্য ও সেবার সাধারণ মূল্যস্তরের বৃদ্ধি",
          "একটি নির্দিষ্ট পণ্যের মূল্য বৃদ্ধি",
          "মোট রপ্তানি কমে যাওয়া",
          "জাতীয় আয় কমে যাওয়া"
        ],
        "answer": 0
      },
      {
        "id": "AD-M066",
        "topic": "banking",
        "prompt": "নীতি সুদহার বাড়লে অন্য শর্ত একই থাকলে ঋণগ্রহীতার ওপর সাধারণত কী চাপ পড়ে?",
        "sources": [],
        "explanation": "নীতি সুদহার বাড়লে অর্থায়নের খরচের মাধ্যমে ঋণের হার বাড়ার চাপ তৈরি হয়।",
        "type": "mcq",
        "options": [
          "ঋণের মেয়াদ বাধ্যতামূলকভাবে দ্বিগুণ",
          "সব ঋণের মূলধন মওকুফ",
          "নতুন ঋণের ব্যয় কমার চাপ",
          "নতুন ঋণের ব্যয় বাড়ার চাপ"
        ],
        "answer": 3
      },
      {
        "id": "AD-M067",
        "topic": "banking",
        "prompt": "প্রবাসী কর্মীর বিদেশে উপার্জিত অর্থ দেশে পাঠানোকে কী বলে?",
        "sources": [],
        "explanation": "প্রবাসীরা নিজ দেশে অর্থ পাঠালে তা প্রবাসী আয় হিসেবে পরিচিত।",
        "type": "mcq",
        "options": [
          "শুল্ক",
          "প্রবাসী আয় বা রেমিট্যান্স",
          "প্রত্যক্ষ কর",
          "মূলধনী ক্ষতি"
        ],
        "answer": 1
      },
      {
        "id": "AD-M068",
        "topic": "banking",
        "prompt": "ব্যাংকের হিসাবের দৃষ্টিতে গ্রাহকের আমানত সাধারণত কী?",
        "sources": [],
        "explanation": "আমানতের শর্ত অনুযায়ী গ্রাহককে টাকা ফেরত দেওয়ার দায় ব্যাংকের থাকে।",
        "type": "mcq",
        "options": [
          "সুদ আয়",
          "স্থায়ী সম্পদ",
          "শেয়ার মূলধন",
          "দায়"
        ],
        "answer": 3
      },
      {
        "id": "AD-M069",
        "topic": "banking",
        "prompt": "ব্যাংকের দেওয়া ঋণের বকেয়া আসল সাধারণত কী হিসেবে দেখানো হয়?",
        "sources": [],
        "explanation": "ঋণগ্রহীতার কাছ থেকে টাকা ফেরত পাওয়ার দাবি ব্যাংকের সম্পদ।",
        "type": "mcq",
        "options": [
          "আমানত দায়",
          "পরিচালন ব্যয়",
          "শেয়ার মূলধন",
          "সম্পদ"
        ],
        "answer": 3
      },
      {
        "id": "AD-M070",
        "topic": "banking",
        "prompt": "ব্যাংকিংয়ে তারল্য বলতে মূলত কী বোঝায়?",
        "sources": [],
        "explanation": "পর্যাপ্ত নগদ বা দ্রুত নগদ করা যায় এমন সম্পদ থাকলে তাৎক্ষণিক দায় মেটানো যায়।",
        "type": "mcq",
        "options": [
          "দীর্ঘমেয়াদি ঋণের মেয়াদ",
          "সময়মতো নগদ পরিশোধের সামর্থ্য",
          "বার্ষিক মুনাফার হার",
          "মোট কর্মীর সংখ্যা"
        ],
        "answer": 1
      },
      {
        "id": "AD-M071",
        "topic": "banking",
        "prompt": "KYC-এর মূল উদ্দেশ্য কী?",
        "sources": [],
        "explanation": "Know Your Customer প্রক্রিয়ায় গ্রাহকের পরিচয় ও প্রাসঙ্গিক তথ্য যাচাই করা হয়।",
        "type": "mcq",
        "options": [
          "নগদ নোট মুদ্রণ",
          "আমানতের সুদ নির্ধারণ",
          "শাখার ভাড়া নির্ধারণ",
          "গ্রাহকের পরিচয় জেনে যাচাই করা"
        ],
        "answer": 3
      },
      {
        "id": "AD-M072",
        "topic": "banking",
        "prompt": "RTGS ব্যবস্থায় সাধারণত লেনদেন কীভাবে নিষ্পত্তি হয়?",
        "sources": [],
        "explanation": "Real-Time Gross Settlement-এ প্রতিটি স্থানান্তর তার সম্পূর্ণ পরিমাণে আলাদা করে নিষ্পত্তি হয়।",
        "type": "mcq",
        "options": [
          "কেবল কাগজের চেক বদল করে",
          "প্রতিটি লেনদেন আলাদা করে বাস্তব সময়ে",
          "দিনের শেষে শুধু নিট পার্থক্য দিয়ে",
          "মাসের শেষে একত্র করে"
        ],
        "answer": 1
      },
      {
        "id": "AD-M073",
        "topic": "banking",
        "prompt": "ঋণের বিপরীতে বন্ধক রাখার প্রধান উদ্দেশ্য কী?",
        "sources": [],
        "explanation": "ঋণ পরিশোধ না হলে চুক্তি ও আইন অনুযায়ী বন্ধকী সম্পদ থেকে পাওনা আদায়ের সুযোগ থাকে।",
        "type": "mcq",
        "options": [
          "আমানতের মেয়াদ বাড়ানো",
          "ঋণের কিস্তি স্বয়ংক্রিয়ভাবে পরিশোধ করা",
          "কেন্দ্রীয় ব্যাংকের নীতি হার বদলানো",
          "খেলাপ হলে ঋণ আদায়ে নিরাপত্তা দেওয়া"
        ],
        "answer": 3
      },
      {
        "id": "AD-M074",
        "topic": "banking",
        "prompt": "১ মার্কিন ডলারের দাম ১১০ টাকা থেকে ১২০ টাকা হলো। ডলারের বিপরীতে টাকার কী পরিবর্তন হয়েছে?",
        "sources": [],
        "explanation": "এক ডলার কিনতে বেশি টাকা লাগছে, তাই ডলারের তুলনায় টাকার মূল্য কমেছে।",
        "type": "mcq",
        "options": [
          "টাকার মূল্য একই থেকেছে",
          "টাকার মূল্য বেড়েছে",
          "টাকার অবমূল্যায়ন হয়েছে",
          "দুই মুদ্রার মান সমান হয়েছে"
        ],
        "answer": 2
      },
      {
        "id": "AD-M075",
        "topic": "reasoning",
        "prompt": "ধারার পরের সংখ্যা কত? ২, ৫, ১০, ১৭, ২৬, …",
        "sources": [],
        "explanation": "পার্থক্য ৩, ৫, ৭ ও ৯। পরের পার্থক্য ১১।",
        "type": "mcq",
        "options": [
          "৩৫",
          "৩৭",
          "৩৯",
          "৪১"
        ],
        "answer": 1
      },
      {
        "id": "AD-M076",
        "topic": "reasoning",
        "prompt": "ধারার পরের জোড়া কোনটি? AZ, BY, CX, DW, …",
        "sources": [],
        "explanation": "প্রথম অক্ষর এগোয়, দ্বিতীয়টি পিছোয়।",
        "type": "mcq",
        "options": [
          "EV",
          "EU",
          "EX",
          "FV"
        ],
        "answer": 0
      },
      {
        "id": "AD-M077",
        "topic": "reasoning",
        "prompt": "সব ক্যাশিয়ার কর্মী এবং কোনো কর্মী বহিরাগত নন। কোন সিদ্ধান্তটি নিশ্চিত?",
        "sources": [],
        "explanation": "ক্যাশিয়াররা কর্মীদের অন্তর্ভুক্ত। কর্মী ও বহিরাগত দলের কোনো মিল নেই।",
        "type": "mcq",
        "options": [
          "কিছু ক্যাশিয়ার বহিরাগত।",
          "কোনো ক্যাশিয়ার বহিরাগত নন।",
          "সব বহিরাগত কর্মী।",
          "সব কর্মী ক্যাশিয়ার।"
        ],
        "answer": 1
      },
      {
        "id": "AD-M078",
        "topic": "reasoning",
        "prompt": "ফাইল জমা পড়লে রসিদ তৈরি হয়। একটি ফাইলের রসিদ তৈরি হয়নি। প্রদত্ত নিয়ম মেনে কোনটি নিশ্চিত?",
        "sources": [],
        "explanation": "জমা হলে রসিদ হতো। রসিদ না থাকায় নিয়ম অনুযায়ী জমা হয়নি।",
        "type": "mcq",
        "options": [
          "ফাইলটি অবশ্যই হারিয়েছে।",
          "ফাইলটি জমা পড়েনি।",
          "ফাইলটি জমা পড়েছে।",
          "ফাইলটি অনুমোদিত।"
        ],
        "answer": 1
      },
      {
        "id": "AD-M079",
        "topic": "reasoning",
        "prompt": "রিমার পর করিম, করিমের পর তুলি, আর তুলির পর জসিম বসেছেন। এই চারজনের মধ্যে তৃতীয় কে?",
        "sources": [],
        "explanation": "শর্তে ক্রম রিমা, করিম, তুলি, জসিম।",
        "type": "mcq",
        "options": [
          "রিমা",
          "করিম",
          "তুলি",
          "জসিম"
        ],
        "answer": 2
      },
      {
        "id": "AD-M080",
        "topic": "reasoning",
        "prompt": "১৮ জনের লাইনে সাবা সামনে থেকে সপ্তম। পেছন থেকে তাঁর অবস্থান কততম?",
        "sources": [],
        "explanation": "অবস্থান ১৮ − ৭ + ১ = ১২। সাবাকে উভয় দিকের গণনায় ধরা হয়।",
        "type": "mcq",
        "options": [
          "১৩তম",
          "১০ম",
          "১২তম",
          "১১তম"
        ],
        "answer": 2
      },
      {
        "id": "AD-M081",
        "topic": "reasoning",
        "prompt": "উত্তর দিকে ৪ কিমি, পূর্ব দিকে ৩ কিমি, তারপর দক্ষিণ দিকে ৪ কিমি গেলে শুরুর জায়গা থেকে কোন দিকে থাকবেন?",
        "sources": [],
        "explanation": "উত্তর ও দক্ষিণের পথ সমান। শুধু ৩ কিমি পূর্ব দিকে সরেছেন।",
        "type": "mcq",
        "options": [
          "পশ্চিম",
          "দক্ষিণ",
          "পূর্ব",
          "উত্তর"
        ],
        "answer": 2
      },
      {
        "id": "AD-M082",
        "topic": "reasoning",
        "prompt": "আজ মঙ্গলবার হলে ১৭ দিন পর কী বার?",
        "sources": [],
        "explanation": "১৭ দিনের মধ্যে দুই পূর্ণ সপ্তাহ বাদে থাকে ৩ দিন।",
        "type": "mcq",
        "options": [
          "শনিবার",
          "বৃহস্পতিবার",
          "শুক্রবার",
          "রবিবার"
        ],
        "answer": 2
      },
      {
        "id": "AD-M083",
        "topic": "reasoning",
        "prompt": "৪০ জনের মধ্যে ২৪ জন বাংলা ও ১৮ জন ইংরেজি অনুশীলন করেন। দুই বিষয়ই করেন ১০ জন। অন্তত একটি করেন কতজন?",
        "sources": [],
        "explanation": "দুই দলের যোগফলে একই ১০ জন দুবার এসেছে। ২৪ + ১৮ − ১০ = ৩২।",
        "type": "mcq",
        "options": [
          "৩২ জন",
          "২২ জন",
          "৩০ জন",
          "৪২ জন"
        ],
        "answer": 0
      },
      {
        "id": "AD-M084",
        "topic": "reasoning",
        "prompt": "টেবিলে তিনটি শাখার লক্ষ্যমাত্রা ও অর্জন যথাক্রমে ক ৮০ ও ৭২, খ ৫০ ও ৪৮, গ ১০০ ও ৯১। লক্ষ্যমাত্রার সবচেয়ে বেশি শতাংশ অর্জন করেছে কে?",
        "sources": [],
        "explanation": "ক ৯০%, খ ৯৬% এবং গ ৯১% অর্জন করেছে।",
        "type": "mcq",
        "options": [
          "খ",
          "ক ও গ সমান",
          "গ",
          "ক"
        ],
        "answer": 0
      },
      {
        "id": "AD-M085",
        "topic": "reasoning",
        "prompt": "শাখা ক-এর এপ্রিল ও মে মাসে আবেদন ৪০ ও ৬০। শাখা খ-এর ৮০ ও ১০০। কোনটির শতকরা বৃদ্ধি বেশি?",
        "sources": [],
        "explanation": "উভয় শাখায় ২০টি বাড়লেও শুরুর সংখ্যা ভিন্ন। ক-তে ৫০%, খ-তে ২৫%।",
        "type": "mcq",
        "options": [
          "দুই শাখায় সমান",
          "খ",
          "ক",
          "হিসাব করা যায় না"
        ],
        "answer": 2
      },
      {
        "id": "AD-M086",
        "topic": "reasoning",
        "prompt": "বাক্সে ৩টি লাল, ৫টি নীল ও ২টি সাদা বল আছে। এলোমেলো একটি বল তুললে নীল না হওয়ার সম্ভাবনা কত?",
        "sources": [],
        "explanation": "নীল ছাড়া ৫টি বল আছে, মোট ১০টি। সম্ভাবনা ৫/১০।",
        "type": "mcq",
        "options": [
          "৩/১০",
          "৩/৫",
          "১/২",
          "১/৫"
        ],
        "answer": 2
      },
      {
        "id": "AD-M087",
        "topic": "reasoning",
        "prompt": "তিন দিনে যথাক্রমে ২৪, ৩০ ও ২৭টি হিসাব খোলা হয়েছে। দৈনিক গড় ২৮ করতে চতুর্থ দিনে কয়টি দরকার?",
        "sources": [],
        "explanation": "লক্ষ্য মোট ৪ × ২৮ = ১১২। প্রথম তিন দিনে ৮১টি হয়েছে।",
        "type": "mcq",
        "options": [
          "৩১টি",
          "৩৩টি",
          "২৮টি",
          "২৯টি"
        ],
        "answer": 0
      },
      {
        "id": "AD-M088",
        "topic": "reasoning",
        "prompt": "ঠিক একটি দিন বেছে নিতে হবে। নিলয় সোমবার বা বুধবার পারেন। রূপা বুধবার বা বৃহস্পতিবার পারেন। দুজনের জন্য কোন দিনটি সম্ভব?",
        "sources": [],
        "explanation": "দুটি তালিকায় শুধু বুধবার আছে।",
        "type": "mcq",
        "options": [
          "বৃহস্পতিবার",
          "মঙ্গলবার",
          "সোমবার",
          "বুধবার"
        ],
        "answer": 3
      },
      {
        "id": "AD-M089",
        "topic": "reasoning",
        "prompt": "ক খ-এর চেয়ে লম্বা। গ ক-এর চেয়ে লম্বা। ঘ খ-এর চেয়ে খাটো। সবচেয়ে লম্বা কে?",
        "sources": [],
        "explanation": "উচ্চতার ক্রম গ, ক, খ, ঘ।",
        "type": "mcq",
        "options": [
          "খ",
          "ঘ",
          "ক",
          "গ"
        ],
        "answer": 3
      },
      {
        "id": "AD-M090",
        "topic": "reasoning",
        "prompt": "প্রতিটি ইংরেজি অক্ষরকে বর্ণমালার পরের অক্ষরে বদলে BANK থেকে CBOL হয়। CASH কী হবে?",
        "sources": [],
        "explanation": "C, A, S ও H-এর পরের অক্ষর যথাক্রমে D, B, T ও I।",
        "type": "mcq",
        "options": [
          "DBTI",
          "ECTI",
          "DBTH",
          "CBRG"
        ],
        "answer": 0
      },
      {
        "id": "AD-M091",
        "topic": "reasoning",
        "prompt": "৫০টি আবেদনের মধ্যে ৩৫টি সম্পূর্ণ। সম্পূর্ণগুলোর ২৮টি অনুমোদিত। সম্পূর্ণ আবেদনগুলোর মধ্যে অনুমোদনের হার কত?",
        "sources": [],
        "explanation": "শুধু সম্পূর্ণ আবেদন বিবেচনায় হর ৩৫। ২৮ ÷ ৩৫ = ৮০%।",
        "type": "mcq",
        "options": [
          "৮০%",
          "৭৫%",
          "৭০%",
          "৫৬%"
        ],
        "answer": 0
      },
      {
        "id": "AD-M092",
        "topic": "reasoning",
        "prompt": "একটি শাখা সকাল ৯টায় খোলে। এরপর প্রতি ২৫ মিনিটে একটি টোকেন ব্যাচ ছাড়ে, প্রথম ব্যাচ ৯টা ২৫-এ। চতুর্থ ব্যাচ কখন?",
        "sources": [],
        "explanation": "৯টার পর ৪ × ২৫ = ১০০ মিনিট যোগ করতে হবে।",
        "type": "mcq",
        "options": [
          "১০টা ১৫",
          "১০টা ৫০",
          "১১টা",
          "১০টা ৪০"
        ],
        "answer": 3
      },
      {
        "id": "AD-M093",
        "topic": "reasoning",
        "prompt": "সকালে প্রশিক্ষণ হলে হল খোলা থাকে। মঙ্গলবার হল খোলা ছিল। কোনটি নিশ্চিত?",
        "sources": [],
        "explanation": "হল অন্য কারণেও খোলা থাকতে পারে, তাই প্রশিক্ষণ সম্পর্কে নিশ্চিত হওয়া যায় না।",
        "type": "mcq",
        "options": [
          "প্রশিক্ষণ হয়নি।",
          "হল খোলা ছিল।",
          "প্রশিক্ষণ বিকেলে হয়েছিল।",
          "সকালে প্রশিক্ষণ হয়েছিল।"
        ],
        "answer": 1
      },
      {
        "id": "AD-M094",
        "topic": "reasoning",
        "prompt": "১২, ১৮, ২৭, ?, ৫৪ ধারায় ব্যবধান প্রতিবার ৩ করে বাড়লে অনুপস্থিত পদ কত?",
        "sources": [],
        "explanation": "প্রথম দুই ব্যবধান ৬ ও ৯। এরপর ১২ ও ১৫ যোগ করলে ৩৯ ও ৫৪ পাওয়া যায়।",
        "type": "mcq",
        "options": [
          "৪২",
          "৩৬",
          "৪০",
          "৩৯"
        ],
        "answer": 3
      },
      {
        "id": "AD-M095",
        "topic": "reasoning",
        "prompt": "কেবল অনুমোদিত কর্মীরা ভল্টে প্রবেশ করতে পারেন। রায়হান ভল্টে প্রবেশ করেছেন। নিয়ম মানা হয়েছে ধরে কী বলা যায়?",
        "sources": [],
        "explanation": "অনুমোদন প্রবেশের প্রয়োজনীয় শর্ত। প্রবেশের তথ্য থেকে শর্ত পূরণ হয়েছে বোঝা যায়।",
        "type": "mcq",
        "options": [
          "রায়হান অনুমোদন দিয়েছেন।",
          "রায়হান অনুমোদিত কর্মী।",
          "রায়হান ভল্টের একমাত্র ব্যবহারকারী।",
          "অনুমোদিত সবাই ভল্টে প্রবেশ করেছেন।"
        ],
        "answer": 1
      },
      {
        "id": "AD-M096",
        "topic": "ict",
        "prompt": "বিদ্যুৎ চলে গেলে সাধারণত কোন মেমোরির বর্তমান ডেটা হারায়?",
        "sources": [],
        "explanation": "RAM অস্থায়ী মেমোরি এবং ডেটা ধরে রাখতে বিদ্যুৎ লাগে।",
        "type": "mcq",
        "options": [
          "SSD",
          "হার্ডডিস্ক",
          "RAM",
          "ইউএসবি ফ্ল্যাশ ড্রাইভ"
        ],
        "answer": 2
      },
      {
        "id": "AD-M097",
        "topic": "ict",
        "prompt": "কোনটি অপারেটিং সিস্টেমের উদাহরণ?",
        "sources": [],
        "explanation": "Ubuntu কম্পিউটারের হার্ডওয়্যার ও সফটওয়্যারের কার্যক্রম পরিচালনা করে।",
        "type": "mcq",
        "options": [
          "Firefox",
          "Excel",
          "Ubuntu",
          "PDF"
        ],
        "answer": 2
      },
      {
        "id": "AD-M098",
        "topic": "ict",
        "prompt": "স্প্রেডশিটে B2 থেকে B6 পর্যন্ত সংখ্যার যোগফলের সূত্র কোনটি?",
        "sources": [],
        "explanation": "কোলন দিয়ে B2 থেকে B6 পর্যন্ত ধারাবাহিক সেল বোঝানো হয়েছে।",
        "type": "mcq",
        "options": [
          "=SUM(B2:B6)",
          "=AVERAGE(B2:B6)",
          "=SUM(B2,B6)",
          "=COUNT(B2:B6)"
        ],
        "answer": 0
      },
      {
        "id": "AD-M099",
        "topic": "ict",
        "prompt": "স্প্রেডশিটে সূত্র কপি করলেও সারি ও কলাম দুটিই স্থির রাখতে কোন ঠিকানা লিখবেন?",
        "sources": [],
        "explanation": "ডলার চিহ্ন C কলাম ও ৩ নম্বর সারি দুটিই স্থির করে।",
        "type": "mcq",
        "options": [
          "C$3",
          "$C$3",
          "C3",
          "$C3"
        ],
        "answer": 1
      },
      {
        "id": "AD-M100",
        "topic": "ict",
        "prompt": "টেবিলে শুধু ‘অনুমোদিত’ সারিগুলো সাময়িকভাবে দেখতে কোন সুবিধা ব্যবহার করবেন?",
        "sources": [],
        "explanation": "Filter শর্ত না মেলা সারিগুলো সাময়িকভাবে আড়াল করে।",
        "type": "mcq",
        "options": [
          "Wrap Text",
          "Sort",
          "Filter",
          "Merge"
        ],
        "answer": 2
      },
      {
        "id": "AD-M101",
        "topic": "ict",
        "prompt": "ই-মেইলে একাধিক প্রাপকের ঠিকানা একে অপরের কাছ থেকে লুকাতে কোন ঘর ব্যবহার করবেন?",
        "sources": [],
        "explanation": "Bcc তালিকায় থাকা ঠিকানা অন্য প্রাপকরা সাধারণত দেখতে পান না।",
        "type": "mcq",
        "options": [
          "Reply-To",
          "Bcc",
          "Subject",
          "Cc"
        ],
        "answer": 1
      },
      {
        "id": "AD-M102",
        "topic": "ict",
        "prompt": "ওয়েবসাইটের নাম থেকে সংশ্লিষ্ট আইপি ঠিকানা খুঁজতে কোন ব্যবস্থা ব্যবহৃত হয়?",
        "sources": [],
        "explanation": "Domain Name System ওয়েবসাইটের নামের সঙ্গে সংশ্লিষ্ট নেটওয়ার্ক ঠিকানা খুঁজতে সাহায্য করে।",
        "type": "mcq",
        "options": [
          "USB",
          "SMTP",
          "DNS",
          "HDMI"
        ],
        "answer": 2
      },
      {
        "id": "AD-M103",
        "topic": "ict",
        "prompt": "মূল কপি নষ্ট হলে ফাইল ফিরিয়ে আনার জন্য আগে থেকে কী রাখা হয়?",
        "sources": [],
        "explanation": "ব্যাকআপ হলো তথ্যের আলাদা কপি, যেখান থেকে মূল তথ্য ফেরানো যায়।",
        "type": "mcq",
        "options": [
          "ফাইলের শর্টকাট",
          "উইন্ডোর স্ক্রিনশট",
          "শুধু নতুন ফাইলের নাম",
          "আলাদা ব্যাকআপ"
        ],
        "answer": 3
      },
      {
        "id": "AD-M104",
        "topic": "ict",
        "prompt": "অচেনা ই-মেইলে ব্যাংক পরিচয়ে পাসওয়ার্ড চেয়ে লিংক এলে কী করবেন?",
        "sources": [],
        "explanation": "পরিচিত ঠিকানা বা নম্বরে স্বাধীনভাবে যাচাই করলে ভুয়া লিংকে তথ্য দেওয়ার ঝুঁকি কমে।",
        "type": "mcq",
        "options": [
          "ব্রাউজারে নিজে ব্যাংকের পরিচিত ঠিকানা খুলে বা ব্যাংকের পরিচিত নম্বরে যাচাই করবেন",
          "লিংক খুলে পাসওয়ার্ড দিয়ে যাচাই করবেন",
          "ই-মেইলে পাসওয়ার্ড পাঠাবেন",
          "ই-মেইলটি অন্য গ্রাহকদের পাঠাবেন"
        ],
        "answer": 0
      },
      {
        "id": "AD-M105",
        "topic": "ict",
        "prompt": "সাধারণভাবে CSV ফাইলে কী রাখা হয়?",
        "sources": [],
        "explanation": "CSV সারি ও ক্ষেত্রের টেক্সট সংরক্ষণ করে। অনেক ক্ষেত্রে কমা দিয়ে ক্ষেত্র আলাদা করা হয়।",
        "type": "mcq",
        "options": [
          "ছবির পিক্সেল",
          "অডিও নমুনা",
          "বিভাজক দিয়ে আলাদা করা সারি ও কলামের টেক্সট",
          "কম্পিউটার চালুর ফার্মওয়্যার"
        ],
        "answer": 2
      },
      {
        "id": "AD-M106",
        "topic": "ict",
        "prompt": "অ্যাকাউন্টে অতিরিক্ত যাচাইয়ের উদাহরণ কোনটি?",
        "sources": [],
        "explanation": "নিবন্ধিত ফোনের কোড পাসওয়ার্ডের বাইরে আরেকটি যাচাইয়ের উপাদান।",
        "type": "mcq",
        "options": [
          "পাসওয়ার্ডের পাশে ব্যবহারকারীর নাম লেখা",
          "পাসওয়ার্ডের পাশাপাশি নিবন্ধিত ফোনের অ্যাপে তৈরি একবারের কোড",
          "দুটি ট্যাবে লগইন করা",
          "একই পাসওয়ার্ড দুবার টাইপ করা"
        ],
        "answer": 1
      },
      {
        "id": "AD-W001",
        "topic": "bangla",
        "prompt": "ডিজিটাল আর্থিক সেবায় গ্রাহক সুরক্ষা নিয়ে ১৫০ শব্দের বিশ্লেষণ লিখুন।",
        "sources": [],
        "type": "written"
      },
      {
        "id": "AD-W002",
        "topic": "bangla",
        "prompt": "বাক্য দুটি প্রমিত করুন। (ক) সভায় সকল সদস্যগুলো উপস্থিত ছিলেন। (খ) তিনি আমার থেকে বয়সে বড়তর।",
        "sources": [],
        "type": "written"
      },
      {
        "id": "AD-W003",
        "topic": "english",
        "prompt": "Translate into English. সময়মতো ঋণ পরিশোধ করলে গ্রাহকের ঋণ ইতিহাস ভালো থাকে। ব্যাংকের উচিত গ্রাহককে কিস্তির তারিখ আগে জানানো।",
        "sources": [],
        "type": "written"
      },
      {
        "id": "AD-W004",
        "topic": "english",
        "prompt": "In about 150 words, explain how digital payments can help small businesses. Include one challenge.",
        "sources": [],
        "type": "written"
      },
      {
        "id": "AD-W005",
        "topic": "english",
        "prompt": "Rewrite in the passive. ‘The bank will notify the applicants by Monday.’ Then correct the error in ‘Each of the files have a reference number.’",
        "sources": [],
        "type": "written"
      },
      {
        "id": "AD-W006",
        "topic": "math",
        "prompt": "৫০,০০০ টাকার ৬০% বার্ষিক ৮% এবং বাকি অংশ ৬% সরল সুদে রাখা হলো। ১৮ মাসে মোট সুদ এবং কার্যকর বার্ষিক হার বের করুন।",
        "sources": [],
        "type": "written"
      },
      {
        "id": "AD-W007",
        "topic": "reasoning",
        "prompt": "জানুয়ারিতে শাখা ক-তে ১০০টির মধ্যে ৭০টি এবং শাখা খ-তে ৬০টির মধ্যে ৪৮টি আবেদন অনুমোদিত। কোন শাখার অনুমোদন হার বেশি? দুই শাখার অনুমোদনের হারের সরল গড় করলে কি সম্মিলিত হার পাওয়া যাবে?",
        "sources": [],
        "type": "written"
      },
      {
        "id": "AD-W008",
        "topic": "reasoning",
        "prompt": "একটি শাখায় কাগজের ফর্ম বন্ধ করে শুধু অনলাইন আবেদন চালুর প্রস্তাব দেওয়া হয়েছে। পক্ষে ও বিপক্ষে যুক্তি দিয়ে সিদ্ধান্ত লিখুন।",
        "sources": [],
        "type": "written"
      },
      {
        "id": "AD-W009",
        "topic": "banking",
        "prompt": "কেন্দ্রীয় ব্যাংক ও বাণিজ্যিক ব্যাংকের দুটি করে কাজ লিখুন। মুদ্রানীতির সুদহার কীভাবে ঋণগ্রহীতাকে প্রভাবিত করতে পারে?",
        "sources": [],
        "type": "written"
      },
      {
        "id": "AD-W010",
        "topic": "gk",
        "prompt": "বাংলাদেশের সংবিধানের প্রস্তাবনায় উল্লিখিত চার রাষ্ট্রীয় আদর্শ লিখুন। জাতিসংঘ প্রতিষ্ঠার সাল এবং একটি প্রধান উদ্দেশ্য লিখুন।",
        "sources": [],
        "type": "written"
      },
      {
        "id": "BB26-M001",
        "topic": "bangla",
        "prompt": "সমাসবদ্ধ শব্দে কোনো পদের বিভক্তি থেকে গেলে সেই সমাসকে কী বলে?",
        "sources": [],
        "explanation": "অলুক অর্থ লোপ না হওয়া। যেমন ‘তেলে ভাজা’ উপাদানে -এ বিভক্তি রয়ে গেছে।",
        "reference": "বাংলাদেশ ব্যাংক · ১৭ জুলাই ২০২৬ · প্রশ্ন ৩৪",
        "type": "mcq",
        "options": [
          "অলুক",
          "দ্বিগু",
          "প্রাদি",
          "নিত্য"
        ],
        "answer": 0,
        "mockOnly": true
      },
      {
        "id": "BB26-M002",
        "topic": "bangla",
        "prompt": "‘একটু পানি দিন’ বাক্যে ‘একটু’ কোন ধরনের বিশেষণ?",
        "sources": [],
        "explanation": "একটু শব্দটি পানির পরিমাণ বোঝাচ্ছে।",
        "reference": "বাংলাদেশ ব্যাংক · ১৭ জুলাই ২০২৬ · প্রশ্ন ৩৭",
        "type": "mcq",
        "options": [
          "গুণবাচক",
          "পূরণবাচক",
          "পরিমাণবাচক",
          "সংখ্যাবাচক"
        ],
        "answer": 2,
        "mockOnly": true
      },
      {
        "id": "BB26-M003",
        "topic": "bangla",
        "prompt": "এক এককের তিন সমান ভাগের এক ভাগ বোঝাতে কোন শব্দটি ব্যবহৃত হয়?",
        "sources": [],
        "explanation": "তেহাই অর্থ এক-তৃতীয়াংশ। সিকি অর্থ এক-চতুর্থাংশ।",
        "reference": "বাংলাদেশ ব্যাংক · ১৭ জুলাই ২০২৬ · প্রশ্ন ৩৮",
        "type": "mcq",
        "options": [
          "অর্ধাংশ",
          "তিনেক",
          "সিকি",
          "তেহাই"
        ],
        "answer": 3,
        "mockOnly": true
      },
      {
        "id": "BB26-M004",
        "topic": "bangla",
        "prompt": "‘সম্পৃক্ত’ শব্দটির কাছাকাছি অর্থ কোনটি?",
        "sources": [],
        "explanation": "সম্পৃক্ত মানে কোনো কিছুর সঙ্গে জড়িত বা সংযুক্ত।",
        "reference": "বাংলাদেশ ব্যাংক · ১৭ জুলাই ২০২৬ · প্রশ্ন ২৬",
        "type": "mcq",
        "options": [
          "বিচ্ছিন্ন",
          "সংযুক্ত",
          "স্থগিত",
          "গোপন"
        ],
        "answer": 1,
        "mockOnly": true
      },
      {
        "id": "BB26-M005",
        "topic": "english",
        "prompt": "In “The chemical had a pernicious effect,” what is closest to “pernicious”?",
        "sources": [],
        "explanation": "Pernicious মানে গুরুতর ক্ষতিকর।",
        "reference": "বাংলাদেশ ব্যাংক · ১৭ জুলাই ২০২৬ · প্রশ্ন ১৩",
        "type": "mcq",
        "options": [
          "temporary",
          "immediate",
          "accidental",
          "harmful"
        ],
        "answer": 3,
        "mockOnly": true
      },
      {
        "id": "BB26-M006",
        "topic": "english",
        "prompt": "Which word is closest in meaning to “esoteric” in “The lecture used esoteric terminology”?",
        "sources": [],
        "explanation": "Esoteric বোঝায় এমন বিষয় যা অল্পসংখ্যক বিশেষজ্ঞ বোঝেন।",
        "reference": "বাংলাদেশ ব্যাংক · ১৭ জুলাই ২০২৬ · প্রশ্ন ১৪",
        "type": "mcq",
        "options": [
          "understood by specialists",
          "understood by everyone",
          "intentionally misleading",
          "physically dangerous"
        ],
        "answer": 0,
        "mockOnly": true
      },
      {
        "id": "BB26-M007",
        "topic": "english",
        "prompt": "A tenacious researcher keeps working despite setbacks. What does “tenacious” mean here?",
        "sources": [],
        "explanation": "Tenacious ব্যক্তি বাধা এলেও চেষ্টা ধরে রাখেন।",
        "reference": "বাংলাদেশ ব্যাংক · ১৭ জুলাই ২০২৬ · প্রশ্ন ১৬",
        "type": "mcq",
        "options": [
          "hasty",
          "indifferent",
          "persistent",
          "hesitant"
        ],
        "answer": 2,
        "mockOnly": true
      },
      {
        "id": "BB26-M008",
        "topic": "english",
        "prompt": "Complete the sentence. The inquiry absolved her ___ responsibility for the mistake.",
        "sources": [],
        "explanation": "Absolve someone of something মানে তা থেকে কাউকে দায়মুক্ত করা।",
        "reference": "বাংলাদেশ ব্যাংক · ১৭ জুলাই ২০২৬ · প্রশ্ন ১৯",
        "type": "mcq",
        "options": [
          "into",
          "with",
          "by",
          "of"
        ],
        "answer": 3,
        "mockOnly": true
      },
      {
        "id": "BB26-M009",
        "topic": "math",
        "prompt": "দুটি নল ২০ ও ৩০ মিনিটে ট্যাংক ভরে। তৃতীয় নল ১৫ মিনিটে খালি করে। অর্ধেক ভরা ট্যাংকে তিনটি নল খুললে বাকি অংশ ভরতে কত মিনিট লাগবে?",
        "sources": [],
        "explanation": "প্রতি মিনিটে নিট হার ১/২০ + ১/৩০ − ১/১৫ = ১/৬০। অর্ধেক ভরতে লাগে ৩০ মিনিট।",
        "reference": "বাংলাদেশ ব্যাংক · ১৭ জুলাই ২০২৬ · প্রশ্ন ৪১",
        "type": "mcq",
        "options": [
          "২০",
          "২৪",
          "৩৬",
          "৩০"
        ],
        "answer": 3,
        "mockOnly": true
      },
      {
        "id": "BB26-M010",
        "topic": "math",
        "prompt": "প্রথম পদ ৩। প্রতি পরের পদ আগের পদের দ্বিগুণ থেকে ১ বাদ দিয়ে পাওয়া যায়। পঞ্চম পদ কত?",
        "sources": [],
        "explanation": "ধারাটি ৩, ৫, ৯, ১৭, ৩৩।",
        "reference": "বাংলাদেশ ব্যাংক · ১৭ জুলাই ২০২৬ · প্রশ্ন ৪২",
        "type": "mcq",
        "options": [
          "১৭",
          "৩৩",
          "৩১",
          "৬৫"
        ],
        "answer": 1,
        "mockOnly": true
      },
      {
        "id": "BB26-M011",
        "topic": "math",
        "prompt": "বৃত্তের ব্যাসের দুই প্রান্ত (২, ৩) ও (৮, ১১)। বৃত্তের ক্ষেত্রফল কত?",
        "sources": [],
        "explanation": "স্থানাঙ্কের পার্থক্য ৬ ও ৮। ব্যাস √(৬² + ৮²) = ১০ এবং ব্যাসার্ধ ৫।",
        "reference": "বাংলাদেশ ব্যাংক · ১৭ জুলাই ২০২৬ · প্রশ্ন ৫৮",
        "type": "mcq",
        "options": [
          "১০০π",
          "২৫π",
          "১০π",
          "৫০π"
        ],
        "answer": 1,
        "mockOnly": true
      },
      {
        "id": "BB26-M012",
        "topic": "math",
        "prompt": "উৎপাদনের তিনটি ধাপের প্রতিটিতে আগের ধাপের ৯০% পণ্য টেকে। শেষে ৭২৯টি রাখতে শুরুতে কয়টি দরকার?",
        "sources": [],
        "explanation": "তিন ধাপের পর থাকে শুরুর ০.৯³ বা ০.৭২৯ অংশ।",
        "reference": "বাংলাদেশ ব্যাংক · ১৭ জুলাই ২০২৬ · প্রশ্ন ৬০",
        "type": "mcq",
        "options": [
          "১,৪৫৮",
          "১,০৯৪",
          "৮৬৭",
          "১,০০০"
        ],
        "answer": 3,
        "mockOnly": true
      },
      {
        "id": "BB26-M013",
        "topic": "reasoning",
        "prompt": "QAR, RAS, SAT, TAU-এর পর কোন পদ বসবে?",
        "sources": [],
        "explanation": "প্রথম ও শেষ অক্ষর এক ঘর করে এগোয়। মাঝের A অপরিবর্তিত।",
        "reference": "বাংলাদেশ ব্যাংক · ১৭ জুলাই ২০২৬ · প্রশ্ন ৬১",
        "type": "mcq",
        "options": [
          "TAS",
          "TAV",
          "UAT",
          "UAV"
        ],
        "answer": 3,
        "mockOnly": true
      },
      {
        "id": "BB26-M014",
        "topic": "reasoning",
        "prompt": "৬, ১৪, ৩০, ৬২ ধারাটির পরের পদ কত?",
        "sources": [],
        "explanation": "প্রতিটি পদকে ২ দিয়ে গুণ করে ২ যোগ করলে পরের পদ হয়।",
        "reference": "বাংলাদেশ ব্যাংক · ১৭ জুলাই ২০২৬ · প্রশ্ন ৬৮",
        "type": "mcq",
        "options": [
          "১৩০",
          "১২৪",
          "৮৬",
          "১২৬"
        ],
        "answer": 3,
        "mockOnly": true
      },
      {
        "id": "BB26-M015",
        "topic": "reasoning",
        "prompt": "একটি ঘনকের ছয় পৃষ্ঠ রং করে প্রতি ধার চার সমান ভাগে কেটে ৬৪টি ছোট ঘনক বানানো হলো। কয়টির কোনো পৃষ্ঠে রং থাকবে না?",
        "sources": [],
        "explanation": "বাইরের দুই স্তর বাদে প্রতি ধার বরাবর ভেতরে ২টি। মোট ২³ = ৮।",
        "reference": "বাংলাদেশ ব্যাংক · ১৭ জুলাই ২০২৬ · প্রশ্ন ৭৩",
        "type": "mcq",
        "options": [
          "৪",
          "১৬",
          "৮",
          "২৭"
        ],
        "answer": 2,
        "mockOnly": true
      },
      {
        "id": "BB26-M016",
        "topic": "reasoning",
        "prompt": "গরু ও মুরগির মোট পায়ের সংখ্যা মোট মাথার সংখ্যার দ্বিগুণের চেয়ে ১৪ বেশি। গরু কয়টি?",
        "sources": [],
        "explanation": "প্রতি মুরগির দুই পা মাথাপিছু দুই পায়ে মিলে যায়। প্রতি গরু অতিরিক্ত দুই পা যোগ করে।",
        "reference": "বাংলাদেশ ব্যাংক · ১৭ জুলাই ২০২৬ · প্রশ্ন ৭৮",
        "type": "mcq",
        "options": [
          "৯",
          "৫",
          "১৪",
          "৭"
        ],
        "answer": 3,
        "mockOnly": true
      },
      {
        "id": "BB26-M017",
        "topic": "banking",
        "prompt": "ব্যাংক তদারকির CAMELS পদ্ধতিতে কোনটি আলাদা সূচক হিসেবে থাকে না?",
        "sources": [],
        "explanation": "CAMELS মূলধন, সম্পদের মান, ব্যবস্থাপনা, আয়, তারল্য ও বাজারঝুঁকির সংবেদনশীলতা দেখে।",
        "reference": "বাংলাদেশ ব্যাংক · ১৭ জুলাই ২০২৬ · প্রশ্ন ৮৭",
        "type": "mcq",
        "options": [
          "আয়",
          "ব্যবস্থাপনা",
          "সম্পদের মান",
          "বিক্রির মোট পরিমাণ"
        ],
        "answer": 3,
        "mockOnly": true
      },
      {
        "id": "BB26-M018",
        "topic": "banking",
        "prompt": "প্রগতিশীল আয়করে করযোগ্য আয় বাড়লে করহারে কী পরিবর্তন হয়?",
        "sources": [],
        "explanation": "প্রগতিশীল কাঠামোয় পরের আয় স্তরের জন্য তুলনামূলক বেশি হার নির্ধারিত থাকে।",
        "reference": "বাংলাদেশ ব্যাংক · ১৭ জুলাই ২০২৬ · প্রশ্ন ৮৯",
        "type": "mcq",
        "options": [
          "উচ্চ আয়ের স্তরে করহার বাড়ে",
          "উচ্চ আয়ের স্তরে করহার কমে",
          "সব আয় একই হারে করযোগ্য থাকে",
          "আয়ের বদলে সবাই একই অঙ্ক দেয়"
        ],
        "answer": 0,
        "mockOnly": true
      },
      {
        "id": "BB26-M019",
        "topic": "ict",
        "prompt": "ই-মেইল অ্যাপ থেকে মেইল সার্ভারে বার্তা পাঠাতে কোন প্রোটোকল ব্যবহৃত হয়?",
        "sources": [],
        "explanation": "SMTP মেইল পাঠায়। IMAP ও POP3 সাধারণত মেইল পড়া বা নামানোর জন্য ব্যবহৃত হয়।",
        "reference": "বাংলাদেশ ব্যাংক · ১৭ জুলাই ২০২৬ · প্রশ্ন ৯৩",
        "type": "mcq",
        "options": [
          "FTP",
          "POP3",
          "SMTP",
          "IMAP"
        ],
        "answer": 2,
        "mockOnly": true
      },
      {
        "id": "BB26-M020",
        "topic": "ict",
        "prompt": "Shift, Ctrl ও Alt-কে একসঙ্গে কী নামে ডাকা হয়?",
        "sources": [],
        "explanation": "এসব কি অন্য কির সঙ্গে চাপলে তার কাজ বদলে দিতে পারে।",
        "reference": "বাংলাদেশ ব্যাংক · ১৭ জুলাই ২০২৬ · প্রশ্ন ৯৯",
        "type": "mcq",
        "options": [
          "Function keys",
          "Arrow keys",
          "Modifier keys",
          "Numeric keys"
        ],
        "answer": 2,
        "mockOnly": true
      },
      {
        "id": "ADM-001",
        "topic": "bangla",
        "prompt": "‘অল্পে সন্তুষ্ট’ অর্থে কোন শব্দটি ঠিক?",
        "sources": [],
        "explanation": "অল্পতুষ্ট ব্যক্তি সামান্যতেই সন্তুষ্ট থাকেন।",
        "type": "mcq",
        "options": [
          "অল্পতুষ্ট",
          "অমিতব্যয়ী",
          "মিতভাষী",
          "অকুতোভয়"
        ],
        "answer": 0,
        "mockOnly": true,
        "archivedMock": true
      },
      {
        "id": "ADM-002",
        "topic": "bangla",
        "prompt": "‘পথিক’ শব্দে মূল শব্দ কোনটি?",
        "sources": [],
        "explanation": "পথ-এর সঙ্গে প্রত্যয় যোগ হয়ে পথিক হয়েছে, অর্থ পথ দিয়ে যিনি চলেন।",
        "type": "mcq",
        "options": [
          "পথ",
          "পতিক",
          "পথে",
          "পাথ"
        ],
        "answer": 0,
        "mockOnly": true,
        "archivedMock": true
      },
      {
        "id": "ADM-003",
        "topic": "bangla",
        "prompt": "‘সে বইটি ডেস্কে রাখল’ বাক্যে ‘বইটি’ কোন কারক?",
        "sources": [],
        "explanation": "কী রাখল প্রশ্নের উত্তর ‘বইটি’। কাজটি সরাসরি এই বস্তুর ওপর হয়েছে।",
        "type": "mcq",
        "options": [
          "অপাদান",
          "অধিকরণ",
          "করণ",
          "কর্ম"
        ],
        "answer": 3,
        "mockOnly": true,
        "archivedMock": true
      },
      {
        "id": "ADM-004",
        "topic": "bangla",
        "prompt": "‘আদেশটি একজন ___ কর্মকর্তা দিয়েছেন।’ শূন্যস্থানে কোন প্রমিত বানানটি বসবে?",
        "sources": [],
        "explanation": "ওপরের পদে আছেন এমন ব্যক্তিকে বোঝাতে প্রমিত বানান ঊর্ধ্বতন।",
        "type": "mcq",
        "options": [
          "ঊর্ধতন",
          "উর্ধ্বতন",
          "ঊর্ধ্বতন",
          "ঊর্ধ্বত্বন"
        ],
        "answer": 2,
        "mockOnly": true,
        "archivedMock": true
      },
      {
        "id": "ADM-005",
        "topic": "english",
        "prompt": "Complete the sentence. The number of complaints ___ fallen this month.",
        "sources": [],
        "explanation": "মূল কর্তা the number একবচন, তাই has fallen হয়।",
        "type": "mcq",
        "options": [
          "are",
          "have",
          "were",
          "has"
        ],
        "answer": 3,
        "mockOnly": true,
        "archivedMock": true
      },
      {
        "id": "ADM-006",
        "topic": "english",
        "prompt": "Which word is closest to ‘verify’?",
        "sources": [],
        "explanation": "Verify মানে পরীক্ষা করে সত্যতা নিশ্চিত করা।",
        "type": "mcq",
        "options": [
          "confirm",
          "overlook",
          "postpone",
          "speculate"
        ],
        "answer": 0,
        "mockOnly": true,
        "archivedMock": true
      },
      {
        "id": "ADM-007",
        "topic": "english",
        "prompt": "Choose the correct phrase. We look forward to ___ your feedback.",
        "sources": [],
        "explanation": "Look forward to-তে to preposition। এর পরে ক্রিয়ার -ing রূপ বসে।",
        "type": "mcq",
        "options": [
          "received",
          "receiving",
          "have received",
          "receive"
        ],
        "answer": 1,
        "mockOnly": true,
        "archivedMock": true
      },
      {
        "id": "ADM-008",
        "topic": "english",
        "prompt": "Complete the sentence. The meeting was put ___ until next Monday.",
        "sources": [],
        "explanation": "Put off মানে পিছিয়ে দেওয়া বা স্থগিত করা।",
        "type": "mcq",
        "options": [
          "out",
          "off",
          "up",
          "in"
        ],
        "answer": 1,
        "mockOnly": true,
        "archivedMock": true
      },
      {
        "id": "ADM-009",
        "topic": "math",
        "prompt": "১২,০০০ টাকায় বার্ষিক ৬% সরল সুদে ৯ মাসে কত সুদ হবে?",
        "sources": [],
        "explanation": "১২,০০০ × ০.০৬ × ৯/১২ = ৫৪০।",
        "type": "mcq",
        "options": [
          "৫৪০ টাকা",
          "৭২০ টাকা",
          "৬৪৮ টাকা",
          "৪৫০ টাকা"
        ],
        "answer": 0,
        "mockOnly": true,
        "archivedMock": true
      },
      {
        "id": "ADM-010",
        "topic": "math",
        "prompt": "২,৫০০ টাকার পণ্যে দুটি ছাড় পরপর ১০% ও ২০% হলে শেষ দাম কত?",
        "sources": [],
        "explanation": "দুই ছাড়ের গুণক ০.৯০ ও ০.৮০। মূল্য ২,৫০০ × ০.৯০ × ০.৮০।",
        "type": "mcq",
        "options": [
          "১,৭৫০ টাকা",
          "২,০০০ টাকা",
          "১,৯০০ টাকা",
          "১,৮০০ টাকা"
        ],
        "answer": 3,
        "mockOnly": true,
        "archivedMock": true
      },
      {
        "id": "ADM-011",
        "topic": "math",
        "prompt": "তিন দিনের বিক্রির অনুপাত ২:৩:৫ এবং মোট বিক্রি ৮০ হাজার টাকা। দ্বিতীয় দিনের বিক্রি কত?",
        "sources": [],
        "explanation": "মোট ১০ ভাগের ৩ ভাগ। ৮০ ÷ ১০ × ৩ = ২৪ হাজার।",
        "type": "mcq",
        "options": [
          "৩০ হাজার টাকা",
          "৪০ হাজার টাকা",
          "২৪ হাজার টাকা",
          "১৬ হাজার টাকা"
        ],
        "answer": 2,
        "mockOnly": true,
        "archivedMock": true
      },
      {
        "id": "ADM-012",
        "topic": "math",
        "prompt": "একটি বাক্সের দৈর্ঘ্য ৮, প্রস্থ ৫ ও উচ্চতা ৩ সেমি। এর আয়তন কত?",
        "sources": [],
        "explanation": "আয়তন = ৮ × ৫ × ৩।",
        "type": "mcq",
        "options": [
          "৪০ ঘনসেমি",
          "৭৯ ঘনসেমি",
          "১২০ ঘনসেমি",
          "১৬ ঘনসেমি"
        ],
        "answer": 2,
        "mockOnly": true,
        "archivedMock": true
      },
      {
        "id": "ADM-013",
        "topic": "banking",
        "prompt": "৫% মূল্যস্ফীতির সময়ে আমানতে বছরে নামমাত্র ৫% সুদ পাওয়া গেলে, কর ও ফি বাদে ক্রয়ক্ষমতা কী হয়?",
        "sources": [],
        "explanation": "টাকা ও মূল্যস্তর একই হারে বাড়লে একই পণ্যসামগ্রীর হিসাবে ক্রয়ক্ষমতা থাকে সমান।",
        "type": "mcq",
        "options": [
          "৫% কমে",
          "৫% বাড়ে",
          "প্রায় একই থাকে",
          "১০% বাড়ে"
        ],
        "answer": 2,
        "mockOnly": true,
        "archivedMock": true
      },
      {
        "id": "ADM-014",
        "topic": "banking",
        "prompt": "ঋণের নির্ধারিত কিস্তি থেকে আসল অংশ পরিশোধ করলে সাধারণত কী ঘটে?",
        "sources": [],
        "explanation": "আসল পরিশোধ করলে যে মূল টাকা বাকি ছিল তা কমে।",
        "type": "mcq",
        "options": [
          "ঋণের বকেয়া আসল কমে",
          "আমানতের মেয়াদ বাড়ে",
          "ঋণের নির্ধারিত সুদহার দ্বিগুণ হয়",
          "ঋণসীমা স্বয়ংক্রিয়ভাবে দ্বিগুণ হয়"
        ],
        "answer": 0,
        "mockOnly": true,
        "archivedMock": true
      },
      {
        "id": "ADM-015",
        "topic": "reasoning",
        "prompt": "ধারায় পরের পদ কোনটি? ৪, ৭, ১৩, ২২, ৩৪, …",
        "sources": [],
        "explanation": "পদগুলোর ব্যবধান ৩, ৬, ৯, ১২। পরের ব্যবধান ১৫।",
        "type": "mcq",
        "options": [
          "৪৭",
          "৪৯",
          "৪৬",
          "৫২"
        ],
        "answer": 1,
        "mockOnly": true,
        "archivedMock": true
      },
      {
        "id": "ADM-016",
        "topic": "reasoning",
        "prompt": "সব নতুন হিসাব যাচাই করা হয়েছে। হিসাব ক নতুন। কোনটি নিশ্চিত?",
        "sources": [],
        "explanation": "নতুন হিসাবের সবার জন্য দেওয়া শর্তটি ক-এর ওপরও খাটে।",
        "type": "mcq",
        "options": [
          "হিসাব ক যাচাই করা হয়েছে।",
          "হিসাব ক-ই একমাত্র নতুন হিসাব।",
          "কোনো পুরোনো হিসাব যাচাই হয়নি।",
          "শুধু নতুন হিসাবই যাচাই করা হয়েছে।"
        ],
        "answer": 0,
        "mockOnly": true,
        "archivedMock": true
      },
      {
        "id": "ADM-017",
        "topic": "reasoning",
        "prompt": "৩০টি আবেদনের মধ্যে ১৮টি অনলাইন। অনলাইনগুলোর ১২টি আজ এসেছে। আজ আসা অনলাইন আবেদন মোট আবেদনের কত শতাংশ?",
        "sources": [],
        "explanation": "প্রশ্ন মোট আবেদনের অনুপাত চেয়েছে। ১২ ÷ ৩০ = ০.৪০।",
        "type": "mcq",
        "options": [
          "৪০%",
          "প্রায় ৬৭%",
          "৩৩%",
          "৬০%"
        ],
        "answer": 0,
        "mockOnly": true,
        "archivedMock": true
      },
      {
        "id": "ADM-018",
        "topic": "reasoning",
        "prompt": "চার দিনের কাজ ক, খ, গ, ঘ। গ-এর আগে ক, ক-এর আগে খ, আর ঘ সবার শেষে। প্রথম দিন কোন কাজটি?",
        "sources": [],
        "explanation": "শর্ত মেনে ক্রম দাঁড়ায় খ, ক, গ, ঘ।",
        "type": "mcq",
        "options": [
          "গ",
          "ক",
          "ঘ",
          "খ"
        ],
        "answer": 3,
        "mockOnly": true,
        "archivedMock": true
      },
      {
        "id": "ADM-019",
        "topic": "ict",
        "prompt": "A1, A2 ও A3 সেলে যথাক্রমে ৮, ১২ ও ১৬ বসানো আছে। =AVERAGE(A1:A3) ফল কত?",
        "sources": [],
        "explanation": "AVERAGE যোগফল ৩৬-কে সেলের সংখ্যা ৩ দিয়ে ভাগ করে।",
        "type": "mcq",
        "options": [
          "১৬",
          "১২",
          "৩৬",
          "৮"
        ],
        "answer": 1,
        "mockOnly": true,
        "archivedMock": true
      },
      {
        "id": "ADM-020",
        "topic": "ict",
        "prompt": "অনেকগুলো রেকর্ডে তারিখ পুরোনো থেকে নতুন ক্রমে বসাতে স্প্রেডশিটে কী ব্যবহার করবেন?",
        "sources": [],
        "explanation": "Sort বেছে নেওয়া কলাম ধরে সারিগুলোর ক্রম সাজায়।",
        "type": "mcq",
        "options": [
          "Find",
          "Filter",
          "Sort",
          "Wrap Text"
        ],
        "answer": 2,
        "mockOnly": true,
        "archivedMock": true
      }
    ]
  }
];
window.GOVT_EXAM_GUIDES = [
  {
    "id": "assistant-programmer",
    "group": "govt",
    "title": "সমন্বিত বাছাই · সাধারণ পুল",
    "authority": "BPSC · নন-ক্যাডার, ৯ম গ্রেড",
    "scope": "২৯ অক্টোবর ২০২৬-এর সমন্বিত বাছাই এবং প্রযোজ্য নন-ক্যাডার নীতিমালা",
    "center": "সমন্বিত বাছাইয়ের সহকারী প্রোগ্রামার প্রার্থীদের কেন্দ্র ছিল ঢাকায়। অফিসিয়াল আসনবিন্যাসে নিজের রোল নম্বর মিলিয়ে কেন্দ্র ও রিপোর্টিং সময় দেখুন।",
    "procedure": "২৯ অক্টোবর ২০২৬-এ সাধারণ পুলের সমন্বিত MCQ অনুষ্ঠিত হয়েছে। প্রকাশিত ফলাফলে উত্তীর্ণরা লিখিতের জন্য নির্বাচিত। লিখিত ও মৌখিকের মানবণ্টন নিচে বিপিএসসির নন-ক্যাডার নীতিমালা অনুযায়ী দেখানো হয়েছে।",
    "stages": [
      {
        "name": "বাছাই · MCQ",
        "marks": 100,
        "minutes": 60,
        "penalty": 0.5,
        "subjects": [
          [
            "বাংলা",
            20
          ],
          [
            "ইংরেজি",
            20
          ],
          [
            "সাধারণ জ্ঞান",
            20
          ],
          [
            "টেকনিক্যাল",
            40
          ]
        ],
        "date": "২৯ অক্টোবর ২০২৬"
      },
      {
        "name": "লিখিত",
        "marks": 200,
        "minutes": 240,
        "subjects": [
          [
            "বাংলা",
            40
          ],
          [
            "ইংরেজি",
            40
          ],
          [
            "সাধারণ জ্ঞান",
            40
          ],
          [
            "টেকনিক্যাল",
            80
          ]
        ]
      },
      {
        "name": "মৌখিক",
        "marks": 100
      }
    ],
    "study": [
      [
        "C, অ্যালগরিদম, SQL ও নেটওয়ার্ক",
        "C-তে লুপ ও পয়েন্টার, সর্টিংয়ের ধাপ, SQL JOIN এবং subnetting। লিখিতে কোড বা হিসাবের ধাপ দেখান।",
        "https://cs50.harvard.edu/x/"
      ],
      [
        "বাংলা ও ইংরেজি",
        "বাংলায় শব্দগঠন ও পত্র, ইংরেজিতে বাক্য পরিবর্তন ও প্রতিবেদন। সাধারণ জ্ঞানে বাংলাদেশ ও আন্তর্জাতিক বিষয়াবলি পড়ুন।",
        "https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2"
      ]
    ],
    "example": [
      "লিখিত",
      "192.168.10.0/24-কে চারটি সমান subnet-এ ভাগ করে দ্বিতীয় subnet-এর network, host range ও broadcast লিখুন।"
    ],
    "sources": [
      [
        "BPSC নন-ক্যাডার নীতিমালা",
        "https://bpsc.gov.bd/pages/static-pages/691997b9933eb65569dde757"
      ],
      [
        "২০২৬-এর সমন্বিত বাছাই ও কেন্দ্রের বিজ্ঞপ্তি",
        "https://objectstorage.ap-dcc-gazipur-1.oraclecloud15.com/n/axvjbnqprylg/b/V2Ministry/o/office-bpsc/2026/9/658cab57-47c1-45bd-8be5-92a2a9751050.pdf"
      ],
      [
        "২০১৯-এর লিখিত পরীক্ষার BPSC বিজ্ঞপ্তি",
        "https://bpsc.portal.gov.bd/sites/default/files/files/bpsc.portal.gov.bd/psc_exam/03860d54_663e_4026_9ca4_b0bd1e9254e3/scan0041.pdf#page=2"
      ],
      [
        "বিপিএসসি · ২৯ অক্টোবরের বাছাই পরীক্ষার ফল",
        "https://objectstorage.ap-dcc-gazipur-1.oraclecloud15.com/n/axvjbnqprylg/b/V2Ministry/o/office-bpsc/2026/10/5269d040-5a02-4169-9e7d-e1b17313ba5d.pdf#page=1"
      ]
    ],
    "practiceCategory": "assistant-programmer",
    "pastPapers": [
      {
        "date": "২৯ অক্টোবর ২০২৬",
        "type": "সমন্বিত বাছাই",
        "url": "https://youracademy.com.bd/preli-question-bank/f6257fe6-a5df-4f61-a2dc-a8ae524577c5",
        "reference": "ওয়ার্কস্পেসের ২৯ অক্টোবর ২০২৬-এর বিপিএসসি প্রশ্নপত্রের স্ক্যান · সেট ১",
        "samples": [
          [
            "Python-এ নির্দিষ্ট সংখ্যক বার লুপ চালাতে পূর্ণসংখ্যার ধারা পেতে কোন ফাংশনটি ব্যবহার করবেন?",
            "range()। যেমন for i in range(3) লিখলে i-এর মান ০, ১ এবং ২ হয়।"
          ],
          [
            "বিদ্যুৎ বন্ধ হলে ডেটা ধরে রাখতে পারে না, এমন মেমোরি কী ধরনের? RAM কি এর উদাহরণ?",
            "এ ধরনের মেমোরিকে volatile বা উদ্বায়ী মেমোরি বলা হয়। সাধারণ RAM এর উদাহরণ।"
          ]
        ]
      },
      {
        "date": "২১ সেপ্টেম্বর ২০২২",
        "type": "বিভিন্ন মন্ত্রণালয়ের MCQ",
        "url": "https://www.slideshare.net/slideshow/assistant-programmerdifferent-ministryquestion-solution-pdf/253126379"
      },
      {
        "date": "১৭ এপ্রিল ২০১৭",
        "type": "বিভিন্ন মন্ত্রণালয়ের MCQ",
        "reference": "ওয়ার্কস্পেসে সংরক্ষিত Live MCQ প্রশ্নসংকলন · পৃ. ১",
        "samples": [
          [
            "‘অমৃত’ শব্দের বিপরীতার্থক শব্দ কী?",
            "গরল। অমৃতের বিপরীতে গরল মানে বিষ।"
          ],
          [
            "হাতির ডাকের জন্য কোন বিশেষ বাংলা শব্দটি ব্যবহৃত হয়?",
            "বৃংহিত।"
          ]
        ]
      },
      {
        "date": "২০১৬",
        "type": "বিভিন্ন মন্ত্রণালয়ের লিখিত",
        "url": "https://bdquestionbank.com/assistant-programmer-requirement-written-exam-for-various-ministry-under-bpsc-2016/"
      }
    ]
  },
  {
    "id": "ap-passport",
    "role": "assistant-programmer",
    "group": "govt",
    "title": "ইমিগ্রেশন ও পাসপোর্ট অধিদপ্তর",
    "authority": "ইমিগ্রেশন ও পাসপোর্ট অধিদপ্তর · বিপিএসসি",
    "scope": "১৯ জুলাই ২০২৬-এর লিখিত পরীক্ষা",
    "center": "সংশ্লিষ্ট নিয়োগের লিখিত নোটিশ ও প্রবেশপত্রে নিজের কেন্দ্র দেখুন।",
    "procedure": "এই গাইডে ১৯ জুলাইয়ের প্রকাশিত লিখিত প্রশ্নপত্রের কাঠামো দেওয়া হয়েছে। বাংলা ও ইংরেজিতে রচনা ও অনুবাদ এবং বিষয়ভিত্তিক লিখিত প্রশ্ন ছিল।",
    "stages": [
      {
        "name": "লিখিত",
        "date": "১৯ জুলাই ২০২৬",
        "marks": 200,
        "subjects": [
          [
            "বাংলা",
            40
          ],
          [
            "ইংরেজি",
            40
          ],
          [
            "সাধারণ জ্ঞান",
            40
          ],
          [
            "টেকনিক্যাল",
            80
          ]
        ]
      }
    ],
    "study": [
      [
        "ভাষা ও বিষয়ভিত্তিক লেখা",
        "রচনা, পত্র ও অনুবাদের পাশাপাশি প্রোগ্রামিং, ডেটাবেজ ও নেটওয়ার্কের সংক্ষিপ্ত উত্তর লিখুন।",
        "https://cs50.harvard.edu/x/"
      ]
    ],
    "example": [
      "লিখিত",
      "ডিজিটাল নাগরিকত্ব নিয়ে ইংরেজিতে একটি ছোট অনুচ্ছেদ লিখুন। একটি দায়িত্ব ও একটি বাস্তব উদাহরণ দিন।"
    ],
    "sources": [
      [
        "BPSC নন-ক্যাডার নীতিমালা",
        "https://bpsc.gov.bd/pages/static-pages/691997b9933eb65569dde757"
      ],
      [
        "প্রকাশিত লিখিত প্রশ্ন ও সমাধান",
        "https://it.jobqns.com/ministry-of-home-affairs-assistant-programmer-2026/"
      ]
    ],
    "pastPapers": [
      {
        "date": "১৯ জুলাই ২০২৬",
        "type": "লিখিত",
        "url": "https://it.jobqns.com/ministry-of-home-affairs-assistant-programmer-2026/"
      }
    ]
  },
  {
    "id": "ap-combined-bank",
    "role": "assistant-programmer",
    "group": "combined",
    "title": "সমন্বিত ব্যাংক ও আর্থিক প্রতিষ্ঠান",
    "authority": "ব্যাংকার্স সিলেকশন কমিটি সচিবালয়",
    "scope": "Job ID 25106 · ৩১ অক্টোবর ২০২৬",
    "center": "ওই চক্রের কেন্দ্র ছিল তেজগাঁও সরকারি উচ্চ বিদ্যালয়। নিজের পরীক্ষার কেন্দ্র ও প্রবেশের সময় প্রবেশপত্রে মিলিয়ে নিন।",
    "procedure": "একই বসায় ১ ঘণ্টার MCQ এবং তার পরে ২ ঘণ্টার লিখিত পরীক্ষা। বিষয়ভিত্তিক অংশে বরাদ্দ বেশি।",
    "stages": [
      {
        "name": "MCQ",
        "date": "৩১ অক্টোবর ২০২৬",
        "marks": 100,
        "minutes": 60,
        "penalty": 0.25,
        "subjects": [
          [
            "বিষয়ভিত্তিক",
            75
          ],
          [
            "গণিত",
            15
          ],
          [
            "সাধারণ জ্ঞান",
            10
          ]
        ]
      },
      {
        "name": "লিখিত",
        "date": "৩১ অক্টোবর ২০২৬",
        "marks": 200,
        "minutes": 120,
        "subjects": [
          [
            "বিষয়ভিত্তিক",
            150
          ],
          [
            "গণিত",
            20
          ],
          [
            "ইংরেজি ভাষার দক্ষতা",
            30
          ]
        ]
      }
    ],
    "study": [
      [
        "কম্পিউটার বিজ্ঞান ও গণিত",
        "প্রোগ্রামিং, ডেটাবেজ, অপারেটিং সিস্টেম ও নেটওয়ার্কে ধারণা এবং ছোট উদাহরণ লিখুন। গণিতে শতকরা, অনুপাত ও সমীকরণ আলাদা করে করুন।",
        "https://cs50.harvard.edu/x/"
      ]
    ],
    "example": [
      "লিখিত",
      "২,৪০০ থেকে ২,৭৬০ হলে শতকরা বৃদ্ধি কত? হিসাবের ভিত্তি উল্লেখ করুন।"
    ],
    "sources": [
      [
        "বাংলাদেশ ব্যাংকের নিয়োগ পোর্টাল",
        "https://erecruitment.bb.org.bd/"
      ],
      [
        "বিজ্ঞপ্তি ৩৪০/২০২৬-এর প্রকাশিত বিবরণ",
        "https://itjobs.arbsacademy.com/exam-guides/bank-it/bsc-ap-2026"
      ]
    ],
    "pastPapers": [
      {
        "date": "৩১ অক্টোবর ২০২৬",
        "type": "লিখিত",
        "url": "https://openpathsala.app/question-bank/combined-bank-assistant-programmer-31-10-2026"
      }
    ]
  },
  {
    "id": "ap-bcc",
    "role": "assistant-programmer",
    "group": "govt",
    "title": "বাংলাদেশ কম্পিউটার কাউন্সিল",
    "authority": "বাংলাদেশ কম্পিউটার কাউন্সিল (বিসিসি)",
    "scope": "২০২৩ সালের প্রকাশিত লিখিত প্রশ্নপত্র",
    "center": "কেন্দ্র ও সময়ের জন্য বিসিসির নোটিশ এবং প্রবেশপত্র দেখুন।",
    "procedure": "২০২৩ সালের প্রকাশিত সেটে লিখিত প্রশ্ন ছিল। প্রশ্নে প্রোগ্রামিং, নেটওয়ার্ক ও ডেটাবেজ বেশি এসেছে। এটি আগের প্রশ্ন থেকে পাওয়া বিষয়তালিকা।",
    "stages": [
      {
        "name": "লিখিত",
        "date": "১১ নভেম্বর ২০২৩",
        "note": "প্রকাশিত সংগ্রহে ৭১টি প্রশ্ন রয়েছে। পরীক্ষার সময় ও পূর্ণমান সংশ্লিষ্ট বিজ্ঞপ্তিতে মিলিয়ে নিন।"
      }
    ],
    "study": [
      [
        "প্রোগ্রামিং ও ডেটাবেজ",
        "ছোট কোডের আউটপুট বের করুন। SELECT, WHERE ও GROUP BY দিয়ে নমুনা টেবিলের হিসাব করুন।",
        "https://cs50.harvard.edu/sql/notes/0/"
      ]
    ],
    "example": [
      "লিখিত",
      "বিভাগভেদে শিক্ষার্থীর সংখ্যা বের করতে students টেবিলের department কলাম ধরে একটি SQL লিখুন।"
    ],
    "sources": [
      [
        "বিসিসির নোটিশ",
        "https://bcc.gov.bd/site/view/notices"
      ],
      [
        "প্রকাশিত প্রশ্নপত্র",
        "https://itjobs.arbsacademy.com/papers/bcc-assistant-programmer-exam-11-11-2023"
      ]
    ],
    "pastPapers": [
      {
        "date": "১১ নভেম্বর ২০২৩",
        "type": "লিখিত",
        "url": "https://itjobs.arbsacademy.com/papers/bcc-assistant-programmer-exam-11-11-2023"
      },
      {
        "date": "২০২১",
        "type": "MCQ ও লিখিত",
        "url": "https://openpathsala.app/question-bank/bangladesh-computer-council-assistant-programmer-2021"
      }
    ]
  },
  {
    "id": "ap-food",
    "role": "assistant-programmer",
    "group": "govt",
    "title": "খাদ্য অধিদপ্তর",
    "authority": "খাদ্য অধিদপ্তর · ব্যবহারিক নিয়েছিল বিসিসি",
    "scope": "২০২২-এর ব্যবহারিক ও মৌখিকের প্রকাশিত অভিজ্ঞতা",
    "center": "নিজের ব্যবহারিক ও মৌখিক পরীক্ষার পৃথক নোটিশ এবং প্রবেশপত্র দেখুন।",
    "procedure": "Duranta-তে সংকলিত ব্যবহারিকে C প্রোগ্রাম ও SQL ছিল। মৌখিকের অভিজ্ঞতায় ডেটাবেজ ও অধিদপ্তরের কাজের প্রশ্ন রয়েছে। আগের ধাপ, সময় ও মানবণ্টনের জন্য সংশ্লিষ্ট সরকারি নোটিশ দেখুন।",
    "stages": [
      {
        "name": "ব্যবহারিক",
        "date": "১৭ জানুয়ারি ২০২২",
        "note": "ইনপুটের অক্ষর থেকে হিসাব করা এবং শর্ত দিয়ে ডেটাবেজের সারি বাছাই।"
      },
      {
        "name": "মৌখিক",
        "note": "প্রকাশিত অভিজ্ঞতায় অধিদপ্তরের কাজ, ডেটাবেজ ও তথ্য সুরক্ষা।"
      }
    ],
    "study": [
      [
        "কম্পিউটারে অনুশীলন",
        "অক্ষরের একটি ইনপুট নিয়ে C-তে মোট স্কোর হিসাব করুন। SQL-এ পদ ও বিভাগ ধরে তালিকা বানানোর অভ্যাস করুন।",
        "https://cs50.harvard.edu/sql/notes/0/"
      ]
    ],
    "example": [
      "ব্যবহারিক",
      "এক সারি ইনপুটে কতটি ইংরেজি বড় হাতের অক্ষর আছে, C-তে কীভাবে বের করবেন?",
      "fgets দিয়ে সারি পড়ুন। প্রতিটি অক্ষর নিয়ে ‘A’ থেকে ‘Z’-এর মধ্যে কি না দেখুন। শর্ত মিললে কাউন্টার এক বাড়ান।"
    ],
    "sources": [
      [
        "খাদ্য অধিদপ্তরের নোটিশ",
        "https://dgfood.gov.bd/site/view/notices"
      ],
      [
        "Duranta · পরীক্ষার্থীদের অভিজ্ঞতার সংকলক",
        "https://duranta.app/"
      ]
    ],
    "pastPapers": [
      {
        "date": "১৭ জানুয়ারি ২০২২",
        "type": "ব্যবহারিক · Duranta-তে প্রকাশিত প্রশ্ন থেকে",
        "sample": [
          "আবেদনকারীর নাম, পদ ও বিভাগ আছে। SQL দিয়ে ঢাকা বিভাগের সহকারী প্রোগ্রামার পদের আবেদনকারীদের নাম কীভাবে বের করবেন?",
          "SELECT name FROM applicants WHERE division = 'Dhaka' AND position = 'Assistant Programmer'; দুটি শর্তই মেলার জন্য AND বসবে।"
        ]
      }
    ]
  },
  {
    "id": "bb-ad-general",
    "group": "bb",
    "title": "সহকারী পরিচালক (সাধারণ)",
    "authority": "বাংলাদেশ ব্যাংক · নিজস্ব নিয়োগ",
    "scope": "Job ID 302 · ১৭ জুলাই ও ৭ আগস্ট ২০২৬-এর পরীক্ষা",
    "center": "প্রিলিমিনারি পরীক্ষার বিজ্ঞপ্তিতে ঢাকার কেন্দ্রগুলো রোল অনুযায়ী ভাগ করা হয়েছিল। পরের ধাপের জন্য পৃথক সময়সূচি ও কেন্দ্রতালিকা দেখুন।",
    "procedure": "প্রথমে MCQ। বাছাইয়ের পর লিখিত এবং লিখিতে উত্তীর্ণদের মৌখিক।",
    "stages": [
      {
        "name": "প্রিলিমিনারি · MCQ",
        "marks": 100,
        "minutes": 60,
        "date": "১৭ জুলাই ২০২৬",
        "subjects": [
          [
            "ইংরেজি",
            20
          ],
          [
            "বাংলা",
            20
          ],
          [
            "সাধারণ গণিত",
            20
          ],
          [
            "আর্থিক ও ব্যাংকিং জ্ঞান",
            10
          ],
          [
            "বিশ্লেষণী দক্ষতা",
            20
          ],
          [
            "মৌলিক আইসিটি",
            10
          ]
        ],
        "penalty": 0.25
      },
      {
        "name": "লিখিত",
        "marks": 200,
        "minutes": 120,
        "date": "৭ আগস্ট ২০২৬",
        "note": "বাংলা ও ইংরেজিতে সাম্প্রতিক বাংলাদেশ বা আন্তর্জাতিক বিষয় নিয়ে লিখতে হয়। ব্যাকরণ ও ভাষার দক্ষতায় বানান, বাক্যশুদ্ধি, কারক, সমাস, কর্তা–ক্রিয়ার মিল ও বাক্য পরিবর্তন অনুশীলন করুন।",
        "subjects": [
          [
            "সাম্প্রতিক বিষয়ে ইংরেজিতে বিশ্লেষণধর্মী লেখা",
            30
          ],
          [
            "সাম্প্রতিক বিষয়ে বাংলায় বিশ্লেষণধর্মী লেখা",
            30
          ],
          [
            "সাধারণ জ্ঞান",
            10
          ],
          [
            "গণিত (এসএসসি পর্যায়)",
            30
          ],
          [
            "বাংলা থেকে ইংরেজি অনুবাদ",
            20
          ],
          [
            "বিশ্লেষণী যুক্তি, সমালোচনামূলক চিন্তা ও যুক্তিভিত্তিক লেখা",
            40
          ],
          [
            "বাংলা ব্যাকরণ",
            10
          ],
          [
            "ইংরেজি ভাষার দক্ষতা",
            20
          ],
          [
            "আর্থিক ও ব্যাংকিং জ্ঞান",
            10
          ]
        ]
      },
      {
        "name": "মৌখিক",
        "date": "১৬–২৮ নভেম্বর ২০২৬",
        "note": "লিখিত পরীক্ষায় উত্তীর্ণদের জন্য সাক্ষাৎকারের সময়সূচি প্রকাশ করা হয়।"
      }
    ],
    "study": [
      [
        "গণিত ও বিশ্লেষণী দক্ষতা",
        "শতকরা, সুদ, অনুপাত ও উপাত্ত থেকে সিদ্ধান্ত। MCQ-তে সময় ধরে হিসাব করুন, লিখিতে ধাপ দেখান।",
        "https://www.khanacademy.org/math/arithmetic"
      ],
      [
        "ব্যাংকিং ও লিখিত বিশ্লেষণ",
        "মূল্যস্ফীতি, মুদ্রানীতি ও রেমিট্যান্স। একটি তথ্য, যুক্তি ও সিদ্ধান্ত দিয়ে বাংলা এবং ইংরেজিতে অনুচ্ছেদ লিখুন।",
        "https://www.bb.org.bd/en/index.php/financialsystems/regulator"
      ]
    ],
    "example": [
      "লিখিত",
      "মূল্যস্ফীতি বাড়লে নির্দিষ্ট আয়ের পরিবারের কী পরিবর্তন হয়? একটি উদাহরণসহ ১২০ শব্দে লিখুন।"
    ],
    "sources": [
      [
        "বাংলাদেশ ব্যাংক · সিলেবাস বিজ্ঞপ্তি ৩৮/২০২৬",
        "https://erecruitment.bb.org.bd/career/20260504_bb_38.pdf"
      ],
      [
        "সিলেবাস বিজ্ঞপ্তির প্রকাশিত বিবরণ · Jobs Test bd",
        "https://jobstestbd.com/bb-ad-exam-syllabus-2026/"
      ],
      [
        "বাংলাদেশ ব্যাংকের নিয়োগ পোর্টাল",
        "https://erecruitment.bb.org.bd/"
      ],
      [
        "প্রিলিমিনারি কেন্দ্রতালিকা · বাংলাদেশ ব্যাংকের নোটিশের কপি",
        "https://biddabari.com/daily-content-download-pdf/eyJpdiI6IitqdUVqdDhxMEp3UGxjRmlQckJWckE9PSIsInZhbHVlIjoiidmM0RmhPMFFEZFl3UURQSDF1eG40dz09IiwibWFjIjoiZDEzMzdhNzcxZDRkOGQwMzMyY2JmYjI5Zjc2NTI2NWEwN2I5MGRmNzZlYzY4ZDQzNDA2ZTk3NzYyNmY0ZGY4OSIsInRhZyI6IiJ9#page=1"
      ],
      [
        "মৌখিক পরীক্ষার নোটিশের বিবরণ",
        "https://web.livemcq.com/blog/bangladesh-bank-assistant-director-viva-schedule-2026"
      ]
    ],
    "practiceCategory": "bank-ad-general",
    "pastPapers": [
      {
        "date": "১৭ জুলাই ২০২৬",
        "type": "প্রিলিমিনারি",
        "url": "https://www.chakribangla.com/bank-job-question-solution/bangladesh-bank/bangladesh-bank-ad-2026.html",
        "reference": "ওয়ার্কস্পেসের বাংলাদেশ ব্যাংক সহকারী পরিচালক ২০২৬ প্রশ্নপত্রের PDF · প্রিলিমিনারি",
        "samples": [
          [
            "সমকোণী ত্রিভুজের সমকোণ-সংলগ্ন বাহু ৯ ও ১২ একক। তিন বাহুকে স্পর্শ করা ভেতরের বৃত্তটির ব্যাসার্ধ কত?",
            "৩ একক। অতিভুজ ১৫, ক্ষেত্রফল ৫৪ ও অর্ধপরিসীমা ১৮। ক্ষেত্রফলকে অর্ধপরিসীমা দিয়ে ভাগ করলে ব্যাসার্ধ পাওয়া যায়।"
          ],
          [
            "বাবা ও ছেলের বর্তমান বয়সের অনুপাত ৭:২। পাঁচ বছর আগে অনুপাত ছিল ৬:১। তাঁদের বর্তমান বয়সের যোগফল কত?",
            "৪৫ বছর। বর্তমান বয়স ৭x ও ২x ধরলে ৭x − ৫ = ৬(২x − ৫), তাই x = ৫।"
          ]
        ]
      },
      {
        "date": "৭ আগস্ট ২০২৬",
        "type": "লিখিত",
        "url": "https://w3exam.com/bn/exam/bb-assistant-director-written-2026-08-07",
        "reference": "ওয়ার্কস্পেসের বাংলাদেশ ব্যাংক সহকারী পরিচালক ২০২৬ প্রশ্নপত্রের PDF · লিখিত",
        "samples": [
          [
            "রপ্তানিমুখী অর্থনীতির জন্য আঞ্চলিক বাণিজ্য জোটের সুবিধা ও সীমাবদ্ধতা উদাহরণসহ আলোচনা করুন।"
          ],
          [
            "১৮ জন শ্রমিকের ৩০ দিনের কাজ ১৫ জন দিয়ে শুরু হলো। ১২ দিন পর সময়মতো শেষ করতে নতুন শ্রমিক নেওয়া হলো। পুরোনো শ্রমিকের দৈনিক মজুরি ৮০০ টাকা আর নতুন শ্রমিকের ১,০০০ টাকা হলে মোট মজুরি কত? সবার কাজের গতি সমান ধরুন।"
          ],
          [
            "‘প্রবেশ করার ইচ্ছা’, ‘যা অতিক্রম করা যায় না’ এবং ‘পদ্মের মতো চোখ যার’ এক কথায় প্রকাশ করুন।"
          ]
        ]
      },
      {
        "date": "২০ অক্টোবর ২০২৩",
        "type": "প্রিলিমিনারি",
        "url": "https://jobstestbd.com/bb-ad-question-solution-2023/"
      },
      {
        "date": "১৭ নভেম্বর ২০২৩",
        "type": "লিখিত",
        "url": "https://w3exam.com/bn/exam/bb-assistant-director-written-2023-11-17",
        "sample": [
          "একটি গয়নায় ১২ গ্রাম সোনা ও তামার মিশ্রণে অনুপাত ২:১। আরেকটি ১৮ গ্রামের গয়নায় অনুপাত ৫:১। দুটি গলিয়ে এক করলে নতুন অনুপাত কত?"
        ]
      },
      {
        "date": "২৮ অক্টোবর ২০২২",
        "type": "প্রিলিমিনারি",
        "url": "https://jobstestbd.com/bb-ad-exam-question-solution-2022/",
        "sample": [
          "দশটি সংখ্যার গড় ৪০.২ পাওয়া গেল। একটি সংখ্যায় ১৮ বেশি ধরা হয়েছে, আর ৩৩-এর জায়গায় নেওয়া হয়েছে ১৩। ঠিক গড় কত?",
          "ভুল যোগফল ৪০২। প্রথম ভুলের জন্য ১৮ বাদ এবং দ্বিতীয়টির জন্য ২০ যোগ করলে যোগফল ৪০৪। ঠিক গড় ৪০.৪।"
        ]
      },
      {
        "date": "১৮ নভেম্বর ২০২২",
        "type": "লিখিত",
        "url": "https://campustimesbd.com/archives/4570"
      }
    ]
  },
  {
    "id": "bb-ad-ict",
    "group": "bb",
    "title": "সহকারী পরিচালক (আইসিটি)",
    "authority": "বাংলাদেশ ব্যাংক · নিজস্ব নিয়োগ",
    "scope": "Job ID 328 · ১১ ডিসেম্বর ২০২৬-এর প্রিলিমিনারি ও প্রকাশিত লিখিত সিলেবাস",
    "center": "প্রিলিমিনারিতে ঢাকার ছয়টি কেন্দ্র ছিল। কেন্দ্রতালিকা, প্রবেশপত্র এবং সংশোধিত সময়সূচি মিলিয়ে নিন।",
    "procedure": "প্রিলিমিনারি MCQ-এর পর নির্বাচিতদের লিখিত পরীক্ষা। পরবর্তী ধাপের তারিখ ও নির্দেশনা সংশ্লিষ্ট বিজ্ঞপ্তিতে দেখুন।",
    "stages": [
      {
        "name": "প্রিলিমিনারি · MCQ",
        "marks": 100,
        "minutes": 60,
        "date": "১১ ডিসেম্বর ২০২৬",
        "penalty": 0.25,
        "subjects": [
          [
            "আইসিটি",
            70
          ],
          [
            "সাধারণ জ্ঞান",
            10
          ],
          [
            "মানসিক দক্ষতা ও গণিত",
            20
          ]
        ]
      },
      {
        "name": "লিখিত · সিলেবাস অনুযায়ী",
        "marks": 200,
        "minutes": 120,
        "subjects": [
          [
            "আইসিটি",
            150
          ],
          [
            "ইংরেজিতে বিশ্লেষণধর্মী লেখা",
            10
          ],
          [
            "বাংলা থেকে ইংরেজি অনুবাদ",
            10
          ],
          [
            "মৌলিক পরিসংখ্যান",
            10
          ],
          [
            "সাধারণ গণিত",
            20
          ]
        ]
      }
    ],
    "study": [
      [
        "কম্পিউটার বিজ্ঞানের মূল বিষয়",
        "ডেটা স্ট্রাকচার, অ্যালগরিদম, SQL, নেটওয়ার্ক, অপারেটিং সিস্টেম ও সফটওয়্যার প্রকৌশল। লিখিতে ছোট উদাহরণসহ সংজ্ঞা লিখুন।",
        "https://cs50.harvard.edu/x/"
      ],
      [
        "পেমেন্ট ও ফিনটেক",
        "পেমেন্ট ব্যবস্থার মৌলিক ধারণা, ক্লাউড ও ডেটা সুরক্ষা। কেন্দ্রীয় ব্যাংকের পেমেন্ট ব্যবস্থার পরিচিতি দেখুন।",
        "https://www.bb.org.bd/"
      ]
    ],
    "example": [
      "লিখিত",
      "দুটি ব্যাংক লেনদেন একই হিসাব একসঙ্গে পরিবর্তন করলে কী সমস্যা হতে পারে? Isolation দিয়ে উদাহরণ দিন।"
    ],
    "sources": [
      [
        "বাংলাদেশ ব্যাংকের নিয়োগ পোর্টাল",
        "https://erecruitment.bb.org.bd/"
      ],
      [
        "নিয়োগ বিজ্ঞপ্তির PDF কপি",
        "https://teletalkjob.com/wp-content/uploads/2026/07/Bangladesh-Bank-AD-ICT-Job-Circular-2026.pdf"
      ],
      [
        "সংশোধিত সময়, কেন্দ্র ও মানবণ্টনের প্রকাশিত বিবরণ",
        "https://bdgovjobcircular.com/বাংলাদেশ-ব্যাংক-সহকারী-প-2/"
      ]
    ]
  },
  {
    "id": "combined-senior-officer",
    "group": "combined",
    "title": "সিনিয়র অফিসার (সাধারণ)",
    "authority": "ব্যাংকার্স সিলেকশন কমিটি সচিবালয় · ৯ ব্যাংক ও ২ আর্থিক প্রতিষ্ঠান",
    "scope": "Job ID 26101 · বিজ্ঞপ্তি ৩৪৮/২০২৬",
    "center": "প্রিলিমিনারির কেন্দ্র ছিল ঢাকা উত্তর ও দক্ষিণ সিটি করপোরেশন এলাকায়। লিখিত পরীক্ষার কেন্দ্রতালিকা আলাদা নোটিশে প্রকাশিত হয়।",
    "procedure": "MCQ বাছাইয়ের পর উত্তীর্ণদের লিখিত পরীক্ষা। সংশ্লিষ্ট মৌখিক পরীক্ষার নোটিশের জন্য বাংলাদেশ ব্যাংকের নিয়োগ পোর্টালে Job ID মিলিয়ে দেখুন।",
    "stages": [
      {
        "name": "প্রিলিমিনারি · MCQ",
        "marks": 100,
        "minutes": 60,
        "date": "১৩ নভেম্বর ২০২৬",
        "penalty": 0.25,
        "subjects": [
          [
            "ইংরেজি ভাষা ও ব্যাকরণ",
            20
          ],
          [
            "বাংলা ভাষা ও ব্যাকরণ",
            20
          ],
          [
            "সাধারণ গণিত",
            20
          ],
          [
            "আর্থিক ও ব্যাংকিং জ্ঞান",
            10
          ],
          [
            "বিশ্লেষণী দক্ষতা",
            20
          ],
          [
            "মৌলিক আইসিটি",
            10
          ]
        ]
      },
      {
        "name": "লিখিত",
        "marks": 200,
        "minutes": 120,
        "date": "২৭ নভেম্বর ২০২৬",
        "subjects": [
          [
            "ইংরেজিতে বিশ্লেষণধর্মী লেখা",
            30
          ],
          [
            "বাংলায় বিশ্লেষণধর্মী লেখা",
            30
          ],
          [
            "সাধারণ জ্ঞান",
            10
          ],
          [
            "এসএসসি স্তরের গণিত",
            30
          ],
          [
            "বাংলা থেকে ইংরেজি অনুবাদ",
            20
          ],
          [
            "বিশ্লেষণ, সমালোচনামূলক চিন্তা ও যুক্তিমূলক লেখা",
            40
          ],
          [
            "বাংলা ব্যাকরণ",
            10
          ],
          [
            "ইংরেজি ভাষা দক্ষতা",
            20
          ],
          [
            "আর্থিক ও ব্যাংকিং জ্ঞান",
            10
          ]
        ]
      }
    ],
    "study": [
      [
        "গণিত ও যুক্তি",
        "অনুপাত, শতকরা, লাভ-ক্ষতি, কাজের হার ও তথ্য বিশ্লেষণ। প্রতি সেটে ২০টি যুক্তির প্রশ্ন সময় ধরে করুন।",
        "https://www.khanacademy.org/math/arithmetic"
      ],
      [
        "লিখিত ভাষা ও অর্থনীতি",
        "একটি বিষয়ের পক্ষে-বিপক্ষে যুক্তি লিখুন। বাংলা থেকে ইংরেজি অনুবাদ এবং অর্থনৈতিক সংবাদ থেকে তথ্য নিয়ে অনুচ্ছেদ অনুশীলন করুন।",
        "https://learnenglish.britishcouncil.org/free-resources/writing/b2"
      ]
    ],
    "options": [
      "৪৮০ টাকা",
      "৫০০ টাকা",
      "৫২০ টাকা",
      "৭২০ টাকা"
    ],
    "example": [
      "MCQ ধরনের গণিত",
      "একটি পণ্যের দাম ২০% বেড়ে ৬০০ টাকা হলে আগের দাম কত?",
      "৫০০ টাকা। আগের দামের ১.২০ গুণ হলো ৬০০।"
    ],
    "sources": [
      [
        "বাংলাদেশ ব্যাংকের নিয়োগ পোর্টাল",
        "https://erecruitment.bb.org.bd/"
      ],
      [
        "প্রিলিমিনারি ও মানবণ্টন · প্রথম আলো",
        "https://www.prothomalo.com/chakri/chakri-news/euv3mx5j4q"
      ],
      [
        "বিজ্ঞপ্তি ৩৪৮/২০২৬-এর প্রকাশিত কপি",
        "https://www.scribd.com/document/1093773576/26101-pdf"
      ],
      [
        "লিখিত পরীক্ষার সময় ও কেন্দ্রের প্রতিবেদন",
        "https://www.prothomalo.com/chakri/chakri-news/kyp95yj9do"
      ]
    ]
  },
  {
    "id": "combined-officer-cash",
    "group": "combined",
    "title": "অফিসার (ক্যাশ)",
    "authority": "ব্যাংকার্স সিলেকশন কমিটি সচিবালয় · সমন্বিত ৬ ব্যাংক",
    "scope": "Job ID 10222 · ৩১ জানুয়ারি ও ২৭ ফেব্রুয়ারি ২০২৬-এর পরীক্ষা",
    "center": "প্রিলিমিনারি ছিল ঢাকার বিভিন্ন কেন্দ্রে। লিখিত পরীক্ষায় রোল অনুযায়ী মাতুয়াইলের ড. মাহবুবুর রহমান মোল্লা কলেজ ও পাড়াডগারের সামসুল হক খান স্কুল অ্যান্ড কলেজের স্কুল ক্যাম্পাস নির্ধারিত ছিল।",
    "procedure": "প্রিলিমিনারি MCQ-এর ফল থেকে লিখিতের জন্য প্রার্থী বাছাই হয়। এই চক্রে প্রিলিমিনারির প্রবেশপত্র লিখিত পরীক্ষাতেও ব্যবহৃত হয়েছিল।",
    "stages": [
      {
        "name": "প্রিলিমিনারি · MCQ",
        "marks": 100,
        "minutes": 60,
        "date": "৩১ জানুয়ারি ২০২৬",
        "penalty": 0.25,
        "subjects": [
          [
            "বাংলা",
            25
          ],
          [
            "ইংরেজি",
            25
          ],
          [
            "গণিত",
            20
          ],
          [
            "সাধারণ জ্ঞান",
            20
          ],
          [
            "কম্পিউটার",
            10
          ]
        ]
      },
      {
        "name": "লিখিত",
        "marks": 200,
        "minutes": 120,
        "date": "২৭ ফেব্রুয়ারি ২০২৬",
        "note": "প্রকাশিত সিলেবাসে বাংলা ও ইংরেজিতে বিশ্লেষণধর্মী লেখা, গণিত, ইংরেজি অনুচ্ছেদ পড়ে উত্তর, অনুবাদ, সাধারণ জ্ঞান ও যুক্তিমূলক লেখা ছিল।"
      }
    ],
    "study": [
      [
        "বাংলা ও ইংরেজি",
        "বানান, বাগধারা, সমার্থক শব্দ, বাক্য সংশোধন এবং ইংরেজি অনুচ্ছেদ পড়ে সংক্ষিপ্ত উত্তর।",
        "https://learnenglish.britishcouncil.org/free-resources/reading/b1-reading"
      ],
      [
        "গণিত ও কম্পিউটার",
        "শতকরা, সুদ, লাভ-ক্ষতি, গড়, কম্পিউটারের অংশ ও সাধারণ অফিস সফটওয়্যার।",
        "https://www.khanacademy.org/math/arithmetic"
      ]
    ],
    "options": [
      "৫০০ টাকা",
      "১,০০০ টাকা",
      "১,০২৫ টাকা",
      "২,০০০ টাকা"
    ],
    "example": [
      "MCQ ধরনের গণিত",
      "৫% বার্ষিক সরল সুদে ১০,০০০ টাকা দুই বছর রাখলে মোট সুদ কত?",
      "১,০০০ টাকা। মূলধন × সুদের হার × সময় = ১০,০০০ × ০.০৫ × ২।"
    ],
    "sources": [
      [
        "বাংলাদেশ ব্যাংকের নিয়োগ পোর্টাল",
        "https://erecruitment.bb.org.bd/"
      ],
      [
        "প্রিলিমিনারি মানবণ্টন · প্রথম আলো",
        "https://www.prothomalo.com/chakri/chakri-news/rnfg3ise5r"
      ],
      [
        "লিখিত কেন্দ্রতালিকা · BSCS নোটিশের কপি",
        "https://elasticbeanstalk-ap-southeast-1-051040323559.s3.amazonaws.com/livemcq-files/media/uploads/20260216_bscs_55.pdf#page=1"
      ],
      [
        "প্রকাশিত প্রশ্ন ও লিখিত সিলেবাসের বিবরণ",
        "https://www.bdexams.com/quesdetails/970/combined-6-bank-officer-cash-mcq-exam-question-solution-2026"
      ]
    ]
  },
  {
    "id": "bcs-50",
    "group": "govt",
    "title": "৫০তম বিসিএস",
    "authority": "BPSC · নিয়মিত ক্যাডার পরীক্ষা",
    "scope": "৫০তম বিসিএস পরীক্ষা–২০২৫-এর বিজ্ঞপ্তির ধারা ১৮–২৪",
    "center": "বিজ্ঞপ্তিতে ঢাকা, চট্টগ্রাম, রাজশাহী, খুলনা, বরিশাল, সিলেট, রংপুর ও ময়মনসিংহে প্রিলিমিনারি ও লিখিত পরীক্ষার কেন্দ্রের কথা আছে। মৌখিকের জন্য ঢাকায় কমিশনের প্রধান কার্যালয় নির্ধারিত।",
    "procedure": "প্রিলিমিনারি বাছাইয়ের পর পত্রভিত্তিক লিখিত, এরপর মৌখিক। সাধারণ বা কারিগরি ক্যাডার বাছাইয়ের ওপর লিখিত পত্র নির্ভর করে। উভয় ক্যাডারে আবেদনকারীর জন্য বিজ্ঞপ্তির ধারা ২৪.৪ দেখুন।",
    "stages": [
      {
        "name": "প্রিলিমিনারি · ২০০টি MCQ",
        "marks": 200,
        "minutes": 120,
        "date": "৩০ জানুয়ারি ২০২৬",
        "penalty": 0.5,
        "subjects": [
          [
            "বাংলা ভাষা ও সাহিত্য",
            30
          ],
          [
            "ইংরেজি ভাষা ও সাহিত্য",
            30
          ],
          [
            "বাংলাদেশ বিষয়াবলি",
            25
          ],
          [
            "আন্তর্জাতিক বিষয়াবলি",
            25
          ],
          [
            "ভূগোল, পরিবেশ ও দুর্যোগ ব্যবস্থাপনা",
            10
          ],
          [
            "সাধারণ বিজ্ঞান",
            15
          ],
          [
            "কম্পিউটার ও তথ্যপ্রযুক্তি",
            15
          ],
          [
            "গাণিতিক যুক্তি",
            20
          ],
          [
            "মানসিক দক্ষতা",
            15
          ],
          [
            "নৈতিকতা, মূল্যবোধ ও সুশাসন",
            15
          ]
        ]
      },
      {
        "name": "লিখিত · সাধারণ ক্যাডার",
        "marks": 900,
        "subjects": [
          [
            "বাংলা",
            200
          ],
          [
            "ইংরেজি",
            200
          ],
          [
            "বাংলাদেশ বিষয়াবলি",
            200
          ],
          [
            "আন্তর্জাতিক বিষয়াবলি",
            100
          ],
          [
            "গাণিতিক যুক্তি ও মানসিক দক্ষতা",
            100
          ],
          [
            "সাধারণ বিজ্ঞান ও প্রযুক্তি",
            100
          ]
        ],
        "note": "২০০ নম্বরের পত্রে ৪ ঘণ্টা, ১০০ নম্বরের পত্রে ৩ ঘণ্টা।"
      },
      {
        "name": "লিখিত · কারিগরি/পেশাগত ক্যাডার",
        "marks": 900,
        "subjects": [
          [
            "বাংলা",
            100
          ],
          [
            "ইংরেজি",
            200
          ],
          [
            "বাংলাদেশ বিষয়াবলি",
            200
          ],
          [
            "আন্তর্জাতিক বিষয়াবলি",
            100
          ],
          [
            "গাণিতিক যুক্তি ও মানসিক দক্ষতা",
            100
          ],
          [
            "পদ-সংশ্লিষ্ট বিষয়",
            200
          ]
        ],
        "note": "২০০ নম্বরের পত্রে ৪ ঘণ্টা, ১০০ নম্বরের পত্রে ৩ ঘণ্টা।"
      },
      {
        "name": "মৌখিক",
        "marks": 100
      }
    ],
    "study": [
      [
        "ভাষা ও সাহিত্য",
        "বাংলা ও ইংরেজি ভাষার নিয়ম, লেখক–রচনা এবং লিখিতে রচনা, অনুবাদ ও অনুচ্ছেদ অনুশীলন।",
        "https://www.prothomalo.com/chakri/chakri-news/up5eddbg9l"
      ],
      [
        "বাংলাদেশ ও বিশ্ব",
        "মুক্তিযুদ্ধ, সংবিধান, অর্থনীতি, আন্তর্জাতিক সংস্থা ও সাম্প্রতিক বিষয়। বড় লিখিত উত্তরে তথ্যের সঙ্গে কারণ ও প্রভাব দেখান।",
        "https://bdlaws.minlaw.gov.bd/act-367.html"
      ]
    ],
    "example": [
      "লিখিত",
      "মুজিবনগর সরকারের গঠন, শপথ এবং মুক্তিযুদ্ধে তার দুটি ভূমিকা লিখুন।"
    ],
    "sources": [
      [
        "৫০তম বিসিএসের BPSC বিজ্ঞপ্তির কপি · ধারা ১৮–২৪",
        "https://www.thedailystar.net/sites/default/files/uploads/2025/11/26/50_bcs_advertisement.pdf#page=17"
      ],
      [
        "প্রকাশিত প্রিলিমিনারি সিলেবাসের বিবরণ",
        "https://www.prothomalo.com/chakri/chakri-news/up5eddbg9l"
      ],
      [
        "অনুষ্ঠিত প্রিলিমিনারি সম্পর্কে বাসস",
        "https://www.bssnews.net/news/359731"
      ],
      [
        "BPSC-এর নোটিশ ও পরীক্ষা পাতা",
        "https://bpsc.gov.bd/"
      ]
    ]
  },
  {
    "id": "primary-assistant-teacher",
    "group": "govt",
    "title": "সরকারি প্রাথমিক বিদ্যালয়ের সহকারী শিক্ষক",
    "authority": "প্রাথমিক শিক্ষা অধিদপ্তর (DPE)",
    "scope": "শিক্ষক নিয়োগ বিধিমালা ২০২৫ ও ৯ জানুয়ারি ২০২৬-এর অনুষ্ঠিত পরীক্ষা",
    "center": "এই পরীক্ষাটি তিন পার্বত্য জেলা ছাড়া দেশের বাকি জেলাগুলোর নির্ধারিত কেন্দ্রে একযোগে হয়েছিল। নিজের জেলার কেন্দ্র ও রিপোর্টিং সময় প্রবেশপত্রে দেখুন।",
    "procedure": "বিজ্ঞপ্তিতে প্রথম ধাপের নাম লিখিত পরীক্ষা। এই নিয়োগে তা MCQ পদ্ধতিতে হয়েছে। উত্তীর্ণদের জন্য মৌখিক পরীক্ষা।",
    "stages": [
      {
        "name": "লিখিত · MCQ পদ্ধতি",
        "marks": 90,
        "minutes": 90,
        "date": "৯ জানুয়ারি ২০২৬",
        "penalty": 0.25,
        "subjects": [
          [
            "বাংলা",
            25
          ],
          [
            "ইংরেজি",
            25
          ],
          [
            "গণিত ও দৈনন্দিন বিজ্ঞান",
            20
          ],
          [
            "সাধারণ জ্ঞান",
            20
          ]
        ]
      },
      {
        "name": "মৌখিক",
        "marks": 10
      }
    ],
    "study": [
      [
        "বাংলা ও ইংরেজি",
        "বানান, পদ, সন্ধি, সমাস, শব্দার্থ, article, preposition ও tense। ছোট সেট দিয়ে দ্রুত ও নির্ভুল উত্তরের চর্চা করুন।",
        "https://nctbbooks.com/book/bangla-byakoron-class-nine-ten/"
      ],
      [
        "গণিত ও দৈনন্দিন বিজ্ঞান",
        "ভগ্নাংশ, শতকরা, গড়, জ্যামিতির মাপ, স্বাস্থ্য ও পরিবেশের মৌলিক বিজ্ঞান। বিজ্ঞান ও সাধারণ জ্ঞানের প্রশ্ন আলাদা করে অনুশীলন করুন।",
        "https://www.khanacademy.org/math/arithmetic"
      ]
    ],
    "options": [
      "১০ জন",
      "১৫ জন",
      "২৫ জন",
      "৩০ জন"
    ],
    "example": [
      "MCQ ধরনের গণিত",
      "একটি শ্রেণির ৪০ জন শিক্ষার্থীর ২৫% অনুপস্থিত। উপস্থিত কত জন?",
      "৩০ জন। অনুপস্থিত ১০ জন, তাই উপস্থিত ৪০ − ১০।"
    ],
    "sources": [
      [
        "সরকারি প্রাথমিক বিদ্যালয় শিক্ষক নিয়োগ বিধিমালা ২০২৫ · গেজেট",
        "https://www.dpp.gov.bd/upload_file/gazettes/58507_96987.pdf"
      ],
      [
        "৯ জানুয়ারির পদ্ধতি ও ভুল উত্তরের নম্বর · বাসস",
        "https://www.bssnews.net/bangla/news-flash/271820"
      ],
      [
        "অনুষ্ঠিত পরীক্ষার প্রশ্নপত্রের ছবি",
        "https://thedailycampus.com/government-jobs/235949"
      ],
      [
        "প্রাথমিক শিক্ষা অধিদপ্তর",
        "https://dpe.gov.bd/"
      ]
    ]
  },
  {
    "id": "rangpur-vat-office-assistant",
    "group": "govt",
    "title": "অফিস সহকারী কাম কম্পিউটার মুদ্রাক্ষরিক",
    "authority": "কাস্টমস, এক্সাইজ ও ভ্যাট কমিশনারেট, রংপুর",
    "scope": "নভেম্বর ২০২৬-এর লিখিত, ব্যবহারিক ও মৌখিক পরীক্ষার বিজ্ঞপ্তি",
    "center": "ব্যবহারিকের জন্য রংপুর সরকারি টেকনিক্যাল স্কুল ও কলেজে রোলভেদে ল্যাব ও সময় দেওয়া হয়েছিল। লিখিত ও মৌখিকের জন্য সংশ্লিষ্ট নোটিশে কেন্দ্র আলাদা করে মিলিয়ে দেখুন।",
    "procedure": "লিখিত পরীক্ষায় উত্তীর্ণদের কম্পিউটার ব্যবহারিক পরীক্ষা হয়। ব্যবহারিকে উত্তীর্ণদের মৌখিক পরীক্ষার সময়সূচি প্রকাশ হয়।",
    "stages": [
      {
        "name": "লিখিত",
        "date": "৬ নভেম্বর ২০২৬",
        "note": "এই সময়সূচির উৎসে বিষয়ভিত্তিক নম্বর দেওয়া নেই।"
      },
      {
        "name": "কম্পিউটার ব্যবহারিক",
        "date": "১০ নভেম্বর ২০২৬",
        "note": "রোল অনুযায়ী ল্যাব ও স্লট নির্ধারিত ছিল। স্লটের সময় দেখে টাস্ক করার সময় অনুমান করবেন না।"
      },
      {
        "name": "মৌখিক",
        "note": "ব্যবহারিকে উত্তীর্ণদের রোল, তারিখ ও নথির নির্দেশনা মৌখিক পরীক্ষার নোটিশে দেওয়া হয়।"
      }
    ],
    "study": [
      [
        "বাংলা ও ইংরেজি টাইপিং",
        "বাংলা ও ইংরেজিতে আলাদা করে একটি অনুচ্ছেদ দেখে টাইপ করুন। বানান, ফাঁক, যতিচিহ্ন ও লাইনের ভুল গুনুন।",
        "https://www.typing.com/student/lessons"
      ],
      [
        "অফিসের নথি তৈরি",
        "ওয়ার্ড প্রসেসরে অনুচ্ছেদ ও তালিকা সাজানো, ফাইলের নাম দেওয়া এবং সংরক্ষণ চর্চা করুন।",
        "https://help.libreoffice.org/latest/en-US/text/swriter/main0000.html"
      ]
    ],
    "example": [
      "ব্যবহারিক অনুশীলন",
      "৫ মিনিট ধরে একটি বাংলা অনুচ্ছেদ দেখে টাইপ করুন। তারপর ইংরেজি অনুচ্ছেদে একই কাজ করুন।",
      "প্রতি ভাষায় মোট টাইপ করা ও সঠিক শব্দ গুনে সময় দিয়ে ভাগ করুন। ভুল বেশি হলে আগে নির্ভুলতা বাড়ান।"
    ],
    "sources": [
      [
        "ব্যবহারিক পরীক্ষা · কমিশনারেটের সময়সূচি ও ল্যাব তালিকা",
        "https://www.rangpurvat.gov.bd/assets/document/notices/notice_1794143050H0Yf69Kxh5PTnGc.pdf#page=1"
      ],
      [
        "মৌখিক পরীক্ষা · কমিশনারেটের বিজ্ঞপ্তি",
        "https://www.rangpurvat.gov.bd/assets/document/recruit-notice/result_1794410522yszDYRWatmC6i1A.pdf#page=1"
      ],
      [
        "কমিশনারেটের নিয়োগ নোটিশ",
        "https://rangpurvat.gov.bd/recruit-notices"
      ]
    ]
  }
];
