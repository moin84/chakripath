# চাকরিপাঠ

বাংলাদেশের সরকারি চাকরির প্রস্তুতির জন্য বিষয়ভিত্তিক পড়ার গাইড, বহুনির্বাচনী (MCQ) ও লিখিত অনুশীলন এবং সময় ধরে মডেল টেস্ট। প্রথম ক্যাটাগরি BPSC নন-ক্যাডার সহকারী প্রোগ্রামার। এতে ১৬৪টি MCQ, ৬৪টি লিখিত প্রশ্ন ও ৯টি বিষয়ভিত্তিক পাঠ রয়েছে।

## স্থানীয়ভাবে চালানো

ব্রাউজারে [index.html](index.html) খুলুন। সাইটটির HTML, CSS ও JavaScript সরাসরি ব্রাউজারে চলে। প্রশ্নের অগ্রগতি, লিখিত খসড়া ও চলমান মডেল টেস্ট একই ব্রাউজারে সংরক্ষিত হয়।

## প্রশ্ন ও পাঠ হালনাগাদ

- [data/categories.json](data/categories.json)-এ ক্যাটাগরি, পরীক্ষার কাঠামো, পাঠ ও পড়ার উৎস রাখুন।
- [data/assistant-programmer.txt](data/assistant-programmer.txt)-এ নতুন অনুশীলনী যোগ করুন। পুরোনো প্রশ্নের আইডি রাখুন, যাতে সংরক্ষিত অগ্রগতি মেলে।
- [data/content.js](data/content.js) তৈরি হয় উৎস ফাইল থেকে। বিদ্যমান সহকারী প্রোগ্রামার সেট পুনর্গঠনে পাশের assistant-programmer ফোল্ডারের Question Bank.md প্রয়োজন। সাইট চালানোর জন্য এখানে সংরক্ষিত content.js-ই যথেষ্ট।

এই ফোল্ডার থেকে চালান।

~~~sh
python3 scripts/build_content.py
python3 scripts/build_content.py --check
node --check app.js
~~~

বিস্তারিত রক্ষণাবেক্ষণ ও AI এজেন্টের কাজের নিয়ম [AGENTS.md](AGENTS.md)-তে আছে।

## প্রকাশ

Cloudflare Pages-এর মতো স্ট্যাটিক হোস্টে আপলোডের মূল স্তরে index.html, app.js ও styles.css রাখুন। assets/study-hero.jpg এবং data/content.js একই ফোল্ডার কাঠামোয় রাখুন। প্রশ্ন বা পাঠ বদলালে আগে content.js পুনর্গঠন করুন, তারপর একই হোস্টিং প্রজেক্টে নতুন সংস্করণ প্রকাশ করুন। [Cloudflare Pages আপলোড নির্দেশিকা](https://developers.cloudflare.com/pages/get-started/direct-upload/)

## স্বত্ব

Copyright © ২০২৬ আরিফ উজ জামান (moin84)

**সর্বস্বত্ব সংরক্ষিত।** স্বত্বাধিকারীর পূর্বলিখিত অনুমতি ছাড়া প্রকল্পের সোর্স কোড অন্য প্রকল্পে ব্যবহার, কপি, পরিবর্তন, পুনঃপ্রকাশ, হোস্ট বা বিতরণ করা যাবে না। বিস্তারিত [LICENSE](LICENSE)-এ আছে।
