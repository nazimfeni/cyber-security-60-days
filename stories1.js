// Story mode, days 1–20 · Season 1: Rafi's tea shop
// Each line: [speaker, English, Bangla]. Speakers: n = narrator, R = Rafi, N = Nila Apa, K = Kalo Biral, T = Tuntun
window.STORY = window.STORY || {};
Object.assign(window.STORY, {
1:{ep:{en:"The worst morning",bn:"সবচেয়ে খারাপ সকাল"},
 s:[
  ["n","Rafi runs a small online tea shop called Cha Ghar. One morning, three bad things happen at once.","রাফি ‘চা ঘর’ নামে একটা ছোট অনলাইন চায়ের দোকান চালায়। এক সকালে একসাথে তিনটা খারাপ ঘটনা ঘটল।"],
  ["R","Apa! Someone posted my customer list online. Someone changed my tea price from 200 taka to 2 taka. And now the website won't even open!","আপা! কেউ আমার কাস্টমারদের লিস্ট অনলাইনে ছেড়ে দিয়েছে। কেউ চায়ের দাম ২০০ টাকা থেকে ২ টাকা করে দিয়েছে। আর এখন তো ওয়েবসাইটই খুলছে না!"],
  ["N","Calm down. Those are the three things security protects. Secrets should stay secret. Data should stay correct. The shop should stay open.","শান্ত হও। নিরাপত্তা ঠিক এই তিনটা জিনিসই রক্ষা করে। গোপন জিনিস গোপন থাকবে, তথ্য সঠিক থাকবে, আর দোকান খোলা থাকবে।"],
  ["N","We call them Confidentiality, Integrity and Availability: the CIA triad. Every attack breaks at least one of them.","এদের বলে গোপনীয়তা, অখণ্ডতা আর প্রাপ্যতা, মানে CIA ট্রায়াড। প্রতিটা আক্রমণ এদের অন্তত একটাকে ভাঙে।"],
  ["K","Meow. Your shop was easy, Rafi. See you again soon. – Kalo Biral","মিয়াও। তোমার দোকান খুব সহজ ছিল, রাফি। আবার দেখা হবে। – কালো বিড়াল"],
  ["R","Okay. Teach me everything. I am not losing my shop to a cat.","ঠিক আছে। আমাকে সব শেখান। একটা বিড়ালের কাছে আমি দোকান হারাব না।"]
 ],
 easy:{en:"Think of a diary. Nobody should read it, nobody should tear out pages, and you should be able to open it whenever you want. That is all of security.",bn:"একটা ডায়েরির কথা ভাবো। কেউ পড়বে না, কেউ পাতা ছিঁড়বে না, আর তুমি যখন চাও তখনই খুলতে পারবে। নিরাপত্তা মানে এটুকুই।"}},

2:{ep:{en:"Should we hack them back?",bn:"আমরাও কি পাল্টা হ্যাক করব?"},
 s:[
  ["R","I found the Kalo Biral website. Let's attack it back!","আমি কালো বিড়ালের ওয়েবসাইট খুঁজে পেয়েছি। চলো পাল্টা আক্রমণ করি!"],
  ["N","No. Think of a locksmith. He opens locks every day. If the owner asks him, it is a job. If he opens your neighbour's door at night, he is a thief.","না। একজন তালা-মিস্ত্রির কথা ভাবো। সে প্রতিদিন তালা খোলে। মালিক বললে সেটা কাজ। রাতে প্রতিবেশীর দরজা খুললে সে চোর।"],
  ["N","In cyber security it is the same. With written permission you are a professional. Without it you are breaking the law, even if your reason is good.","সাইবার সিকিউরিটিতেও একই কথা। লিখিত অনুমতি থাকলে তুমি পেশাদার। না থাকলে তুমি আইন ভাঙছ, কারণ যত ভালোই হোক।"],
  ["R","So the good hackers are just the ones with permission?","তাহলে ভালো হ্যাকার মানে যার অনুমতি আছে?"],
  ["N","Exactly. White hats get paid to find holes and report them. Many companies even pay a reward, called a bug bounty.","ঠিক। হোয়াইট হ্যাটরা টাকা পায় ফাঁক খুঁজে রিপোর্ট করার জন্য। অনেক কোম্পানি পুরস্কারও দেয়, একে বলে বাগ বাউন্টি।"]
 ],
 easy:{en:"Same skill, two different people: a doctor cuts with permission, a criminal cuts without it. Permission is the whole difference.",bn:"একই দক্ষতা, দুই রকম মানুষ: ডাক্তার অনুমতি নিয়ে কাটে, অপরাধী অনুমতি ছাড়া। পার্থক্য শুধু অনুমতিতে।"}},

3:{ep:{en:"The swimming pool",bn:"সুইমিং পুল"},
 s:[
  ["R","Where do I practise? I can't test attacks on real websites.","আমি কোথায় প্র্যাকটিস করব? আসল ওয়েবসাইটে তো আক্রমণ চালানো যাবে না।"],
  ["N","You don't learn swimming in the river during a flood. You learn in a pool. Your pool is a lab inside your own laptop.","বন্যার সময় নদীতে কেউ সাঁতার শেখে না। শেখে পুলে। তোমার পুল হলো নিজের ল্যাপটপের ভেতরে একটা ল্যাব।"],
  ["N","A virtual machine is a pretend computer running inside your real one. If you break it, you just delete it and make a new one.","ভার্চুয়াল মেশিন হলো তোমার আসল কম্পিউটারের ভেতরে চলা একটা নকল কম্পিউটার। ভেঙে গেলে মুছে দিয়ে নতুন একটা বানাও।"],
  ["T","Like my doll house? I can break things and Ammu doesn't get angry?","আমার পুতুলের ঘরের মতো? ভাঙলেও আম্মু রাগ করবে না?"],
  ["N","Exactly, Tuntun. And take a snapshot first, so you can jump back in time if something goes wrong.","একদম, টুনটুন। আর আগে একটা স্ন্যাপশট নিয়ে রাখো, যাতে কিছু ভুল হলে আগের অবস্থায় ফিরে যেতে পারো।"]
 ],
 easy:{en:"A lab is a practice field. Fall down, break things, reset. The real world is only for when you have permission.",bn:"ল্যাব হলো প্র্যাকটিসের মাঠ। পড়ো, ভাঙো, আবার শুরু করো। আসল দুনিয়া শুধু অনুমতি থাকলে।"}},

4:{ep:{en:"The restaurant inside the computer",bn:"কম্পিউটারের ভেতরের রেস্টুরেন্ট"},
 s:[
  ["R","To protect a computer, I need to know what's inside it. But it all looks like magic.","কম্পিউটার রক্ষা করতে হলে ভেতরে কী আছে জানতে হবে। কিন্তু সবই তো জাদুর মতো লাগে।"],
  ["N","Imagine a restaurant. The CPU is the chef: he does the work. RAM is the kitchen table: fast, but cleared every night.","একটা রেস্টুরেন্ট ভাবো। CPU হলো বাবুর্চি, সে কাজ করে। RAM হলো রান্নাঘরের টেবিল: দ্রুত, কিন্তু প্রতিরাতে পরিষ্কার হয়ে যায়।"],
  ["N","The hard disk is the storeroom: slow, but things stay there. And the operating system is the manager who decides who can use which stove.","হার্ডডিস্ক হলো গুদাম: ধীর, কিন্তু জিনিস থেকে যায়। আর অপারেটিং সিস্টেম হলো ম্যানেজার, যে ঠিক করে কে কোন চুলা ব্যবহার করবে।"],
  ["R","So if a hacker controls the manager…","তাহলে হ্যাকার যদি ম্যানেজারকে দখল করে…"],
  ["N","…he controls the whole restaurant. That is why attackers always try to reach the top account: root or Administrator.","…সে পুরো রেস্টুরেন্ট দখল করে। এজন্যই হ্যাকাররা সবসময় সবচেয়ে বড় অ্যাকাউন্টে পৌঁছাতে চায়: root বা Administrator।"]
 ],
 easy:{en:"CPU = chef, RAM = table, disk = storeroom, OS = manager. Whoever controls the manager controls everything.",bn:"CPU = বাবুর্চি, RAM = টেবিল, ডিস্ক = গুদাম, OS = ম্যানেজার। ম্যানেজার যার হাতে, সবকিছু তার হাতে।"}},

5:{ep:{en:"Three keys to every room",bn:"প্রতিটা ঘরের তিনটা চাবি"},
 s:[
  ["n","Nila opens a black window full of text on her laptop. Rafi looks worried.","নীলা আপা ল্যাপটপে কালো একটা উইন্ডো খোলেন, পুরোটা লেখায় ভরা। রাফি চিন্তায় পড়ে যায়।"],
  ["N","Don't be scared of the Linux terminal. It's just talking to the computer with words instead of clicks.","লিনাক্স টার্মিনাল দেখে ভয় পেয়ো না। এটা শুধু ক্লিকের বদলে কথা দিয়ে কম্পিউটারের সাথে কথা বলা।"],
  ["N","Every file is like a room. It has three kinds of people: the owner, the family (group), and everyone else.","প্রতিটা ফাইল একটা ঘরের মতো। এর তিন রকম মানুষ: মালিক, পরিবার (গ্রুপ), আর বাকি সবাই।"],
  ["N","Each of them can be allowed to read (r), write (w) or enter and run things (x). That's what rwx means.","প্রত্যেককে পড়ার (r), লেখার (w), অথবা ঢুকে কিছু চালানোর (x) অনুমতি দেওয়া যায়। rwx মানে এটাই।"],
  ["R","So if my password file says everyone can read it…","তাহলে আমার পাসওয়ার্ডের ফাইলে যদি লেখা থাকে সবাই পড়তে পারবে…"],
  ["N","…then you left your diary on the street. Wrong permissions are one of the most common mistakes in the world.","…তাহলে তুমি ডায়েরিটা রাস্তায় ফেলে রেখেছ। ভুল পারমিশন পৃথিবীর সবচেয়ে সাধারণ ভুলগুলোর একটা।"]
 ],
 easy:{en:"Every file asks three questions: Who owns me? Which family can touch me? What can strangers do? Give the least access you can.",bn:"প্রতিটা ফাইল তিনটা প্রশ্ন করে: আমার মালিক কে? কোন পরিবার আমাকে ধরতে পারবে? অপরিচিতরা কী করতে পারবে? যত কম সম্ভব অনুমতি দাও।"}},

6:{ep:{en:"A parcel to Chattogram",bn:"চট্টগ্রামে একটা পার্সেল"},
 s:[
  ["R","How does my website actually reach a customer's phone?","আমার ওয়েবসাইট আসলে কাস্টমারের ফোনে পৌঁছায় কীভাবে?"],
  ["N","Imagine sending a gift to your cousin in Chattogram. You write a letter, put it in a box, wrap it, write the address, and hand it to the courier.","ধরো, চট্টগ্রামে কাজিনকে একটা উপহার পাঠাচ্ছ। চিঠি লিখলে, বাক্সে ভরলে, মোড়ালে, ঠিকানা লিখলে, তারপর কুরিয়ারকে দিলে।"],
  ["N","Data travels the same way: layer after layer of wrapping. On the other side, your cousin unwraps it layer by layer.","ডেটাও একইভাবে যায়: একের পর এক মোড়কে। অন্য পাশে কাজিন একটা একটা করে মোড়ক খোলে।"],
  ["N","Those layers are the OSI model. Attacks can happen at any layer: someone can steal the truck, change the address, or swap the letter.","এই স্তরগুলোই OSI মডেল। যেকোনো স্তরে আক্রমণ হতে পারে: কেউ ট্রাক চুরি করতে পারে, ঠিকানা বদলাতে পারে, বা চিঠিটাই পাল্টে দিতে পারে।"],
  ["R","So when someone says ‘layer 7 attack’, they mean someone changed the letter itself?","তাহলে কেউ ‘লেয়ার ৭ আক্রমণ’ বললে বোঝায় চিঠিটাই বদলে দেওয়া হয়েছে?"],
  ["N","Exactly. Layer 7 is the application, your actual website.","ঠিক। লেয়ার ৭ হলো অ্যাপ্লিকেশন, মানে তোমার আসল ওয়েবসাইট।"]
 ],
 easy:{en:"Network layers are like gift wrapping. Each layer adds its own wrapper on the way out and removes it on the way in.",bn:"নেটওয়ার্কের স্তর মানে উপহারের মোড়ক। পাঠানোর সময় প্রতিটা স্তর নিজের মোড়ক দেয়, পৌঁছালে খোলে।"}},

7:{ep:{en:"Building, flat and phonebook",bn:"বিল্ডিং, ফ্ল্যাট আর ফোনবুক"},
 s:[
  ["T","Bhaiya, how does the internet know where your shop is?","ভাইয়া, ইন্টারনেট কীভাবে জানে তোমার দোকান কোথায়?"],
  ["N","Good question, Tuntun. Every computer has an address called an IP, like a building's address.","ভালো প্রশ্ন, টুনটুন। প্রতিটা কম্পিউটারের একটা ঠিকানা আছে, নাম IP, ঠিক বিল্ডিংয়ের ঠিকানার মতো।"],
  ["N","Inside the building there are flats. Those are ports. The website lives in flat 443, email in flat 25.","বিল্ডিংয়ের ভেতরে ফ্ল্যাট আছে। এগুলো পোর্ট। ওয়েবসাইট থাকে ৪৪৩ নম্বর ফ্ল্যাটে, ইমেইল ২৫ নম্বরে।"],
  ["N","Nobody remembers numbers, so DNS is the phonebook: you say ‘chaghar.com’ and DNS gives you the number.","কেউ নম্বর মনে রাখে না, তাই DNS হলো ফোনবুক: তুমি বলো ‘chaghar.com’, DNS নম্বরটা দিয়ে দেয়।"],
  ["R","And before talking, computers shake hands?","আর কথা বলার আগে কম্পিউটাররা হাত মেলায়?"],
  ["N","Yes: ‘Hello?’ ‘Hello, I hear you!’ ‘Great, let's talk.’ That is the TCP three-way handshake.","হ্যাঁ: ‘হ্যালো?’ ‘হ্যালো, শুনছি!’ ‘চমৎকার, কথা বলি।’ এটাই TCP থ্রি-ওয়ে হ্যান্ডশেক।"]
 ],
 easy:{en:"IP = building address, port = flat number, DNS = phonebook, TCP handshake = saying hello before talking.",bn:"IP = বিল্ডিংয়ের ঠিকানা, পোর্ট = ফ্ল্যাট নম্বর, DNS = ফোনবুক, TCP হ্যান্ডশেক = কথার আগে সালাম দেওয়া।"}},

8:{ep:{en:"The master key",bn:"মাস্টার চাবি"},
 s:[
  ["R","My shop laptop runs Windows. I always log in as Administrator. It's easier.","আমার দোকানের ল্যাপটপে উইন্ডোজ। আমি সবসময় Administrator হিসেবে লগইন করি। সহজ লাগে।"],
  ["N","That's like carrying the building's master key to buy groceries. Lose your pocket once, and the thief opens every flat.","এটা বাজারে যাওয়ার সময় বিল্ডিংয়ের মাস্টার চাবি পকেটে রাখার মতো। একবার পকেট মারলে চোর সব ফ্ল্যাট খুলে ফেলবে।"],
  ["N","Use a normal account every day. When Windows asks ‘Are you sure?’, that is UAC, a guard checking before using the master key.","প্রতিদিন সাধারণ অ্যাকাউন্ট ব্যবহার করো। উইন্ডোজ যখন জিজ্ঞেস করে ‘আপনি কি নিশ্চিত?’, সেটা UAC, মাস্টার চাবি ব্যবহারের আগে একজন পাহারাদার।"],
  ["N","Windows also keeps a diary called the Event Log. Every login, every failure. Detectives love it.","উইন্ডোজ একটা ডায়েরিও রাখে, নাম ইভেন্ট লগ। প্রতিটা লগইন, প্রতিটা ব্যর্থতা। গোয়েন্দারা এটা খুব পছন্দ করে।"],
  ["R","Changing to a normal account right now.","এখনই সাধারণ অ্যাকাউন্টে বদলাচ্ছি।"]
 ],
 easy:{en:"Don't use the master key for everyday jobs. Use a normal key, and take the master key out only when you really need it.",bn:"প্রতিদিনের কাজে মাস্টার চাবি নয়। সাধারণ চাবি ব্যবহার করো, মাস্টার চাবি বের করো শুধু সত্যিই দরকার হলে।"}},

9:{ep:{en:"Secret notes in class",bn:"ক্লাসে গোপন চিরকুট"},
 s:[
  ["T","My friend and I write notes where every letter moves one step: A becomes B. The teacher can't read them!","আমি আর আমার বন্ধু এমন চিরকুট লিখি যেখানে প্রতিটা অক্ষর এক ঘর সরে যায়: A হয় B। টিচার পড়তে পারে না!"],
  ["N","That's encryption, Tuntun! The same secret rule locks and unlocks it. We call that symmetric encryption.","এটাই এনক্রিপশন, টুনটুন! একই গোপন নিয়মে তালা দেওয়া আর খোলা হয়। একে বলে সিমেট্রিক এনক্রিপশন।"],
  ["N","Now imagine an open padlock. Anyone can snap it shut, but only you have the key to open it. That is public-key encryption.","এবার একটা খোলা তালা ভাবো। যে কেউ লাগিয়ে দিতে পারে, কিন্তু খোলার চাবি শুধু তোমার কাছে। এটা পাবলিক-কি এনক্রিপশন।"],
  ["R","And what is a hash?","আর হ্যাশ কী?"],
  ["N","A fingerprint of data. Change one comma in a file and the fingerprint changes completely. You can't turn a fingerprint back into a person.","ডেটার আঙুলের ছাপ। ফাইলে একটা কমা বদলালেও ছাপ পুরো বদলে যায়। আর ছাপ থেকে মানুষ বানানো যায় না।"]
 ],
 easy:{en:"Symmetric = one shared key. Public key = a padlock anyone can close but only you can open. Hash = a fingerprint.",bn:"সিমেট্রিক = একটাই শেয়ার করা চাবি। পাবলিক কি = এমন তালা যা সবাই লাগাতে পারে, খুলতে পারো শুধু তুমি। হ্যাশ = আঙুলের ছাপ।"}},

10:{ep:{en:"The fake shop",bn:"নকল দোকান"},
 s:[
  ["n","A customer calls Rafi, angry. She paid on ‘chaghor.com’, a site that looks exactly like his.","একজন কাস্টমার রেগে রাফিকে ফোন করে। সে ‘chaghor.com’-এ টাকা দিয়েছে, যা দেখতে হুবহু রাফির সাইটের মতো।"],
  ["K","One letter different. Nobody checks. Meow.","একটা অক্ষর আলাদা। কেউ খেয়াল করে না। মিয়াও।"],
  ["N","How do you trust a person at the bank? They check your NID card, which the government issued. Websites have NID cards too: certificates.","ব্যাংকে মানুষকে কীভাবে বিশ্বাস করা হয়? তার NID কার্ড দেখে, যা সরকার দিয়েছে। ওয়েবসাইটেরও NID কার্ড আছে: সার্টিফিকেট।"],
  ["N","A trusted authority checks that you own chaghar.com and signs your certificate. The browser checks that signature and shows the padlock.","একটা বিশ্বস্ত প্রতিষ্ঠান যাচাই করে যে chaghar.com তোমার, তারপর সার্টিফিকেটে সই করে। ব্রাউজার সেই সই দেখে তালা চিহ্ন দেখায়।"],
  ["R","But the fake site also had a padlock!","কিন্তু নকল সাইটেও তো তালা ছিল!"],
  ["N","Right. The padlock only means ‘the line is private’. It doesn't mean ‘this is the right shop’. Always read the name.","ঠিক। তালা মানে শুধু ‘লাইনটা গোপন’। এর মানে ‘এটাই আসল দোকান’ নয়। সবসময় নামটা পড়ো।"]
 ],
 easy:{en:"A certificate is a website's ID card. The padlock means the conversation is private, not that the shop is honest.",bn:"সার্টিফিকেট হলো ওয়েবসাইটের পরিচয়পত্র। তালা মানে কথোপকথন গোপন, দোকান সৎ এমন নয়।"}},

11:{ep:{en:"One password for everything",bn:"সবকিছুর জন্য একটাই পাসওয়ার্ড"},
 s:[
  ["R","My password is rafi1234. I use it for email, Facebook and the shop. Easy to remember.","আমার পাসওয়ার্ড rafi1234। ইমেইল, ফেসবুক আর দোকান, সব জায়গায় এটাই। মনে রাখা সহজ।"],
  ["N","That's one key for your house, your shop and your car. When a small game site gets hacked, Kalo Biral tries that same key everywhere.","এটা ঘর, দোকান আর গাড়ির জন্য একটাই চাবি। কোনো ছোট গেমের সাইট হ্যাক হলে কালো বিড়াল সেই চাবি সব জায়গায় চেষ্টা করবে।"],
  ["N","Use a password manager: one strong main password, and it remembers a different long password for every site.","পাসওয়ার্ড ম্যানেজার ব্যবহার করো: একটা শক্ত মূল পাসওয়ার্ড, আর সে প্রতিটা সাইটের জন্য আলাদা লম্বা পাসওয়ার্ড মনে রাখবে।"],
  ["N","Then add MFA: something you know (password) plus something you have (your phone). A stolen password alone is no longer enough.","তারপর MFA যোগ করো: যা তুমি জানো (পাসওয়ার্ড) আর যা তোমার কাছে আছে (ফোন)। শুধু চুরি করা পাসওয়ার্ডে আর কাজ হবে না।"],
  ["K","Hmm. Password worked, but now it asks for a code. Annoying.","হুম। পাসওয়ার্ড মিলল, কিন্তু এখন কোড চাইছে। বিরক্তিকর।"]
 ],
 easy:{en:"A password is a key. MFA is a key plus a guard who calls your phone. A thief with only the key can't get in.",bn:"পাসওয়ার্ড হলো চাবি। MFA হলো চাবি, সাথে একজন পাহারাদার যে তোমার ফোনে কল করে। শুধু চাবি থাকলে চোর ঢুকতে পারবে না।"}},

12:{ep:{en:"How a burglar plans",bn:"চোর কীভাবে পরিকল্পনা করে"},
 s:[
  ["R","How did Kalo Biral get in the first time?","কালো বিড়াল প্রথমবার ঢুকল কীভাবে?"],
  ["N","A burglar doesn't just appear. First he watches the house. Then he gets tools. Then he finds a window, climbs in, opens the back door for friends, and finally takes the jewellery.","চোর হঠাৎ এসে পড়ে না। আগে বাড়িটা দেখে। তারপর যন্ত্রপাতি জোগাড় করে। তারপর জানালা খোঁজে, ঢোকে, সঙ্গীদের জন্য পেছনের দরজা খোলে, শেষে গয়না নেয়।"],
  ["N","Cyber attacks follow the same steps. We call it the kill chain. Malware is the tool: viruses, worms, ransomware, spyware.","সাইবার আক্রমণও একই ধাপে হয়। একে বলে কিল চেইন। ম্যালওয়্যার হলো যন্ত্র: ভাইরাস, ওয়ার্ম, র‍্যানসমওয়্যার, স্পাইওয়্যার।"],
  ["R","So I have to stop him at every step?","তাহলে আমাকে প্রতিটা ধাপে থামাতে হবে?"],
  ["N","No. Here's the good news: break any one link and the whole chain fails. You only need to win once.","না। ভালো খবর হলো: যেকোনো একটা কড়া ভাঙলেই পুরো চেইন ব্যর্থ। তোমাকে একবার জিতলেই চলবে।"]
 ],
 easy:{en:"Attacks happen in steps, like a burglary. Stop any single step and the attacker goes home empty-handed.",bn:"আক্রমণ ধাপে ধাপে হয়, চুরির মতো। যেকোনো একটা ধাপ থামাও, চোর খালি হাতে ফিরবে।"}},

13:{ep:{en:"Your account will be closed!",bn:"আপনার অ্যাকাউন্ট বন্ধ হয়ে যাবে!"},
 s:[
  ["n","Rafi's phone buzzes: ‘URGENT! Your mobile banking account will be blocked in 1 hour. Verify now: bit.ly/…’","রাফির ফোনে মেসেজ: ‘জরুরি! ১ ঘণ্টার মধ্যে আপনার মোবাইল ব্যাংকিং অ্যাকাউন্ট বন্ধ হবে। এখনই যাচাই করুন: bit.ly/…’"],
  ["R","Oh no, I need that account for the shop!","সর্বনাশ, দোকানের জন্য অ্যাকাউন্টটা লাগবে!"],
  ["N","Stop. Breathe. Who made you panic? The message did. Fear and hurry are the hacker's favourite tools.","থামো। শ্বাস নাও। তোমাকে ভয় পাওয়াল কে? মেসেজটা। ভয় আর তাড়াহুড়া হ্যাকারের সবচেয়ে প্রিয় অস্ত্র।"],
  ["N","This is phishing: fishing for your password with fake bait. Hackers don't break the lock, they convince you to open the door.","এটা ফিশিং: নকল টোপ দিয়ে তোমার পাসওয়ার্ড ধরা। হ্যাকার তালা ভাঙে না, তোমাকে দিয়েই দরজা খোলায়।"],
  ["N","Never use the link. Open the real app yourself, or call the number on the back of your card.","লিংকে কখনো ঢুকবে না। নিজে আসল অ্যাপ খোলো, অথবা কার্ডের পেছনের নম্বরে ফোন করো।"],
  ["K","Almost had him. Meow.","প্রায় ধরে ফেলেছিলাম। মিয়াও।"]
 ],
 easy:{en:"If a message makes you scared and in a hurry, stop. Go to the real app or number yourself. Never through the link.",bn:"কোনো মেসেজ ভয় আর তাড়াহুড়া তৈরি করলে থামো। নিজে আসল অ্যাপ বা নম্বরে যাও। লিংক দিয়ে কখনো না।"}},

14:{ep:{en:"Guard, camera and tunnel",bn:"দারোয়ান, ক্যামেরা আর সুড়ঙ্গ"},
 s:[
  ["R","How do I stop strangers from touching my shop server?","অপরিচিতরা যেন আমার দোকানের সার্ভারে হাত না দেয়, কীভাবে আটকাব?"],
  ["N","Three helpers. First, a firewall: the gate guard with a list. ‘Flat 443 visitors, come in. Everyone else, go away.’","তিনজন সাহায্যকারী। প্রথমে ফায়ারওয়াল: তালিকা হাতে গেটের দারোয়ান। ‘৪৪৩ নম্বর ফ্ল্যাটের অতিথি, আসুন। বাকিরা, চলে যান।’"],
  ["N","Second, an IDS: CCTV with an alarm. It doesn't stop people, but it shouts when someone behaves strangely.","দ্বিতীয়, IDS: অ্যালার্মসহ সিসিটিভি। এটা কাউকে থামায় না, কিন্তু কেউ অদ্ভুত আচরণ করলে চিৎকার করে।"],
  ["N","Third, a VPN: a private tunnel. When you work from a café, your data walks through the tunnel, so nobody on the street can see it.","তৃতীয়, VPN: একটা ব্যক্তিগত সুড়ঙ্গ। ক্যাফে থেকে কাজ করলে তোমার ডেটা সুড়ঙ্গ দিয়ে যায়, রাস্তার কেউ দেখতে পায় না।"],
  ["R","Guard, camera, tunnel. Got it.","দারোয়ান, ক্যামেরা, সুড়ঙ্গ। বুঝেছি।"]
 ],
 easy:{en:"Firewall = guard who checks the list. IDS = camera that raises the alarm. VPN = private tunnel through a public street.",bn:"ফায়ারওয়াল = তালিকা দেখা দারোয়ান। IDS = অ্যালার্ম বাজানো ক্যামেরা। VPN = খোলা রাস্তার নিচে ব্যক্তিগত সুড়ঙ্গ।"}},

15:{ep:{en:"Reading postcards",bn:"পোস্টকার্ড পড়া"},
 s:[
  ["n","Nila opens a program called Wireshark. Thousands of lines scroll past.","নীলা আপা Wireshark নামের একটা প্রোগ্রাম খোলেন। হাজার হাজার লাইন চলতে থাকে।"],
  ["N","Every line is a little packet travelling on the network. Wireshark lets us read them, like a post office worker reading postcards.","প্রতিটা লাইন নেটওয়ার্কে চলা একটা ছোট প্যাকেট। Wireshark দিয়ে আমরা এগুলো পড়তে পারি, যেমন পোস্ট অফিসের কর্মী পোস্টকার্ড পড়ে।"],
  ["N","Look: your old admin page uses plain HTTP. Here's your password, in plain text, for anyone on the café Wi-Fi to read.","দেখো: তোমার পুরনো অ্যাডমিন পেজ সাধারণ HTTP ব্যবহার করে। এই যে তোমার পাসওয়ার্ড, খোলা লেখায়, ক্যাফের ওয়াই-ফাইয়ের যে কেউ পড়তে পারবে।"],
  ["R","My password is just… sitting there?","আমার পাসওয়ার্ড এভাবে… পড়ে আছে?"],
  ["N","Postcards have no envelope. HTTPS puts your message in a sealed envelope. Defenders use Wireshark to find exactly these problems.","পোস্টকার্ডে খাম থাকে না। HTTPS তোমার বার্তা সিল করা খামে ভরে দেয়। রক্ষাকারীরা ঠিক এই সমস্যাগুলো খুঁজতে Wireshark ব্যবহার করে।"]
 ],
 easy:{en:"Unencrypted traffic is a postcard: anyone who handles it can read it. Encrypted traffic is a sealed envelope.",bn:"এনক্রিপশন ছাড়া ট্রাফিক হলো পোস্টকার্ড: যার হাতে যায় সে-ই পড়তে পারে। এনক্রিপ্টেড ট্রাফিক হলো সিল করা খাম।"}},

16:{ep:{en:"The shopkeeper with no memory",bn:"যে দোকানদার কিছু মনে রাখে না"},
 s:[
  ["N","Your web server is a strange shopkeeper. Every time you speak, he forgets who you are.","তোমার ওয়েব সার্ভার এক অদ্ভুত দোকানদার। প্রতিবার কথা বললে সে ভুলে যায় তুমি কে।"],
  ["R","Then how does my cart remember the tea I added?","তাহলে আমার কার্ট কীভাবে মনে রাখে কোন চা যোগ করেছি?"],
  ["N","When you log in, he gives you a token slip, like a coat-check ticket. That's a cookie. You show it with every request.","লগইন করলে সে তোমাকে একটা টোকেন দেয়, কোট রাখার টিকিটের মতো। এটাই কুকি। প্রতিটা অনুরোধে তুমি সেটা দেখাও।"],
  ["N","Now guess what Kalo Biral wants most?","এবার বলো তো কালো বিড়াল সবচেয়ে বেশি কী চায়?"],
  ["R","My ticket! With it, he becomes me without any password.","আমার টিকিট! ওটা পেলে পাসওয়ার্ড ছাড়াই সে আমি হয়ে যাবে।"],
  ["N","Exactly. That's why session cookies must be secret, expire quickly, and travel only over HTTPS.","ঠিক তাই। এজন্যই সেশন কুকি গোপন রাখতে হয়, দ্রুত মেয়াদ শেষ হতে হয়, আর শুধু HTTPS দিয়ে চলতে হয়।"]
 ],
 easy:{en:"A website forgets you between clicks. A cookie is the ticket that reminds it. Whoever holds your ticket is ‘you’.",bn:"ওয়েবসাইট প্রতি ক্লিকে তোমাকে ভুলে যায়। কুকি হলো সেই টিকিট যা মনে করিয়ে দেয়। যার হাতে টিকিট, সে-ই ‘তুমি’।"}},

17:{ep:{en:"What your Facebook says about you",bn:"তোমার ফেসবুক তোমার সম্পর্কে কী বলে"},
 s:[
  ["n","Nila shows Rafi a page of notes. It has his staff's names, his birthday, his cat's name and his old school.","নীলা আপা রাফিকে একটা নোটের পাতা দেখান। তাতে তার কর্মীদের নাম, তার জন্মদিন, তার বিড়ালের নাম আর পুরনো স্কুলের নাম।"],
  ["R","Where did you get all this?!","এসব কোথা থেকে পেলেন?!"],
  ["N","Your public Facebook, your shop's website and a job post. No hacking at all. This is OSINT: open source intelligence.","তোমার পাবলিক ফেসবুক, দোকানের ওয়েবসাইট আর একটা চাকরির বিজ্ঞাপন থেকে। কোনো হ্যাকিং ছাড়াই। এটা OSINT: ওপেন সোর্স ইন্টেলিজেন্স।"],
  ["N","Attackers always start here. Your cat's name is your security question answer. Your staff list tells them who to phish.","হামলাকারীরা সবসময় এখান থেকে শুরু করে। তোমার বিড়ালের নামই তোমার সিকিউরিটি প্রশ্নের উত্তর। কর্মীদের তালিকা বলে দেয় কাকে ফিশিং করতে হবে।"],
  ["R","I'm making my profile private. Right now.","প্রোফাইল প্রাইভেট করছি। এই মুহূর্তে।"]
 ],
 easy:{en:"Before breaking in, a thief reads your notice board. Everything public is a clue. Share less, and check what's already out there.",bn:"ঢোকার আগে চোর তোমার নোটিশ বোর্ড পড়ে। যা কিছু পাবলিক, সবই সূত্র। কম শেয়ার করো, আর দেখো কী আগে থেকেই বাইরে আছে।"}},

18:{ep:{en:"Checking every door",bn:"প্রতিটা দরজা পরীক্ষা"},
 s:[
  ["N","Tonight we walk around your own building and try every door and window. Which are open? Which are locked?","আজ রাতে আমরা তোমার নিজের বিল্ডিংয়ের চারপাশে হাঁটব আর প্রতিটা দরজা-জানালা পরীক্ষা করব। কোনগুলো খোলা? কোনগুলো বন্ধ?"],
  ["N","That's what Nmap does with computers. It knocks on every port and writes down who answers.","কম্পিউটারের সাথে Nmap ঠিক এটাই করে। প্রতিটা পোর্টে টোকা দেয় আর লিখে রাখে কে সাড়া দিল।"],
  ["n","They scan Rafi's lab server. Port 22 is open. Port 443 is open. Port 3306, the database, is also open to the whole internet.","তারা রাফির ল্যাব সার্ভার স্ক্যান করে। পোর্ট ২২ খোলা। পোর্ট ৪৪৩ খোলা। পোর্ট ৩৩০৬, মানে ডাটাবেস, পুরো ইন্টারনেটের জন্য খোলা।"],
  ["R","Why is my database talking to strangers?","আমার ডাটাবেস অপরিচিতদের সাথে কথা বলছে কেন?"],
  ["N","Exactly the right question. Close what you don't need. And remember: only scan buildings you own or have permission to check.","একদম সঠিক প্রশ্ন। যা দরকার নেই তা বন্ধ করো। আর মনে রাখো: শুধু নিজের বা অনুমতি পাওয়া বিল্ডিং স্ক্যান করবে।"]
 ],
 easy:{en:"Scanning is walking around a building and noting every open door. Every open door you don't need is a risk.",bn:"স্ক্যান করা মানে বিল্ডিংয়ের চারপাশে হেঁটে প্রতিটা খোলা দরজা লিখে রাখা। অদরকারি প্রতিটা খোলা দরজাই ঝুঁকি।"}},

19:{ep:{en:"Hospital emergency room",bn:"হাসপাতালের জরুরি বিভাগ"},
 s:[
  ["R","The scanner found 47 problems. I can't fix 47 things today!","স্ক্যানার ৪৭টা সমস্যা পেয়েছে। আজ ৪৭টা জিনিস ঠিক করা সম্ভব না!"],
  ["N","Think of a hospital emergency room. A broken leg waits. A heart attack goes first. Doctors call that triage.","হাসপাতালের জরুরি বিভাগের কথা ভাবো। ভাঙা পা অপেক্ষা করে। হার্ট অ্যাটাক আগে যায়। ডাক্তাররা একে বলে ট্রায়াজ।"],
  ["N","CVSS gives each problem a score from 0 to 10. But also ask: is it on the internet? Is someone already exploiting it? Does it touch customer data?","CVSS প্রতিটা সমস্যাকে ০ থেকে ১০ স্কোর দেয়। কিন্তু এটাও জিজ্ঞেস করো: এটা কি ইন্টারনেটে খোলা? কেউ কি ইতিমধ্যে এটা কাজে লাগাচ্ছে? এটা কি কাস্টমারের তথ্য ছোঁয়?"],
  ["R","So the open database with a score of 9.8 goes first. The old font warning can wait.","তাহলে ৯.৮ স্কোরের খোলা ডাটাবেস আগে। পুরনো ফন্টের সতর্কতা অপেক্ষা করতে পারে।"],
  ["N","Now you're thinking like a security analyst.","এখন তুমি সিকিউরিটি অ্যানালিস্টের মতো ভাবছ।"]
 ],
 easy:{en:"You can't fix everything at once. Like a hospital, treat the most dangerous problem first.",bn:"সব একসাথে ঠিক করা যায় না। হাসপাতালের মতো, সবচেয়ে বিপজ্জনক সমস্যার চিকিৎসা আগে।"}},

20:{ep:{en:"The clever order form",bn:"চালাক অর্ডার ফর্ম"},
 s:[
  ["n","Rafi's search box asks the database: ‘Find orders where name = what the user typed’.","রাফির সার্চ বক্স ডাটাবেসকে বলে: ‘ইউজার যা লিখেছে, সেই নামের অর্ডারগুলো খুঁজে দাও’।"],
  ["K","I'll type my name as: anything' OR '1'='1. Meow.","আমি নাম লিখব: anything' OR '1'='1। মিয়াও।"],
  ["n","The page shows every customer's order. All of them.","পেজে সব কাস্টমারের অর্ডার দেখায়। সবার।"],
  ["N","Imagine telling a clerk: ‘Give me Rafi's file… or any file, if 1 equals 1.’ 1 always equals 1, so he hands over every file.","ভাবো তুমি কেরানিকে বলছ: ‘রাফির ফাইলটা দিন… অথবা যেকোনো ফাইল, যদি ১ সমান ১ হয়।’ ১ তো সবসময় ১, তাই সে সব ফাইল দিয়ে দেয়।"],
  ["N","That's SQL injection. The fix: never glue user text into commands. Use parameterised queries, so input is always treated as data, never as instructions.","এটাই SQL ইনজেকশন। সমাধান: ইউজারের লেখা কখনো কমান্ডে জোড়া দেবে না। প্যারামিটারাইজড কোয়েরি ব্যবহার করো, যাতে ইনপুট সবসময় ডেটা, কখনো নির্দেশ নয়।"]
 ],
 easy:{en:"SQL injection is when a form box accepts an order instead of a name. Fix it by always treating what users type as plain data.",bn:"SQL ইনজেকশন হলো যখন ফর্মের ঘর নামের বদলে আদেশ গ্রহণ করে। সমাধান: ইউজারের লেখাকে সবসময় সাধারণ ডেটা হিসেবে ধরো।"}}
});
