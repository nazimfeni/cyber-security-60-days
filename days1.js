// Days 1–10 · Foundations + start of Core security
window.DAYS = window.DAYS || [];
window.DAYS.push(
{
 n:1,
 title:{en:"What cyber security protects",bn:"সাইবার সিকিউরিটি কী রক্ষা করে"},
 goal:{en:"Understand the CIA triad, the language of risk, and why security is a trade-off rather than a product.",bn:"CIA ট্রায়াড, ঝুঁকির ভাষা এবং কেন নিরাপত্তা একটি পণ্য নয় বরং ভারসাম্যের বিষয় — তা বুঝুন।"},
 pts:[
  {en:"<b>Confidentiality</b>: only the right people can read data. Tools: encryption, access control.",bn:"<b>গোপনীয়তা (Confidentiality)</b>: শুধু অনুমোদিত ব্যক্তিই তথ্য পড়তে পারবে। উপায়: এনক্রিপশন, অ্যাক্সেস কন্ট্রোল।"},
  {en:"<b>Integrity</b>: data is not changed without detection. Tools: hashes, digital signatures, version control.",bn:"<b>অখণ্ডতা (Integrity)</b>: তথ্য গোপনে পরিবর্তন করা যাবে না। উপায়: হ্যাশ, ডিজিটাল সিগনেচার, ভার্সন কন্ট্রোল।"},
  {en:"<b>Availability</b>: systems work when needed. Tools: backups, redundancy, DDoS protection.",bn:"<b>প্রাপ্যতা (Availability)</b>: প্রয়োজনের সময় সিস্টেম চালু থাকবে। উপায়: ব্যাকআপ, রিডানড্যান্সি, DDoS সুরক্ষা।"},
  {en:"<b>Risk = Threat × Vulnerability × Impact.</b> A threat is who or what can harm you; a vulnerability is the weakness; impact is the cost if it happens.",bn:"<b>ঝুঁকি = হুমকি × দুর্বলতা × প্রভাব।</b> হুমকি হলো কে বা কী ক্ষতি করতে পারে; দুর্বলতা হলো ত্রুটি; প্রভাব হলো ঘটলে ক্ষতির পরিমাণ।"},
  {en:"<b>Defence in depth</b>: never rely on one control. Layer people, process and technology so one failure is not fatal.",bn:"<b>ডিফেন্স ইন ডেপথ</b>: একটি সুরক্ষার উপর নির্ভর নয়। মানুষ, প্রক্রিয়া ও প্রযুক্তি স্তরে স্তরে সাজান, যাতে একটি ব্যর্থ হলেও সব ভেঙে না পড়ে।"}
 ],
 dia:{t:"triad",nodes:[{en:"Confidentiality",bn:"গোপনীয়তা"},{en:"Integrity",bn:"অখণ্ডতা"},{en:"Availability",bn:"প্রাপ্যতা"}],center:{en:"Protected data",bn:"সুরক্ষিত তথ্য"},
  cap:{en:"Every security control supports at least one corner of the CIA triad; a ransomware attack, for example, breaks availability and often confidentiality.",bn:"প্রতিটি নিরাপত্তা ব্যবস্থা CIA ট্রায়াডের অন্তত একটি কোণকে রক্ষা করে; যেমন র‍্যানসমওয়্যার প্রাপ্যতা এবং প্রায়ই গোপনীয়তাও ভাঙে।"}},
 terms:["Asset","Threat","Vulnerability","Exploit","Risk","Control","Attack surface","AAA"],
 lab:{en:"List five assets you own (phone, email, bank app, laptop, photos). For each, write one threat, one vulnerability and one control. Rate each risk High, Medium or Low.",bn:"আপনার পাঁচটি সম্পদ (ফোন, ইমেইল, ব্যাংক অ্যাপ, ল্যাপটপ, ছবি) লিখুন। প্রতিটির জন্য একটি হুমকি, একটি দুর্বলতা ও একটি সুরক্ষা লিখুন। প্রতিটি ঝুঁকিকে High, Medium বা Low রেট দিন।"},
 quiz:[
  {q:{en:"A hacker edits a bank balance in a database. Which CIA property is broken?",bn:"একজন হ্যাকার ডাটাবেসে ব্যাংক ব্যালান্স পরিবর্তন করল। CIA-র কোনটি ভাঙল?"},a:{en:"Integrity: the data was changed without authorisation.",bn:"অখণ্ডতা (Integrity): অনুমতি ছাড়া তথ্য পরিবর্তন হয়েছে।"}},
  {q:{en:"What is the difference between a vulnerability and an exploit?",bn:"দুর্বলতা (vulnerability) ও এক্সপ্লয়েটের পার্থক্য কী?"},a:{en:"A vulnerability is the weakness; an exploit is the code or technique that takes advantage of it.",bn:"দুর্বলতা হলো ত্রুটি; এক্সপ্লয়েট হলো সেই ত্রুটি কাজে লাগানোর কোড বা কৌশল।"}}
 ]
},
{
 n:2,
 title:{en:"Ethics, law and career paths",bn:"নৈতিকতা, আইন ও ক্যারিয়ার"},
 goal:{en:"Know where the legal line is, how authorised testing works, and which roles exist in the industry.",bn:"আইনের সীমা কোথায়, অনুমোদিত টেস্টিং কীভাবে হয় এবং ইন্ডাস্ট্রিতে কোন কোন পদ আছে — তা জানুন।"},
 pts:[
  {en:"<b>Authorisation is everything.</b> The same scan is a job when you have written permission and a crime when you do not.",bn:"<b>অনুমতিই সব।</b> একই স্ক্যান লিখিত অনুমতি থাকলে চাকরি, না থাকলে অপরাধ।"},
  {en:"<b>Hat colours</b>: white hat (authorised), black hat (criminal), grey hat (unauthorised but claims good intent — still illegal).",bn:"<b>হ্যাট রঙ</b>: হোয়াইট হ্যাট (অনুমোদিত), ব্ল্যাক হ্যাট (অপরাধী), গ্রে হ্যাট (অনুমতি ছাড়া কিন্তু ভালো উদ্দেশ্যের দাবি — তবুও বেআইনি)।"},
  {en:"<b>Laws</b>: Bangladesh's cyber law has changed several times (Digital Security Act 2018, Cyber Security Act 2023, then the 2025 cyber protection ordinance). Read the current text. Elsewhere: the US CFAA, UK Computer Misuse Act, EU GDPR.",bn:"<b>আইন</b>: বাংলাদেশের সাইবার আইন কয়েকবার বদলেছে (ডিজিটাল নিরাপত্তা আইন ২০১৮, সাইবার নিরাপত্তা আইন ২০২৩, এরপর ২০২৫ সালের সাইবার সুরক্ষা অধ্যাদেশ)। সর্বশেষ আইনটি পড়ুন। অন্যান্য দেশে: যুক্তরাষ্ট্রের CFAA, যুক্তরাজ্যের Computer Misuse Act, ইউরোপের GDPR।"},
  {en:"<b>Rules of engagement</b>: scope, dates, allowed techniques, contacts, and what to do if you find sensitive data. Bug bounty programmes publish these openly.",bn:"<b>রুলস অব এনগেজমেন্ট</b>: স্কোপ, তারিখ, অনুমোদিত কৌশল, যোগাযোগ এবং সংবেদনশীল তথ্য পেলে কী করবেন। বাগ বাউন্টি প্রোগ্রাম এগুলো প্রকাশ্যে দেয়।"},
  {en:"<b>Careers</b>: SOC analyst, penetration tester, incident responder, security engineer, cloud security, GRC analyst, malware analyst. Most people start in SOC or IT.",bn:"<b>ক্যারিয়ার</b>: SOC অ্যানালিস্ট, পেনিট্রেশন টেস্টার, ইনসিডেন্ট রেসপন্ডার, সিকিউরিটি ইঞ্জিনিয়ার, ক্লাউড সিকিউরিটি, GRC অ্যানালিস্ট, ম্যালওয়্যার অ্যানালিস্ট। বেশিরভাগ মানুষ SOC বা IT থেকে শুরু করে।"}
 ],
 dia:{t:"flow",nodes:[{en:"Written permission",bn:"লিখিত অনুমতি"},{en:"Agree scope",bn:"স্কোপ নির্ধারণ"},{en:"Test",bn:"পরীক্ষা"},{en:"Report",bn:"রিপোর্ট",hi:1},{en:"Retest fixes",bn:"পুনঃপরীক্ষা"}],
  edges:[{en:"signed",bn:"স্বাক্ষর"},{en:"in scope only",bn:"শুধু স্কোপে"},{en:"findings",bn:"ফলাফল"},{en:"client fixes",bn:"সমাধান"}],
  cap:{en:"An ethical engagement starts with signed permission and ends with a report; the report is the product the client pays for.",bn:"নৈতিক পরীক্ষা শুরু হয় স্বাক্ষরিত অনুমতি দিয়ে, শেষ হয় রিপোর্টে; রিপোর্টই ক্লায়েন্টের আসল প্রাপ্তি।"}},
 terms:["Scope","RoE","NDA","Responsible disclosure","Bug bounty","CVE"],
 lab:{en:"Open the public policy of one bug bounty programme (HackerOne or Bugcrowd). Write down: what is in scope, what is out of scope, and which techniques are banned.",bn:"একটি বাগ বাউন্টি প্রোগ্রামের (HackerOne বা Bugcrowd) পাবলিক পলিসি খুলুন। লিখুন: কী স্কোপে আছে, কী নেই, এবং কোন কৌশল নিষিদ্ধ।"},
 quiz:[
  {q:{en:"You find a bug on a site with no bounty programme. What should you do?",bn:"বাউন্টি প্রোগ্রাম নেই এমন সাইটে বাগ পেলে কী করবেন?"},a:{en:"Stop testing, do not access data, and report it privately to the owner (look for security.txt or a security contact).",bn:"পরীক্ষা বন্ধ করুন, তথ্যে প্রবেশ করবেন না, এবং মালিককে গোপনে জানান (security.txt বা সিকিউরিটি কন্টাক্ট খুঁজুন)।"}},
  {q:{en:"Is grey hat hacking legal?",bn:"গ্রে হ্যাট হ্যাকিং কি বৈধ?"},a:{en:"No. Good intentions do not replace authorisation.",bn:"না। ভালো উদ্দেশ্য অনুমতির বিকল্প নয়।"}}
 ]
},
{
 n:3,
 title:{en:"Build your safe practice lab",bn:"নিরাপদ প্র্যাকটিস ল্যাব তৈরি"},
 goal:{en:"Set up an isolated virtual lab with an attacker machine and deliberately vulnerable targets.",bn:"একটি আক্রমণকারী মেশিন ও ইচ্ছাকৃতভাবে দুর্বল টার্গেট নিয়ে বিচ্ছিন্ন ভার্চুয়াল ল্যাব তৈরি করুন।"},
 pts:[
  {en:"<b>Hypervisor</b>: VirtualBox (free) or VMware Workstation. Needs about 8 GB RAM and 60 GB disk.",bn:"<b>হাইপারভাইজার</b>: VirtualBox (ফ্রি) বা VMware Workstation। প্রায় ৮ GB RAM ও ৬০ GB ডিস্ক লাগবে।"},
  {en:"<b>Attacker</b>: Kali Linux or Parrot OS — both ship hundreds of security tools.",bn:"<b>আক্রমণকারী</b>: Kali Linux বা Parrot OS — দুটিতেই শত শত সিকিউরিটি টুল আছে।"},
  {en:"<b>Targets</b>: Metasploitable 2, DVWA, OWASP Juice Shop, and VulnHub machines.",bn:"<b>টার্গেট</b>: Metasploitable 2, DVWA, OWASP Juice Shop এবং VulnHub মেশিন।"},
  {en:"<b>Network mode</b>: use <i>Host-only</i> or <i>Internal network</i> so vulnerable machines never touch the internet.",bn:"<b>নেটওয়ার্ক মোড</b>: <i>Host-only</i> বা <i>Internal network</i> ব্যবহার করুন, যাতে দুর্বল মেশিন কখনো ইন্টারনেটে না যায়।"},
  {en:"<b>Snapshots</b>: take one before each exercise so you can roll back in seconds.",bn:"<b>স্ন্যাপশট</b>: প্রতিটি অনুশীলনের আগে একটি নিন, যাতে কয়েক সেকেন্ডে আগের অবস্থায় ফিরতে পারেন।"},
  {en:"Online alternatives: TryHackMe, Hack The Box, PortSwigger Web Security Academy.",bn:"অনলাইন বিকল্প: TryHackMe, Hack The Box, PortSwigger Web Security Academy।"}
 ],
 dia:{t:"flow",nodes:[{en:"Your PC",bn:"আপনার পিসি"},{en:"Kali VM",bn:"Kali ভিএম"},{en:"Host-only switch",bn:"হোস্ট-অনলি সুইচ",hi:1},{en:"Target VMs",bn:"টার্গেট ভিএম"}],
  edges:[{en:"runs",bn:"চালায়"},{en:"attacks via",bn:"এর মাধ্যমে"},{en:"no internet",bn:"ইন্টারনেট নেই"}],
  cap:{en:"Kali and the targets share a private virtual switch; the targets have no route to the internet or your home network.",bn:"Kali ও টার্গেটগুলো একটি প্রাইভেট ভার্চুয়াল সুইচে যুক্ত; টার্গেটের ইন্টারনেট বা হোম নেটওয়ার্কে যাওয়ার পথ নেই।"}},
 cmd:"# On Kali: confirm which network you are on\nip a\n# Discover lab hosts on the host-only range (example 192.168.56.0/24)\nsudo netdiscover -r 192.168.56.0/24\n# Update tools\nsudo apt update && sudo apt full-upgrade -y",
 terms:["Hypervisor","VM","Snapshot","NAT","Host-only","Bridged"],
 lab:{en:"Install VirtualBox, import Kali and Metasploitable 2, put both on a host-only network, and ping Metasploitable from Kali. Take a clean snapshot of both.",bn:"VirtualBox ইনস্টল করুন, Kali ও Metasploitable 2 ইমপোর্ট করুন, দুটিকে host-only নেটওয়ার্কে রাখুন এবং Kali থেকে Metasploitable-এ ping করুন। দুটিরই একটি ক্লিন স্ন্যাপশট নিন।"},
 quiz:[
  {q:{en:"Why not use Bridged mode for Metasploitable?",bn:"Metasploitable-এর জন্য Bridged মোড কেন নয়?"},a:{en:"Bridged puts it on your real network, exposing a deliberately vulnerable machine to other devices and possibly the internet.",bn:"Bridged মোড এটিকে আসল নেটওয়ার্কে বসায়, ফলে ইচ্ছাকৃত দুর্বল মেশিনটি অন্যান্য ডিভাইস ও ইন্টারনেটের সামনে খোলা থাকে।"}},
  {q:{en:"What is a snapshot for?",bn:"স্ন্যাপশট কেন দরকার?"},a:{en:"To save a VM's exact state and restore it after breaking it.",bn:"ভিএম-এর বর্তমান অবস্থা সংরক্ষণ করে, ভেঙে গেলে আবার ফিরিয়ে আনতে।"}}
 ]
},
{
 n:4,
 title:{en:"How computers and operating systems work",bn:"কম্পিউটার ও অপারেটিং সিস্টেম কীভাবে কাজ করে"},
 goal:{en:"See the layers between a user and the hardware, and why attackers aim for higher privilege.",bn:"ব্যবহারকারী ও হার্ডওয়্যারের মধ্যে স্তরগুলো এবং কেন আক্রমণকারী উচ্চতর প্রিভিলেজ চায় — তা দেখুন।"},
 pts:[
  {en:"<b>Kernel vs user space</b>: the kernel controls hardware and memory; normal programs run in user space and must ask the kernel through system calls.",bn:"<b>কার্নেল বনাম ইউজার স্পেস</b>: কার্নেল হার্ডওয়্যার ও মেমোরি নিয়ন্ত্রণ করে; সাধারণ প্রোগ্রাম ইউজার স্পেসে চলে এবং সিস্টেম কলের মাধ্যমে কার্নেলের কাছে অনুরোধ করে।"},
  {en:"<b>Processes</b> are running programs, each with its own memory, owner and permissions.",bn:"<b>প্রসেস</b> হলো চলমান প্রোগ্রাম; প্রতিটির নিজস্ব মেমোরি, মালিক ও অনুমতি থাকে।"},
  {en:"<b>Memory</b>: the stack holds function calls, the heap holds dynamic data. Overflowing either is a classic attack.",bn:"<b>মেমোরি</b>: স্ট্যাকে ফাংশন কল থাকে, হিপে ডায়নামিক ডেটা। এগুলো ওভারফ্লো করানো একটি পুরোনো আক্রমণ।"},
  {en:"<b>Privilege</b>: root (Linux) and SYSTEM/Administrator (Windows) can do anything. Gaining them is the attacker's goal.",bn:"<b>প্রিভিলেজ</b>: root (Linux) ও SYSTEM/Administrator (Windows) সব করতে পারে। এগুলো পাওয়াই আক্রমণকারীর লক্ষ্য।"},
  {en:"<b>Least privilege</b>: give each user and service only what it needs.",bn:"<b>লিস্ট প্রিভিলেজ</b>: প্রতিটি ব্যবহারকারী ও সার্ভিসকে শুধু প্রয়োজনীয় অনুমতি দিন।"}
 ],
 dia:{t:"stack",items:[
  {l:{en:"Applications",bn:"অ্যাপ্লিকেশন"},r:{en:"Browser, Office — user privileges",bn:"ব্রাউজার, অফিস — সাধারণ অনুমতি"}},
  {l:{en:"Shell and libraries",bn:"শেল ও লাইব্রেরি"},r:{en:"bash, PowerShell, libc",bn:"bash, PowerShell, libc"}},
  {l:{en:"System calls",bn:"সিস্টেম কল"},r:{en:"The only door into the kernel",bn:"কার্নেলে ঢোকার একমাত্র দরজা"},hi:1},
  {l:{en:"Kernel",bn:"কার্নেল"},r:{en:"Memory, processes, drivers — full control",bn:"মেমোরি, প্রসেস, ড্রাইভার — পূর্ণ নিয়ন্ত্রণ"}},
  {l:{en:"Hardware",bn:"হার্ডওয়্যার"},r:{en:"CPU, RAM, disk, network card",bn:"CPU, RAM, ডিস্ক, নেটওয়ার্ক কার্ড"}}],
  cap:{en:"Each layer down holds more power; privilege escalation is the attempt to cross the system-call boundary into kernel or admin control.",bn:"নিচের প্রতিটি স্তরে ক্ষমতা বেশি; প্রিভিলেজ এস্কেলেশন হলো সিস্টেম-কল সীমা পেরিয়ে কার্নেল বা অ্যাডমিন নিয়ন্ত্রণ নেওয়ার চেষ্টা।"}},
 cmd:"# Linux: who am I and what runs?\nwhoami; id\nps aux | head\n# Windows PowerShell equivalents\nwhoami /priv\nGet-Process | Select-Object -First 10",
 terms:["Kernel","Process","PID","System call","Stack","Heap","Root","SYSTEM"],
 lab:{en:"On Kali run <code>ps aux</code> and find three processes owned by root. On Windows run <code>whoami /priv</code> as normal user and as administrator and compare the privileges.",bn:"Kali-তে <code>ps aux</code> চালিয়ে root-এর মালিকানাধীন তিনটি প্রসেস খুঁজুন। Windows-এ সাধারণ ব্যবহারকারী ও অ্যাডমিন হিসেবে <code>whoami /priv</code> চালিয়ে তুলনা করুন।"},
 quiz:[
  {q:{en:"Why should a web server not run as root?",bn:"ওয়েব সার্ভার root হিসেবে চালানো উচিত নয় কেন?"},a:{en:"If it is compromised, the attacker immediately gets full control of the machine.",bn:"সার্ভারটি হ্যাক হলে আক্রমণকারী সঙ্গে সঙ্গে পুরো মেশিনের নিয়ন্ত্রণ পেয়ে যায়।"}},
  {q:{en:"What is a system call?",bn:"সিস্টেম কল কী?"},a:{en:"A request from a user-space program to the kernel, such as opening a file.",bn:"ইউজার-স্পেস প্রোগ্রাম থেকে কার্নেলের কাছে একটি অনুরোধ, যেমন ফাইল খোলা।"}}
 ]
},
{
 n:5,
 title:{en:"Linux command line and permissions",bn:"লিনাক্স কমান্ড লাইন ও পারমিশন"},
 goal:{en:"Move around Linux confidently and read file permissions the way an attacker or defender does.",bn:"আত্মবিশ্বাসের সঙ্গে লিনাক্সে চলাফেরা করুন এবং আক্রমণকারী বা ডিফেন্ডারের মতো ফাইল পারমিশন পড়ুন।"},
 pts:[
  {en:"Everything is a file, and the tree starts at <code>/</code>. Key places: <code>/etc</code> (config), <code>/var/log</code> (logs), <code>/home</code>, <code>/tmp</code>.",bn:"সবকিছুই ফাইল, এবং ট্রি শুরু হয় <code>/</code> থেকে। গুরুত্বপূর্ণ জায়গা: <code>/etc</code> (কনফিগ), <code>/var/log</code> (লগ), <code>/home</code>, <code>/tmp</code>।"},
  {en:"<b>Permissions</b> <code>rwx</code> for owner, group and others. <code>-rwxr-x---</code> = 750.",bn:"<b>পারমিশন</b> <code>rwx</code> — মালিক, গ্রুপ ও অন্যদের জন্য। <code>-rwxr-x---</code> = 750।"},
  {en:"<b>SUID</b> files run with the owner's rights. A SUID root binary that can spawn a shell is a privilege-escalation gift.",bn:"<b>SUID</b> ফাইল মালিকের অধিকার নিয়ে চলে। শেল খুলতে পারে এমন SUID root বাইনারি প্রিভিলেজ এস্কেলেশনের সুযোগ।"},
  {en:"<b>sudo</b> lets permitted users run commands as root; <code>sudo -l</code> shows what you may run.",bn:"<b>sudo</b> অনুমোদিত ব্যবহারকারীকে root হিসেবে কমান্ড চালাতে দেয়; <code>sudo -l</code> দেখায় আপনি কী চালাতে পারেন।"},
  {en:"Pipes (<code>|</code>) chain small tools: <code>grep</code>, <code>awk</code>, <code>sort</code>, <code>uniq</code> turn logs into answers.",bn:"পাইপ (<code>|</code>) ছোট টুলগুলো জুড়ে দেয়: <code>grep</code>, <code>awk</code>, <code>sort</code>, <code>uniq</code> দিয়ে লগ থেকে উত্তর বের হয়।"}
 ],
 dia:{t:"flow",bw:130,gap:70,nodes:[{en:"type: -",bn:"ধরন: -"},{en:"owner: rwx",bn:"মালিক: rwx"},{en:"group: r-x",bn:"গ্রুপ: r-x"},{en:"others: ---",bn:"অন্যরা: ---",hi:1}],
  edges:[{en:"file",bn:"ফাইল"},{en:"7",bn:"৭"},{en:"5",bn:"৫"}],
  cap:{en:"Reading -rwxr-x--- left to right: a regular file, owner can read/write/run (7), group can read/run (5), everyone else nothing (0) — mode 750.",bn:"-rwxr-x--- বাম থেকে ডানে: সাধারণ ফাইল, মালিক পড়া/লেখা/চালানো (৭), গ্রুপ পড়া/চালানো (৫), বাকিরা কিছুই না (০) — মোড ৭৫০।"}},
 cmd:"pwd; ls -la /etc | head\ncat /etc/passwd | cut -d: -f1      # list users\nchmod 750 script.sh; ls -l script.sh\nsudo -l                              # what can I run as root?\nfind / -perm -4000 -type f 2>/dev/null  # SUID files\ngrep \"Failed password\" /var/log/auth.log | awk '{print $(NF-3)}' | sort | uniq -c | sort -nr",
 terms:["chmod","chown","SUID","sudo","/etc/passwd","/etc/shadow","grep","pipe"],
 lab:{en:"Create user <code>alice</code>, make a file only she can read, then try to read it as yourself. Find every SUID binary on Metasploitable and look up two of them on GTFOBins.",bn:"<code>alice</code> নামে ইউজার তৈরি করুন, এমন একটি ফাইল বানান যা শুধু সে পড়তে পারে, তারপর নিজে পড়ার চেষ্টা করুন। Metasploitable-এ সব SUID বাইনারি খুঁজে দুটি GTFOBins-এ দেখুন।"},
 quiz:[
  {q:{en:"What does chmod 600 secret.txt do?",bn:"chmod 600 secret.txt কী করে?"},a:{en:"Owner can read and write; group and others have no access.",bn:"মালিক পড়তে ও লিখতে পারবে; গ্রুপ ও অন্যদের কোনো অ্যাক্সেস নেই।"}},
  {q:{en:"Where are Linux password hashes stored?",bn:"লিনাক্সে পাসওয়ার্ড হ্যাশ কোথায় থাকে?"},a:{en:"/etc/shadow, readable only by root.",bn:"/etc/shadow-এ, যা শুধু root পড়তে পারে।"}}
 ]
},
{
 n:6,
 title:{en:"Networking I: the OSI and TCP/IP models",bn:"নেটওয়ার্কিং ১: OSI ও TCP/IP মডেল"},
 goal:{en:"Place every protocol and attack on the right layer so you can reason about where to defend.",bn:"প্রতিটি প্রোটোকল ও আক্রমণকে সঠিক স্তরে বসাতে শিখুন, যাতে বুঝতে পারেন কোথায় প্রতিরক্ষা দরকার।"},
 pts:[
  {en:"The <b>OSI model</b> has 7 layers; the practical <b>TCP/IP model</b> has 4 (Link, Internet, Transport, Application).",bn:"<b>OSI মডেলে</b> ৭টি স্তর; ব্যবহারিক <b>TCP/IP মডেলে</b> ৪টি (লিংক, ইন্টারনেট, ট্রান্সপোর্ট, অ্যাপ্লিকেশন)।"},
  {en:"<b>Encapsulation</b>: data gets a header at each layer — segment (TCP), packet (IP), frame (Ethernet).",bn:"<b>এনক্যাপসুলেশন</b>: প্রতিটি স্তরে ডেটার সঙ্গে হেডার যুক্ত হয় — সেগমেন্ট (TCP), প্যাকেট (IP), ফ্রেম (Ethernet)।"},
  {en:"<b>Addresses per layer</b>: MAC at layer 2, IP at layer 3, port at layer 4.",bn:"<b>স্তরভিত্তিক ঠিকানা</b>: লেয়ার ২-এ MAC, লেয়ার ৩-এ IP, লেয়ার ৪-এ পোর্ট।"},
  {en:"<b>Devices</b>: switch (L2), router (L3), firewall (L3–L4, next-gen up to L7).",bn:"<b>ডিভাইস</b>: সুইচ (L2), রাউটার (L3), ফায়ারওয়াল (L3–L4, নেক্সট-জেন L7 পর্যন্ত)।"}
 ],
 dia:{t:"stack",items:[
  {l:{en:"7 Application",bn:"৭ অ্যাপ্লিকেশন"},r:{en:"HTTP, DNS, SMTP — SQL injection, phishing",bn:"HTTP, DNS, SMTP — SQL ইনজেকশন, ফিশিং"},hi:1},
  {l:{en:"6 Presentation",bn:"৬ প্রেজেন্টেশন"},r:{en:"TLS, encoding — weak ciphers",bn:"TLS, এনকোডিং — দুর্বল সাইফার"}},
  {l:{en:"5 Session",bn:"৫ সেশন"},r:{en:"Sessions — session hijacking",bn:"সেশন — সেশন হাইজ্যাকিং"}},
  {l:{en:"4 Transport",bn:"৪ ট্রান্সপোর্ট"},r:{en:"TCP, UDP, ports — SYN flood, port scan",bn:"TCP, UDP, পোর্ট — SYN ফ্লাড, পোর্ট স্ক্যান"}},
  {l:{en:"3 Network",bn:"৩ নেটওয়ার্ক"},r:{en:"IP, ICMP, routers — IP spoofing",bn:"IP, ICMP, রাউটার — IP স্পুফিং"}},
  {l:{en:"2 Data link",bn:"২ ডেটা লিংক"},r:{en:"Ethernet, MAC, switches — ARP spoofing",bn:"Ethernet, MAC, সুইচ — ARP স্পুফিং"}},
  {l:{en:"1 Physical",bn:"১ ফিজিক্যাল"},r:{en:"Cables, radio — wiretapping, jamming",bn:"ক্যাবল, রেডিও — ওয়্যারট্যাপিং, জ্যামিং"}}],
  cap:{en:"Most modern attacks land on layer 7, which is why a network firewall alone cannot stop them.",bn:"আধুনিক বেশিরভাগ আক্রমণ লেয়ার ৭-এ হয়, তাই শুধু নেটওয়ার্ক ফায়ারওয়াল দিয়ে এগুলো থামানো যায় না।"}},
 cmd:"ip route              # your default gateway (layer 3)\nip neigh              # ARP table: IP -> MAC (layer 2)\nss -tulpn             # listening ports (layer 4)\ntraceroute 8.8.8.8    # hops between you and a server",
 terms:["OSI","TCP/IP","MAC","Encapsulation","Frame","Packet","Segment","ARP"],
 lab:{en:"Run <code>ip neigh</code> and <code>ss -tulpn</code> on Kali. For each listening port, write which layer-7 protocol it probably serves.",bn:"Kali-তে <code>ip neigh</code> ও <code>ss -tulpn</code> চালান। প্রতিটি খোলা পোর্টের জন্য লিখুন সেটি সম্ভবত কোন লেয়ার-৭ প্রোটোকল চালায়।"},
 quiz:[
  {q:{en:"ARP spoofing happens on which layer?",bn:"ARP স্পুফিং কোন স্তরে হয়?"},a:{en:"Layer 2, data link — it poisons IP-to-MAC mappings on the local network.",bn:"লেয়ার ২, ডেটা লিংক — এটি লোকাল নেটওয়ার্কে IP-থেকে-MAC ম্যাপিং বিষাক্ত করে।"}},
  {q:{en:"Which address does a router use to forward traffic?",bn:"রাউটার কোন ঠিকানা দেখে ট্রাফিক পাঠায়?"},a:{en:"The destination IP address (layer 3).",bn:"গন্তব্য IP ঠিকানা (লেয়ার ৩)।"}}
 ]
},
{
 n:7,
 title:{en:"Networking II: IP, ports, DNS and TCP",bn:"নেটওয়ার্কিং ২: IP, পোর্ট, DNS ও TCP"},
 goal:{en:"Read IP ranges, know the common ports by heart, and understand the TCP three-way handshake.",bn:"IP রেঞ্জ পড়তে পারা, সাধারণ পোর্টগুলো মুখস্থ রাখা এবং TCP থ্রি-ওয়ে হ্যান্ডশেক বোঝা।"},
 pts:[
  {en:"<b>IPv4 and CIDR</b>: 192.168.1.0/24 = 256 addresses. Private ranges: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16.",bn:"<b>IPv4 ও CIDR</b>: 192.168.1.0/24 = ২৫৬টি ঠিকানা। প্রাইভেট রেঞ্জ: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16।"},
  {en:"<b>Ports to know</b>: 21 FTP, 22 SSH, 23 Telnet, 25 SMTP, 53 DNS, 80 HTTP, 443 HTTPS, 445 SMB, 3306 MySQL, 3389 RDP.",bn:"<b>জানা দরকার এমন পোর্ট</b>: 21 FTP, 22 SSH, 23 Telnet, 25 SMTP, 53 DNS, 80 HTTP, 443 HTTPS, 445 SMB, 3306 MySQL, 3389 RDP।"},
  {en:"<b>TCP</b> is reliable and connection-based; <b>UDP</b> is fast and connectionless (DNS, VoIP, streaming).",bn:"<b>TCP</b> নির্ভরযোগ্য ও কানেকশন-ভিত্তিক; <b>UDP</b> দ্রুত ও কানেকশনবিহীন (DNS, VoIP, স্ট্রিমিং)।"},
  {en:"<b>DNS</b> turns names into IPs. Attacks: DNS spoofing, cache poisoning, tunnelling data out through DNS queries.",bn:"<b>DNS</b> নামকে IP-তে রূপান্তর করে। আক্রমণ: DNS স্পুফিং, ক্যাশ পয়জনিং, DNS কোয়েরির মাধ্যমে ডেটা পাচার।"},
  {en:"A SYN flood sends many SYNs and never finishes the handshake, filling the server's queue.",bn:"SYN ফ্লাড অনেক SYN পাঠায় কিন্তু হ্যান্ডশেক শেষ করে না, ফলে সার্ভারের কিউ ভরে যায়।"}
 ],
 dia:{t:"seq",actors:[{en:"Client",bn:"ক্লায়েন্ট"},{en:"Server :443",bn:"সার্ভার :443"}],col:280,msgs:[
  {f:0,t:1,l:{en:"1. SYN (seq=x)",bn:"১. SYN (seq=x)"}},
  {f:1,t:0,l:{en:"2. SYN-ACK (seq=y, ack=x+1)",bn:"২. SYN-ACK (seq=y, ack=x+1)"}},
  {f:0,t:1,l:{en:"3. ACK (ack=y+1)",bn:"৩. ACK (ack=y+1)"}},
  {f:0,t:1,l:{en:"Data flows",bn:"ডেটা আদান-প্রদান"},hi:1}],
  cap:{en:"The three-way handshake opens every TCP connection; scanners and SYN floods both abuse the first two steps.",bn:"থ্রি-ওয়ে হ্যান্ডশেক দিয়ে প্রতিটি TCP কানেকশন শুরু হয়; স্ক্যানার ও SYN ফ্লাড দুটোই প্রথম দুই ধাপের অপব্যবহার করে।"}},
 cmd:"nslookup example.com\ndig example.com A +short\ndig example.com MX\n# Which process uses which port?\nsudo ss -tnp\n# Subnet maths\nipcalc 192.168.56.0/24",
 terms:["CIDR","Subnet","Port","TCP","UDP","DNS","Three-way handshake","NAT"],
 lab:{en:"Use <code>dig</code> to find the A, MX and NS records of a domain you own or a public one. Calculate how many hosts fit in /26 and /20.",bn:"<code>dig</code> দিয়ে আপনার নিজের বা কোনো পাবলিক ডোমেইনের A, MX ও NS রেকর্ড বের করুন। /26 ও /20-এ কতটি হোস্ট ধরে তা হিসাব করুন।"},
 quiz:[
  {q:{en:"How many usable hosts are in a /24?",bn:"/24-এ কতটি ব্যবহারযোগ্য হোস্ট থাকে?"},a:{en:"254 (256 minus network and broadcast addresses).",bn:"২৫৪টি (২৫৬ থেকে নেটওয়ার্ক ও ব্রডকাস্ট ঠিকানা বাদ)।"}},
  {q:{en:"Port 3389 open to the internet — what is the risk?",bn:"পোর্ট 3389 ইন্টারনেটে খোলা — ঝুঁকি কী?"},a:{en:"RDP is exposed to brute force and RDP exploits; it is a top ransomware entry point.",bn:"RDP ব্রুট ফোর্স ও এক্সপ্লয়েটের সামনে খোলা; এটি র‍্যানসমওয়্যারের প্রধান প্রবেশপথগুলোর একটি।"}}
 ]
},
{
 n:8,
 title:{en:"Windows security basics",bn:"উইন্ডোজ সিকিউরিটির মৌলিক বিষয়"},
 goal:{en:"Know how Windows handles accounts, privileges and logs, since most companies run on it.",bn:"উইন্ডোজ কীভাবে অ্যাকাউন্ট, প্রিভিলেজ ও লগ সামলায় তা জানুন, কারণ বেশিরভাগ প্রতিষ্ঠান এটিতেই চলে।"},
 pts:[
  {en:"<b>Accounts</b>: local users, domain users (Active Directory), and built-in SYSTEM. Admins get a filtered token until UAC elevates them.",bn:"<b>অ্যাকাউন্ট</b>: লোকাল ইউজার, ডোমেইন ইউজার (Active Directory) এবং বিল্ট-ইন SYSTEM। UAC এলিভেট না করা পর্যন্ত অ্যাডমিনও সীমিত টোকেন পায়।"},
  {en:"<b>LSASS</b> holds credentials in memory; dumping it is a favourite attacker move. Credential Guard and LSA protection defend it.",bn:"<b>LSASS</b> মেমোরিতে ক্রেডেনশিয়াল রাখে; এটি ডাম্প করা আক্রমণকারীর প্রিয় কৌশল। Credential Guard ও LSA protection এটিকে রক্ষা করে।"},
  {en:"<b>Event logs</b>: 4624 logon success, 4625 logon failure, 4688 new process, 4720 user created, 1102 log cleared.",bn:"<b>ইভেন্ট লগ</b>: 4624 সফল লগইন, 4625 ব্যর্থ লগইন, 4688 নতুন প্রসেস, 4720 ইউজার তৈরি, 1102 লগ মুছে ফেলা।"},
  {en:"<b>Active Directory</b> centralises users and policies; Kerberos issues tickets so passwords are not sent on every login.",bn:"<b>Active Directory</b> ইউজার ও পলিসি কেন্দ্রীয়ভাবে রাখে; Kerberos টিকিট দেয়, ফলে প্রতি লগইনে পাসওয়ার্ড পাঠাতে হয় না।"},
  {en:"Harden with Defender, BitLocker, automatic updates, no local admin for daily work, and Sysmon for richer logs.",bn:"Defender, BitLocker, অটো আপডেট, দৈনন্দিন কাজে লোকাল অ্যাডমিন না রাখা এবং বিস্তারিত লগের জন্য Sysmon দিয়ে সুরক্ষিত করুন।"}
 ],
 dia:{t:"flow",nodes:[{en:"User logs in",bn:"ইউজার লগইন"},{en:"LSASS checks",bn:"LSASS যাচাই",hi:1},{en:"Access token",bn:"অ্যাক্সেস টোকেন"},{en:"Process runs",bn:"প্রসেস চলে"}],
  edges:[{en:"password",bn:"পাসওয়ার্ড"},{en:"SID + groups",bn:"SID + গ্রুপ"},{en:"inherits token",bn:"টোকেন পায়"}],
  cap:{en:"Every process carries the token created at logon; stealing credentials from LSASS lets an attacker mint new tokens as someone else.",bn:"প্রতিটি প্রসেস লগইনে তৈরি টোকেন বহন করে; LSASS থেকে ক্রেডেনশিয়াল চুরি করলে আক্রমণকারী অন্যের নামে নতুন টোকেন বানাতে পারে।"}},
 cmd:"# PowerShell (run as administrator)\nGet-LocalUser\nGet-LocalGroupMember Administrators\nGet-MpComputerStatus | Select AMServiceEnabled,RealTimeProtectionEnabled\n# Last 10 failed logons\nGet-WinEvent -FilterHashtable @{LogName='Security';Id=4625} -MaxEvents 10",
 terms:["UAC","LSASS","SID","Token","Active Directory","Kerberos","Event ID 4625","Sysmon"],
 lab:{en:"Fail three logins on purpose in a Windows VM, then find the 4625 events in Event Viewer. Note the account name, logon type and source.",bn:"Windows ভিএম-এ ইচ্ছাকৃতভাবে তিনবার ভুল লগইন করুন, তারপর Event Viewer-এ 4625 ইভেন্টগুলো খুঁজুন। অ্যাকাউন্টের নাম, লগইন টাইপ ও উৎস লিখুন।"},
 quiz:[
  {q:{en:"Which event ID shows the security log was cleared?",bn:"কোন ইভেন্ট আইডি দেখায় যে সিকিউরিটি লগ মুছে ফেলা হয়েছে?"},a:{en:"1102 — a strong sign an attacker is covering tracks.",bn:"1102 — আক্রমণকারী চিহ্ন মুছছে এমন শক্ত ইঙ্গিত।"}},
  {q:{en:"Why is daily use of an admin account risky?",bn:"প্রতিদিন অ্যাডমিন অ্যাকাউন্ট ব্যবহার ঝুঁকিপূর্ণ কেন?"},a:{en:"Any malware you run inherits admin rights.",bn:"আপনি যে ম্যালওয়্যার চালাবেন সেটিও অ্যাডমিন অধিকার পেয়ে যাবে।"}}
 ]
},
{
 n:9,
 title:{en:"Cryptography essentials",bn:"ক্রিপ্টোগ্রাফির মূল বিষয়"},
 goal:{en:"Tell symmetric encryption, asymmetric encryption and hashing apart, and know which to use when.",bn:"সিমেট্রিক এনক্রিপশন, অ্যাসিমেট্রিক এনক্রিপশন ও হ্যাশিং আলাদা করে চিনুন এবং কোনটি কখন ব্যবহার করবেন জানুন।"},
 pts:[
  {en:"<b>Symmetric</b> (AES): one shared key, very fast. Problem: how do you share the key safely?",bn:"<b>সিমেট্রিক</b> (AES): একটি শেয়ার করা কী, খুব দ্রুত। সমস্যা: কী-টি নিরাপদে কীভাবে শেয়ার করবেন?"},
  {en:"<b>Asymmetric</b> (RSA, elliptic curve): public key encrypts, private key decrypts. Slower; used to exchange keys and sign.",bn:"<b>অ্যাসিমেট্রিক</b> (RSA, ইলিপটিক কার্ভ): পাবলিক কী এনক্রিপ্ট করে, প্রাইভেট কী ডিক্রিপ্ট করে। ধীর; কী বিনিময় ও সাইন করতে ব্যবহৃত।"},
  {en:"<b>Hashing</b> (SHA-256): one-way fingerprint. Same input, same hash; you cannot reverse it. Used for integrity and password storage.",bn:"<b>হ্যাশিং</b> (SHA-256): একমুখী ফিঙ্গারপ্রিন্ট। একই ইনপুটে একই হ্যাশ; উল্টানো যায় না। অখণ্ডতা যাচাই ও পাসওয়ার্ড সংরক্ষণে ব্যবহৃত।"},
  {en:"<b>Passwords</b> need slow, salted hashes: bcrypt, scrypt or Argon2 — never MD5 or plain SHA-1.",bn:"<b>পাসওয়ার্ডের জন্য</b> ধীর ও সল্টযুক্ত হ্যাশ দরকার: bcrypt, scrypt বা Argon2 — কখনো MD5 বা সাধারণ SHA-1 নয়।"},
  {en:"<b>Encoding is not encryption.</b> Base64 hides nothing.",bn:"<b>এনকোডিং মানে এনক্রিপশন নয়।</b> Base64 কিছুই গোপন রাখে না।"}
 ],
 dia:{t:"flow",nodes:[{en:"Plaintext",bn:"প্লেইনটেক্সট"},{en:"Encrypt",bn:"এনক্রিপ্ট"},{en:"Ciphertext",bn:"সাইফারটেক্সট",hi:1},{en:"Decrypt",bn:"ডিক্রিপ্ট"},{en:"Plaintext",bn:"প্লেইনটেক্সট"}],
  edges:[{en:"input",bn:"ইনপুট"},{en:"key A",bn:"কী A"},{en:"key A or B",bn:"কী A বা B"},{en:"output",bn:"আউটপুট"}],bw:130,gap:90,
  cap:{en:"Symmetric uses the same key on both sides; asymmetric uses the public key to encrypt and the private key to decrypt. Hashing has no decrypt step at all.",bn:"সিমেট্রিকে দুই পাশে একই কী; অ্যাসিমেট্রিকে পাবলিক কী দিয়ে এনক্রিপ্ট ও প্রাইভেট কী দিয়ে ডিক্রিপ্ট। হ্যাশিংয়ে ডিক্রিপ্টের ধাপই নেই।"}},
 cmd:"echo -n \"hello\" | sha256sum\necho -n \"hello\" | base64          # encoding, not encryption\n# Symmetric AES\nopenssl enc -aes-256-cbc -pbkdf2 -in note.txt -out note.enc\nopenssl enc -d -aes-256-cbc -pbkdf2 -in note.enc\n# Asymmetric key pair\nopenssl genpkey -algorithm RSA -out priv.pem -pkeyopt rsa_keygen_bits:3072\nopenssl pkey -in priv.pem -pubout -out pub.pem",
 terms:["AES","RSA","ECC","SHA-256","Salt","bcrypt","Argon2","Digital signature"],
 lab:{en:"Hash a file with <code>sha256sum</code>, change one character, and hash again. Encrypt and decrypt a note with AES using OpenSSL.",bn:"<code>sha256sum</code> দিয়ে একটি ফাইল হ্যাশ করুন, একটি অক্ষর বদলে আবার হ্যাশ করুন। OpenSSL দিয়ে AES-এ একটি নোট এনক্রিপ্ট ও ডিক্রিপ্ট করুন।"},
 quiz:[
  {q:{en:"Why add a salt to a password hash?",bn:"পাসওয়ার্ড হ্যাশে সল্ট যোগ করা হয় কেন?"},a:{en:"So identical passwords get different hashes and precomputed rainbow tables stop working.",bn:"যাতে একই পাসওয়ার্ডের হ্যাশ আলাদা হয় এবং আগে থেকে তৈরি রেইনবো টেবিল কাজ না করে।"}},
  {q:{en:"To sign a document, which key do you use?",bn:"ডকুমেন্ট সাইন করতে কোন কী ব্যবহার করবেন?"},a:{en:"Your private key; anyone verifies it with your public key.",bn:"আপনার প্রাইভেট কী; যে কেউ আপনার পাবলিক কী দিয়ে যাচাই করতে পারে।"}}
 ]
},
{
 n:10,
 title:{en:"PKI, certificates and TLS",bn:"PKI, সার্টিফিকেট ও TLS"},
 goal:{en:"Understand how HTTPS proves a site's identity and builds an encrypted channel.",bn:"HTTPS কীভাবে সাইটের পরিচয় প্রমাণ করে এবং এনক্রিপ্টেড চ্যানেল তৈরি করে — তা বুঝুন।"},
 pts:[
  {en:"A <b>certificate</b> binds a domain to a public key and is signed by a <b>Certificate Authority</b> your browser already trusts.",bn:"<b>সার্টিফিকেট</b> একটি ডোমেইনকে একটি পাবলিক কী-র সঙ্গে যুক্ত করে এবং ব্রাউজারের বিশ্বস্ত <b>সার্টিফিকেট অথরিটি</b> সেটি সাইন করে।"},
  {en:"<b>Chain of trust</b>: root CA → intermediate CA → site certificate.",bn:"<b>চেইন অব ট্রাস্ট</b>: রুট CA → ইন্টারমিডিয়েট CA → সাইটের সার্টিফিকেট।"},
  {en:"<b>TLS 1.3</b> uses ephemeral key exchange (forward secrecy) so a stolen key cannot decrypt old traffic.",bn:"<b>TLS 1.3</b> ক্ষণস্থায়ী কী বিনিময় (ফরোয়ার্ড সিক্রেসি) ব্যবহার করে, তাই চুরি হওয়া কী দিয়ে পুরনো ট্রাফিক ডিক্রিপ্ট করা যায় না।"},
  {en:"The padlock means the channel is encrypted, <b>not</b> that the site is honest. Phishing sites have valid certificates too.",bn:"তালা চিহ্ন মানে চ্যানেলটি এনক্রিপ্টেড, সাইটটি সৎ <b>নয়</b>। ফিশিং সাইটেরও বৈধ সার্টিফিকেট থাকে।"},
  {en:"Common mistakes: expired certificates, TLS 1.0/1.1 still enabled, missing HSTS header.",bn:"সাধারণ ভুল: মেয়াদোত্তীর্ণ সার্টিফিকেট, TLS 1.0/1.1 চালু থাকা, HSTS হেডার না থাকা।"}
 ],
 dia:{t:"seq",actors:[{en:"Browser",bn:"ব্রাউজার"},{en:"Web server",bn:"ওয়েব সার্ভার"}],col:280,msgs:[
  {f:0,t:1,l:{en:"ClientHello + key share",bn:"ClientHello + কী শেয়ার"}},
  {f:1,t:0,l:{en:"ServerHello + key share",bn:"ServerHello + কী শেয়ার"}},
  {f:1,t:0,l:{en:"Certificate + signature",bn:"সার্টিফিকেট + সিগনেচার"},hi:1},
  {f:0,t:1,l:{en:"Finished (keys agreed)",bn:"Finished (কী নির্ধারিত)"}},
  {f:0,t:1,l:{en:"Encrypted HTTP",bn:"এনক্রিপ্টেড HTTP"}}],
  cap:{en:"In TLS 1.3 both sides agree on a session key in one round trip; the browser checks the certificate chain before trusting the server.",bn:"TLS 1.3-এ এক রাউন্ড ট্রিপেই দুই পক্ষ সেশন কী ঠিক করে; সার্ভারকে বিশ্বাস করার আগে ব্রাউজার সার্টিফিকেট চেইন যাচাই করে।"}},
 cmd:"# Inspect a site's certificate\nopenssl s_client -connect example.com:443 -servername example.com </dev/null 2>/dev/null | openssl x509 -noout -subject -issuer -dates\n# Check supported TLS versions and ciphers\nnmap --script ssl-enum-ciphers -p 443 example.com",
 terms:["CA","X.509","Chain of trust","TLS 1.3","Forward secrecy","HSTS","Let's Encrypt"],
 lab:{en:"Open a site's certificate in your browser. Write down the issuer, the expiry date and the chain. Then run the OpenSSL command and compare.",bn:"ব্রাউজারে একটি সাইটের সার্টিফিকেট খুলুন। ইস্যুয়ার, মেয়াদ শেষের তারিখ ও চেইন লিখুন। তারপর OpenSSL কমান্ড চালিয়ে তুলনা করুন।"},
 quiz:[
  {q:{en:"Does HTTPS guarantee a site is safe?",bn:"HTTPS কি সাইট নিরাপদ হওয়ার নিশ্চয়তা দেয়?"},a:{en:"No. It guarantees encryption and that you reached the named domain, not that the domain is trustworthy.",bn:"না। এটি শুধু এনক্রিপশন এবং আপনি নির্দিষ্ট ডোমেইনে পৌঁছেছেন তা নিশ্চিত করে, ডোমেইনটি বিশ্বস্ত কিনা তা নয়।"}},
  {q:{en:"What does forward secrecy protect?",bn:"ফরোয়ার্ড সিক্রেসি কী রক্ষা করে?"},a:{en:"Past sessions, even if the server's long-term private key is stolen later.",bn:"পুরনো সেশনগুলো, পরে সার্ভারের দীর্ঘমেয়াদি প্রাইভেট কী চুরি হলেও।"}}
 ]
}
);
