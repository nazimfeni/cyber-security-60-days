// Days 51–60 · Advanced track: operations, specialisations, capstone
window.DAYS = window.DAYS || [];
window.DAYS.push(
{
 n:51,
 title:{en:"C2 frameworks and red team operations",bn:"C2 ফ্রেমওয়ার্ক ও রেড টিম অপারেশন"},
 goal:{en:"Understand how authorised red teams run a full campaign and how blue teams detect command and control.",bn:"অনুমোদিত রেড টিম কীভাবে পূর্ণ ক্যাম্পেইন চালায় এবং ব্লু টিম কীভাবে কমান্ড ও কন্ট্রোল শনাক্ত করে তা বুঝুন।"},
 pts:[
  {en:"A <b>red team</b> emulates a real adversary end to end against a consenting organisation, with a signed rules-of-engagement (Day 2).",bn:"একটি <b>রেড টিম</b> সম্মতিপ্রাপ্ত প্রতিষ্ঠানের বিরুদ্ধে একজন আসল প্রতিপক্ষকে পুরোপুরি অনুকরণ করে, স্বাক্ষরিত রুলস-অব-এনগেজমেন্ট সহ (দিন ২)।"},
  {en:"<b>C2 (command and control)</b>: an implant beacons out to a server for instructions (recall Day 15's beaconing).",bn:"<b>C2 (কমান্ড ও কন্ট্রোল)</b>: একটি ইমপ্ল্যান্ট নির্দেশের জন্য সার্ভারে বিকন পাঠায় (দিন ১৫-এর বিকনিং মনে করুন)।"},
  {en:"<b>Frameworks</b>: Cobalt Strike (commercial), and open-source Sliver, Mythic, Havoc — used in licensed engagements and training.",bn:"<b>ফ্রেমওয়ার্ক</b>: Cobalt Strike (বাণিজ্যিক), এবং ওপেন-সোর্স Sliver, Mythic, Havoc — লাইসেন্সপ্রাপ্ত এনগেজমেন্ট ও প্রশিক্ষণে ব্যবহৃত।"},
  {en:"<b>Blue-team detection</b>: beacon timing/jitter, unusual JA3/TLS fingerprints, DNS tunnelling, rare parent-child process trees, and egress to new domains.",bn:"<b>ব্লু-টিম শনাক্তকরণ</b>: বিকন টাইমিং/জিটার, অস্বাভাবিক JA3/TLS ফিঙ্গারপ্রিন্ট, DNS টানেলিং, বিরল প্যারেন্ট-চাইল্ড প্রসেস ট্রি এবং নতুন ডোমেইনে egress।"},
  {en:"<b>The goal is defence</b>: a red team's report tells the blue team exactly which detections were missing.",bn:"<b>লক্ষ্য প্রতিরক্ষা</b>: রেড টিমের রিপোর্ট ব্লু টিমকে ঠিক কোন শনাক্তকরণ অনুপস্থিত ছিল তা বলে দেয়।"}
 ],
 dia:{t:"seq",actors:[{en:"Implant (victim)",bn:"ইমপ্ল্যান্ট (ভিকটিম)"},{en:"C2 server",bn:"C2 সার্ভার"}],col:280,msgs:[
  {f:0,t:1,l:{en:"Beacon: any tasks?",bn:"বিকন: কোনো কাজ আছে?"}},
  {f:1,t:0,l:{en:"Task: run command",bn:"কাজ: কমান্ড চালাও"},hi:1},
  {f:0,t:1,l:{en:"Result",bn:"ফলাফল"}},
  {f:0,t:1,l:{en:"Sleep, jitter, repeat",bn:"ঘুম, জিটার, পুনরাবৃত্তি"}}],
  cap:{en:"C2 is a polling loop; its regularity is also its weakness — defenders catch the rhythm, the destination, and the process that makes the calls.",bn:"C2 একটি পোলিং লুপ; এর নিয়মিততাই দুর্বলতা — ডিফেন্ডাররা ছন্দ, গন্তব্য ও কলকারী প্রসেস ধরে ফেলে।"}},
 cmd:"# Lab / authorised engagement only. Study detection in your range.\n# Open-source C2 for training: Sliver\nsliver > generate --mtls 192.168.56.1 --save implant\n# Blue-team hunting ideas\n# Zeek/Suricata: beacon detection, JA3 hashes, long connections\n# Sysmon 3 (network) to rare destinations; 1 with office app spawning powershell\nzeek -r capture.pcap; cat conn.log | zeek-cut id.resp_h duration | sort | uniq -c",
 terms:["Red team","Rules of engagement","C2","Beacon","Jitter","Sliver","JA3","Egress detection"],
 lab:{en:"In your isolated lab, deploy an open-source C2 (Sliver) with a beacon. Capture its traffic and build two detections: one on beacon regularity and one on the process tree. Write them up as a red-team finding with the blue-team fix.",bn:"নিজের বিচ্ছিন্ন ল্যাবে একটি বিকনসহ ওপেন-সোর্স C2 (Sliver) ডিপ্লয় করুন। এর ট্রাফিক ক্যাপচার করে দুটি শনাক্তকরণ বানান: একটি বিকন নিয়মিততায়, একটি প্রসেস ট্রিতে। ব্লু-টিম সমাধানসহ রেড-টিম ফাইন্ডিং হিসেবে লিখুন।"},
 quiz:[
  {q:{en:"What makes beaconing detectable?",bn:"বিকনিং কীসে শনাক্তযোগ্য হয়?"},a:{en:"Its regular timing and repeated connections to the same destination, even when encrypted.",bn:"এর নিয়মিত টাইমিং ও একই গন্তব্যে বারবার সংযোগ, এনক্রিপ্টেড হলেও।"}},
  {q:{en:"What must exist before any red team operation?",bn:"যেকোনো রেড টিম অপারেশনের আগে কী থাকতে হবে?"},a:{en:"Written authorisation and agreed rules of engagement.",bn:"লিখিত অনুমতি ও সম্মত রুলস অব এনগেজমেন্ট।"}}
 ]
},
{
 n:52,
 title:{en:"Detection engineering and purple teaming",bn:"ডিটেকশন ইঞ্জিনিয়ারিং ও পার্পল টিমিং"},
 goal:{en:"Write, test and tune detections, and run a purple-team exercise that measures coverage.",bn:"শনাক্তকরণ লিখুন, পরীক্ষা করুন ও টিউন করুন এবং কভারেজ মাপে এমন একটি পার্পল-টিম অনুশীলন চালান।"},
 pts:[
  {en:"<b>Detection engineering</b> treats detections as code: write, test, version, and tune them like software.",bn:"<b>ডিটেকশন ইঞ্জিনিয়ারিং</b> শনাক্তকরণকে কোড হিসেবে দেখে: সফটওয়্যারের মতো লিখুন, পরীক্ষা করুন, ভার্সন করুন ও টিউন করুন।"},
  {en:"<b>Sigma</b> is a vendor-neutral detection language that converts to Splunk, Sentinel, Elastic and others.",bn:"<b>Sigma</b> একটি ভেন্ডর-নিরপেক্ষ শনাক্তকরণ ভাষা, যা Splunk, Sentinel, Elastic ইত্যাদিতে রূপান্তরিত হয়।"},
  {en:"<b>Map to ATT&CK</b> (Day 12): track which techniques you can detect and where the gaps are.",bn:"<b>ATT&CK-এ ম্যাপ করুন</b> (দিন ১২): কোন কৌশল শনাক্ত করতে পারেন এবং ফাঁক কোথায় তা ট্র্যাক করুন।"},
  {en:"<b>Purple teaming</b>: red and blue work together — the red team runs a technique, the blue team confirms it fires an alert, and both fix what is missing.",bn:"<b>পার্পল টিমিং</b>: রেড ও ব্লু একসঙ্গে কাজ করে — রেড একটি কৌশল চালায়, ব্লু নিশ্চিত করে অ্যালার্ট এসেছে, এবং দুই পক্ষ অনুপস্থিত জিনিস ঠিক করে।"},
  {en:"<b>Atomic Red Team</b> and Caldera safely emulate techniques so you can test detections repeatably.",bn:"<b>Atomic Red Team</b> ও Caldera নিরাপদে কৌশল অনুকরণ করে, যাতে আপনি শনাক্তকরণ বারবার পরীক্ষা করতে পারেন।"}
 ],
 dia:{t:"cycle",items:[{en:"Pick ATT&CK technique",bn:"ATT&CK কৌশল বাছাই"},{en:"Emulate (Atomic)",bn:"অনুকরণ (Atomic)"},{en:"Did it alert?",bn:"অ্যালার্ট এসেছে?",hi:1},{en:"Write/tune detection",bn:"শনাক্তকরণ লেখা/টিউন"},{en:"Measure coverage",bn:"কভারেজ মাপা"}],center:{en:"Purple loop",bn:"পার্পল লুপ"},
  cap:{en:"Each loop converts one attacker technique into a tested, tuned detection, steadily turning ATT&CK coverage from guesswork into measured fact.",bn:"প্রতিটি লুপ একটি আক্রমণ কৌশলকে পরীক্ষিত, টিউন করা শনাক্তকরণে রূপ দেয়, ক্রমে ATT&CK কভারেজকে অনুমান থেকে মাপা তথ্যে পরিণত করে।"}},
 cmd:"# A Sigma rule (detects suspicious PowerShell download)\ntitle: PowerShell Download Cradle\nlogsource: { product: windows, category: process_creation }\ndetection:\n  sel:\n    Image|endswith: '\\powershell.exe'\n    CommandLine|contains: ['DownloadString','IEX','Invoke-WebRequest']\n  condition: sel\nlevel: high\n# Convert and emulate\nsigma convert -t splunk rule.yml\nInvoke-AtomicTest T1059.001   # Atomic Red Team (lab)",
 terms:["Detection engineering","Sigma","ATT&CK","Purple team","Atomic Red Team","Caldera","Coverage","Tuning"],
 lab:{en:"Pick one ATT&CK technique (e.g. T1059.001). Emulate it with Atomic Red Team in your lab, check whether your SIEM alerts, then write or tune a Sigma rule until it fires without flooding on normal activity.",bn:"একটি ATT&CK কৌশল বাছুন (যেমন T1059.001)। ল্যাবে Atomic Red Team দিয়ে অনুকরণ করুন, SIEM অ্যালার্ট দেয় কিনা দেখুন, তারপর এমন একটি Sigma রুল লিখুন বা টিউন করুন যা স্বাভাবিক কাজে বন্যা না করে অ্যালার্ট দেয়।"},
 quiz:[
  {q:{en:"Why map detections to MITRE ATT&CK?",bn:"শনাক্তকরণ MITRE ATT&CK-এ ম্যাপ করেন কেন?"},a:{en:"It shows coverage and gaps in a shared language, so you know which attacker techniques you can and cannot see.",bn:"এটি সাধারণ ভাষায় কভারেজ ও ফাঁক দেখায়, তাই কোন কৌশল দেখতে পান আর কোনটি পান না তা জানা যায়।"}},
  {q:{en:"What is the point of purple teaming over separate red and blue?",bn:"আলাদা রেড ও ব্লু-র চেয়ে পার্পল টিমিংয়ের লাভ কী?"},a:{en:"Immediate feedback: detections are validated and improved during the exercise, not months later.",bn:"তাৎক্ষণিক ফিডব্যাক: শনাক্তকরণ অনুশীলনের সময়েই যাচাই ও উন্নত হয়, মাস পরে নয়।"}}
 ]
},
{
 n:53,
 title:{en:"Cyber threat intelligence",bn:"সাইবার থ্রেট ইন্টেলিজেন্স"},
 goal:{en:"Turn raw indicators into intelligence that guides detection, response and decisions.",bn:"কাঁচা ইন্ডিকেটরকে এমন ইন্টেলিজেন্সে রূপ দিন যা শনাক্তকরণ, প্রতিক্রিয়া ও সিদ্ধান্তে পথ দেখায়।"},
 pts:[
  {en:"<b>Three levels</b>: strategic (risk for leadership), operational (campaigns, actor intent), tactical (IOCs and TTPs for defenders).",bn:"<b>তিন স্তর</b>: কৌশলগত (নেতৃত্বের জন্য ঝুঁকি), অপারেশনাল (ক্যাম্পেইন, অ্যাক্টরের উদ্দেশ্য), ট্যাকটিক্যাল (ডিফেন্ডারদের জন্য IOC ও TTP)।"},
  {en:"<b>Pyramid of Pain</b>: blocking hashes barely annoys an attacker; forcing them to change their TTPs hurts most.",bn:"<b>পিরামিড অব পেইন</b>: হ্যাশ ব্লক করলে আক্রমণকারী সামান্য বিরক্ত হয়; তাদের TTP বদলাতে বাধ্য করাই সবচেয়ে কষ্টদায়ক।"},
  {en:"<b>Sharing</b>: STIX/TAXII formats, MISP platform, ISACs, and vendor/government feeds (in Bangladesh, BGD e-GOV CIRT advisories).",bn:"<b>শেয়ারিং</b>: STIX/TAXII ফরম্যাট, MISP প্ল্যাটফর্ম, ISAC এবং ভেন্ডর/সরকারি ফিড (বাংলাদেশে BGD e-GOV CIRT অ্যাডভাইজরি)।"},
  {en:"<b>Attribution is hard</b> and often uncertain — be careful claiming who did it; focus on actionable defence.",bn:"<b>অ্যাট্রিবিউশন কঠিন</b> ও প্রায়ই অনিশ্চিত — কে করেছে দাবি করায় সতর্ক থাকুন; কার্যকর প্রতিরক্ষায় মনোযোগ দিন।"},
  {en:"Good CTI answers \"so what?\": it changes a detection, a patch priority, or a business decision.",bn:"ভালো CTI \"তাতে কী?\"-এর উত্তর দেয়: এটি একটি শনাক্তকরণ, প্যাচ অগ্রাধিকার বা ব্যবসায়িক সিদ্ধান্ত বদলায়।"}
 ],
 dia:{t:"stack",items:[
  {l:{en:"TTPs",bn:"TTP"},r:{en:"Hardest to change — most pain",bn:"বদলানো কঠিনতম — সর্বোচ্চ কষ্ট"},hi:1},
  {l:{en:"Tools",bn:"টুল"},r:{en:"Attacker must rebuild",bn:"আক্রমণকারীকে নতুন বানাতে হয়"}},
  {l:{en:"Network / host artifacts",bn:"নেটওয়ার্ক / হোস্ট আর্টিফ্যাক্ট"},r:{en:"Some effort to change",bn:"বদলাতে কিছু পরিশ্রম"}},
  {l:{en:"Domains",bn:"ডোমেইন"},r:{en:"Easy to re-register",bn:"সহজে পুনঃনিবন্ধন"}},
  {l:{en:"IP addresses",bn:"IP ঠিকানা"},r:{en:"Trivial to change",bn:"বদলানো তুচ্ছ"}},
  {l:{en:"Hashes",bn:"হ্যাশ"},r:{en:"Changing one byte defeats it",bn:"এক বাইট বদলালেই শেষ"}}],
  cap:{en:"The Pyramid of Pain: detections higher up cost the attacker far more, so invest in detecting behaviour (TTPs), not just swapping indicators.",bn:"পিরামিড অব পেইন: উপরের দিকের শনাক্তকরণ আক্রমণকারীর অনেক বেশি খরচ করায়, তাই শুধু ইন্ডিকেটর বদল নয়, আচরণ (TTP) শনাক্তে বিনিয়োগ করুন।"}},
 cmd:"# Work with threat intel (lab)\n# Run a MISP instance (docker) and import a feed, then export IOCs to your SIEM\n# Query a hash/domain reputation\n# (use your org's licensed feeds; VirusTotal search for known samples)\n# Structure a report: Summary, Actor/Campaign, TTPs (ATT&CK IDs), IOCs, Recommendations",
 terms:["CTI","Strategic/Operational/Tactical","IOC","TTP","Pyramid of Pain","STIX/TAXII","MISP","Attribution"],
 lab:{en:"Read one public APT report (e.g. a CISA or vendor advisory). Produce a one-page intel summary: actor, campaign, five ATT&CK TTPs, a short IOC list, and three concrete defensive actions mapped to the Pyramid of Pain.",bn:"একটি পাবলিক APT রিপোর্ট পড়ুন (যেমন CISA বা ভেন্ডর অ্যাডভাইজরি)। এক পাতার ইন্টেল সারসংক্ষেপ বানান: অ্যাক্টর, ক্যাম্পেইন, পাঁচটি ATT&CK TTP, সংক্ষিপ্ত IOC তালিকা এবং পিরামিড অব পেইনে ম্যাপ করা তিনটি সুনির্দিষ্ট প্রতিরক্ষা পদক্ষেপ।"},
 quiz:[
  {q:{en:"Why is blocking a file hash low value?",bn:"ফাইল হ্যাশ ব্লক করা কম মূল্যের কেন?"},a:{en:"The attacker changes one byte to get a new hash; it is at the bottom of the Pyramid of Pain.",bn:"আক্রমণকারী এক বাইট বদলে নতুন হ্যাশ পায়; এটি পিরামিড অব পেইনের একদম নিচে।"}},
  {q:{en:"What distinguishes intelligence from raw data?",bn:"কাঁচা ডেটা থেকে ইন্টেলিজেন্সের পার্থক্য কী?"},a:{en:"Analysis and context that make it actionable — it changes a decision or a defence.",bn:"বিশ্লেষণ ও প্রেক্ষাপট যা একে কার্যকর করে — এটি একটি সিদ্ধান্ত বা প্রতিরক্ষা বদলায়।"}}
 ]
},
{
 n:54,
 title:{en:"Wireless network security",bn:"ওয়্যারলেস নেটওয়ার্ক সিকিউরিটি"},
 goal:{en:"Assess Wi-Fi security, understand WPA2/WPA3 weaknesses, and secure a wireless network.",bn:"Wi-Fi নিরাপত্তা যাচাই করুন, WPA2/WPA3 দুর্বলতা বুঝুন এবং একটি ওয়্যারলেস নেটওয়ার্ক সুরক্ষিত করুন।"},
 pts:[
  {en:"<b>Standards</b>: WEP (broken), WPA2 (common, PSK and Enterprise), WPA3 (current, stronger handshake).",bn:"<b>স্ট্যান্ডার্ড</b>: WEP (ভাঙা), WPA2 (প্রচলিত, PSK ও Enterprise), WPA3 (বর্তমান, শক্তিশালী হ্যান্ডশেক)।"},
  {en:"<b>WPA2-PSK attack</b>: capture the 4-way handshake (or a PMKID), then crack the passphrase offline — strong passphrases resist this.",bn:"<b>WPA2-PSK আক্রমণ</b>: ৪-ওয়ে হ্যান্ডশেক (বা PMKID) ক্যাপচার করে অফলাইনে পাসফ্রেজ ক্র্যাক — শক্তিশালী পাসফ্রেজ এটি প্রতিরোধ করে।"},
  {en:"<b>Evil twin / rogue AP</b>: a fake access point captures credentials or relays traffic; common in public places.",bn:"<b>ইভিল টুইন / রোগ AP</b>: একটি ভুয়া অ্যাক্সেস পয়েন্ট ক্রেডেনশিয়াল ধরে বা ট্রাফিক রিলে করে; পাবলিক জায়গায় সাধারণ।"},
  {en:"<b>WPA3</b> uses SAE (Dragonfly) to resist offline cracking, though some implementation flaws (Dragonblood) appeared.",bn:"<b>WPA3</b> অফলাইন ক্র্যাকিং প্রতিরোধে SAE (Dragonfly) ব্যবহার করে, যদিও কিছু বাস্তবায়ন ত্রুটি (Dragonblood) দেখা গেছে।"},
  {en:"<b>Defence</b>: WPA3 or WPA2 with a long passphrase, WPA2/3-Enterprise (802.1X) for business, guest isolation, and watch for rogue APs.",bn:"<b>প্রতিরক্ষা</b>: WPA3 বা লম্বা পাসফ্রেজসহ WPA2, ব্যবসার জন্য WPA2/3-Enterprise (802.1X), গেস্ট আইসোলেশন এবং রোগ AP পর্যবেক্ষণ।"}
 ],
 dia:{t:"seq",actors:[{en:"Client",bn:"ক্লায়েন্ট"},{en:"Access point",bn:"অ্যাক্সেস পয়েন্ট"},{en:"Attacker (sniffing)",bn:"আক্রমণকারী (স্নিফিং)"}],col:210,msgs:[
  {f:0,t:1,l:{en:"4-way handshake",bn:"৪-ওয়ে হ্যান্ডশেক"}},
  {f:2,t:2,l:{en:"Capture handshake",bn:"হ্যান্ডশেক ধরা"},hi:1},
  {f:2,t:2,l:{en:"Crack PSK offline",bn:"PSK অফলাইন ক্র্যাক"},hi:1}],
  cap:{en:"WPA2-PSK security reduces to passphrase strength once the handshake is captured; WPA3's SAE removes the offline-cracking shortcut.",bn:"হ্যান্ডশেক ধরা পড়লে WPA2-PSK নিরাপত্তা পাসফ্রেজের শক্তিতে নেমে আসে; WPA3-র SAE অফলাইন-ক্র্যাকিংয়ের শর্টকাট সরিয়ে দেয়।"}},
 cmd:"# Lab: only against your own access point. Needs a monitor-mode adapter.\nsudo airmon-ng start wlan0\nsudo airodump-ng wlan0mon                 # find your BSSID + channel\nsudo airodump-ng -c 6 --bssid <BSSID> -w cap wlan0mon\nsudo aireplay-ng --deauth 3 -a <BSSID> wlan0mon   # force a reconnect (your net)\naircrack-ng -w /usr/share/wordlists/rockyou.txt cap-01.cap",
 terms:["WEP/WPA2/WPA3","4-way handshake","PMKID","Evil twin","802.1X","SAE","Monitor mode","Deauth"],
 lab:{en:"On your own Wi-Fi, set a weak then a strong passphrase. Capture the handshake and try to crack both with aircrack-ng. Document how long each resists, and write a secure config (WPA3 or long WPA2 + guest isolation).",bn:"নিজের Wi-Fi-তে আগে দুর্বল, পরে শক্তিশালী পাসফ্রেজ দিন। হ্যান্ডশেক ধরে aircrack-ng দিয়ে দুটোই ক্র্যাকের চেষ্টা করুন। প্রতিটি কতক্ষণ টেকে নথিভুক্ত করুন এবং একটি নিরাপদ কনফিগ লিখুন (WPA3 বা লম্বা WPA2 + গেস্ট আইসোলেশন)।"},
 quiz:[
  {q:{en:"After capturing a WPA2 handshake, what determines success?",bn:"WPA2 হ্যান্ডশেক ধরার পর সাফল্য কীসে নির্ভর করে?"},a:{en:"The passphrase strength — a long, random passphrase cannot be cracked in practice.",bn:"পাসফ্রেজের শক্তি — একটি লম্বা, র‍্যান্ডম পাসফ্রেজ বাস্তবে ক্র্যাক করা যায় না।"}},
  {q:{en:"What is an evil twin attack?",bn:"ইভিল টুইন আক্রমণ কী?"},a:{en:"A rogue access point impersonating a legitimate network to capture traffic or credentials.",bn:"একটি বৈধ নেটওয়ার্কের ছদ্মবেশে রোগ অ্যাক্সেস পয়েন্ট, যা ট্রাফিক বা ক্রেডেনশিয়াল ধরে।"}}
 ]
},
{
 n:55,
 title:{en:"OT, ICS and SCADA security",bn:"OT, ICS ও SCADA সিকিউরিটি"},
 goal:{en:"Understand why industrial control systems need a different security approach from IT.",bn:"কেন শিল্প নিয়ন্ত্রণ ব্যবস্থার IT থেকে ভিন্ন নিরাপত্তা দৃষ্টিভঙ্গি দরকার তা বুঝুন।"},
 pts:[
  {en:"<b>OT (operational technology)</b> runs physical processes: power, water, gas, factories. ICS/SCADA are its control systems.",bn:"<b>OT (অপারেশনাল টেকনোলজি)</b> ভৌত প্রক্রিয়া চালায়: বিদ্যুৎ, পানি, গ্যাস, কারখানা। ICS/SCADA এর নিয়ন্ত্রণ ব্যবস্থা।"},
  {en:"<b>Priorities flip</b>: in OT, safety and availability come first; a patch that risks downtime may be refused.",bn:"<b>অগ্রাধিকার উল্টে যায়</b>: OT-তে নিরাপত্তা ও প্রাপ্যতা আগে; ডাউনটাইমের ঝুঁকি থাকা প্যাচ প্রত্যাখ্যাত হতে পারে।"},
  {en:"<b>Fragile, long-lived devices</b>: PLCs may run for decades with insecure protocols (Modbus, DNP3) that have no authentication.",bn:"<b>ভঙ্গুর, দীর্ঘজীবী ডিভাইস</b>: PLC কয়েক দশক চলতে পারে, অথেনটিকেশনবিহীন অনিরাপদ প্রোটোকল (Modbus, DNP3) সহ।"},
  {en:"<b>Real incidents</b>: Stuxnet (centrifuges), Ukraine grid attacks, and water-treatment intrusions show physical consequences.",bn:"<b>আসল ঘটনা</b>: Stuxnet (সেন্ট্রিফিউজ), ইউক্রেন গ্রিড আক্রমণ এবং পানি-শোধন অনুপ্রবেশ ভৌত পরিণতি দেখায়।"},
  {en:"<b>Defence</b>: the Purdue model for segmentation, strict IT/OT boundaries, passive monitoring, and change control — not aggressive scanning.",bn:"<b>প্রতিরক্ষা</b>: সেগমেন্টেশনে পার্ডু মডেল, কঠোর IT/OT সীমানা, প্যাসিভ মনিটরিং ও চেঞ্জ কন্ট্রোল — আক্রমণাত্মক স্ক্যানিং নয়।"}
 ],
 dia:{t:"stack",items:[
  {l:{en:"L5 Enterprise IT",bn:"L5 এন্টারপ্রাইজ IT"},r:{en:"Email, ERP, internet",bn:"ইমেইল, ERP, ইন্টারনেট"}},
  {l:{en:"L3.5 IT/OT DMZ",bn:"L3.5 IT/OT DMZ"},r:{en:"The guarded boundary",bn:"পাহারাদার সীমানা"},hi:1},
  {l:{en:"L3 Operations",bn:"L3 অপারেশনস"},r:{en:"Historians, scheduling",bn:"হিস্টোরিয়ান, শিডিউলিং"}},
  {l:{en:"L2 Supervisory (SCADA/HMI)",bn:"L2 সুপারভাইজরি (SCADA/HMI)"},r:{en:"Operator screens",bn:"অপারেটর স্ক্রিন"}},
  {l:{en:"L1 Control (PLC)",bn:"L1 কন্ট্রোল (PLC)"},r:{en:"Logic controllers",bn:"লজিক কন্ট্রোলার"}},
  {l:{en:"L0 Physical process",bn:"L0 ভৌত প্রক্রিয়া"},r:{en:"Sensors, actuators, valves",bn:"সেন্সর, অ্যাকচুয়েটর, ভালভ"}}],
  cap:{en:"The Purdue model: the IT/OT DMZ (L3.5) is the key control, keeping enterprise threats away from the controllers that move physical equipment.",bn:"পার্ডু মডেল: IT/OT DMZ (L3.5) মূল নিয়ন্ত্রণ, যা ভৌত যন্ত্র চালানো কন্ট্রোলার থেকে এন্টারপ্রাইজ হুমকি দূরে রাখে।"}},
 cmd:"# OT testing is passive and careful. Study protocols in a lab, never on live plant.\n# ICS lab options: Conpot honeypot, GRFICS simulated plant, PLC trainers\n# Identify (read-only) with ICS-aware tooling\nnmap --script modbus-discover -p 502 <lab-plc-ip>   # lab/simulator only\n# Prefer passive discovery (span port + Zeek/ICS parsers) in real OT",
 terms:["OT","ICS","SCADA","PLC","Modbus","Purdue model","IT/OT DMZ","Safety"],
 lab:{en:"Set up the Conpot ICS honeypot or GRFICS simulator. Observe Modbus traffic in Wireshark and explain why the protocol is trivial to spoof. Write three segmentation rules based on the Purdue model.",bn:"Conpot ICS হানিপট বা GRFICS সিমুলেটর চালু করুন। Wireshark-এ Modbus ট্রাফিক দেখুন এবং প্রোটোকলটি কেন সহজে স্পুফ করা যায় ব্যাখ্যা করুন। পার্ডু মডেলের ভিত্তিতে তিনটি সেগমেন্টেশন নিয়ম লিখুন।"},
 quiz:[
  {q:{en:"Why can't you patch OT systems like IT systems?",bn:"OT সিস্টেম IT-র মতো প্যাচ করা যায় না কেন?"},a:{en:"Availability and safety come first; downtime or an untested patch can halt a physical process or endanger people.",bn:"প্রাপ্যতা ও নিরাপত্তা আগে; ডাউনটাইম বা অপরীক্ষিত প্যাচ ভৌত প্রক্রিয়া থামাতে বা মানুষকে বিপদে ফেলতে পারে।"}},
  {q:{en:"Why avoid active Nmap scans on live OT?",bn:"চালু OT-তে অ্যাকটিভ Nmap স্ক্যান কেন এড়াবেন?"},a:{en:"Fragile controllers can crash from unexpected traffic, causing real-world outages.",bn:"ভঙ্গুর কন্ট্রোলার অপ্রত্যাশিত ট্রাফিকে ক্র্যাশ করে বাস্তব বিভ্রাট ঘটাতে পারে।"}}
 ]
},
{
 n:56,
 title:{en:"IoT and firmware security",bn:"IoT ও ফার্মওয়্যার সিকিউরিটি"},
 goal:{en:"Analyse an IoT device's firmware and understand its common weaknesses.",bn:"একটি IoT ডিভাইসের ফার্মওয়্যার বিশ্লেষণ করুন এবং এর সাধারণ দুর্বলতা বুঝুন।"},
 pts:[
  {en:"<b>IoT devices</b> (cameras, routers, smart plugs) are small Linux computers, often with weak defaults and rare updates.",bn:"<b>IoT ডিভাইস</b> (ক্যামেরা, রাউটার, স্মার্ট প্লাগ) ছোট Linux কম্পিউটার, প্রায়ই দুর্বল ডিফল্ট ও বিরল আপডেট সহ।"},
  {en:"<b>Common flaws</b>: default/hardcoded credentials, exposed Telnet/UART, unsigned firmware updates, plaintext protocols, secrets in firmware.",bn:"<b>সাধারণ ত্রুটি</b>: ডিফল্ট/হার্ডকোড করা ক্রেডেনশিয়াল, উন্মুক্ত Telnet/UART, অস্বাক্ষরিত ফার্মওয়্যার আপডেট, প্লেইনটেক্সট প্রোটোকল, ফার্মওয়্যারে সিক্রেট।"},
  {en:"<b>Firmware analysis</b>: extract the filesystem (binwalk), then hunt for keys, backdoors and vulnerable binaries.",bn:"<b>ফার্মওয়্যার বিশ্লেষণ</b>: ফাইলসিস্টেম বের করুন (binwalk), তারপর কী, ব্যাকডোর ও দুর্বল বাইনারি খুঁজুন।"},
  {en:"<b>Hardware</b>: UART and JTAG ports often give a root shell; chip-off and SPI flash dumping expose firmware directly.",bn:"<b>হার্ডওয়্যার</b>: UART ও JTAG পোর্ট প্রায়ই root শেল দেয়; chip-off ও SPI ফ্ল্যাশ ডাম্প সরাসরি ফার্মওয়্যার প্রকাশ করে।"},
  {en:"<b>Mirai</b> showed the scale risk: default-credential IoT devices formed a massive botnet. Defence: unique credentials, signed updates, network isolation.",bn:"<b>Mirai</b> মাত্রার ঝুঁকি দেখিয়েছে: ডিফল্ট-ক্রেডেনশিয়াল IoT ডিভাইস বিশাল বটনেট গড়েছিল। প্রতিরক্ষা: অনন্য ক্রেডেনশিয়াল, স্বাক্ষরিত আপডেট, নেটওয়ার্ক আইসোলেশন।"}
 ],
 dia:{t:"flow",nodes:[{en:"Firmware image",bn:"ফার্মওয়্যার ইমেজ"},{en:"binwalk extract",bn:"binwalk এক্সট্র্যাক্ট"},{en:"Mount filesystem",bn:"ফাইলসিস্টেম মাউন্ট"},{en:"Find secrets/bugs",bn:"সিক্রেট/বাগ খোঁজা",hi:1},{en:"Emulate (QEMU)",bn:"এমুলেট (QEMU)"}],
  edges:[{en:"download/dump",bn:"ডাউনলোড/ডাম্প"},{en:"carve",bn:"কার্ভ"},{en:"grep",bn:"grep"},{en:"test",bn:"পরীক্ষা"}],bw:140,gap:72,
  cap:{en:"Most IoT findings come from unpacking the firmware and grepping the filesystem; you can often emulate the device with QEMU to test without hardware.",bn:"বেশিরভাগ IoT ফলাফল ফার্মওয়্যার আনপ্যাক করে ফাইলসিস্টেম grep করে আসে; হার্ডওয়্যার ছাড়াই পরীক্ষায় প্রায়ই QEMU দিয়ে ডিভাইস এমুলেট করা যায়।"}},
 cmd:"# Lab: analyse firmware you own or a public sample (e.g. from a vendor site)\nbinwalk -e firmware.bin                  # extract the filesystem\ngrep -rniE \"password|admin|BEGIN .* PRIVATE KEY|telnet\" _firmware.bin.extracted/ | head\n# Look for the shadow file and startup scripts\nfind _firmware.bin.extracted -name shadow -o -name '*.conf'\n# Emulate for dynamic testing\nfirmadyne / firmae  # automated firmware emulation frameworks",
 terms:["Firmware","binwalk","UART","JTAG","SPI flash","Default credentials","Signed updates","Mirai"],
 lab:{en:"Download a router firmware image from a vendor's site. Extract it with binwalk, mount the filesystem, and find any hardcoded credentials, keys, or a /etc/shadow with crackable hashes. Write up what a secure design would change.",bn:"একটি ভেন্ডরের সাইট থেকে রাউটার ফার্মওয়্যার ইমেজ নামান। binwalk দিয়ে এক্সট্র্যাক্ট করে ফাইলসিস্টেম মাউন্ট করুন এবং কোনো হার্ডকোড ক্রেডেনশিয়াল, কী বা ক্র্যাকযোগ্য হ্যাশসহ /etc/shadow খুঁজুন। একটি নিরাপদ ডিজাইন কী বদলাত লিখুন।"},
 quiz:[
  {q:{en:"Why are unsigned firmware updates dangerous?",bn:"অস্বাক্ষরিত ফার্মওয়্যার আপডেট কেন বিপজ্জনক?"},a:{en:"An attacker can push malicious firmware that the device will install and trust.",bn:"আক্রমণকারী ক্ষতিকর ফার্মওয়্যার পাঠাতে পারে, যা ডিভাইস ইনস্টল করে বিশ্বাস করবে।"}},
  {q:{en:"What made the Mirai botnet possible?",bn:"Mirai বটনেট কী কারণে সম্ভব হয়েছিল?"},a:{en:"IoT devices exposed to the internet with default/hardcoded credentials.",bn:"ইন্টারনেটে উন্মুক্ত IoT ডিভাইস, ডিফল্ট/হার্ডকোড করা ক্রেডেনশিয়াল সহ।"}}
 ]
},
{
 n:57,
 title:{en:"AI and LLM security",bn:"AI ও LLM সিকিউরিটি"},
 goal:{en:"Secure applications built on large language models against the OWASP LLM Top 10 risks.",bn:"OWASP LLM Top 10 ঝুঁকির বিরুদ্ধে বড় ল্যাঙ্গুয়েজ মডেলের উপর নির্মিত অ্যাপ্লিকেশন সুরক্ষিত করুন।"},
 pts:[
  {en:"<b>Prompt injection</b>: untrusted text (a web page, a document, an email) carries instructions the model follows — the defining LLM risk.",bn:"<b>প্রম্পট ইনজেকশন</b>: অবিশ্বস্ত টেক্সট (ওয়েব পেজ, ডকুমেন্ট, ইমেইল) এমন নির্দেশ বহন করে যা মডেল অনুসরণ করে — LLM-এর সংজ্ঞায়ক ঝুঁকি।"},
  {en:"<b>Indirect injection</b> is worse: the payload hides in data the app feeds the model, not in the user's own prompt.",bn:"<b>পরোক্ষ ইনজেকশন</b> আরও খারাপ: পেলোড ইউজারের নিজের প্রম্পটে নয়, অ্যাপ মডেলকে যে ডেটা দেয় তাতে লুকিয়ে থাকে।"},
  {en:"<b>Other risks</b>: sensitive data leakage, insecure output handling (model output used in SQL/HTML/shell), excessive agency (tools that act), supply-chain and training-data poisoning.",bn:"<b>অন্যান্য ঝুঁকি</b>: সংবেদনশীল ডেটা ফাঁস, অনিরাপদ আউটপুট হ্যান্ডলিং (মডেল আউটপুট SQL/HTML/shell-এ ব্যবহার), অতিরিক্ত এজেন্সি (কাজ করা টুল), সাপ্লাই-চেইন ও ট্রেনিং-ডেটা পয়জনিং।"},
  {en:"<b>Core principle</b>: treat model output as untrusted user input. Never put it straight into a query, a page, or a command (Days 20–21).",bn:"<b>মূল নীতি</b>: মডেল আউটপুটকে অবিশ্বস্ত ইউজার ইনপুট হিসেবে ধরুন। কখনো সরাসরি কোয়েরি, পেজ বা কমান্ডে বসাবেন না (দিন ২০–২১)।"},
  {en:"<b>Defences</b>: least privilege for tools, human approval for risky actions, input/output filtering, isolation of untrusted content, and strong system prompts (which help but are not a boundary).",bn:"<b>প্রতিরক্ষা</b>: টুলে লিস্ট প্রিভিলেজ, ঝুঁকিপূর্ণ কাজে মানবিক অনুমোদন, ইনপুট/আউটপুট ফিল্টারিং, অবিশ্বস্ত কনটেন্ট আইসোলেশন এবং শক্তিশালী সিস্টেম প্রম্পট (যা সাহায্য করে, কিন্তু সীমানা নয়)।"}
 ],
 dia:{t:"seq",actors:[{en:"Web page (attacker)",bn:"ওয়েব পেজ (আক্রমণকারী)"},{en:"LLM app + tools",bn:"LLM অ্যাপ + টুল"},{en:"Private data / API",bn:"ব্যক্তিগত ডেটা / API"}],col:220,msgs:[
  {f:0,t:1,l:{en:"Hidden: 'email all files'",bn:"লুকানো: 'সব ফাইল ইমেইল করো'"}},
  {f:1,t:1,l:{en:"Model follows instruction",bn:"মডেল নির্দেশ মানে"},hi:1},
  {f:1,t:2,l:{en:"Tool call exfiltrates data",bn:"টুল কল ডেটা পাচার"},hi:1}],
  cap:{en:"Indirect prompt injection: instructions hidden in fetched content hijack the model's tools; least-privilege tools and human approval are what actually contain it.",bn:"পরোক্ষ প্রম্পট ইনজেকশন: আনা কনটেন্টে লুকানো নির্দেশ মডেলের টুল দখল করে; লিস্ট-প্রিভিলেজ টুল ও মানবিক অনুমোদনই এটি সত্যিকারে সীমিত করে।"}},
 cmd:"# Practise safely against intentionally vulnerable apps\n# Gandalf (Lakera), and the OWASP LLM Top 10 project\n# Design checklist for an LLM feature:\n# - Does the model's output flow into SQL/HTML/shell? -> escape/parameterise it\n# - Can a tool take an irreversible action? -> require human approval\n# - Is untrusted content (web, docs) in the context? -> isolate + label it\n# - Least-privilege API scopes for every tool the agent can call",
 terms:["Prompt injection","Indirect injection","Insecure output handling","Excessive agency","Data leakage","OWASP LLM Top 10","Guardrails","Least privilege"],
 lab:{en:"Try the Gandalf prompt-injection challenge to feel the attack. Then take a simple LLM app design (a chatbot with a database tool) and write its threat model: list three LLM Top 10 risks and the concrete control for each.",bn:"আক্রমণটি অনুভব করতে Gandalf প্রম্পট-ইনজেকশন চ্যালেঞ্জ চেষ্টা করুন। তারপর একটি সরল LLM অ্যাপ ডিজাইন (ডাটাবেস টুলসহ চ্যাটবট) নিয়ে এর থ্রেট মডেল লিখুন: তিনটি LLM Top 10 ঝুঁকি ও প্রতিটির সুনির্দিষ্ট কন্ট্রোল তালিকা করুন।"},
 quiz:[
  {q:{en:"Why can't a clever system prompt fully stop prompt injection?",bn:"একটি চতুর সিস্টেম প্রম্পট কেন প্রম্পট ইনজেকশন পুরোপুরি থামাতে পারে না?"},a:{en:"The model cannot reliably tell trusted instructions from untrusted content in the same context; you must limit what tools can do instead.",bn:"মডেল একই প্রেক্ষাপটে বিশ্বস্ত নির্দেশ ও অবিশ্বস্ত কনটেন্ট নির্ভরযোগ্যভাবে আলাদা করতে পারে না; তাই টুল কী করতে পারে তা সীমিত করতে হয়।"}},
  {q:{en:"Why treat LLM output as untrusted?",bn:"LLM আউটপুটকে অবিশ্বস্ত হিসেবে ধরবেন কেন?"},a:{en:"It can be steered by injected content; using it directly in SQL, HTML or shell re-creates injection bugs.",bn:"এটি ইনজেক্ট করা কনটেন্ট দিয়ে চালিত হতে পারে; সরাসরি SQL, HTML বা shell-এ ব্যবহার করলে ইনজেকশন বাগ ফিরে আসে।"}}
 ]
},
{
 n:58,
 title:{en:"Advanced DFIR and threat hunting at scale",bn:"অ্যাডভান্সড DFIR ও বড় পরিসরে থ্রেট হান্টিং"},
 goal:{en:"Hunt for intrusions across many hosts and respond to incidents in cloud and enterprise scale.",bn:"বহু হোস্টজুড়ে অনুপ্রবেশ খুঁজুন এবং ক্লাউড ও এন্টারপ্রাইজ পরিসরে ঘটনায় সাড়া দিন।"},
 pts:[
  {en:"Builds on Days 25–27. At scale you cannot image every disk; you collect targeted artifacts from thousands of endpoints.",bn:"দিন ২৫–২৭-এর উপর ভিত্তি করে। বড় পরিসরে প্রতিটি ডিস্ক ইমেজ করা যায় না; হাজারো এন্ডপয়েন্ট থেকে নির্দিষ্ট আর্টিফ্যাক্ট সংগ্রহ করতে হয়।"},
  {en:"<b>Hypothesis-driven hunting</b>: start from a TTP (\"attackers use scheduled tasks for persistence\") and search your telemetry for it.",bn:"<b>হাইপোথিসিস-চালিত হান্টিং</b>: একটি TTP থেকে শুরু করুন (\"আক্রমণকারীরা স্থায়িত্বে শিডিউলড টাস্ক ব্যবহার করে\") এবং টেলিমেট্রিতে খুঁজুন।"},
  {en:"<b>Tools at scale</b>: EDR, Velociraptor for fleet-wide collection and hunts, osquery, and the ELK/Splunk stack.",bn:"<b>বড় পরিসরের টুল</b>: EDR, ফ্লিট-জুড়ে সংগ্রহ ও হান্টে Velociraptor, osquery এবং ELK/Splunk স্ট্যাক।"},
  {en:"<b>Cloud IR</b>: pivot on CloudTrail/audit logs, snapshot disks via API, and preserve evidence with provider tooling.",bn:"<b>ক্লাউড IR</b>: CloudTrail/অডিট লগে পিভট, API দিয়ে ডিস্ক স্ন্যাপশট এবং প্রোভাইডার টুলে প্রমাণ সংরক্ষণ।"},
  {en:"<b>Output</b>: a scoped incident timeline, root cause, full IOC set, and detections so the same intrusion is caught next time.",bn:"<b>ফলাফল</b>: পরিধি-নির্দিষ্ট ইনসিডেন্ট টাইমলাইন, মূল কারণ, পূর্ণ IOC সেট এবং শনাক্তকরণ, যাতে একই অনুপ্রবেশ পরেরবার ধরা পড়ে।"}
 ],
 dia:{t:"cycle",items:[{en:"Hypothesis (a TTP)",bn:"হাইপোথিসিস (একটি TTP)"},{en:"Query telemetry",bn:"টেলিমেট্রি কোয়েরি"},{en:"Find leads",bn:"সূত্র খোঁজা",hi:1},{en:"Investigate hosts",bn:"হোস্ট তদন্ত"},{en:"New detection",bn:"নতুন শনাক্তকরণ"}],center:{en:"Threat hunting",bn:"থ্রেট হান্টিং"},
  cap:{en:"Hunting is proactive: you assume a breach, search for its traces across the fleet, and every confirmed or disproven hypothesis becomes a lasting detection.",bn:"হান্টিং সক্রিয়: লঙ্ঘন ধরে নিয়ে ফ্লিটজুড়ে এর চিহ্ন খোঁজা হয়, এবং প্রতিটি নিশ্চিত বা খারিজ হওয়া হাইপোথিসিস স্থায়ী শনাক্তকরণে পরিণত হয়।"}},
 cmd:"# Fleet-wide hunting with Velociraptor (lab)\n# Example VQL idea: find scheduled tasks created recently across endpoints\n# osquery across hosts\nosqueryi \"SELECT name, path, author FROM scheduled_tasks;\"\n# Splunk: rare parent-child processes (possible living-off-the-land)\nindex=sysmon EventCode=1\n| stats count by ParentImage, Image\n| where count < 5",
 terms:["Threat hunting","Hypothesis-driven","Velociraptor","osquery","EDR","Cloud IR","Root cause","Timeline"],
 lab:{en:"Deploy Velociraptor in your lab with two agents. Form a hunting hypothesis (e.g. new autoruns or scheduled tasks), run a fleet-wide hunt, and write a mini incident report: timeline, root cause, IOCs, and a new detection.",bn:"ল্যাবে দুটি এজেন্টসহ Velociraptor ডিপ্লয় করুন। একটি হান্টিং হাইপোথিসিস গড়ুন (যেমন নতুন autoruns বা শিডিউলড টাস্ক), ফ্লিট-জুড়ে হান্ট চালান এবং একটি মিনি ইনসিডেন্ট রিপোর্ট লিখুন: টাইমলাইন, মূল কারণ, IOC এবং একটি নতুন শনাক্তকরণ।"},
 quiz:[
  {q:{en:"How does threat hunting differ from alert triage?",bn:"থ্রেট হান্টিং অ্যালার্ট ট্রায়াজ থেকে কীভাবে আলাদা?"},a:{en:"Hunting is proactive — you search for threats that produced no alert, starting from a hypothesis.",bn:"হান্টিং সক্রিয় — অ্যালার্ট তৈরি করেনি এমন হুমকি একটি হাইপোথিসিস থেকে খোঁজা হয়।"}},
  {q:{en:"Why not disk-image every host in a large breach?",bn:"বড় লঙ্ঘনে প্রতিটি হোস্ট ডিস্ক-ইমেজ কেন করবেন না?"},a:{en:"It does not scale; you collect targeted artifacts from many hosts and image only the key ones.",bn:"এটি স্কেল করে না; বহু হোস্ট থেকে নির্দিষ্ট আর্টিফ্যাক্ট নিয়ে শুধু মূলগুলো ইমেজ করা হয়।"}}
 ]
},
{
 n:59,
 title:{en:"Reporting and engagement management",bn:"রিপোর্টিং ও এনগেজমেন্ট ব্যবস্থাপনা"},
 goal:{en:"Turn technical findings into a report that drives fixes, and run an engagement professionally.",bn:"টেকনিক্যাল ফলাফলকে এমন রিপোর্টে রূপ দিন যা সমাধান ঘটায়, এবং একটি এনগেজমেন্ট পেশাদারভাবে চালান।"},
 pts:[
  {en:"<b>The report is the product</b> (recall Day 2). If the client cannot act on it, the testing was wasted.",bn:"<b>রিপোর্টই পণ্য</b> (দিন ২ মনে করুন)। ক্লায়েন্ট এটি নিয়ে কাজ করতে না পারলে পুরো পরীক্ষা বৃথা।"},
  {en:"<b>Structure</b>: executive summary (business risk, no jargon), then findings with evidence, impact, CVSS, and clear remediation steps.",bn:"<b>গঠন</b>: এক্সিকিউটিভ সারসংক্ষেপ (ব্যবসায়িক ঝুঁকি, জার্গন ছাড়া), তারপর প্রমাণ, প্রভাব, CVSS ও স্পষ্ট সমাধান-ধাপসহ ফলাফল।"},
  {en:"<b>Each finding</b>: title, risk rating, affected assets, reproduction steps, evidence, and a specific, testable fix.",bn:"<b>প্রতিটি ফলাফল</b>: শিরোনাম, ঝুঁকি রেটিং, আক্রান্ত সম্পদ, পুনরুৎপাদনের ধাপ, প্রমাণ এবং একটি সুনির্দিষ্ট, পরীক্ষাযোগ্য সমাধান।"},
  {en:"<b>Engagement lifecycle</b>: scoping, RoE and authorisation, kickoff, testing with status updates, reporting, debrief, and retest.",bn:"<b>এনগেজমেন্ট জীবনচক্র</b>: স্কোপিং, RoE ও অনুমতি, কিকঅফ, স্ট্যাটাস আপডেটসহ পরীক্ষা, রিপোর্টিং, ডিব্রিফ ও পুনঃপরীক্ষা।"},
  {en:"<b>Professionalism</b>: handle client data carefully, communicate critical findings immediately, and write for two audiences — executives and engineers.",bn:"<b>পেশাদারিত্ব</b>: ক্লায়েন্ট ডেটা সাবধানে সামলান, গুরুতর ফলাফল সঙ্গে সঙ্গে জানান এবং দুই পাঠকের জন্য লিখুন — নির্বাহী ও ইঞ্জিনিয়ার।"}
 ],
 dia:{t:"flow",nodes:[{en:"Scope + RoE",bn:"স্কোপ + RoE"},{en:"Test",bn:"পরীক্ষা"},{en:"Report (two audiences)",bn:"রিপোর্ট (দুই পাঠক)",hi:1},{en:"Debrief",bn:"ডিব্রিফ"},{en:"Retest fixes",bn:"সমাধান পুনঃপরীক্ষা"}],
  edges:[{en:"signed",bn:"স্বাক্ষরিত"},{en:"evidence",bn:"প্রমাণ"},{en:"prioritise",bn:"অগ্রাধিকার"},{en:"verify",bn:"যাচাই"}],bw:150,gap:74,
  cap:{en:"A finding that an engineer can reproduce and a manager can prioritise is worth more than a dozen raw tool outputs; the report closes the loop opened by scoping.",bn:"একজন ইঞ্জিনিয়ার যা পুনরুৎপাদন করতে পারে ও একজন ম্যানেজার যা অগ্রাধিকার দিতে পারে, এমন একটি ফলাফল ডজন কাঁচা টুল আউটপুটের চেয়ে মূল্যবান; রিপোর্ট স্কোপিংয়ে খোলা চক্রটি বন্ধ করে।"}},
 cmd:"# A finding template (Markdown)\n## [High] SQL Injection in /login (CWE-89, CVSS 8.6)\n- Affected: https://app.example.com/login (parameter: username)\n- Impact: full read of the user database; likely full DB compromise\n- Steps to reproduce: 1) ... 2) ... (with request/response evidence)\n- Remediation: use parameterised queries; add least-privilege DB account\n- Retest: confirm payloads no longer return data and errors are generic",
 terms:["Executive summary","Finding","Reproduction steps","CVSS","Remediation","Retest","RoE","Debrief"],
 lab:{en:"Take the vulnerabilities you found across this course (e.g. the Metasploitable and DVWA findings) and write a real 4–6 page penetration-test report: executive summary plus five findings with evidence, CVSS and remediation.",bn:"এই কোর্সজুড়ে পাওয়া দুর্বলতাগুলো (যেমন Metasploitable ও DVWA ফলাফল) নিয়ে একটি বাস্তব ৪–৬ পাতার পেনিট্রেশন-টেস্ট রিপোর্ট লিখুন: এক্সিকিউটিভ সারসংক্ষেপ এবং প্রমাণ, CVSS ও সমাধানসহ পাঁচটি ফলাফল।"},
 quiz:[
  {q:{en:"Who is the executive summary written for?",bn:"এক্সিকিউটিভ সারসংক্ষেপ কার জন্য লেখা?"},a:{en:"Decision-makers — it states business risk and priorities in plain language, without technical jargon.",bn:"সিদ্ধান্তগ্রহীতাদের জন্য — এটি সহজ ভাষায়, জার্গন ছাড়া ব্যবসায়িক ঝুঁকি ও অগ্রাধিকার বলে।"}},
  {q:{en:"What must every finding include to be actionable?",bn:"কার্যকর হতে প্রতিটি ফলাফলে কী থাকতে হবে?"},a:{en:"Reproduction steps, evidence, impact/risk, and a specific, testable remediation.",bn:"পুনরুৎপাদনের ধাপ, প্রমাণ, প্রভাব/ঝুঁকি এবং একটি সুনির্দিষ্ট, পরীক্ষাযোগ্য সমাধান।"}}
 ]
},
{
 n:60,
 title:{en:"Capstone: specialise, certify and keep going",bn:"ক্যাপস্টোন: বিশেষায়ন, সার্টিফিকেশন ও এগিয়ে চলা"},
 goal:{en:"Pull the 60 days together, pick a specialisation, and build a concrete plan for the next year.",bn:"৬০ দিন একত্র করুন, একটি বিশেষায়ন বাছুন এবং পরের বছরের জন্য একটি সুনির্দিষ্ট পরিকল্পনা গড়ুন।"},
 pts:[
  {en:"<b>You now span the field</b>: foundations, defence, offence, and advanced specialisations. Depth beats breadth from here.",bn:"<b>আপনি এখন পুরো ক্ষেত্রজুড়ে</b>: ভিত্তি, প্রতিরক্ষা, আক্রমণ ও অ্যাডভান্সড বিশেষায়ন। এখান থেকে প্রস্থের চেয়ে গভীরতা গুরুত্বপূর্ণ।"},
  {en:"<b>Pick a track</b>: red team (OSCP, OSEP, PNPT), blue team (CySA+, BTL1/2, GCFA, GCIH), AppSec, cloud (CCSP, cloud-specialty), or GRC (CISM, CISSP).",bn:"<b>একটি ট্র্যাক বাছুন</b>: রেড টিম (OSCP, OSEP, PNPT), ব্লু টিম (CySA+, BTL1/2, GCFA, GCIH), AppSec, ক্লাউড (CCSP, ক্লাউড-স্পেশালটি), বা GRC (CISM, CISSP)।"},
  {en:"<b>Practise relentlessly</b>: Hack The Box, TryHackMe, CTFs, PortSwigger Academy, CyberDefenders, and bug bounties.",bn:"<b>নিরলস অনুশীলন</b>: Hack The Box, TryHackMe, CTF, PortSwigger Academy, CyberDefenders ও বাগ বাউন্টি।"},
  {en:"<b>Build in public</b>: a blog or GitHub with lab write-ups, a home lab, and contributions — this is what gets interviews.",bn:"<b>প্রকাশ্যে গড়ুন</b>: ল্যাব রাইট-আপ, হোম ল্যাব ও অবদানসহ একটি ব্লগ বা GitHub — এটিই ইন্টারভিউ এনে দেয়।"},
  {en:"<b>Stay current and ethical</b>: follow advisories and researchers, keep learning, and always work within authorisation and the law (Day 2).",bn:"<b>হালনাগাদ ও নৈতিক থাকুন</b>: অ্যাডভাইজরি ও গবেষকদের অনুসরণ করুন, শেখা চালিয়ে যান এবং সবসময় অনুমতি ও আইনের মধ্যে কাজ করুন (দিন ২)।"}
 ],
 dia:{t:"cycle",items:[{en:"Learn a topic",bn:"একটি বিষয় শেখা"},{en:"Practise in a lab",bn:"ল্যাবে অনুশীলন"},{en:"Write it up publicly",bn:"প্রকাশ্যে লেখা",hi:1},{en:"Earn a cert / role",bn:"সার্ট / চাকরি অর্জন"},{en:"Teach others",bn:"অন্যকে শেখানো"}],center:{en:"Career flywheel",bn:"ক্যারিয়ার ফ্লাইহুইল"},
  cap:{en:"A sustainable career loop: each topic you learn, practise, document and share builds the portfolio and reputation that open the next door.",bn:"একটি টেকসই ক্যারিয়ার চক্র: আপনি যে বিষয় শেখেন, অনুশীলন করেন, নথিভুক্ত করেন ও শেয়ার করেন, তা পোর্টফোলিও ও সুনাম গড়ে যা পরের দরজা খোলে।"}},
 cmd:"# A 12-month plan template\n# Months 1-3:  pick ONE track; finish its foundation cert; 20 HTB/THM boxes\n# Months 4-6:  a hands-on cert (e.g. OSCP or BTL1); start a blog, 1 post/week\n# Months 7-9:  specialise (cloud / AD / web / DFIR); contribute to an open-source tool\n# Months 10-12: a flagship project or CVE/bug bounty; apply for roles with your portfolio",
 terms:["Specialisation","OSCP","BTL1","CISSP","Home lab","Portfolio","CTF","Continuous learning"],
 lab:{en:"Write your personal 12-month plan: chosen track, two target certs with dates, a weekly practice routine, three portfolio projects, and five people or sources you will follow. Publish your course write-ups as a public portfolio to finish the capstone.",bn:"আপনার ব্যক্তিগত ১২-মাসের পরিকল্পনা লিখুন: নির্বাচিত ট্র্যাক, তারিখসহ দুটি লক্ষ্য সার্টিফিকেট, সাপ্তাহিক অনুশীলন রুটিন, তিনটি পোর্টফোলিও প্রজেক্ট এবং অনুসরণ করবেন এমন পাঁচজন মানুষ বা উৎস। ক্যাপস্টোন শেষ করতে আপনার কোর্সের রাইট-আপগুলো একটি পাবলিক পোর্টফোলিও হিসেবে প্রকাশ করুন।"},
 quiz:[
  {q:{en:"After this course, what matters more: breadth or depth?",bn:"এই কোর্সের পর কোনটি বেশি গুরুত্বপূর্ণ: প্রস্থ না গভীরতা?"},a:{en:"Depth — pick a specialisation and go deep; broad awareness is already in place.",bn:"গভীরতা — একটি বিশেষায়ন বেছে গভীরে যান; বিস্তৃত ধারণা ইতিমধ্যে আছে।"}},
  {q:{en:"What single habit most helps you get hired?",bn:"কোন একটি অভ্যাস চাকরি পেতে সবচেয়ে সাহায্য করে?"},a:{en:"Building in public: documented labs, a portfolio and consistent practice beat certificates alone.",bn:"প্রকাশ্যে গড়া: নথিভুক্ত ল্যাব, পোর্টফোলিও ও নিয়মিত অনুশীলন শুধু সার্টিফিকেটের চেয়ে এগিয়ে।"}}
 ]
}
);
