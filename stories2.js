// Story mode, days 21–40 · end of Season 1, Season 2: Rafi joins Nodi Tech
window.STORY = window.STORY || {};
Object.assign(window.STORY, {
21:{ep:{en:"Three tricks on one website",bn:"এক ওয়েবসাইটে তিনটা কৌশল"},
 s:[
  ["n","Rafi's shop has a review section. Kalo Biral posts a ‘review’ with hidden code inside it.","রাফির দোকানে রিভিউ দেওয়ার জায়গা আছে। কালো বিড়াল একটা ‘রিভিউ’ দেয়, যার ভেতরে লুকানো কোড।"],
  ["N","That's XSS. It's like sticking a trick note on a public notice board. Everyone who reads the board runs the trick.","এটা XSS। পাবলিক নোটিশ বোর্ডে একটা চালাকির চিরকুট লাগানোর মতো। যে বোর্ড পড়ে, তার ব্রাউজারেই চালাকি চলে।"],
  ["R","And what is this: someone changed the order link from 1001 to 1002 and saw another customer's address?","আর এটা কী: কেউ অর্ডারের লিংক ১০০১ থেকে ১০০২ করে অন্য কাস্টমারের ঠিকানা দেখে ফেলেছে?"],
  ["N","That's IDOR. Your shop checks that someone is logged in, but not whether the order is theirs. Like a hotel key that opens every room.","এটা IDOR। তোমার দোকান দেখে কেউ লগইন করেছে কিনা, কিন্তু অর্ডারটা তার কিনা দেখে না। এমন হোটেলের চাবির মতো যা সব রুম খোলে।"],
  ["N","And CSRF is when another site secretly makes your browser click ‘send money’ while you're logged in. A forged signature.","আর CSRF হলো যখন অন্য একটা সাইট গোপনে তোমার ব্রাউজার দিয়ে ‘টাকা পাঠাও’ ক্লিক করায়, তুমি লগইন থাকা অবস্থায়। জাল সই।"],
  ["N","These are in the OWASP Top 10, a list of the most common web mistakes. Learn it like a checklist.","এগুলো OWASP টপ ১০-এ আছে, ওয়েবের সবচেয়ে সাধারণ ভুলের তালিকা। চেকলিস্টের মতো শিখে নাও।"]
 ],
 easy:{en:"XSS = a trick note on a notice board. IDOR = a key that opens every room. CSRF = a forged signature. Always check who and what.",bn:"XSS = নোটিশ বোর্ডে চালাকির চিরকুট। IDOR = সব রুম খোলার চাবি। CSRF = জাল সই। সবসময় যাচাই করো কে আর কী।"}},

22:{ep:{en:"A toolbox of known keys",bn:"পরিচিত চাবির বাক্স"},
 s:[
  ["n","In the lab, Nila opens Metasploit.","ল্যাবে নীলা আপা Metasploit খোলেন।"],
  ["N","Imagine a locksmith's box with ready-made keys for thousands of old, known locks. That's Metasploit.","হাজার হাজার পুরনো, পরিচিত তালার জন্য তৈরি চাবিভরা একটা তালা-মিস্ত্রির বাক্স ভাবো। এটাই Metasploit।"],
  ["N","Our lab machine runs software that hasn't been updated for years. Watch.","আমাদের ল্যাব মেশিনে এমন সফটওয়্যার চলছে যা বছরের পর বছর আপডেট হয়নি। দেখো।"],
  ["n","Two minutes later, Nila controls the lab machine.","দুই মিনিট পর ল্যাব মেশিনটা নীলা আপার নিয়ন্ত্রণে।"],
  ["R","That was… scary easy.","এটা তো… ভয়ংকর সহজ।"],
  ["N","That's the lesson. These keys only fit locks that were never changed. Updating software is like changing the lock, and the whole toolbox becomes useless.","শিক্ষাটা এটাই। এই চাবিগুলো শুধু সেই তালায় লাগে যা কখনো বদলানো হয়নি। সফটওয়্যার আপডেট করা মানে তালা বদলানো, তখন পুরো বাক্সই অকেজো।"]
 ],
 easy:{en:"Old software has old, famous holes, and ready-made keys exist for them. Updates change the lock.",bn:"পুরনো সফটওয়্যারে পুরনো, পরিচিত ফাঁক থাকে, আর সেগুলোর তৈরি চাবিও আছে। আপডেট তালা বদলে দেয়।"}},

23:{ep:{en:"From guest to owner",bn:"অতিথি থেকে মালিক"},
 s:[
  ["N","Kalo Biral stole a copy of your shop's password file. The passwords are hashed, remember? Fingerprints, not passwords.","কালো বিড়াল তোমার দোকানের পাসওয়ার্ড ফাইলের কপি চুরি করেছে। পাসওয়ার্ডগুলো হ্যাশ করা, মনে আছে? আঙুলের ছাপ, পাসওয়ার্ড নয়।"],
  ["R","So he can't read them!","তাহলে সে পড়তে পারবে না!"],
  ["N","He can't reverse them. But he can make fingerprints of a million common passwords and compare. ‘rafi1234’ matches in one second.","উল্টাতে পারবে না। কিন্তু সে লাখ লাখ সাধারণ পাসওয়ার্ডের ছাপ বানিয়ে মিলিয়ে দেখতে পারে। ‘rafi1234’ এক সেকেন্ডে মিলে যাবে।"],
  ["N","Then he logs in as a small user, a guest. He looks around for mistakes, like a cleaner's room with the manager's key hanging on the wall. That's privilege escalation.","তারপর সে একজন ছোট ইউজার, মানে অতিথি হিসেবে ঢোকে। চারপাশে ভুল খোঁজে, যেমন ক্লিনারের ঘরের দেয়ালে ঝুলে থাকা ম্যানেজারের চাবি। একে বলে প্রিভিলেজ এসকেলেশন।"],
  ["R","Long, unique passwords. And no keys left on the wall.","লম্বা, আলাদা পাসওয়ার্ড। আর দেয়ালে কোনো চাবি ঝুলিয়ে রাখা যাবে না।"]
 ],
 easy:{en:"Weak passwords are guessed from a list. Once inside, attackers look for careless mistakes that turn a guest into the boss.",bn:"দুর্বল পাসওয়ার্ড তালিকা থেকে আন্দাজ করা যায়। ঢোকার পর হামলাকারী এমন অসতর্ক ভুল খোঁজে যা অতিথিকে বস বানিয়ে দেয়।"}},

24:{ep:{en:"The CCTV control room",bn:"সিসিটিভি কন্ট্রোল রুম"},
 s:[
  ["n","Nila takes Rafi to her office. A dark room, big screens, people with tea and headphones.","নীলা আপা রাফিকে তাঁর অফিসে নিয়ে যান। অন্ধকার ঘর, বড় বড় স্ক্রিন, চা আর হেডফোন হাতে মানুষজন।"],
  ["N","This is the SOC, the Security Operations Centre. Think of a mall's CCTV control room, watching every camera at once.","এটা SOC, সিকিউরিটি অপারেশনস সেন্টার। একটা শপিং মলের সিসিটিভি কন্ট্রোল রুম ভাবো, যেখানে সব ক্যামেরা একসাথে দেখা হয়।"],
  ["N","Every computer writes a diary called logs. The SIEM collects all the diaries in one place and looks for patterns.","প্রতিটা কম্পিউটার একটা ডায়েরি লেখে, নাম লগ। SIEM সব ডায়েরি এক জায়গায় জড়ো করে আর প্যাটার্ন খোঁজে।"],
  ["n","An alert pops up: 500 failed logins from one country in 2 minutes, then one success.","একটা অ্যালার্ট আসে: ২ মিনিটে এক দেশ থেকে ৫০০টা ব্যর্থ লগইন, তারপর একটা সফল।"],
  ["R","That's someone guessing passwords, and they got one!","কেউ পাসওয়ার্ড আন্দাজ করছে, আর একটা পেয়েও গেছে!"],
  ["N","You'd make a good SOC analyst. One log means nothing. Many logs together tell a story.","তুমি ভালো SOC অ্যানালিস্ট হবে। একটা লগের কোনো মানে নেই। অনেক লগ একসাথে একটা গল্প বলে।"]
 ],
 easy:{en:"Logs are diaries. A SIEM reads all diaries together. A SOC is the team that watches and reacts, like a CCTV control room.",bn:"লগ হলো ডায়েরি। SIEM সব ডায়েরি একসাথে পড়ে। SOC হলো সেই দল যারা দেখে আর ব্যবস্থা নেয়, সিসিটিভি কন্ট্রোল রুমের মতো।"}},

25:{ep:{en:"Fire!",bn:"আগুন!"},
 s:[
  ["n","Friday night. Rafi's shop screen turns red: ‘Your files are encrypted. Pay 1 Bitcoin.’ Ransomware.","শুক্রবার রাত। রাফির দোকানের স্ক্রিন লাল: ‘আপনার ফাইল এনক্রিপ্ট করা হয়েছে। ১ বিটকয়েন দিন।’ র‍্যানসমওয়্যার।"],
  ["R","Apa, what do I do?! Should I pay?","আপা, কী করব?! টাকা দেব?"],
  ["N","Remember fire drills at school? You don't think during a fire. You follow the plan you practised.","স্কুলের ফায়ার ড্রিল মনে আছে? আগুনের সময় ভাবার সময় নেই। আগে থেকে অনুশীলন করা পরিকল্পনা মেনে চলো।"],
  ["N","Step one: contain. Unplug the network cable so the fire doesn't spread. Don't turn the machine off, it holds evidence in memory.","প্রথম ধাপ: আটকাও। নেটওয়ার্ক ক্যাবল খুলে দাও যাতে আগুন না ছড়ায়। মেশিন বন্ধ কোরো না, মেমোরিতে প্রমাণ আছে।"],
  ["N","Then find how it got in, remove it, restore from backup, and finally, write down what we learned so it never happens again.","তারপর খুঁজে বের করো কীভাবে ঢুকল, সরাও, ব্যাকআপ থেকে ফেরত আনো, আর শেষে লিখে রাখো কী শিখলাম, যেন আর কখনো না ঘটে।"],
  ["R","Thank God I made a backup on Day 1.","ভাগ্যিস প্রথম দিনেই ব্যাকআপ রেখেছিলাম।"]
 ],
 easy:{en:"Incident response is a fire drill: prepare, spot it, stop it spreading, clean up, recover, then learn.",bn:"ইনসিডেন্ট রেসপন্স হলো ফায়ার ড্রিল: প্রস্তুত থাকো, ধরো, ছড়ানো থামাও, পরিষ্কার করো, ফিরিয়ে আনো, তারপর শেখো।"}},

26:{ep:{en:"Don't touch the crime scene",bn:"অপরাধের জায়গায় হাত দিয়ো না"},
 s:[
  ["R","Let me open the infected laptop and look around to find clues.","আক্রান্ত ল্যাপটপটা খুলে একটু ঘেঁটে দেখি, সূত্র পাই কিনা।"],
  ["N","Stop! Would a detective walk around a crime scene moving furniture? Every click changes the evidence.","থামো! গোয়েন্দা কি অপরাধের জায়গায় হেঁটে আসবাব সরায়? প্রতিটা ক্লিক প্রমাণ বদলে দেয়।"],
  ["N","First we take a perfect copy of the disk, an image, and check its hash so we can prove nobody changed it.","আগে ডিস্কের নিখুঁত কপি নিই, যাকে বলে ইমেজ, আর তার হ্যাশ মিলিয়ে দেখি, যাতে প্রমাণ করা যায় কেউ বদলায়নি।"],
  ["N","Then we write down who touched it and when. That's the chain of custody. In court, it matters as much as the evidence.","তারপর লিখে রাখি কে কখন এটা ধরেছে। এটা চেইন অব কাস্টডি। আদালতে এটা প্রমাণের মতোই গুরুত্বপূর্ণ।"],
  ["n","On the copy, they find a file created at 2:14 a.m., the same minute as the strange login.","কপিতে তারা রাত ২:১৪-তে তৈরি একটা ফাইল পায়, ঠিক অদ্ভুত লগইনের মিনিটেই।"],
  ["R","The timeline is talking!","টাইমলাইন কথা বলছে!"]
 ],
 easy:{en:"Forensics is crime-scene work: don't touch the original, work on a copy, write down every step, build a timeline.",bn:"ফরেনসিক হলো অপরাধস্থলের কাজ: আসলটায় হাত দিয়ো না, কপিতে কাজ করো, প্রতিটা ধাপ লিখে রাখো, টাইমলাইন বানাও।"}},

27:{ep:{en:"The bomb disposal box",bn:"বোমা নিষ্ক্রিয় করার বাক্স"},
 s:[
  ["R","We found the ransomware file. What does it actually do?","র‍্যানসমওয়্যারের ফাইলটা পেয়েছি। এটা আসলে কী করে?"],
  ["N","Police don't open a suspicious package in the office. They use a special sealed box. Our box is an isolated virtual machine with no internet: a sandbox.","পুলিশ সন্দেহজনক প্যাকেট অফিসে খোলে না। বিশেষ সিল করা বাক্সে খোলে। আমাদের বাক্স হলো ইন্টারনেট ছাড়া আলাদা একটা ভার্চুয়াল মেশিন: স্যান্ডবক্স।"],
  ["N","First we look without opening: file name, size, readable words inside. That's static analysis.","আগে না খুলে দেখি: ফাইলের নাম, সাইজ, ভেতরের পড়ার মতো শব্দ। এটা স্ট্যাটিক অ্যানালাইসিস।"],
  ["N","Then we let it run in the box and watch what it touches: which files, which websites. That's dynamic analysis.","তারপর বাক্সের ভেতরে চালিয়ে দেখি সে কী কী ছোঁয়: কোন ফাইল, কোন ওয়েবসাইট। এটা ডাইনামিক অ্যানালাইসিস।"],
  ["n","The malware tries to contact ‘kalobiral-pay.xyz’.","ম্যালওয়্যারটা ‘kalobiral-pay.xyz’-এর সাথে যোগাযোগের চেষ্টা করে।"],
  ["N","That address is a clue. We'll block it and share it with other defenders.","এই ঠিকানাটা একটা সূত্র। আমরা এটা ব্লক করব আর অন্য রক্ষাকারীদের সাথে শেয়ার করব।"]
 ],
 easy:{en:"Open dangerous files only in a sealed box. Look at the outside first, then watch what it does inside.",bn:"বিপজ্জনক ফাইল শুধু সিল করা বাক্সে খোলো। আগে বাইরে থেকে দেখো, তারপর ভেতরে কী করে তা দেখো।"}},

28:{ep:{en:"Renting a flat in the cloud",bn:"ক্লাউডে ফ্ল্যাট ভাড়া"},
 s:[
  ["R","I moved my shop to the cloud. Now it's the cloud company's job to keep it safe, right?","দোকান ক্লাউডে সরিয়েছি। এখন নিরাপদ রাখা ক্লাউড কোম্পানির কাজ, তাই না?"],
  ["N","When you rent a flat, the landlord fixes the building, the lift and the gate. But who locks your flat door?","ফ্ল্যাট ভাড়া নিলে বাড়িওয়ালা বিল্ডিং, লিফট আর গেট ঠিক রাখেন। কিন্তু তোমার ফ্ল্যাটের দরজায় তালা দেয় কে?"],
  ["R","…Me.","…আমি।"],
  ["N","That's the shared responsibility model. Look: your storage bucket with customer photos is set to ‘public’. The cloud company didn't do that. You did.","এটাই শেয়ার্ড রেসপন্সিবিলিটি মডেল। দেখো: কাস্টমারদের ছবিসহ তোমার স্টোরেজ বাকেট ‘পাবলিক’ করা। ক্লাউড কোম্পানি এটা করেনি। তুমি করেছ।"],
  ["N","Most cloud breaches aren't clever hacks. They are doors left open by mistake.","বেশিরভাগ ক্লাউড ব্রিচ চালাক হ্যাক নয়। ভুল করে খোলা রাখা দরজা।"]
 ],
 easy:{en:"In the cloud, the landlord secures the building. You still lock your own door: settings, passwords, who can see what.",bn:"ক্লাউডে বাড়িওয়ালা বিল্ডিং সুরক্ষিত রাখে। নিজের দরজা তবুও তুমি লাগাও: সেটিংস, পাসওয়ার্ড, কে কী দেখতে পারবে।"}},

29:{ep:{en:"Build the lock with the house",bn:"বাড়ির সাথেই তালা বানাও"},
 s:[
  ["n","Rafi hires a developer, Sumon, to build a new shop app.","রাফি নতুন দোকানের অ্যাপ বানাতে সুমন নামের একজন ডেভেলপার রাখে।"],
  ["N","Before Sumon writes code, sit together and ask: ‘What could go wrong?’ Who might attack? What would they want? That's threat modelling.","সুমন কোড লেখার আগে একসাথে বসো আর জিজ্ঞেস করো: ‘কী কী ভুল হতে পারে?’ কে আক্রমণ করতে পারে? সে কী চাইবে? এটা থ্রেট মডেলিং।"],
  ["N","Fixing a hole after the house is built means breaking walls. Planning it from the start costs almost nothing.","বাড়ি বানানোর পরে ফাঁক ঠিক করা মানে দেয়াল ভাঙা। শুরু থেকে পরিকল্পনা করলে খরচ প্রায় শূন্য।"],
  ["N","Then automate it. Every time Sumon saves code, robots check it for known bugs, leaked passwords and old libraries. That's DevSecOps.","তারপর স্বয়ংক্রিয় করো। সুমন যতবার কোড সেভ করবে, রোবটরা পরিচিত বাগ, ফাঁস হওয়া পাসওয়ার্ড আর পুরনো লাইব্রেরি খুঁজবে। এটাই DevSecOps।"],
  ["R","So security isn't a guard at the end. It's part of building.","তাহলে নিরাপত্তা শেষে দাঁড়ানো দারোয়ান না। এটা বানানোরই অংশ।"]
 ],
 easy:{en:"Put the locks in while building the house, not after. Ask ‘what could go wrong?’ early, and let tools check every change.",bn:"বাড়ি বানানোর সময়ই তালা লাগাও, পরে নয়। আগেভাগে জিজ্ঞেস করো ‘কী ভুল হতে পারে?’, আর প্রতিটা পরিবর্তন টুল দিয়ে যাচাই করো।"}},

30:{ep:{en:"End of season one",bn:"প্রথম সিজনের শেষ"},
 s:[
  ["n","Thirty days later, Cha Ghar is safer than ever. Rafi writes three simple rules on the shop wall.","ত্রিশ দিন পর চা ঘর আগের চেয়ে অনেক নিরাপদ। রাফি দোকানের দেয়ালে তিনটা সহজ নিয়ম লেখে।"],
  ["N","Those rules are governance. Your list of ‘what could hurt us, and how badly’ is a risk register. Checking that you follow the rules is compliance.","ওই নিয়মগুলো হলো গভর্ন্যান্স। ‘কী আমাদের ক্ষতি করতে পারে, আর কতটা’ তার তালিকা হলো রিস্ক রেজিস্টার। নিয়ম মানা হচ্ছে কিনা যাচাই করা হলো কমপ্লায়েন্স।"],
  ["R","Apa, I think I want this as my job, not only for my shop.","আপা, মনে হয় আমি এটাকে পেশা হিসেবে চাই, শুধু দোকানের জন্য না।"],
  ["N","Then here's an offer. My company, Nodi Tech, needs an intern in the SOC. Big company, big network, and Kalo Biral has been knocking on our doors too.","তাহলে একটা প্রস্তাব। আমার কোম্পানি নদী টেক-এর SOC-তে একজন ইন্টার্ন দরকার। বড় কোম্পানি, বড় নেটওয়ার্ক, আর কালো বিড়াল আমাদের দরজায়ও টোকা দিচ্ছে।"],
  ["K","Nodi Tech? Hmm. A much bigger fish. Meow.","নদী টেক? হুম। অনেক বড় মাছ। মিয়াও।"],
  ["n","Season 2 begins tomorrow.","দ্বিতীয় সিজন শুরু কাল।"]
 ],
 easy:{en:"GRC is the rulebook (governance), the worry list (risk) and the check-up (compliance). And every career starts with one step.",bn:"GRC হলো নিয়মের বই (গভর্ন্যান্স), দুশ্চিন্তার তালিকা (রিস্ক) আর চেকআপ (কমপ্লায়েন্স)। আর প্রতিটা ক্যারিয়ার শুরু হয় এক পা দিয়ে।"}},

31:{ep:{en:"The head office guard",bn:"হেড অফিসের প্রহরী"},
 s:[
  ["n","Season 2. Rafi's first day at Nodi Tech: 2,000 employees, 3,000 computers.","দ্বিতীয় সিজন। নদী টেক-এ রাফির প্রথম দিন: ২,০০০ কর্মী, ৩,০০০ কম্পিউটার।"],
  ["R","How does anyone manage 3,000 computers?","৩,০০০ কম্পিউটার কেউ সামলায় কীভাবে?"],
  ["N","With Active Directory. Think of it as the company's head office: it keeps a register of every person, every computer, every group.","অ্যাক্টিভ ডিরেক্টরি দিয়ে। এটাকে কোম্পানির হেড অফিস ভাবো: প্রতিটা মানুষ, প্রতিটা কম্পিউটার, প্রতিটা গ্রুপের রেজিস্টার রাখে।"],
  ["N","The Domain Controller is the head guard. When you log in anywhere, he checks your name and gives you an ID card for the day.","ডোমেইন কন্ট্রোলার হলো প্রধান প্রহরী। যেখানেই লগইন করো, সে তোমার নাম যাচাই করে দিনের জন্য একটা আইডি কার্ড দেয়।"],
  ["R","So if Kalo Biral takes over the head guard…","তাহলে কালো বিড়াল যদি প্রধান প্রহরীকে দখল করে…"],
  ["N","…he can print ID cards for anyone and enter every room in the company. That's why AD is the crown jewel.","…সে যে কারো নামে আইডি কার্ড ছাপাতে পারবে আর কোম্পানির প্রতিটা ঘরে ঢুকতে পারবে। এজন্যই AD হলো রাজমুকুটের রত্ন।"]
 ],
 easy:{en:"Active Directory is the company's register and ID office. Whoever controls it controls every account and computer.",bn:"অ্যাক্টিভ ডিরেক্টরি হলো কোম্পানির রেজিস্টার আর আইডি অফিস। এটা যার হাতে, প্রতিটা অ্যাকাউন্ট আর কম্পিউটার তার হাতে।"}},

32:{ep:{en:"The map of who knows whom",bn:"কে কাকে চেনে তার মানচিত্র"},
 s:[
  ["N","In a big company, you don't need the boss's key. You only need to know who knows whom.","বড় কোম্পানিতে বসের চাবি লাগে না। শুধু জানতে হয় কে কাকে চেনে।"],
  ["N","The intern can log in to the printer PC. The IT helper also logs in there. The IT helper is in a group that manages the servers…","ইন্টার্ন প্রিন্টারের পিসিতে লগইন করতে পারে। আইটি সহকারীও সেখানে লগইন করে। আইটি সহকারী একটা গ্রুপে আছে যারা সার্ভার চালায়…"],
  ["n","Nila runs BloodHound in the lab. A map appears: circles and arrows, with a short red path from ‘Intern’ to ‘Domain Admin’.","নীলা আপা ল্যাবে BloodHound চালান। একটা মানচিত্র আসে: বৃত্ত আর তীর, ‘ইন্টার্ন’ থেকে ‘ডোমেইন অ্যাডমিন’ পর্যন্ত ছোট একটা লাল পথ।"],
  ["R","Four steps from intern to king?!","ইন্টার্ন থেকে রাজা হতে মাত্র চার ধাপ?!"],
  ["N","Attackers think in graphs. Defenders must too. Our job is to cut those red paths before Kalo Biral finds them.","হামলাকারীরা গ্রাফে ভাবে। রক্ষাকারীদেরও তাই ভাবতে হবে। আমাদের কাজ কালো বিড়াল খোঁজার আগেই ওই লাল পথগুলো কেটে দেওয়া।"]
 ],
 easy:{en:"BloodHound draws a map of who can reach whom. Attackers follow the shortest path; defenders cut it.",bn:"BloodHound আঁকে কে কার কাছে পৌঁছাতে পারে তার মানচিত্র। হামলাকারী সবচেয়ে ছোট পথ ধরে; রক্ষাকারী সেটা কাটে।"}},

33:{ep:{en:"The ticket you can take home",bn:"যে টিকিট বাড়ি নেওয়া যায়"},
 s:[
  ["N","In Kerberos, the head guard gives you tickets to use services, like a ticket to enter the canteen.","কারবেরোসে প্রধান প্রহরী সার্ভিস ব্যবহারের টিকিট দেয়, যেমন ক্যান্টিনে ঢোকার টিকিট।"],
  ["N","Here's the problem: each service ticket is locked with that service account's password. And any employee can ask for one.","সমস্যা হলো: প্রতিটা সার্ভিস টিকিট সেই সার্ভিস অ্যাকাউন্টের পাসওয়ার্ড দিয়ে তালা দেওয়া। আর যেকোনো কর্মী একটা চাইতে পারে।"],
  ["R","So Kalo Biral asks for a ticket, takes it home…","তাহলে কালো বিড়াল একটা টিকিট চায়, বাড়ি নিয়ে যায়…"],
  ["N","…and tries to guess the lock all night, without anyone seeing. That's Kerberoasting.","…আর সারা রাত কারো চোখে না পড়ে তালাটা আন্দাজ করার চেষ্টা করে। এটাই কারবেরোস্টিং।"],
  ["N","If the service password is ‘Summer2024’, it opens by morning. If it's 30 random characters, it never opens.","সার্ভিসের পাসওয়ার্ড যদি ‘Summer2024’ হয়, সকালের মধ্যে খুলে যাবে। ৩০টা এলোমেলো অক্ষর হলে কখনোই খুলবে না।"],
  ["R","Long random passwords for service accounts. Writing that down.","সার্ভিস অ্যাকাউন্টে লম্বা এলোমেলো পাসওয়ার্ড। লিখে রাখছি।"]
 ],
 easy:{en:"Some tickets are locked with a password and anyone can take one home to guess. Make those passwords too long to guess.",bn:"কিছু টিকিট পাসওয়ার্ড দিয়ে তালা দেওয়া, আর যে কেউ বাড়ি নিয়ে আন্দাজ করতে পারে। ওই পাসওয়ার্ড এত লম্বা করো যেন আন্দাজ করা না যায়।"}},

34:{ep:{en:"The key ring in the drawer",bn:"ড্রয়ারের চাবির গোছা"},
 s:[
  ["n","The SOC sees something strange: an accountant's account logging in to five servers it never used before.","SOC অদ্ভুত কিছু দেখে: একজন হিসাবরক্ষকের অ্যাকাউন্ট এমন পাঁচটা সার্ভারে লগইন করছে যা আগে কখনো ব্যবহার করেনি।"],
  ["N","A thief gets into one office and finds a key ring in the drawer. Now he opens the next office, finds more keys, and keeps moving. That's lateral movement.","একজন চোর একটা অফিসে ঢুকে ড্রয়ারে চাবির গোছা পেল। এখন সে পাশের অফিস খোলে, আরো চাবি পায়, আর এগোতে থাকে। একে বলে ল্যাটারাল মুভমেন্ট।"],
  ["N","Windows keeps login secrets in memory. Steal them from one computer, and you can reuse them on others without knowing the password. That's pass-the-hash.","উইন্ডোজ লগইনের গোপন তথ্য মেমোরিতে রাখে। এক কম্পিউটার থেকে চুরি করলে পাসওয়ার্ড না জেনেই অন্যগুলোতে ব্যবহার করা যায়। এটাই পাস-দ্য-হ্যাশ।"],
  ["R","So the accountant's PC was the first office…","তাহলে হিসাবরক্ষকের পিসি ছিল প্রথম অফিস…"],
  ["N","Yes. We isolate it now, reset the passwords, and check which other doors those keys opened.","হ্যাঁ। এখনই আলাদা করি, পাসওয়ার্ড রিসেট করি, আর দেখি ওই চাবিগুলো আর কোন কোন দরজা খুলেছে।"]
 ],
 easy:{en:"Attackers rarely land on the target. They land somewhere small, collect keys, and hop from computer to computer.",bn:"হামলাকারী সরাসরি লক্ষ্যে নামে না। ছোট কোথাও নামে, চাবি জোগাড় করে, আর এক কম্পিউটার থেকে আরেকটায় লাফায়।"}},

35:{ep:{en:"Too much trust",bn:"অতিরিক্ত বিশ্বাস"},
 s:[
  ["N","Imagine you give the office peon a letter: ‘He can collect documents from the bank on my behalf.’","ভাবো তুমি অফিসের পিয়নকে একটা চিঠি দিলে: ‘সে আমার পক্ষে ব্যাংক থেকে কাগজ আনতে পারবে।’"],
  ["R","That's normal. Some servers need to act for users too, right?","এটা স্বাভাবিক। কিছু সার্ভারকেও তো ইউজারের পক্ষে কাজ করতে হয়, তাই না?"],
  ["N","Yes, that's delegation. But some old setups say: ‘He can act on my behalf anywhere, for anything.’ No limits.","হ্যাঁ, এটাই ডেলিগেশন। কিন্তু কিছু পুরনো সেটআপে লেখা থাকে: ‘সে যেকোনো জায়গায়, যেকোনো কাজে আমার পক্ষে কাজ করতে পারবে।’ কোনো সীমা নেই।"],
  ["N","If Kalo Biral takes over that one server, he can pretend to be anyone, even the boss.","কালো বিড়াল যদি ঐ একটা সার্ভার দখল করে, সে যে কারো ভান করতে পারবে, এমনকি বসেরও।"],
  ["R","So we limit the letter: only this bank, only these documents.","তাহলে চিঠিতে সীমা দিই: শুধু এই ব্যাংক, শুধু এই কাগজ।"],
  ["N","Exactly. And mark important accounts as ‘never delegate’.","ঠিক। আর গুরুত্বপূর্ণ অ্যাকাউন্টগুলোকে চিহ্নিত করো ‘কখনো ডেলিগেট নয়’ হিসেবে।"]
 ],
 easy:{en:"Delegation lets a server act for you. Without limits, whoever controls that server can become anyone. Give narrow, specific permission.",bn:"ডেলিগেশন একটা সার্ভারকে তোমার পক্ষে কাজ করতে দেয়। সীমা না থাকলে ওই সার্ভার যার হাতে, সে যে কেউ হতে পারে। সংকীর্ণ, নির্দিষ্ট অনুমতি দাও।"}},

36:{ep:{en:"The secret copy of the key",bn:"চাবির গোপন কপি"},
 s:[
  ["n","The team kicks Kalo Biral out of the network. Two weeks later, he's back.","দল কালো বিড়ালকে নেটওয়ার্ক থেকে বের করে দেয়। দুই সপ্তাহ পর সে আবার ফিরে আসে।"],
  ["R","How? We changed everything!","কীভাবে? আমরা তো সব বদলেছি!"],
  ["N","A smart thief makes a secret copy of the key before you catch him. A hidden user, a scheduled task, a back door. That's persistence.","চালাক চোর ধরা পড়ার আগেই চাবির গোপন কপি বানিয়ে রাখে। লুকানো ইউজার, শিডিউল করা কাজ, পেছনের দরজা। একে বলে পারসিস্টেন্স।"],
  ["N","The worst one is a Golden Ticket: he stole the stamp the head guard uses to sign ID cards. Now he prints his own.","সবচেয়ে খারাপটা হলো গোল্ডেন টিকিট: সে প্রধান প্রহরীর আইডি কার্ডে সই করার সিলটাই চুরি করেছে। এখন নিজেই কার্ড ছাপায়।"],
  ["N","So we change the stamp twice, look for new accounts, new tasks, new services, and watch for ID cards with strange details.","তাই আমরা সিলটা দুইবার বদলাই, নতুন অ্যাকাউন্ট, নতুন কাজ, নতুন সার্ভিস খুঁজি, আর অদ্ভুত তথ্যওয়ালা আইডি কার্ডের দিকে নজর রাখি।"]
 ],
 easy:{en:"Attackers hide spare keys so they can come back. Cleaning up means finding every spare key, not just closing the first door.",bn:"হামলাকারী অতিরিক্ত চাবি লুকিয়ে রাখে যাতে ফিরে আসতে পারে। পরিষ্কার করা মানে প্রতিটা লুকানো চাবি খোঁজা, শুধু প্রথম দরজা বন্ধ করা নয়।"}},

37:{ep:{en:"The sloppy ID card office",bn:"অগোছালো আইডি কার্ড অফিস"},
 s:[
  ["N","Nodi Tech has a certificate office, ADCS. It prints digital ID cards that let people log in.","নদী টেক-এর একটা সার্টিফিকেট অফিস আছে, ADCS। এটা ডিজিটাল আইডি কার্ড ছাপায় যা দিয়ে লগইন করা যায়।"],
  ["N","Look at this form template. Any employee can request a card, and they can write any name they like on it.","এই ফর্মের টেমপ্লেটটা দেখো। যেকোনো কর্মী কার্ড চাইতে পারে, আর তাতে নিজের ইচ্ছামতো যেকোনো নাম লিখতে পারে।"],
  ["R","So an intern could ask for a card that says ‘Administrator’?","তাহলে একজন ইন্টার্ন ‘Administrator’ লেখা কার্ড চাইতে পারে?"],
  ["N","And the office would print it, stamp it and hand it over. This mistake is so common it has a name: ESC1.","আর অফিস সেটা ছাপিয়ে, সিল দিয়ে দিয়ে দেবে। এই ভুলটা এত সাধারণ যে এর একটা নামও আছে: ESC1।"],
  ["R","Fix: people can't choose the name, and a manager approves sensitive cards.","সমাধান: মানুষ নাম বেছে নিতে পারবে না, আর সংবেদনশীল কার্ড একজন ম্যানেজার অনুমোদন করবেন।"],
  ["N","Perfect. And audit the templates regularly. Nobody checks the ID card office, and attackers know it.","চমৎকার। আর নিয়মিত টেমপ্লেট অডিট করো। আইডি কার্ড অফিস কেউ পরীক্ষা করে না, আর হামলাকারীরা সেটা জানে।"]
 ],
 easy:{en:"If the ID card office lets you write any name on your card, you can become anyone. Check how certificates are issued.",bn:"আইডি কার্ড অফিস যদি কার্ডে যেকোনো নাম লিখতে দেয়, তুমি যে কেউ হতে পারো। সার্টিফিকেট কীভাবে দেওয়া হয় তা যাচাই করো।"}},

38:{ep:{en:"Different keys for different floors",bn:"আলাদা তলার জন্য আলাদা চাবি"},
 s:[
  ["n","After weeks of fighting, the team builds stronger walls.","কয়েক সপ্তাহের লড়াইয়ের পর দল আরো শক্ত দেয়াল বানায়।"],
  ["N","Rule one: tiers. The boss key never goes to the reception desk. Admins of the head office never log in to normal laptops.","প্রথম নিয়ম: স্তর। বসের চাবি কখনো রিসেপশনে যায় না। হেড অফিসের অ্যাডমিনরা কখনো সাধারণ ল্যাপটপে লগইন করে না।"],
  ["N","Rule two: every laptop gets its own unique local admin password, changed automatically. That tool is called LAPS. One stolen key opens one door only.","দ্বিতীয় নিয়ম: প্রতিটা ল্যাপটপের নিজস্ব আলাদা লোকাল অ্যাডমিন পাসওয়ার্ড, যা আপনাআপনি বদলায়। টুলটার নাম LAPS। একটা চাবি চুরি হলে শুধু একটা দরজা খোলে।"],
  ["N","Rule three: fewer admins, protected accounts, and alerts on the moves we learned this week.","তৃতীয় নিয়ম: কম অ্যাডমিন, সুরক্ষিত অ্যাকাউন্ট, আর এই সপ্তাহে শেখা চালগুলোর জন্য অ্যালার্ট।"],
  ["K","Every red path is cut. Hmm. Maybe I go after the software itself. Meow.","সব লাল পথ কেটে দিয়েছে। হুম। হয়তো এবার সফটওয়্যারটাকেই ধরব। মিয়াও।"]
 ],
 easy:{en:"Keep powerful keys away from everyday places, and give every machine its own key. Then one theft can't open everything.",bn:"ক্ষমতাধর চাবি প্রতিদিনের জায়গা থেকে দূরে রাখো, আর প্রতিটা মেশিনকে নিজের চাবি দাও। তাহলে এক চুরিতে সব খুলবে না।"}},

39:{ep:{en:"A stack of plates",bn:"প্লেটের স্তূপ"},
 s:[
  ["R","Kalo Biral wants to break the software itself. How does a program even break?","কালো বিড়াল সফটওয়্যারটাকেই ভাঙতে চায়। একটা প্রোগ্রাম ভাঙে কীভাবে?"],
  ["N","A program is a recipe: tiny steps the CPU follows one by one. Assembly is that recipe in the CPU's own language.","প্রোগ্রাম হলো রেসিপি: ছোট ছোট ধাপ যা CPU একটা একটা করে মানে। অ্যাসেম্বলি হলো CPU-র নিজের ভাষায় সেই রেসিপি।"],
  ["N","When a recipe calls another recipe, the CPU puts a note on a stack of plates: ‘When you finish, come back here.’","একটা রেসিপি যখন আরেকটা রেসিপি ডাকে, CPU প্লেটের স্তূপে একটা নোট রাখে: ‘শেষ হলে এখানে ফিরে এসো।’"],
  ["N","That stack also holds small boxes for data, like your name. Last plate on, first plate off.","ঐ স্তূপে ডেটার জন্য ছোট বাক্সও থাকে, যেমন তোমার নাম। শেষে যে প্লেট রাখা, সেটাই আগে তোলা হয়।"],
  ["R","And if someone messes with the ‘come back here’ note…","আর কেউ যদি ‘এখানে ফিরে এসো’ নোটটা নিয়ে কারসাজি করে…"],
  ["N","…the CPU goes wherever the note says. Tomorrow you'll see how.","…CPU নোটে যা লেখা সেখানেই যাবে। কাল দেখবে কীভাবে।"]
 ],
 easy:{en:"Programs keep a ‘where to return’ note on a stack of memory. Whoever controls that note controls where the program goes next.",bn:"প্রোগ্রাম মেমোরির স্তূপে একটা ‘কোথায় ফিরবে’ নোট রাখে। ঐ নোট যার নিয়ন্ত্রণে, প্রোগ্রাম কোথায় যাবে তা-ও তার নিয়ন্ত্রণে।"}},

40:{ep:{en:"Two litres in a one-litre glass",bn:"এক লিটারের গ্লাসে দুই লিটার"},
 s:[
  ["n","In the lab, a tiny old program asks: ‘What's your name?’ It has a box for 16 letters.","ল্যাবে একটা ছোট পুরনো প্রোগ্রাম জিজ্ঞেস করে: ‘তোমার নাম কী?’ এতে ১৬ অক্ষরের একটা বাক্স আছে।"],
  ["N","What happens if you pour two litres of water into a one-litre glass?","এক লিটারের গ্লাসে দুই লিটার পানি ঢাললে কী হয়?"],
  ["R","It spills onto the table.","টেবিলে উপচে পড়ে।"],
  ["N","Here, the ‘table’ is the ‘come back here’ note from yesterday. Type 200 letters, and they spill over and replace the note.","এখানে ‘টেবিল’ হলো কালকের ‘এখানে ফিরে এসো’ নোটটা। ২০০ অক্ষর লেখো, উপচে গিয়ে নোটটা বদলে দেবে।"],
  ["n","The program crashes. The debugger shows the return address is now ‘AAAA’.","প্রোগ্রাম ক্র্যাশ করে। ডিবাগার দেখায়, রিটার্ন অ্যাড্রেস এখন ‘AAAA’।"],
  ["N","That's a buffer overflow. Write the right address instead of AAAA, and the program goes where you want. The fix: always check the size before pouring.","এটাই বাফার ওভারফ্লো। AAAA-র বদলে সঠিক ঠিকানা লিখলে প্রোগ্রাম তোমার ইচ্ছামতো জায়গায় যাবে। সমাধান: ঢালার আগে সবসময় মাপ যাচাই করো।"]
 ],
 easy:{en:"A buffer overflow is pouring too much into a small box. The extra spills over and overwrites important notes. Always check the size.",bn:"বাফার ওভারফ্লো মানে ছোট বাক্সে বেশি ঢালা। বাড়তিটা উপচে গিয়ে জরুরি নোট মুছে দেয়। সবসময় মাপ যাচাই করো।"}}
});
