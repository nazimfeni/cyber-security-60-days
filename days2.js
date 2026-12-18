// Days 11–20 · Core security + start of Offensive security
window.DAYS = window.DAYS || [];
window.DAYS.push(
{
 n:11,
 title:{en:"Authentication, passwords and MFA",bn:"অথেনটিকেশন, পাসওয়ার্ড ও MFA"},
 goal:{en:"Know how identity is proven, why passwords fail, and how MFA and single sign-on fix it.",bn:"পরিচয় কীভাবে প্রমাণ হয়, পাসওয়ার্ড কেন ব্যর্থ হয় এবং MFA ও সিঙ্গেল সাইন-অন কীভাবে সমাধান দেয় — জানুন।"},
 pts:[
  {en:"<b>Authentication</b> proves who you are; <b>authorisation</b> decides what you may do; <b>accounting</b> logs what you did.",bn:"<b>অথেনটিকেশন</b> প্রমাণ করে আপনি কে; <b>অথরাইজেশন</b> ঠিক করে আপনি কী করতে পারবেন; <b>অ্যাকাউন্টিং</b> লগ রাখে আপনি কী করেছেন।"},
  {en:"<b>Factors</b>: something you know (password), have (phone, security key), are (fingerprint).",bn:"<b>ফ্যাক্টর</b>: যা আপনি জানেন (পাসওয়ার্ড), যা আপনার আছে (ফোন, সিকিউরিটি কী), যা আপনি (আঙুলের ছাপ)।"},
  {en:"<b>MFA strength</b>: SMS &lt; authenticator app &lt; push with number matching &lt; FIDO2 security key or passkey (phishing-resistant).",bn:"<b>MFA-র শক্তি</b>: SMS &lt; অথেনটিকেটর অ্যাপ &lt; নাম্বার ম্যাচিংসহ পুশ &lt; FIDO2 সিকিউরিটি কী বা পাসকী (ফিশিং-প্রতিরোধী)।"},
  {en:"<b>Password advice (NIST SP 800-63B)</b>: long passphrases, a password manager, check against breached lists, no forced periodic changes.",bn:"<b>পাসওয়ার্ড পরামর্শ (NIST SP 800-63B)</b>: লম্বা পাসফ্রেজ, পাসওয়ার্ড ম্যানেজার, ফাঁস হওয়া তালিকার সঙ্গে মিলিয়ে দেখা, নির্দিষ্ট সময় পরপর জোর করে বদল নয়।"},
  {en:"<b>SSO</b> (SAML, OpenID Connect) gives one strong login for many apps; OAuth 2.0 grants access without sharing passwords.",bn:"<b>SSO</b> (SAML, OpenID Connect) অনেক অ্যাপের জন্য একটি শক্তিশালী লগইন দেয়; OAuth 2.0 পাসওয়ার্ড শেয়ার না করেই অ্যাক্সেস দেয়।"}
 ],
 dia:{t:"flow",nodes:[{en:"User",bn:"ইউজার"},{en:"Password",bn:"পাসওয়ার্ড"},{en:"Second factor",bn:"দ্বিতীয় ফ্যাক্টর",hi:1},{en:"Identity provider",bn:"আইডেন্টিটি প্রোভাইডার"},{en:"App access",bn:"অ্যাপ অ্যাক্সেস"}],
  edges:[{en:"knows",bn:"জানে"},{en:"has",bn:"আছে"},{en:"verified",bn:"যাচাই"},{en:"token",bn:"টোকেন"}],bw:140,gap:86,
  cap:{en:"A stolen password alone fails at the second factor; that one step blocks the vast majority of account-takeover attempts.",bn:"শুধু চুরি করা পাসওয়ার্ড দ্বিতীয় ফ্যাক্টরে আটকে যায়; এই একটি ধাপ অ্যাকাউন্ট দখলের বেশিরভাগ চেষ্টা থামিয়ে দেয়।"}},
 terms:["AAA","MFA","TOTP","FIDO2","Passkey","SSO","SAML","OAuth 2.0"],
 lab:{en:"Turn on an authenticator app or passkey for your email. Check your address on haveibeenpwned.com. Install a password manager and replace your three most reused passwords.",bn:"আপনার ইমেইলে অথেনটিকেটর অ্যাপ বা পাসকী চালু করুন। haveibeenpwned.com-এ আপনার ঠিকানা যাচাই করুন। একটি পাসওয়ার্ড ম্যানেজার ইনস্টল করে সবচেয়ে বেশি পুনঃব্যবহৃত তিনটি পাসওয়ার্ড বদলান।"},
 quiz:[
  {q:{en:"Why is SMS the weakest MFA?",bn:"SMS কেন সবচেয়ে দুর্বল MFA?"},a:{en:"SIM swapping and interception; codes can also be phished in real time.",bn:"সিম সোয়াপ ও ইন্টারসেপশন সম্ভব; কোডগুলো রিয়েল টাইমে ফিশও করা যায়।"}},
  {q:{en:"Authentication or authorisation: 'Can Rahim delete this file?'",bn:"অথেনটিকেশন না অথরাইজেশন: 'রহিম কি এই ফাইল মুছতে পারবে?'"},a:{en:"Authorisation.",bn:"অথরাইজেশন।"}}
 ]
},
{
 n:12,
 title:{en:"Threats, malware and the kill chain",bn:"হুমকি, ম্যালওয়্যার ও কিল চেইন"},
 goal:{en:"Name the main malware families and threat actors, and map an attack to the kill chain and MITRE ATT&CK.",bn:"প্রধান ম্যালওয়্যার ও থ্রেট অ্যাক্টরদের চিনুন এবং একটি আক্রমণকে কিল চেইন ও MITRE ATT&CK-এ ম্যাপ করুন।"},
 pts:[
  {en:"<b>Malware</b>: virus (infects files), worm (spreads alone), trojan (disguised), ransomware (encrypts and extorts), spyware, rootkit, botnet.",bn:"<b>ম্যালওয়্যার</b>: ভাইরাস (ফাইল সংক্রমণ), ওয়ার্ম (নিজে ছড়ায়), ট্রোজান (ছদ্মবেশী), র‍্যানসমওয়্যার (এনক্রিপ্ট করে মুক্তিপণ চায়), স্পাইওয়্যার, রুটকিট, বটনেট।"},
  {en:"<b>Threat actors</b>: script kiddies, cybercriminals, hacktivists, insiders, nation-state groups (APTs).",bn:"<b>থ্রেট অ্যাক্টর</b>: স্ক্রিপ্ট কিডি, সাইবার অপরাধী, হ্যাকটিভিস্ট, ইনসাইডার, রাষ্ট্র-সমর্থিত গ্রুপ (APT)।"},
  {en:"<b>MITRE ATT&CK</b> catalogues real attacker techniques (for example T1566 Phishing) — the shared language of SOC teams.",bn:"<b>MITRE ATT&CK</b> বাস্তব আক্রমণকারীদের কৌশলের তালিকা (যেমন T1566 Phishing) — SOC টিমের সাধারণ ভাষা।"},
  {en:"Breaking <b>any</b> link of the chain stops the attack; earlier is cheaper.",bn:"চেইনের <b>যেকোনো</b> একটি ধাপ ভাঙলেই আক্রমণ থামে; যত আগে, তত কম খরচ।"},
  {en:"Real case: the 2016 Bangladesh Bank heist abused SWIFT access after an initial network compromise — a reminder that finance is a prime target.",bn:"বাস্তব উদাহরণ: ২০১৬ সালের বাংলাদেশ ব্যাংক রিজার্ভ চুরিতে নেটওয়ার্কে প্রথম অনুপ্রবেশের পর SWIFT অ্যাক্সেসের অপব্যবহার হয় — আর্থিক খাত যে প্রধান টার্গেট, তার স্মরণ।"}
 ],
 dia:{t:"stack",items:[
  {l:{en:"1 Reconnaissance",bn:"১ রিকনেসান্স"},r:{en:"Research the target",bn:"টার্গেট সম্পর্কে খোঁজ"}},
  {l:{en:"2 Weaponisation",bn:"২ অস্ত্র তৈরি"},r:{en:"Build malicious document or payload",bn:"ক্ষতিকর ফাইল বা পেলোড তৈরি"}},
  {l:{en:"3 Delivery",bn:"৩ সরবরাহ"},r:{en:"Email, website, USB",bn:"ইমেইল, ওয়েবসাইট, USB"},hi:1},
  {l:{en:"4 Exploitation",bn:"৪ এক্সপ্লয়টেশন"},r:{en:"Code runs on the victim",bn:"ভিকটিমের মেশিনে কোড চলে"}},
  {l:{en:"5 Installation",bn:"৫ ইনস্টলেশন"},r:{en:"Persistence: services, run keys",bn:"স্থায়িত্ব: সার্ভিস, রান কী"}},
  {l:{en:"6 Command and control",bn:"৬ কমান্ড ও কন্ট্রোল"},r:{en:"Beacon back to attacker",bn:"আক্রমণকারীর সঙ্গে যোগাযোগ"}},
  {l:{en:"7 Actions on objectives",bn:"৭ উদ্দেশ্য পূরণ"},r:{en:"Steal, encrypt, destroy",bn:"চুরি, এনক্রিপ্ট, ধ্বংস"}}],
  cap:{en:"Lockheed Martin's Cyber Kill Chain; delivery (step 3) is where email filtering and user training break most attacks.",bn:"লকহিড মার্টিনের সাইবার কিল চেইন; ধাপ ৩ (সরবরাহ)-এ ইমেইল ফিল্টার ও ইউজার ট্রেনিং বেশিরভাগ আক্রমণ থামায়।"}},
 terms:["Ransomware","Trojan","Worm","Rootkit","APT","IOC","TTP","MITRE ATT&CK"],
 lab:{en:"Pick one ransomware group's public write-up (for example a CISA advisory). Map its steps to the seven kill-chain stages and to three ATT&CK technique IDs.",bn:"একটি র‍্যানসমওয়্যার গ্রুপের পাবলিক রিপোর্ট বেছে নিন (যেমন CISA অ্যাডভাইজরি)। এর ধাপগুলো সাত ধাপের কিল চেইন ও তিনটি ATT&CK টেকনিক আইডির সঙ্গে মেলান।"},
 quiz:[
  {q:{en:"Worm vs virus?",bn:"ওয়ার্ম বনাম ভাইরাস?"},a:{en:"A worm spreads on its own across networks; a virus needs a host file and user action.",bn:"ওয়ার্ম নিজে নিজে নেটওয়ার্কে ছড়ায়; ভাইরাসের হোস্ট ফাইল ও ব্যবহারকারীর কাজ দরকার।"}},
  {q:{en:"What is an IOC?",bn:"IOC কী?"},a:{en:"Indicator of compromise: evidence such as a malicious IP, domain or file hash.",bn:"ইন্ডিকেটর অব কম্প্রোমাইজ: ক্ষতিকর IP, ডোমেইন বা ফাইল হ্যাশের মতো প্রমাণ।"}}
 ]
},
{
 n:13,
 title:{en:"Social engineering and phishing",bn:"সোশ্যাল ইঞ্জিনিয়ারিং ও ফিশিং"},
 goal:{en:"Recognise manipulation tactics and analyse a suspicious email like a SOC analyst.",bn:"মানসিক কৌশলগুলো চিনুন এবং SOC অ্যানালিস্টের মতো সন্দেহজনক ইমেইল বিশ্লেষণ করুন।"},
 pts:[
  {en:"Attackers exploit <b>urgency, authority, fear, curiosity and helpfulness</b>.",bn:"আক্রমণকারীরা <b>তাড়াহুড়া, কর্তৃত্ব, ভয়, কৌতূহল ও সাহায্যের মনোভাব</b> কাজে লাগায়।"},
  {en:"<b>Types</b>: phishing, spear phishing, whaling (executives), vishing (calls), smishing (SMS), business email compromise, fake bKash or bank OTP calls.",bn:"<b>ধরন</b>: ফিশিং, স্পিয়ার ফিশিং, হোয়েলিং (কর্মকর্তা), ভিশিং (কল), স্মিশিং (SMS), বিজনেস ইমেইল কম্প্রোমাইজ, ভুয়া বিকাশ বা ব্যাংক OTP কল।"},
  {en:"<b>Check headers</b>: SPF, DKIM and DMARC results, the real Return-Path, and look-alike domains (paypa1.com).",bn:"<b>হেডার পরীক্ষা</b>: SPF, DKIM ও DMARC ফলাফল, আসল Return-Path এবং দেখতে একই রকম ডোমেইন (paypa1.com)।"},
  {en:"Hover links before clicking; never share an OTP — no real bank or mobile wallet asks for it.",bn:"ক্লিক করার আগে লিংকের উপর মাউস রাখুন; কখনো OTP শেয়ার করবেন না — কোনো আসল ব্যাংক বা মোবাইল ওয়ালেট এটা চায় না।"},
  {en:"Defend with training, phishing simulations, email filtering, DMARC enforcement and phishing-resistant MFA.",bn:"ট্রেনিং, ফিশিং সিমুলেশন, ইমেইল ফিল্টারিং, DMARC এনফোর্সমেন্ট ও ফিশিং-প্রতিরোধী MFA দিয়ে প্রতিরক্ষা নিন।"}
 ],
 dia:{t:"seq",actors:[{en:"Attacker",bn:"আক্রমণকারী"},{en:"Employee",bn:"কর্মী"},{en:"Fake login page",bn:"ভুয়া লগইন পেজ"}],col:220,msgs:[
  {f:0,t:1,l:{en:"Urgent: verify account",bn:"জরুরি: অ্যাকাউন্ট যাচাই করুন"}},
  {f:1,t:2,l:{en:"Clicks link",bn:"লিংকে ক্লিক"}},
  {f:1,t:2,l:{en:"Types password",bn:"পাসওয়ার্ড দেয়"},hi:1},
  {f:2,t:0,l:{en:"Credentials sent",bn:"ক্রেডেনশিয়াল পাচার"},hi:1},
  {f:0,t:1,l:{en:"Logs in as employee",bn:"কর্মী হিসেবে লগইন"}}],
  cap:{en:"A credential-phishing attack needs only one click and one typed password; a passkey would refuse to work on the fake domain.",bn:"ক্রেডেনশিয়াল ফিশিংয়ে একটি ক্লিক ও একবার পাসওয়ার্ড টাইপই যথেষ্ট; পাসকী ভুয়া ডোমেইনে কাজই করত না।"}},
 cmd:"# Check a domain's email protections\ndig +short TXT example.com | grep spf\ndig +short TXT _dmarc.example.com\n# Inspect a saved suspicious email's headers\ngrep -iE \"^(from|return-path|received|authentication-results):\" suspicious.eml",
 terms:["Phishing","Pretexting","BEC","SPF","DKIM","DMARC","Typosquatting"],
 lab:{en:"Open a spam email in your inbox and view the original message source. Find the SPF, DKIM and DMARC verdicts and the true sending server. Write a three-line verdict.",bn:"আপনার ইনবক্সের একটি স্প্যাম ইমেইলের অরিজিনাল সোর্স দেখুন। SPF, DKIM ও DMARC ফলাফল এবং আসল প্রেরক সার্ভার খুঁজুন। তিন লাইনের সিদ্ধান্ত লিখুন।"},
 quiz:[
  {q:{en:"Someone calls claiming to be from your bank and asks for the OTP just sent. What is this?",bn:"কেউ ব্যাংক থেকে বলে ফোন করে সদ্য আসা OTP চাইছে। এটি কী?"},a:{en:"Vishing. Hang up and call the official number yourself.",bn:"ভিশিং। ফোন রেখে নিজে অফিসিয়াল নম্বরে ফোন করুন।"}},
  {q:{en:"What does DMARC add on top of SPF and DKIM?",bn:"SPF ও DKIM-এর উপর DMARC কী যোগ করে?"},a:{en:"A policy (none, quarantine, reject) for failing mail and reports to the domain owner.",bn:"ব্যর্থ মেইলের জন্য পলিসি (none, quarantine, reject) এবং ডোমেইন মালিকের কাছে রিপোর্ট।"}}
 ]
},
{
 n:14,
 title:{en:"Network defence: firewalls, IDS and VPN",bn:"নেটওয়ার্ক প্রতিরক্ষা: ফায়ারওয়াল, IDS ও VPN"},
 goal:{en:"Design a segmented network and know what each defensive device can and cannot see.",bn:"একটি সেগমেন্টেড নেটওয়ার্ক ডিজাইন করুন এবং প্রতিটি প্রতিরক্ষা ডিভাইস কী দেখতে পারে আর কী পারে না জানুন।"},
 pts:[
  {en:"<b>Firewall</b>: allows or blocks traffic by IP, port and protocol. Default deny inbound, allow only what is needed.",bn:"<b>ফায়ারওয়াল</b>: IP, পোর্ট ও প্রোটোকল দেখে ট্রাফিক অনুমোদন বা ব্লক করে। ইনবাউন্ডে ডিফল্ট ডিনাই, শুধু প্রয়োজনীয়টুকু অনুমতি।"},
  {en:"<b>IDS</b> detects and alerts (Snort, Suricata, Zeek); <b>IPS</b> sits inline and blocks.",bn:"<b>IDS</b> শনাক্ত করে সতর্ক করে (Snort, Suricata, Zeek); <b>IPS</b> লাইনে বসে ব্লক করে।"},
  {en:"<b>DMZ</b>: public servers live in their own zone so a breached web server cannot reach the internal LAN directly.",bn:"<b>DMZ</b>: পাবলিক সার্ভার আলাদা জোনে থাকে, যাতে ওয়েব সার্ভার হ্যাক হলেও সরাসরি ভেতরের LAN-এ যাওয়া না যায়।"},
  {en:"<b>VPN</b> encrypts traffic between sites or remote users; <b>Zero Trust</b> goes further — verify every request, never trust the network location.",bn:"<b>VPN</b> সাইট বা দূরবর্তী ইউজারের মধ্যে ট্রাফিক এনক্রিপ্ট করে; <b>জিরো ট্রাস্ট</b> আরও এগিয়ে — প্রতিটি অনুরোধ যাচাই, নেটওয়ার্কের অবস্থানকে কখনো বিশ্বাস নয়।"},
  {en:"<b>WAF</b> inspects HTTP to block web attacks such as SQL injection.",bn:"<b>WAF</b> HTTP পরীক্ষা করে SQL ইনজেকশনের মতো ওয়েব আক্রমণ ব্লক করে।"}
 ],
 dia:{t:"flow",nodes:[{en:"Internet",bn:"ইন্টারনেট"},{en:"Firewall + WAF",bn:"ফায়ারওয়াল + WAF"},{en:"DMZ web server",bn:"DMZ ওয়েব সার্ভার"},{en:"Internal firewall",bn:"ভেতরের ফায়ারওয়াল",hi:1},{en:"LAN and database",bn:"LAN ও ডাটাবেস"}],
  edges:[{en:"443 only",bn:"শুধু 443"},{en:"allowed",bn:"অনুমোদিত"},{en:"3306 from web",bn:"ওয়েব থেকে 3306"},{en:"deny rest",bn:"বাকি ব্লক"}],bw:140,gap:90,
  cap:{en:"Two firewalls create a DMZ: the internet reaches only the web server, and only the web server reaches the database port.",bn:"দুটি ফায়ারওয়াল মিলে DMZ তৈরি করে: ইন্টারনেট শুধু ওয়েব সার্ভারে পৌঁছায়, আর শুধু ওয়েব সার্ভার ডাটাবেস পোর্টে পৌঁছায়।"}},
 cmd:"# Linux host firewall with ufw\nsudo ufw default deny incoming\nsudo ufw default allow outgoing\nsudo ufw allow 22/tcp\nsudo ufw enable && sudo ufw status verbose\n# Windows\nGet-NetFirewallProfile | Select Name,Enabled",
 terms:["Firewall","Stateful","IDS","IPS","WAF","DMZ","VPN","Zero Trust","Segmentation"],
 lab:{en:"Enable <code>ufw</code> on a Linux VM allowing only SSH. From Kali, scan it before and after with <code>nmap</code> and compare which ports appear.",bn:"একটি Linux ভিএম-এ শুধু SSH অনুমতি দিয়ে <code>ufw</code> চালু করুন। Kali থেকে আগে ও পরে <code>nmap</code> দিয়ে স্ক্যান করে কোন পোর্ট দেখা যায় তুলনা করুন।"},
 quiz:[
  {q:{en:"IDS vs IPS?",bn:"IDS বনাম IPS?"},a:{en:"IDS watches and alerts; IPS is inline and can block traffic.",bn:"IDS পর্যবেক্ষণ করে সতর্ক করে; IPS লাইনে থেকে ট্রাফিক ব্লক করতে পারে।"}},
  {q:{en:"Why put the web server in a DMZ?",bn:"ওয়েব সার্ভার DMZ-এ রাখা হয় কেন?"},a:{en:"If it is breached, the attacker is still separated from internal systems by another firewall.",bn:"এটি হ্যাক হলেও আক্রমণকারী আরেকটি ফায়ারওয়াল দিয়ে ভেতরের সিস্টেম থেকে আলাদা থাকে।"}}
 ]
},
{
 n:15,
 title:{en:"Traffic analysis with Wireshark",bn:"Wireshark দিয়ে ট্রাফিক বিশ্লেষণ"},
 goal:{en:"Capture packets, filter them, and spot credentials and suspicious behaviour in real traffic.",bn:"প্যাকেট ক্যাপচার করুন, ফিল্টার করুন এবং আসল ট্রাফিকে ক্রেডেনশিয়াল ও সন্দেহজনক আচরণ খুঁজে বের করুন।"},
 pts:[
  {en:"<b>Capture filters</b> (BPF) decide what is recorded: <code>host 10.0.0.5 and port 80</code>.",bn:"<b>ক্যাপচার ফিল্টার</b> (BPF) ঠিক করে কী রেকর্ড হবে: <code>host 10.0.0.5 and port 80</code>।"},
  {en:"<b>Display filters</b> narrow what you see: <code>http.request</code>, <code>dns</code>, <code>tcp.flags.syn==1 &amp;&amp; tcp.flags.ack==0</code>.",bn:"<b>ডিসপ্লে ফিল্টার</b> যা দেখবেন তা সীমিত করে: <code>http.request</code>, <code>dns</code>, <code>tcp.flags.syn==1 &amp;&amp; tcp.flags.ack==0</code>।"},
  {en:"<b>Follow TCP stream</b> rebuilds a conversation; on plain HTTP, FTP or Telnet you will see passwords in clear text.",bn:"<b>Follow TCP stream</b> পুরো কথোপকথন সাজিয়ে দেখায়; সাধারণ HTTP, FTP বা Telnet-এ পাসওয়ার্ড খোলাখুলি দেখা যাবে।"},
  {en:"<b>Red flags</b>: many SYNs to many ports (scan), regular beacons to one IP (C2), large DNS TXT queries (tunnelling).",bn:"<b>সতর্ক সংকেত</b>: অনেক পোর্টে অনেক SYN (স্ক্যান), এক IP-তে নিয়মিত সংযোগ (C2), বড় DNS TXT কোয়েরি (টানেলিং)।"},
  {en:"Statistics → Conversations and Protocol Hierarchy give a quick overview of a large capture.",bn:"Statistics → Conversations ও Protocol Hierarchy বড় ক্যাপচারের দ্রুত ধারণা দেয়।"}
 ],
 dia:{t:"flow",nodes:[{en:"Capture",bn:"ক্যাপচার"},{en:"Filter",bn:"ফিল্টার"},{en:"Follow stream",bn:"স্ট্রিম অনুসরণ",hi:1},{en:"Extract IOCs",bn:"IOC সংগ্রহ"},{en:"Conclude",bn:"সিদ্ধান্ত"}],
  edges:[{en:"pcap",bn:"pcap"},{en:"suspect flow",bn:"সন্দেহজনক"},{en:"IPs, files",bn:"IP, ফাইল"},{en:"report",bn:"রিপোর্ট"}],bw:130,gap:90,
  cap:{en:"Analysts narrow millions of packets down to one conversation, then pull out the indicators that prove what happened.",bn:"অ্যানালিস্ট লাখো প্যাকেট থেকে একটি কথোপকথনে নেমে আসেন, তারপর ঘটনার প্রমাণস্বরূপ ইন্ডিকেটরগুলো বের করেন।"}},
 cmd:"# Capture 200 packets on eth0 to a file\nsudo tcpdump -i eth0 -c 200 -w lab.pcap\n# Read it back, only DNS\ntcpdump -r lab.pcap -n port 53\n# Command-line Wireshark: list HTTP requests\ntshark -r lab.pcap -Y http.request -T fields -e ip.src -e http.host -e http.request.uri",
 terms:["pcap","BPF","Display filter","TCP stream","Beacon","tshark","tcpdump"],
 lab:{en:"In your lab, log in to Metasploitable's FTP or Telnet from Kali while Wireshark captures. Follow the TCP stream and find the username and password. Explain why SSH would hide them.",bn:"ল্যাবে Wireshark ক্যাপচার চালু রেখে Kali থেকে Metasploitable-এর FTP বা Telnet-এ লগইন করুন। TCP স্ট্রিম অনুসরণ করে ইউজারনেম ও পাসওয়ার্ড খুঁজুন। SSH কেন এগুলো লুকাত তা ব্যাখ্যা করুন।"},
 quiz:[
  {q:{en:"Which display filter shows only DNS?",bn:"কোন ডিসপ্লে ফিল্টার শুধু DNS দেখায়?"},a:{en:"dns",bn:"dns"}},
  {q:{en:"A host contacts the same IP every 60 seconds with tiny packets. What might it be?",bn:"একটি হোস্ট প্রতি ৬০ সেকেন্ডে ছোট প্যাকেট দিয়ে একই IP-তে যোগাযোগ করছে। এটি কী হতে পারে?"},a:{en:"Malware beaconing to a command-and-control server.",bn:"কমান্ড-অ্যান্ড-কন্ট্রোল সার্ভারে ম্যালওয়্যারের বিকনিং।"}}
 ]
},
{
 n:16,
 title:{en:"How the web works: HTTP, cookies, sessions",bn:"ওয়েব কীভাবে চলে: HTTP, কুকি, সেশন"},
 goal:{en:"Read raw HTTP requests and responses and understand how sessions keep you logged in.",bn:"কাঁচা HTTP রিকোয়েস্ট ও রেসপন্স পড়তে পারা এবং সেশন কীভাবে আপনাকে লগইন রাখে তা বোঝা।"},
 pts:[
  {en:"<b>Request</b> = method (GET, POST, PUT, DELETE) + path + headers + optional body. <b>Response</b> = status code + headers + body.",bn:"<b>রিকোয়েস্ট</b> = মেথড (GET, POST, PUT, DELETE) + পাথ + হেডার + ঐচ্ছিক বডি। <b>রেসপন্স</b> = স্ট্যাটাস কোড + হেডার + বডি।"},
  {en:"<b>Status codes</b>: 200 OK, 301/302 redirect, 401 unauthenticated, 403 forbidden, 404 not found, 500 server error.",bn:"<b>স্ট্যাটাস কোড</b>: 200 OK, 301/302 রিডাইরেক্ট, 401 অথেনটিকেশন নেই, 403 নিষিদ্ধ, 404 পাওয়া যায়নি, 500 সার্ভার ত্রুটি।"},
  {en:"HTTP is stateless, so servers issue a <b>session cookie</b>. Whoever holds it is you.",bn:"HTTP স্টেটলেস, তাই সার্ভার একটি <b>সেশন কুকি</b> দেয়। যার কাছে এটি থাকবে, সার্ভারের কাছে সে-ই আপনি।"},
  {en:"Protect cookies with <code>HttpOnly</code>, <code>Secure</code> and <code>SameSite</code> flags.",bn:"<code>HttpOnly</code>, <code>Secure</code> ও <code>SameSite</code> ফ্ল্যাগ দিয়ে কুকি সুরক্ষিত করুন।"},
  {en:"<b>Burp Suite</b> sits between browser and server so you can see and modify every request — the core web-testing tool.",bn:"<b>Burp Suite</b> ব্রাউজার ও সার্ভারের মাঝে বসে প্রতিটি রিকোয়েস্ট দেখতে ও বদলাতে দেয় — ওয়েব টেস্টিংয়ের মূল টুল।"}
 ],
 dia:{t:"seq",actors:[{en:"Browser",bn:"ব্রাউজার"},{en:"Web app",bn:"ওয়েব অ্যাপ"},{en:"Database",bn:"ডাটাবেস"}],col:220,msgs:[
  {f:0,t:1,l:{en:"POST /login user+pass",bn:"POST /login ইউজার+পাস"}},
  {f:1,t:2,l:{en:"Check credentials",bn:"ক্রেডেনশিয়াল যাচাই"}},
  {f:1,t:0,l:{en:"Set-Cookie: session=abc",bn:"Set-Cookie: session=abc"},hi:1},
  {f:0,t:1,l:{en:"GET /account + cookie",bn:"GET /account + কুকি"}},
  {f:1,t:0,l:{en:"200 OK account page",bn:"200 OK অ্যাকাউন্ট পেজ"}}],
  cap:{en:"After login the session cookie is the only proof of identity on each request — stealing it (via XSS or sniffing) skips the password entirely.",bn:"লগইনের পর প্রতিটি রিকোয়েস্টে সেশন কুকিই একমাত্র পরিচয়ের প্রমাণ — এটি চুরি করলে (XSS বা স্নিফিং দিয়ে) পাসওয়ার্ড লাগেই না।"}},
 cmd:"# See raw request and response headers\ncurl -v https://example.com -o /dev/null\n# Check security headers\ncurl -sI https://example.com | grep -iE \"strict-transport|content-security|x-frame|set-cookie\"",
 terms:["GET","POST","Status code","Cookie","Session","HttpOnly","SameSite","Burp Suite","CSP"],
 lab:{en:"Install Burp Suite Community, set Firefox to use its proxy, and browse DVWA. Find the login request, the session cookie, and change a parameter with Repeater.",bn:"Burp Suite Community ইনস্টল করুন, Firefox-এ এর প্রক্সি সেট করুন এবং DVWA ব্রাউজ করুন। লগইন রিকোয়েস্ট ও সেশন কুকি খুঁজুন এবং Repeater দিয়ে একটি প্যারামিটার বদলান।"},
 quiz:[
  {q:{en:"What does the HttpOnly flag prevent?",bn:"HttpOnly ফ্ল্যাগ কী প্রতিরোধ করে?"},a:{en:"JavaScript from reading the cookie, which limits session theft through XSS.",bn:"JavaScript-কে কুকি পড়তে দেয় না, ফলে XSS দিয়ে সেশন চুরি কমে।"}},
  {q:{en:"401 vs 403?",bn:"401 বনাম 403?"},a:{en:"401: you are not logged in. 403: you are logged in but not allowed.",bn:"401: আপনি লগইন করেননি। 403: লগইন করেছেন কিন্তু অনুমতি নেই।"}}
 ]
},
{
 n:17,
 title:{en:"OSINT and reconnaissance",bn:"OSINT ও রিকনেসান্স"},
 goal:{en:"Map a target's public attack surface using only open sources, without touching its systems.",bn:"টার্গেটের সিস্টেম স্পর্শ না করে শুধু উন্মুক্ত উৎস ব্যবহার করে তার পাবলিক অ্যাটাক সারফেস ম্যাপ করুন।"},
 pts:[
  {en:"<b>Passive recon</b> uses public data (search engines, DNS, certificates); <b>active recon</b> touches the target (scans) and needs permission.",bn:"<b>প্যাসিভ রিকন</b> পাবলিক তথ্য ব্যবহার করে (সার্চ ইঞ্জিন, DNS, সার্টিফিকেট); <b>অ্যাকটিভ রিকন</b> টার্গেট স্পর্শ করে (স্ক্যান) এবং অনুমতি লাগে।"},
  {en:"<b>Subdomains</b>: certificate transparency logs (crt.sh) reveal hosts like vpn., dev., staging.",bn:"<b>সাবডোমেইন</b>: সার্টিফিকেট ট্রান্সপারেন্সি লগ (crt.sh) vpn., dev., staging.-এর মতো হোস্ট দেখিয়ে দেয়।"},
  {en:"<b>Search operators</b>: <code>site:</code>, <code>filetype:pdf</code>, <code>inurl:admin</code> find exposed documents and panels.",bn:"<b>সার্চ অপারেটর</b>: <code>site:</code>, <code>filetype:pdf</code>, <code>inurl:admin</code> দিয়ে উন্মুক্ত ডকুমেন্ট ও প্যানেল পাওয়া যায়।"},
  {en:"<b>People</b>: LinkedIn and company sites reveal names and email formats — fuel for phishing.",bn:"<b>মানুষ</b>: LinkedIn ও কোম্পানির সাইট নাম ও ইমেইল ফরম্যাট প্রকাশ করে — ফিশিংয়ের উপকরণ।"},
  {en:"Defenders run the same recon on themselves to find what they leak.",bn:"ডিফেন্ডাররাও নিজেদের উপর একই রিকন চালান, কী ফাঁস হচ্ছে তা জানতে।"}
 ],
 dia:{t:"flow",nodes:[{en:"Domain",bn:"ডোমেইন"},{en:"Subdomains",bn:"সাবডোমেইন"},{en:"IP addresses",bn:"IP ঠিকানা"},{en:"Exposed services",bn:"উন্মুক্ত সার্ভিস",hi:1},{en:"Attack surface",bn:"অ্যাটাক সারফেস"}],
  edges:[{en:"crt.sh",bn:"crt.sh"},{en:"DNS",bn:"DNS"},{en:"Shodan",bn:"Shodan"},{en:"list",bn:"তালিকা"}],bw:140,gap:80,
  cap:{en:"One domain name expands into a list of hosts and services — all without sending a single packet to the target.",bn:"একটি ডোমেইন নাম থেকে হোস্ট ও সার্ভিসের তালিকা তৈরি হয় — টার্গেটে একটি প্যাকেটও না পাঠিয়ে।"}},
 cmd:"whois example.com\n# Subdomains from certificate logs\ncurl -s \"https://crt.sh/?q=%25.example.com&output=json\" | jq -r '.[].name_value' | sort -u\n# Passive subdomain tool\nsubfinder -d example.com -silent\ntheHarvester -d example.com -b duckduckgo",
 terms:["OSINT","Passive recon","crt.sh","Shodan","Google dorks","WHOIS","Attack surface"],
 lab:{en:"Run passive recon on a domain you own, or on a target listed in a public bug bounty scope. Build a table: subdomain, IP, likely service, notes.",bn:"নিজের ডোমেইনে বা পাবলিক বাগ বাউন্টি স্কোপের কোনো টার্গেটে প্যাসিভ রিকন চালান। একটি টেবিল বানান: সাবডোমেইন, IP, সম্ভাব্য সার্ভিস, মন্তব্য।"},
 quiz:[
  {q:{en:"Is querying crt.sh active or passive?",bn:"crt.sh-এ কোয়েরি করা অ্যাকটিভ না প্যাসিভ?"},a:{en:"Passive — you query a public log, not the target.",bn:"প্যাসিভ — আপনি পাবলিক লগে কোয়েরি করছেন, টার্গেটে নয়।"}},
  {q:{en:"Why do attackers want staging or dev subdomains?",bn:"আক্রমণকারী staging বা dev সাবডোমেইন কেন খোঁজে?"},a:{en:"They are often less protected, unpatched, or expose debug features.",bn:"এগুলো প্রায়ই কম সুরক্ষিত, আপডেটহীন বা ডিবাগ ফিচার খোলা থাকে।"}}
 ]
},
{
 n:18,
 title:{en:"Scanning and enumeration with Nmap",bn:"Nmap দিয়ে স্ক্যানিং ও এনুমারেশন"},
 goal:{en:"Discover live hosts, open ports, service versions and OS details on your lab network.",bn:"ল্যাব নেটওয়ার্কে সক্রিয় হোস্ট, খোলা পোর্ট, সার্ভিস ভার্সন ও OS তথ্য খুঁজে বের করুন।"},
 pts:[
  {en:"<b>Host discovery</b> (<code>-sn</code>) finds who is alive before port scanning.",bn:"<b>হোস্ট ডিসকভারি</b> (<code>-sn</code>) পোর্ট স্ক্যানের আগে কে সক্রিয় তা খোঁজে।"},
  {en:"<b>SYN scan</b> (<code>-sS</code>) sends SYN; SYN-ACK = open, RST = closed, nothing = filtered. It never completes the handshake.",bn:"<b>SYN স্ক্যান</b> (<code>-sS</code>) SYN পাঠায়; SYN-ACK = খোলা, RST = বন্ধ, কিছু না = ফিল্টারড। হ্যান্ডশেক কখনো শেষ করে না।"},
  {en:"<b>Version and scripts</b>: <code>-sV</code> identifies software versions; <code>-sC</code> runs default NSE scripts.",bn:"<b>ভার্সন ও স্ক্রিপ্ট</b>: <code>-sV</code> সফটওয়্যার ভার্সন চেনে; <code>-sC</code> ডিফল্ট NSE স্ক্রিপ্ট চালায়।"},
  {en:"<b>Enumeration</b> digs into each service: SMB shares (<code>enum4linux</code>), web directories (<code>gobuster</code>), FTP anonymous login.",bn:"<b>এনুমারেশন</b> প্রতিটি সার্ভিসে গভীরে যায়: SMB শেয়ার (<code>enum4linux</code>), ওয়েব ডিরেক্টরি (<code>gobuster</code>), FTP anonymous লগইন।"},
  {en:"Scans are noisy and logged by IDS — exactly why you only scan with permission.",bn:"স্ক্যান শব্দ করে এবং IDS লগ রাখে — ঠিক এই কারণেই শুধু অনুমতি নিয়ে স্ক্যান করবেন।"}
 ],
 dia:{t:"seq",actors:[{en:"Nmap (Kali)",bn:"Nmap (Kali)"},{en:"Target port 22",bn:"টার্গেট পোর্ট 22"},{en:"Target port 23",bn:"টার্গেট পোর্ট 23"}],col:220,msgs:[
  {f:0,t:1,l:{en:"SYN",bn:"SYN"}},
  {f:1,t:0,l:{en:"SYN-ACK → open",bn:"SYN-ACK → খোলা"},hi:1},
  {f:0,t:1,l:{en:"RST (no handshake)",bn:"RST (হ্যান্ডশেক নয়)"}},
  {f:0,t:2,l:{en:"SYN",bn:"SYN"}},
  {f:2,t:0,l:{en:"RST → closed",bn:"RST → বন্ধ"}}],
  cap:{en:"A SYN scan reads the answer to step one of the handshake and then resets, so open ports are found without a full connection.",bn:"SYN স্ক্যান হ্যান্ডশেকের প্রথম ধাপের উত্তর পড়ে রিসেট করে দেয়, তাই পুরো কানেকশন ছাড়াই খোলা পোর্ট পাওয়া যায়।"}},
 cmd:"# Lab range only\nnmap -sn 192.168.56.0/24\nsudo nmap -sS -sV -sC -O -p- 192.168.56.101 -oN meta.txt\n# Enumerate SMB and web\nenum4linux -a 192.168.56.101\ngobuster dir -u http://192.168.56.101 -w /usr/share/wordlists/dirb/common.txt",
 terms:["-sS","-sV","-sC","-p-","NSE","Filtered","Enumeration","gobuster"],
 lab:{en:"Fully scan Metasploitable. List every open port with its service and version, then mark which versions look old enough to have public vulnerabilities.",bn:"Metasploitable পুরোপুরি স্ক্যান করুন। প্রতিটি খোলা পোর্ট, সার্ভিস ও ভার্সন তালিকা করুন, তারপর কোন ভার্সনগুলো পুরনো ও দুর্বল মনে হয় চিহ্নিত করুন।"},
 quiz:[
  {q:{en:"A port shows 'filtered'. What does it mean?",bn:"একটি পোর্ট 'filtered' দেখাচ্ছে। মানে কী?"},a:{en:"No reply came back; a firewall is probably dropping the probes.",bn:"কোনো উত্তর আসেনি; সম্ভবত ফায়ারওয়াল প্রোব ফেলে দিচ্ছে।"}},
  {q:{en:"Why scan with -p-?",bn:"-p- দিয়ে স্ক্যান কেন?"},a:{en:"It covers all 65,535 ports; by default Nmap checks only the top 1,000.",bn:"এটি সব ৬৫,৫৩৫টি পোর্ট দেখে; ডিফল্টে Nmap শুধু শীর্ষ ১,০০০টি দেখে।"}}
 ]
},
{
 n:19,
 title:{en:"Vulnerability assessment and CVSS",bn:"ভালনারেবিলিটি অ্যাসেসমেন্ট ও CVSS"},
 goal:{en:"Turn scan results into a prioritised list of real vulnerabilities with severity scores.",bn:"স্ক্যানের ফলাফলকে তীব্রতা স্কোরসহ বাস্তব দুর্বলতার অগ্রাধিকার তালিকায় রূপ দিন।"},
 pts:[
  {en:"<b>CVE</b> is the ID of a public vulnerability (for example CVE-2021-44228, Log4Shell). <b>CWE</b> is the weakness type.",bn:"<b>CVE</b> হলো পাবলিক দুর্বলতার আইডি (যেমন CVE-2021-44228, Log4Shell)। <b>CWE</b> হলো দুর্বলতার ধরন।"},
  {en:"<b>CVSS</b> scores 0–10: Low, Medium, High (7–8.9), Critical (9–10). Check CISA's KEV list for flaws exploited in the wild.",bn:"<b>CVSS</b> স্কোর ০–১০: Low, Medium, High (৭–৮.৯), Critical (৯–১০)। বাস্তবে ব্যবহৃত দুর্বলতার জন্য CISA-র KEV তালিকা দেখুন।"},
  {en:"<b>Scanners</b>: OpenVAS/Greenbone (free), Nessus, Nuclei. They produce false positives — always verify.",bn:"<b>স্ক্যানার</b>: OpenVAS/Greenbone (ফ্রি), Nessus, Nuclei। এগুলো ভুল পজিটিভ দেয় — সবসময় যাচাই করুন।"},
  {en:"<b>Prioritise</b> by severity × exposure × asset value, not CVSS alone.",bn:"<b>অগ্রাধিকার</b> দিন তীব্রতা × উন্মুক্ততা × সম্পদের মূল্য অনুযায়ী, শুধু CVSS দেখে নয়।"},
  {en:"Assessment finds and ranks; a penetration test proves impact by exploiting.",bn:"অ্যাসেসমেন্ট খুঁজে র‍্যাংক করে; পেনিট্রেশন টেস্ট এক্সপ্লয়েট করে প্রভাব প্রমাণ করে।"}
 ],
 dia:{t:"flow",nodes:[{en:"Scan",bn:"স্ক্যান"},{en:"Match CVEs",bn:"CVE মেলানো"},{en:"Verify",bn:"যাচাই",hi:1},{en:"Score and rank",bn:"স্কোর ও র‍্যাংক"},{en:"Remediate",bn:"সমাধান"}],
  edges:[{en:"versions",bn:"ভার্সন"},{en:"candidates",bn:"সম্ভাব্য"},{en:"real only",bn:"শুধু আসল"},{en:"fix list",bn:"তালিকা"}],bw:130,gap:86,
  cap:{en:"The verify step separates a professional report from a raw scanner dump.",bn:"যাচাইয়ের ধাপটাই একটি পেশাদার রিপোর্টকে কাঁচা স্ক্যানার আউটপুট থেকে আলাদা করে।"}},
 cmd:"# Find public exploits for a version Nmap found\nsearchsploit vsftpd 2.3.4\n# Nmap vulnerability scripts (lab only)\nnmap --script vuln 192.168.56.101\n# Template-based scanning\nnuclei -u http://192.168.56.101",
 terms:["CVE","CWE","CVSS","KEV","False positive","OpenVAS","Nessus","Patch management"],
 lab:{en:"Run <code>nmap --script vuln</code> and <code>searchsploit</code> against your Metasploitable versions. Pick the top five findings and score each with the CVSS 3.1 calculator.",bn:"আপনার Metasploitable-এর ভার্সনগুলোতে <code>nmap --script vuln</code> ও <code>searchsploit</code> চালান। শীর্ষ পাঁচটি ফলাফল বেছে CVSS 3.1 ক্যালকুলেটর দিয়ে স্কোর দিন।"},
 quiz:[
  {q:{en:"CVSS 9.8 on an isolated test box vs 7.5 on your public website — which first?",bn:"বিচ্ছিন্ন টেস্ট মেশিনে CVSS 9.8 আর পাবলিক ওয়েবসাইটে 7.5 — কোনটি আগে?"},a:{en:"Usually the public website: exposure and asset value matter as much as the score.",bn:"সাধারণত পাবলিক ওয়েবসাইট: উন্মুক্ততা ও সম্পদের মূল্য স্কোরের মতোই গুরুত্বপূর্ণ।"}},
  {q:{en:"What is a false positive?",bn:"ফলস পজিটিভ কী?"},a:{en:"A reported vulnerability that is not actually present.",bn:"রিপোর্টে দেখানো দুর্বলতা যা আসলে নেই।"}}
 ]
},
{
 n:20,
 title:{en:"Web attacks I: SQL injection",bn:"ওয়েব আক্রমণ ১: SQL ইনজেকশন"},
 goal:{en:"Understand how unsanitised input becomes database commands, exploit it in DVWA, and fix it properly.",bn:"অপরিশোধিত ইনপুট কীভাবে ডাটাবেস কমান্ডে পরিণত হয় তা বুঝুন, DVWA-তে এক্সপ্লয়েট করুন এবং সঠিকভাবে সমাধান করুন।"},
 pts:[
  {en:"Vulnerable code glues input into a query: <code>\"SELECT * FROM users WHERE id='\" + id + \"'\"</code>.",bn:"দুর্বল কোড ইনপুটকে সরাসরি কোয়েরিতে জুড়ে দেয়: <code>\"SELECT * FROM users WHERE id='\" + id + \"'\"</code>।"},
  {en:"Input <code>' OR '1'='1</code> makes the condition always true and returns every row.",bn:"ইনপুট <code>' OR '1'='1</code> শর্তকে সবসময় সত্য করে এবং সব সারি ফেরত দেয়।"},
  {en:"<b>Types</b>: in-band (UNION, error-based), blind (boolean, time-based), out-of-band.",bn:"<b>ধরন</b>: ইন-ব্যান্ড (UNION, এরর-ভিত্তিক), ব্লাইন্ড (বুলিয়ান, টাইম-ভিত্তিক), আউট-অব-ব্যান্ড।"},
  {en:"<b>Fix</b>: parameterised queries (prepared statements). Add least-privilege database accounts and input validation as extra layers.",bn:"<b>সমাধান</b>: প্যারামিটারাইজড কোয়েরি (প্রিপেয়ার্ড স্টেটমেন্ট)। অতিরিক্ত স্তর হিসেবে সীমিত-অনুমতির ডাটাবেস অ্যাকাউন্ট ও ইনপুট ভ্যালিডেশন।"},
  {en:"Escaping quotes by hand or blocking words like 'OR' is not a fix; attackers bypass blocklists.",bn:"হাতে কোট এস্কেপ করা বা 'OR'-এর মতো শব্দ ব্লক করা সমাধান নয়; আক্রমণকারী ব্লকলিস্ট এড়িয়ে যায়।"}
 ],
 dia:{t:"flow",nodes:[{en:"Input: ' OR '1'='1",bn:"ইনপুট: ' OR '1'='1"},{en:"App builds string",bn:"অ্যাপ স্ট্রিং বানায়",hi:1},{en:"Query always true",bn:"কোয়েরি সবসময় সত্য"},{en:"All rows leak",bn:"সব সারি ফাঁস"}],
  edges:[{en:"form field",bn:"ফর্ম ফিল্ড"},{en:"concatenated",bn:"জোড়া লাগানো"},{en:"database",bn:"ডাটাবেস"}],bw:160,gap:90,
  cap:{en:"The bug is at step two: building SQL by string concatenation. A prepared statement treats the input as data, so the attack has nothing to break.",bn:"ত্রুটি ধাপ দুইয়ে: স্ট্রিং জোড়া দিয়ে SQL তৈরি। প্রিপেয়ার্ড স্টেটমেন্ট ইনপুটকে শুধু ডেটা হিসেবে ধরে, ফলে আক্রমণ কিছুই ভাঙতে পারে না।"}},
 cmd:"# Vulnerable (PHP)\n$q = \"SELECT * FROM users WHERE id = '$id'\";\n\n# Fixed: prepared statement\n$stmt = $pdo->prepare(\"SELECT * FROM users WHERE id = ?\");\n$stmt->execute([$id]);\n\n# Lab only: automated testing against DVWA\nsqlmap -u \"http://192.168.56.101/dvwa/vulnerabilities/sqli/?id=1&Submit=Submit\" --cookie=\"PHPSESSID=...; security=low\" --dbs",
 terms:["SQLi","UNION","Blind SQLi","Prepared statement","sqlmap","CWE-89"],
 lab:{en:"In DVWA (security: low) extract usernames manually with <code>' UNION SELECT user, password FROM users#</code>. Then read DVWA's 'impossible' source code and point out the line that prevents the attack.",bn:"DVWA-তে (security: low) হাতে <code>' UNION SELECT user, password FROM users#</code> দিয়ে ইউজারনেম বের করুন। তারপর DVWA-র 'impossible' সোর্স কোড পড়ে কোন লাইন আক্রমণ ঠেকায় তা দেখান।"},
 quiz:[
  {q:{en:"What is the correct fix for SQL injection?",bn:"SQL ইনজেকশনের সঠিক সমাধান কী?"},a:{en:"Parameterised queries / prepared statements.",bn:"প্যারামিটারাইজড কোয়েরি / প্রিপেয়ার্ড স্টেটমেন্ট।"}},
  {q:{en:"The page never shows errors or data, but takes 5 seconds when you add SLEEP(5). What type is it?",bn:"পেজে কোনো এরর বা ডেটা দেখায় না, কিন্তু SLEEP(5) দিলে ৫ সেকেন্ড দেরি হয়। কোন ধরন?"},a:{en:"Time-based blind SQL injection.",bn:"টাইম-ভিত্তিক ব্লাইন্ড SQL ইনজেকশন।"}}
 ]
}
);
