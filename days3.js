// Days 21–30 · Offensive security (lab) + Defence and advanced
window.DAYS = window.DAYS || [];
window.DAYS.push(
{
 n:21,
 title:{en:"Web attacks II: XSS, CSRF, IDOR and the OWASP Top 10",bn:"ওয়েব আক্রমণ ২: XSS, CSRF, IDOR ও OWASP Top 10"},
 goal:{en:"Recognise the most common web flaws and know the standard fix for each.",bn:"সবচেয়ে সাধারণ ওয়েব ত্রুটিগুলো চিনুন এবং প্রতিটির প্রচলিত সমাধান জানুন।"},
 pts:[
  {en:"<b>XSS</b>: the site echoes attacker input as HTML, so attacker JavaScript runs in victims' browsers. Types: reflected, stored, DOM. Fix: output encoding + Content-Security-Policy.",bn:"<b>XSS</b>: সাইট আক্রমণকারীর ইনপুট HTML হিসেবে দেখায়, ফলে আক্রমণকারীর JavaScript ভিকটিমের ব্রাউজারে চলে। ধরন: রিফ্লেক্টেড, স্টোর্ড, DOM। সমাধান: আউটপুট এনকোডিং + Content-Security-Policy।"},
  {en:"<b>CSRF</b>: a malicious page makes your logged-in browser send a request (for example 'transfer money'). Fix: anti-CSRF tokens and SameSite cookies.",bn:"<b>CSRF</b>: একটি ক্ষতিকর পেজ আপনার লগইন করা ব্রাউজার দিয়ে রিকোয়েস্ট পাঠায় (যেমন 'টাকা পাঠাও')। সমাধান: অ্যান্টি-CSRF টোকেন ও SameSite কুকি।"},
  {en:"<b>IDOR</b>: changing <code>/invoice?id=1001</code> to <code>1002</code> shows someone else's invoice. Fix: check ownership on the server for every object.",bn:"<b>IDOR</b>: <code>/invoice?id=1001</code> বদলে <code>1002</code> করলে অন্যের ইনভয়েস দেখা যায়। সমাধান: প্রতিটি অবজেক্টে সার্ভারে মালিকানা যাচাই।"},
  {en:"<b>OWASP Top 10 (2021)</b>: Broken access control, Cryptographic failures, Injection, Insecure design, Security misconfiguration, Vulnerable components, Authentication failures, Integrity failures, Logging failures, SSRF.",bn:"<b>OWASP Top 10 (2021)</b>: ব্রোকেন অ্যাক্সেস কন্ট্রোল, ক্রিপ্টোগ্রাফিক ব্যর্থতা, ইনজেকশন, অনিরাপদ ডিজাইন, ভুল কনফিগারেশন, দুর্বল কম্পোনেন্ট, অথেনটিকেশন ব্যর্থতা, ইন্টেগ্রিটি ব্যর্থতা, লগিং ব্যর্থতা, SSRF।"},
  {en:"PortSwigger Web Security Academy has free labs for every one of these.",bn:"PortSwigger Web Security Academy-তে এর প্রতিটির জন্য ফ্রি ল্যাব আছে।"}
 ],
 dia:{t:"seq",actors:[{en:"Attacker",bn:"আক্রমণকারী"},{en:"Vulnerable site",bn:"দুর্বল সাইট"},{en:"Victim browser",bn:"ভিকটিম ব্রাউজার"}],col:220,msgs:[
  {f:0,t:1,l:{en:"Posts comment with <script>",bn:"<script>সহ কমেন্ট পোস্ট"}},
  {f:2,t:1,l:{en:"Opens the page",bn:"পেজ খোলে"}},
  {f:1,t:2,l:{en:"Page + attacker script",bn:"পেজ + আক্রমণকারীর স্ক্রিপ্ট"},hi:1},
  {f:2,t:0,l:{en:"Script sends cookie",bn:"স্ক্রিপ্ট কুকি পাঠায়"},hi:1}],
  cap:{en:"Stored XSS: the site saves the script once and serves it to every visitor; encoding output on the way out breaks the chain.",bn:"স্টোর্ড XSS: সাইট একবার স্ক্রিপ্ট সংরক্ষণ করে প্রতিটি ভিজিটরকে দেখায়; আউটপুটের সময় এনকোডিং করলে চেইন ভেঙে যায়।"}},
 cmd:"# Classic XSS test payload (lab only)\n<script>alert(document.domain)</script>\n\n# Fix in JavaScript: insert as text, never as HTML\nel.textContent = userInput;\n\n# Response header that blocks inline scripts\nContent-Security-Policy: default-src 'self'; script-src 'self'",
 terms:["XSS","CSRF","IDOR","SSRF","CSP","Output encoding","OWASP Top 10"],
 lab:{en:"In DVWA, complete the reflected and stored XSS labs on low, then try medium. In OWASP Juice Shop, find one IDOR by changing an ID in a request with Burp.",bn:"DVWA-তে low লেভেলে রিফ্লেক্টেড ও স্টোর্ড XSS ল্যাব শেষ করুন, তারপর medium চেষ্টা করুন। OWASP Juice Shop-এ Burp দিয়ে রিকোয়েস্টের ID বদলে একটি IDOR খুঁজুন।"},
 quiz:[
  {q:{en:"Which OWASP category does IDOR belong to?",bn:"IDOR কোন OWASP ক্যাটাগরির অন্তর্গত?"},a:{en:"A01 Broken Access Control.",bn:"A01 Broken Access Control।"}},
  {q:{en:"Stored vs reflected XSS?",bn:"স্টোর্ড বনাম রিফ্লেক্টেড XSS?"},a:{en:"Stored is saved on the server and hits every viewer; reflected comes back only in the response to a crafted link.",bn:"স্টোর্ড সার্ভারে সংরক্ষিত থাকে ও প্রত্যেক দর্শককে আক্রান্ত করে; রিফ্লেক্টেড শুধু বিশেষ লিংকের রেসপন্সে ফেরত আসে।"}}
 ]
},
{
 n:22,
 title:{en:"Exploitation with Metasploit",bn:"Metasploit দিয়ে এক্সপ্লয়টেশন"},
 goal:{en:"Use a framework to exploit a known vulnerability in your lab and understand payloads and shells.",bn:"ল্যাবে একটি পরিচিত দুর্বলতা ফ্রেমওয়ার্ক দিয়ে এক্সপ্লয়েট করুন এবং পেলোড ও শেল বুঝুন।"},
 pts:[
  {en:"<b>Exploit</b> = code that triggers the bug. <b>Payload</b> = what runs afterwards (a shell, Meterpreter).",bn:"<b>এক্সপ্লয়েট</b> = যে কোড ত্রুটিটি সক্রিয় করে। <b>পেলোড</b> = এরপর যা চলে (শেল, Meterpreter)।"},
  {en:"<b>Bind shell</b>: target listens, you connect. <b>Reverse shell</b>: target connects back to you — passes most inbound firewalls.",bn:"<b>বাইন্ড শেল</b>: টার্গেট শোনে, আপনি সংযোগ করেন। <b>রিভার্স শেল</b>: টার্গেট আপনার দিকে সংযোগ করে — বেশিরভাগ ইনবাউন্ড ফায়ারওয়াল পেরিয়ে যায়।"},
  {en:"Workflow: <code>search</code> → <code>use</code> → <code>set RHOSTS/LHOST</code> → <code>check</code> → <code>run</code>.",bn:"কাজের ধারা: <code>search</code> → <code>use</code> → <code>set RHOSTS/LHOST</code> → <code>check</code> → <code>run</code>।"},
  {en:"<b>Post-exploitation</b>: collect system info, credentials, and pivot — then document everything for the report.",bn:"<b>পোস্ট-এক্সপ্লয়টেশন</b>: সিস্টেম তথ্য, ক্রেডেনশিয়াল সংগ্রহ ও পিভট — তারপর রিপোর্টের জন্য সব নথিভুক্ত।"},
  {en:"Defender's view: every one of these steps produced a log line or network flow you could have caught.",bn:"ডিফেন্ডারের দৃষ্টিতে: প্রতিটি ধাপ একটি লগ লাইন বা নেটওয়ার্ক ফ্লো তৈরি করেছে যা ধরা যেত।"}
 ],
 dia:{t:"flow",nodes:[{en:"Recon",bn:"রিকন"},{en:"Exploit",bn:"এক্সপ্লয়েট"},{en:"Payload runs",bn:"পেলোড চলে"},{en:"Reverse shell",bn:"রিভার্স শেল",hi:1},{en:"Post-exploit",bn:"পোস্ট-এক্সপ্লয়েট"}],
  edges:[{en:"vsftpd 2.3.4",bn:"vsftpd 2.3.4"},{en:"triggers bug",bn:"ত্রুটি সক্রিয়"},{en:"connects out",bn:"বাইরে সংযোগ"},{en:"report",bn:"রিপোর্ট"}],bw:130,gap:90,
  cap:{en:"The reverse shell is outbound from the target, which is why egress filtering — not just inbound rules — matters.",bn:"রিভার্স শেল টার্গেট থেকে বাইরের দিকে যায়, তাই শুধু ইনবাউন্ড নয়, আউটবাউন্ড (egress) ফিল্টারিংও জরুরি।"}},
 cmd:"# Lab only: Metasploitable 2\nmsfconsole -q\nsearch vsftpd\nuse exploit/unix/ftp/vsftpd_234_backdoor\nset RHOSTS 192.168.56.101\nrun\n# In the shell\nid; uname -a; hostname",
 terms:["Exploit","Payload","Meterpreter","Reverse shell","Bind shell","LHOST","RHOSTS","Pivoting"],
 lab:{en:"Exploit vsftpd 2.3.4 and one other service (for example Samba usermap_script) on Metasploitable. For each, write: vulnerability, CVE, evidence (screenshot of <code>id</code>), and the fix.",bn:"Metasploitable-এ vsftpd 2.3.4 ও আরেকটি সার্ভিস (যেমন Samba usermap_script) এক্সপ্লয়েট করুন। প্রতিটির জন্য লিখুন: দুর্বলতা, CVE, প্রমাণ (<code>id</code>-এর স্ক্রিনশট) এবং সমাধান।"},
 quiz:[
  {q:{en:"Why do attackers prefer reverse shells?",bn:"আক্রমণকারীরা রিভার্স শেল কেন পছন্দ করে?"},a:{en:"Outbound connections are usually allowed while inbound ones are blocked.",bn:"সাধারণত আউটবাউন্ড সংযোগ অনুমোদিত থাকে, ইনবাউন্ড ব্লক থাকে।"}},
  {q:{en:"What is the real fix for the vsftpd backdoor?",bn:"vsftpd ব্যাকডোরের আসল সমাধান কী?"},a:{en:"Replace the compromised build with a clean, current version and restrict FTP exposure.",bn:"আক্রান্ত বিল্ড সরিয়ে পরিষ্কার, সর্বশেষ ভার্সন বসানো এবং FTP-র উন্মুক্ততা সীমিত করা।"}}
 ]
},
{
 n:23,
 title:{en:"Password attacks and privilege escalation",bn:"পাসওয়ার্ড আক্রমণ ও প্রিভিলেজ এস্কেলেশন"},
 goal:{en:"Crack weak hashes, then climb from a normal user to root or administrator in your lab.",bn:"দুর্বল হ্যাশ ক্র্যাক করুন, তারপর ল্যাবে সাধারণ ইউজার থেকে root বা অ্যাডমিনে উঠুন।"},
 pts:[
  {en:"<b>Online attacks</b> guess against a live login (Hydra) — slow and logged. <b>Offline attacks</b> crack stolen hashes (Hashcat, John) — fast.",bn:"<b>অনলাইন আক্রমণ</b> চালু লগইনে অনুমান করে (Hydra) — ধীর ও লগ হয়। <b>অফলাইন আক্রমণ</b> চুরি করা হ্যাশ ক্র্যাক করে (Hashcat, John) — দ্রুত।"},
  {en:"<b>Techniques</b>: dictionary (rockyou.txt), rules, brute force, credential stuffing with leaked passwords.",bn:"<b>কৌশল</b>: ডিকশনারি (rockyou.txt), রুলস, ব্রুট ফোর্স, ফাঁস হওয়া পাসওয়ার্ড দিয়ে ক্রেডেনশিয়াল স্টাফিং।"},
  {en:"<b>Linux privesc</b>: sudo rules, SUID binaries, writable cron jobs, kernel exploits, passwords in config files.",bn:"<b>লিনাক্স প্রিভএস্ক</b>: sudo রুলস, SUID বাইনারি, লেখা-যোগ্য cron জব, কার্নেল এক্সপ্লয়েট, কনফিগ ফাইলে পাসওয়ার্ড।"},
  {en:"<b>Windows privesc</b>: unquoted service paths, weak service permissions, stored credentials, AlwaysInstallElevated, token abuse.",bn:"<b>উইন্ডোজ প্রিভএস্ক</b>: আনকোটেড সার্ভিস পাথ, দুর্বল সার্ভিস পারমিশন, সংরক্ষিত ক্রেডেনশিয়াল, AlwaysInstallElevated, টোকেন অপব্যবহার।"},
  {en:"<b>Defence</b>: MFA, lockout and rate limits, strong hashing, patching, least privilege, and running LinPEAS/WinPEAS yourself first.",bn:"<b>প্রতিরক্ষা</b>: MFA, লকআউট ও রেট লিমিট, শক্তিশালী হ্যাশিং, প্যাচিং, লিস্ট প্রিভিলেজ, এবং নিজেই আগে LinPEAS/WinPEAS চালানো।"}
 ],
 dia:{t:"flow",nodes:[{en:"Low-priv shell",bn:"সাধারণ শেল"},{en:"Enumerate",bn:"এনুমারেট"},{en:"Misconfiguration",bn:"ভুল কনফিগারেশন",hi:1},{en:"Abuse it",bn:"অপব্যবহার"},{en:"root / SYSTEM",bn:"root / SYSTEM"}],
  edges:[{en:"whoami",bn:"whoami"},{en:"LinPEAS",bn:"LinPEAS"},{en:"GTFOBins",bn:"GTFOBins"},{en:"full control",bn:"পূর্ণ নিয়ন্ত্রণ"}],bw:140,gap:84,
  cap:{en:"Privilege escalation is mostly patient enumeration; the exploit is usually a misconfiguration, not a zero-day.",bn:"প্রিভিলেজ এস্কেলেশন মূলত ধৈর্যশীল এনুমারেশন; এক্সপ্লয়েট সাধারণত ভুল কনফিগারেশন, জিরো-ডে নয়।"}},
 cmd:"# Offline cracking (lab hashes only)\nhashcat -m 0 hashes.txt /usr/share/wordlists/rockyou.txt\njohn --wordlist=/usr/share/wordlists/rockyou.txt shadow.txt\n# Online guessing against your lab SSH\nhydra -l msfadmin -P small.txt ssh://192.168.56.101\n# Linux privesc checks\nsudo -l\nfind / -perm -4000 2>/dev/null\ncat /etc/crontab",
 terms:["Hashcat","John","Hydra","rockyou.txt","Credential stuffing","Privesc","SUID","LinPEAS"],
 lab:{en:"Copy Metasploitable's <code>/etc/shadow</code> (after rooting it on Day 22) and crack it with John. Then log in as a normal user and find one way to root using <code>sudo -l</code> or a SUID binary.",bn:"Metasploitable-এর <code>/etc/shadow</code> কপি করুন (দিন ২২-এ root পাওয়ার পর) এবং John দিয়ে ক্র্যাক করুন। তারপর সাধারণ ইউজার হিসেবে লগইন করে <code>sudo -l</code> বা SUID বাইনারি দিয়ে root হওয়ার একটি উপায় খুঁজুন।"},
 quiz:[
  {q:{en:"Why is offline cracking faster than online?",bn:"অফলাইন ক্র্যাকিং অনলাইনের চেয়ে দ্রুত কেন?"},a:{en:"No network delay, no lockout — a GPU can test billions of fast hashes per second.",bn:"নেটওয়ার্ক দেরি বা লকআউট নেই — একটি GPU প্রতি সেকেন্ডে শত কোটি দ্রুত হ্যাশ পরীক্ষা করতে পারে।"}},
  {q:{en:"sudo -l shows (root) NOPASSWD: /usr/bin/vim. Risk?",bn:"sudo -l দেখাচ্ছে (root) NOPASSWD: /usr/bin/vim। ঝুঁকি কী?"},a:{en:"vim can spawn a shell (:!sh), giving instant root.",bn:"vim থেকে শেল খোলা যায় (:!sh), ফলে সঙ্গে সঙ্গে root।"}}
 ]
},
{
 n:24,
 title:{en:"Logging, SIEM and the SOC",bn:"লগিং, SIEM ও SOC"},
 goal:{en:"Understand how a Security Operations Centre collects logs, writes detections and triages alerts.",bn:"সিকিউরিটি অপারেশনস সেন্টার কীভাবে লগ সংগ্রহ করে, ডিটেকশন লেখে ও অ্যালার্ট যাচাই করে — বুঝুন।"},
 pts:[
  {en:"<b>Log sources</b>: Windows events and Sysmon, Linux auth logs, firewall, proxy, DNS, EDR, cloud audit logs.",bn:"<b>লগের উৎস</b>: Windows ইভেন্ট ও Sysmon, Linux auth লগ, ফায়ারওয়াল, প্রক্সি, DNS, EDR, ক্লাউড অডিট লগ।"},
  {en:"<b>SIEM</b> (Splunk, Microsoft Sentinel, Elastic, Wazuh) collects, normalises, correlates and alerts.",bn:"<b>SIEM</b> (Splunk, Microsoft Sentinel, Elastic, Wazuh) সংগ্রহ, স্বাভাবিকীকরণ, পারস্পরিক সম্পর্ক বিশ্লেষণ ও অ্যালার্ট করে।"},
  {en:"<b>SOC tiers</b>: L1 triages alerts, L2 investigates, L3 hunts threats and builds detections.",bn:"<b>SOC স্তর</b>: L1 অ্যালার্ট যাচাই করে, L2 তদন্ত করে, L3 থ্রেট হান্ট করে ও ডিটেকশন বানায়।"},
  {en:"<b>Detection example</b>: more than 10 failed logons followed by a success from the same IP within 5 minutes = possible brute force.",bn:"<b>ডিটেকশন উদাহরণ</b>: একই IP থেকে ৫ মিনিটে ১০টির বেশি ব্যর্থ লগইনের পর একটি সফল লগইন = সম্ভাব্য ব্রুট ফোর্স।"},
  {en:"Sigma rules describe detections in a vendor-neutral format; tune them to cut false positives and alert fatigue.",bn:"Sigma রুল ভেন্ডর-নিরপেক্ষ ফরম্যাটে ডিটেকশন বর্ণনা করে; ফলস পজিটিভ ও অ্যালার্ট ক্লান্তি কমাতে টিউন করুন।"}
 ],
 dia:{t:"flow",nodes:[{en:"Log sources",bn:"লগ উৎস"},{en:"Collector",bn:"কালেক্টর"},{en:"SIEM rules",bn:"SIEM রুল",hi:1},{en:"Alert",bn:"অ্যালার্ট"},{en:"Analyst triage",bn:"অ্যানালিস্ট যাচাই"}],
  edges:[{en:"agents",bn:"এজেন্ট"},{en:"normalise",bn:"স্বাভাবিকীকরণ"},{en:"correlate",bn:"সম্পর্ক"},{en:"ticket",bn:"টিকিট"}],bw:130,gap:86,
  cap:{en:"Logs are worthless until a rule turns them into an alert a person reads; missing log sources are the most common SOC blind spot.",bn:"রুল অ্যালার্টে রূপ না দেওয়া পর্যন্ত লগের মূল্য নেই; লগ উৎস না থাকাই SOC-এর সবচেয়ে সাধারণ অন্ধ জায়গা।"}},
 cmd:"# Quick brute-force hunt on a Linux box\ngrep \"Failed password\" /var/log/auth.log | awk '{print $(NF-3)}' | sort | uniq -c | sort -nr | head\n\n# Splunk SPL example\nindex=wineventlog EventCode=4625\n| stats count by src_ip, user\n| where count > 10\n\n# Microsoft Sentinel KQL example\nSecurityEvent | where EventID == 4625\n| summarize fails=count() by IpAddress, bin(TimeGenerated, 5m)\n| where fails > 10",
 terms:["SIEM","SOC","EDR","Sysmon","Correlation","Sigma","Alert fatigue","Threat hunting"],
 lab:{en:"Install Wazuh (free, single-node OVA) and add one Linux and one Windows agent. Trigger failed SSH logins from Kali and find the alert in the dashboard.",bn:"Wazuh (ফ্রি, single-node OVA) ইনস্টল করে একটি Linux ও একটি Windows এজেন্ট যুক্ত করুন। Kali থেকে ব্যর্থ SSH লগইন ঘটিয়ে ড্যাশবোর্ডে অ্যালার্টটি খুঁজুন।"},
 quiz:[
  {q:{en:"What does 'correlation' mean in a SIEM?",bn:"SIEM-এ 'correlation' মানে কী?"},a:{en:"Linking events from different sources or times into one suspicious pattern.",bn:"বিভিন্ন উৎস বা সময়ের ইভেন্টকে একটি সন্দেহজনক প্যাটার্নে যুক্ত করা।"}},
  {q:{en:"An L1 analyst sees 300 identical low-value alerts a day. What should happen?",bn:"L1 অ্যানালিস্ট প্রতিদিন ৩০০টি একই রকম কম-গুরুত্বের অ্যালার্ট দেখছেন। কী করা উচিত?"},a:{en:"Tune or suppress the rule; alert fatigue hides real attacks.",bn:"রুলটি টিউন বা সাপ্রেস করা; অ্যালার্ট ক্লান্তি আসল আক্রমণ ঢেকে দেয়।"}}
 ]
},
{
 n:25,
 title:{en:"Incident response",bn:"ইনসিডেন্ট রেসপন্স"},
 goal:{en:"Follow the NIST incident-response lifecycle and know the first moves when a breach is confirmed.",bn:"NIST ইনসিডেন্ট রেসপন্স লাইফসাইকেল অনুসরণ করুন এবং লঙ্ঘন নিশ্চিত হলে প্রথম পদক্ষেপগুলো জানুন।"},
 pts:[
  {en:"<b>Preparation</b>: an IR plan, contact list, playbooks, backups tested, logging in place — before anything happens.",bn:"<b>প্রস্তুতি</b>: IR প্ল্যান, যোগাযোগ তালিকা, প্লেবুক, পরীক্ষিত ব্যাকআপ, লগিং — কিছু ঘটার আগেই।"},
  {en:"<b>Detection and analysis</b>: confirm it is real, decide scope and severity, start a timeline.",bn:"<b>শনাক্তকরণ ও বিশ্লেষণ</b>: সত্যিই ঘটেছে কিনা নিশ্চিত করা, পরিধি ও তীব্রতা নির্ধারণ, টাইমলাইন শুরু।"},
  {en:"<b>Containment</b>: isolate hosts (network, not power off — memory holds evidence), disable compromised accounts, block IOCs.",bn:"<b>নিয়ন্ত্রণ</b>: হোস্ট বিচ্ছিন্ন করুন (নেটওয়ার্ক থেকে, বন্ধ করে নয় — মেমোরিতে প্রমাণ থাকে), আক্রান্ত অ্যাকাউন্ট বন্ধ, IOC ব্লক।"},
  {en:"<b>Eradication and recovery</b>: remove persistence, patch the entry point, restore from clean backups, monitor closely.",bn:"<b>নির্মূল ও পুনরুদ্ধার</b>: স্থায়িত্বের ব্যবস্থা সরান, প্রবেশপথ প্যাচ করুন, পরিষ্কার ব্যাকআপ থেকে ফেরান, কড়া নজর রাখুন।"},
  {en:"<b>Lessons learned</b>: a blameless review within two weeks; update controls and playbooks. In Bangladesh, BGD e-GOV CIRT handles national-level incident coordination.",bn:"<b>শিক্ষা গ্রহণ</b>: দুই সপ্তাহের মধ্যে দোষারোপহীন পর্যালোচনা; কন্ট্রোল ও প্লেবুক হালনাগাদ। বাংলাদেশে জাতীয় পর্যায়ের সমন্বয় করে BGD e-GOV CIRT।"}
 ],
 dia:{t:"cycle",items:[{en:"Preparation",bn:"প্রস্তুতি"},{en:"Detection and analysis",bn:"শনাক্ত ও বিশ্লেষণ"},{en:"Containment",bn:"নিয়ন্ত্রণ",hi:1},{en:"Eradication and recovery",bn:"নির্মূল ও পুনরুদ্ধার"},{en:"Lessons learned",bn:"শিক্ষা গ্রহণ"}],center:{en:"NIST SP 800-61",bn:"NIST SP 800-61"},
  cap:{en:"Incident response is a loop: every lessons-learned review feeds back into better preparation for the next incident.",bn:"ইনসিডেন্ট রেসপন্স একটি চক্র: প্রতিটি শিক্ষা-পর্যালোচনা পরের ঘটনার জন্য প্রস্তুতিকে আরও ভালো করে।"}},
 cmd:"# First-look triage on a suspect Linux host\nw; last -n 20\nps auxf --sort=-%cpu | head\nss -tnp state established\ncrontab -l; ls -la /etc/cron.*\n# Windows\nGet-Process | Sort CPU -Desc | Select -First 10\nGet-NetTCPConnection -State Established\nGet-ScheduledTask | Where State -eq Ready",
 terms:["IR plan","Playbook","Containment","Eradication","Timeline","Blameless review","CIRT"],
 lab:{en:"Write a one-page ransomware playbook for a small office: who to call, how to isolate a PC, what not to do (do not pay first, do not wipe), and how to restore.",bn:"একটি ছোট অফিসের জন্য এক পাতার র‍্যানসমওয়্যার প্লেবুক লিখুন: কাকে ফোন করবেন, পিসি কীভাবে বিচ্ছিন্ন করবেন, কী করবেন না (আগে টাকা দেবেন না, মুছে ফেলবেন না), কীভাবে পুনরুদ্ধার করবেন।"},
 quiz:[
  {q:{en:"Why disconnect from the network instead of pulling the power?",bn:"বিদ্যুৎ বন্ধ না করে নেটওয়ার্ক থেকে বিচ্ছিন্ন কেন?"},a:{en:"Powering off destroys volatile memory, which may hold keys, processes and attacker tools.",bn:"বিদ্যুৎ বন্ধ করলে অস্থায়ী মেমোরি মুছে যায়, যেখানে কী, প্রসেস ও আক্রমণকারীর টুল থাকতে পারে।"}},
  {q:{en:"Which phase includes disabling a compromised account?",bn:"আক্রান্ত অ্যাকাউন্ট বন্ধ করা কোন ধাপে?"},a:{en:"Containment.",bn:"নিয়ন্ত্রণ (Containment)।"}}
 ]
},
{
 n:26,
 title:{en:"Digital forensics",bn:"ডিজিটাল ফরেনসিক"},
 goal:{en:"Collect and analyse evidence in a way that stands up in court and answers what happened.",bn:"আদালতে গ্রহণযোগ্যভাবে প্রমাণ সংগ্রহ ও বিশ্লেষণ করুন এবং কী ঘটেছে তার উত্তর দিন।"},
 pts:[
  {en:"<b>Order of volatility</b>: collect CPU/RAM first, then network state, then disk, then backups.",bn:"<b>অস্থিরতার ক্রম</b>: প্রথমে CPU/RAM, তারপর নেটওয়ার্ক অবস্থা, তারপর ডিস্ক, শেষে ব্যাকআপ সংগ্রহ।"},
  {en:"<b>Chain of custody</b>: record who handled the evidence, when and why — every transfer is signed.",bn:"<b>চেইন অব কাস্টডি</b>: কে, কখন ও কেন প্রমাণ নাড়াচাড়া করেছে তা লিখে রাখুন — প্রতিটি হস্তান্তর স্বাক্ষরিত।"},
  {en:"<b>Work on copies</b>: make a bit-for-bit image, hash it, use a write blocker, and analyse only the copy.",bn:"<b>কপিতে কাজ করুন</b>: বিট-বাই-বিট ইমেজ তৈরি করুন, হ্যাশ করুন, রাইট ব্লকার ব্যবহার করুন এবং শুধু কপি বিশ্লেষণ করুন।"},
  {en:"<b>Tools</b>: FTK Imager, Autopsy, Volatility (memory), KAPE, Eric Zimmerman's tools for Windows artefacts.",bn:"<b>টুল</b>: FTK Imager, Autopsy, Volatility (মেমোরি), KAPE, Windows আর্টিফ্যাক্টের জন্য Eric Zimmerman-এর টুল।"},
  {en:"<b>Windows artefacts</b>: Prefetch (programs run), registry Run keys, browser history, $MFT timestamps, event logs.",bn:"<b>Windows আর্টিফ্যাক্ট</b>: Prefetch (চালানো প্রোগ্রাম), রেজিস্ট্রি Run কী, ব্রাউজার হিস্টরি, $MFT টাইমস্ট্যাম্প, ইভেন্ট লগ।"}
 ],
 dia:{t:"flow",nodes:[{en:"Identify",bn:"শনাক্ত"},{en:"Acquire image",bn:"ইমেজ সংগ্রহ"},{en:"Hash and seal",bn:"হ্যাশ ও সিল",hi:1},{en:"Analyse copy",bn:"কপি বিশ্লেষণ"},{en:"Report",bn:"রিপোর্ট"}],
  edges:[{en:"RAM first",bn:"আগে RAM"},{en:"write blocker",bn:"রাইট ব্লকার"},{en:"custody log",bn:"কাস্টডি লগ"},{en:"timeline",bn:"টাইমলাইন"}],bw:130,gap:90,
  cap:{en:"The hash taken at acquisition proves later that the evidence was never altered; without it the analysis may be thrown out.",bn:"সংগ্রহের সময় নেওয়া হ্যাশ পরে প্রমাণ করে যে প্রমাণ কখনো বদলানো হয়নি; এটি ছাড়া বিশ্লেষণ বাতিল হতে পারে।"}},
 cmd:"# Image a disk and hash it (Linux, lab)\nsudo dd if=/dev/sdb of=evidence.img bs=4M status=progress\nsha256sum evidence.img > evidence.sha256\n# Memory analysis with Volatility 3\nvol -f memory.raw windows.pslist\nvol -f memory.raw windows.netscan\nvol -f memory.raw windows.malfind",
 terms:["Order of volatility","Chain of custody","Write blocker","Disk image","Volatility","Autopsy","Prefetch","Timeline"],
 lab:{en:"Download a public practice image (for example from the Digital Corpora site or a CyberDefenders challenge). Open it in Autopsy and build a timeline of the suspect's last day of activity.",bn:"একটি পাবলিক প্র্যাকটিস ইমেজ ডাউনলোড করুন (যেমন Digital Corpora সাইট বা CyberDefenders চ্যালেঞ্জ থেকে)। Autopsy-তে খুলে সন্দেহভাজনের শেষ দিনের কার্যকলাপের টাইমলাইন তৈরি করুন।"},
 quiz:[
  {q:{en:"Why analyse a copy instead of the original?",bn:"আসলটির বদলে কপি বিশ্লেষণ কেন?"},a:{en:"Any change to the original destroys its value as evidence.",bn:"আসলটিতে যেকোনো পরিবর্তন প্রমাণ হিসেবে এর মূল্য নষ্ট করে।"}},
  {q:{en:"Which is collected first: disk or RAM?",bn:"কোনটি আগে সংগ্রহ করবেন: ডিস্ক না RAM?"},a:{en:"RAM — it is the most volatile.",bn:"RAM — এটি সবচেয়ে অস্থায়ী।"}}
 ]
},
{
 n:27,
 title:{en:"Malware analysis fundamentals",bn:"ম্যালওয়্যার বিশ্লেষণের মৌলিক বিষয়"},
 goal:{en:"Safely triage a suspicious file with static and dynamic analysis and extract indicators.",bn:"স্ট্যাটিক ও ডায়নামিক বিশ্লেষণে সন্দেহজনক ফাইল নিরাপদে যাচাই করুন এবং ইন্ডিকেটর বের করুন।"},
 pts:[
  {en:"<b>Safety first</b>: an isolated VM with no shared folders, snapshot taken, network simulated (INetSim, FakeNet-NG). Use FLARE VM or REMnux.",bn:"<b>নিরাপত্তা আগে</b>: শেয়ার্ড ফোল্ডারবিহীন বিচ্ছিন্ন ভিএম, স্ন্যাপশট নেওয়া, সিমুলেটেড নেটওয়ার্ক (INetSim, FakeNet-NG)। FLARE VM বা REMnux ব্যবহার করুন।"},
  {en:"<b>Static</b>: hash, strings, PE headers and imports, packer detection (Detect It Easy), YARA rules — without running it.",bn:"<b>স্ট্যাটিক</b>: হ্যাশ, strings, PE হেডার ও ইমপোর্ট, প্যাকার শনাক্তকরণ (Detect It Easy), YARA রুল — না চালিয়েই।"},
  {en:"<b>Dynamic</b>: run it and watch processes (Procmon), registry, files and network; or use a sandbox such as ANY.RUN or CAPE.",bn:"<b>ডায়নামিক</b>: চালিয়ে প্রসেস (Procmon), রেজিস্ট্রি, ফাইল ও নেটওয়ার্ক পর্যবেক্ষণ; অথবা ANY.RUN বা CAPE-এর মতো স্যান্ডবক্স।"},
  {en:"<b>Advanced</b>: reverse engineering in Ghidra or IDA, debugging in x64dbg.",bn:"<b>অ্যাডভান্সড</b>: Ghidra বা IDA-তে রিভার্স ইঞ্জিনিয়ারিং, x64dbg-তে ডিবাগিং।"},
  {en:"Output: IOCs (hashes, domains, mutexes), behaviour summary, and a YARA or Sigma rule for detection.",bn:"ফলাফল: IOC (হ্যাশ, ডোমেইন, মিউটেক্স), আচরণের সারসংক্ষেপ এবং ডিটেকশনের জন্য YARA বা Sigma রুল।"}
 ],
 dia:{t:"flow",nodes:[{en:"Sample",bn:"নমুনা"},{en:"Static",bn:"স্ট্যাটিক"},{en:"Dynamic",bn:"ডায়নামিক"},{en:"Reverse engineer",bn:"রিভার্স ইঞ্জিনিয়ার"},{en:"IOCs + YARA",bn:"IOC + YARA",hi:1}],
  edges:[{en:"hash, strings",bn:"হ্যাশ, strings"},{en:"run in VM",bn:"ভিএমে চালান"},{en:"if needed",bn:"প্রয়োজনে"},{en:"detect",bn:"শনাক্ত"}],bw:130,gap:96,
  cap:{en:"Each stage costs more time; most triage stops after static and dynamic analysis once enough indicators are found.",bn:"প্রতিটি ধাপে সময় বেশি লাগে; যথেষ্ট ইন্ডিকেটর পেলে বেশিরভাগ যাচাই স্ট্যাটিক ও ডায়নামিক বিশ্লেষণেই শেষ হয়।"}},
 cmd:"# Static triage (inside REMnux or an isolated VM)\nsha256sum sample.exe\nfile sample.exe\nstrings -n 8 sample.exe | grep -iE \"http|\\.exe|reg|cmd\"\n\n# A tiny YARA rule\nrule Demo_Suspicious_Strings {\n  strings:\n    $a = \"cmd.exe /c\" ascii\n    $b = \"vssadmin delete shadows\" ascii nocase\n  condition:\n    uint16(0) == 0x5A4D and all of them\n}",
 terms:["Static analysis","Dynamic analysis","Sandbox","PE","Packer","YARA","Ghidra","REMnux"],
 lab:{en:"Look up a known-sample hash on VirusTotal (search only, do not upload private files). Read its behaviour tab and list five IOCs. Write a YARA rule using two of its strings.",bn:"VirusTotal-এ একটি পরিচিত নমুনার হ্যাশ খুঁজুন (শুধু সার্চ, ব্যক্তিগত ফাইল আপলোড নয়)। এর behaviour ট্যাব পড়ে পাঁচটি IOC তালিকা করুন। এর দুটি স্ট্রিং দিয়ে একটি YARA রুল লিখুন।"},
 quiz:[
  {q:{en:"Why would malware check for a virtual machine?",bn:"ম্যালওয়্যার কেন ভার্চুয়াল মেশিন আছে কিনা পরীক্ষা করে?"},a:{en:"To hide its real behaviour from analysts and sandboxes.",bn:"অ্যানালিস্ট ও স্যান্ডবক্স থেকে আসল আচরণ লুকাতে।"}},
  {q:{en:"Why might uploading a company file to VirusTotal be a mistake?",bn:"কোম্পানির ফাইল VirusTotal-এ আপলোড কেন ভুল হতে পারে?"},a:{en:"Uploads are shared with researchers; confidential data and your detection can leak to the attacker.",bn:"আপলোড গবেষকদের সঙ্গে শেয়ার হয়; গোপন তথ্য ও আপনার শনাক্তকরণের খবর আক্রমণকারীর কাছে পৌঁছাতে পারে।"}}
 ]
},
{
 n:28,
 title:{en:"Cloud and container security",bn:"ক্লাউড ও কন্টেইনার সিকিউরিটি"},
 goal:{en:"Know who secures what in the cloud and the misconfigurations behind most cloud breaches.",bn:"ক্লাউডে কে কী সুরক্ষিত রাখে এবং বেশিরভাগ ক্লাউড লঙ্ঘনের পেছনের ভুল কনফিগারেশন জানুন।"},
 pts:[
  {en:"<b>Shared responsibility</b>: the provider secures the cloud; you secure what you put in it — data, identities, configuration.",bn:"<b>শেয়ার্ড রেসপন্সিবিলিটি</b>: প্রোভাইডার ক্লাউড সুরক্ষিত রাখে; আপনি এতে যা রাখেন — ডেটা, আইডেন্টিটি, কনফিগারেশন — তা সুরক্ষিত রাখবেন।"},
  {en:"<b>Top failures</b>: public storage buckets, over-permissive IAM roles, leaked access keys in code, no MFA on root accounts, open security groups.",bn:"<b>প্রধান ব্যর্থতা</b>: পাবলিক স্টোরেজ বাকেট, অতিরিক্ত অনুমতির IAM রোল, কোডে ফাঁস হওয়া অ্যাক্সেস কী, root অ্যাকাউন্টে MFA না থাকা, খোলা সিকিউরিটি গ্রুপ।"},
  {en:"<b>Identity is the new perimeter</b>: least-privilege IAM, short-lived credentials, and audit logs (CloudTrail, Azure Activity Log) always on.",bn:"<b>আইডেন্টিটিই নতুন সীমানা</b>: লিস্ট-প্রিভিলেজ IAM, স্বল্পমেয়াদি ক্রেডেনশিয়াল এবং অডিট লগ (CloudTrail, Azure Activity Log) সবসময় চালু।"},
  {en:"<b>Containers</b>: minimal base images, scan for CVEs (Trivy), do not run as root, keep secrets out of images; Kubernetes needs RBAC and network policies.",bn:"<b>কন্টেইনার</b>: ন্যূনতম বেস ইমেজ, CVE স্ক্যান (Trivy), root হিসেবে না চালানো, ইমেজে সিক্রেট না রাখা; Kubernetes-এ RBAC ও নেটওয়ার্ক পলিসি দরকার।"},
  {en:"CSPM tools such as Prowler or ScoutSuite audit an account against CIS Benchmarks.",bn:"Prowler বা ScoutSuite-এর মতো CSPM টুল CIS Benchmark অনুযায়ী অ্যাকাউন্ট অডিট করে।"}
 ],
 dia:{t:"stack",items:[
  {l:{en:"Data",bn:"ডেটা"},r:{en:"Always you",bn:"সবসময় আপনি"},hi:1},
  {l:{en:"Identities and access",bn:"আইডেন্টিটি ও অ্যাক্সেস"},r:{en:"Always you",bn:"সবসময় আপনি"},hi:1},
  {l:{en:"Application",bn:"অ্যাপ্লিকেশন"},r:{en:"You in IaaS and PaaS; provider in SaaS",bn:"IaaS ও PaaS-এ আপনি; SaaS-এ প্রোভাইডার"}},
  {l:{en:"Operating system",bn:"অপারেটিং সিস্টেম"},r:{en:"You in IaaS; provider in PaaS and SaaS",bn:"IaaS-এ আপনি; PaaS ও SaaS-এ প্রোভাইডার"}},
  {l:{en:"Network and hosts",bn:"নেটওয়ার্ক ও হোস্ট"},r:{en:"Provider",bn:"প্রোভাইডার"}},
  {l:{en:"Physical data centre",bn:"ফিজিক্যাল ডেটা সেন্টার"},r:{en:"Provider",bn:"প্রোভাইডার"}}],
  cap:{en:"Whatever the service model, data and identity stay your job — which is why most cloud breaches are customer misconfigurations.",bn:"সার্ভিস মডেল যাই হোক, ডেটা ও আইডেন্টিটি আপনার দায়িত্ব — তাই বেশিরভাগ ক্লাউড লঙ্ঘন গ্রাহকের ভুল কনফিগারেশন।"}},
 cmd:"# Who am I in AWS?\naws sts get-caller-identity\n# Any public S3 buckets? (check each bucket's policy status)\naws s3api get-bucket-policy-status --bucket my-bucket\n# Audit an account against CIS\nprowler aws\n# Scan a container image\ntrivy image nginx:latest",
 terms:["Shared responsibility","IAM","Least privilege","S3 bucket","CSPM","CIS Benchmark","Trivy","RBAC"],
 lab:{en:"Create a free-tier AWS or Azure account, enable MFA on the root user, create an admin IAM user, turn on CloudTrail, and run Prowler. Fix the three highest findings.",bn:"ফ্রি-টিয়ার AWS বা Azure অ্যাকাউন্ট খুলুন, root ইউজারে MFA চালু করুন, একটি অ্যাডমিন IAM ইউজার বানান, CloudTrail চালু করুন এবং Prowler চালান। শীর্ষ তিনটি সমস্যা ঠিক করুন।"},
 quiz:[
  {q:{en:"In SaaS (for example Microsoft 365), who is responsible for user accounts and MFA?",bn:"SaaS-এ (যেমন Microsoft 365) ইউজার অ্যাকাউন্ট ও MFA-র দায়িত্ব কার?"},a:{en:"You, the customer.",bn:"আপনার, অর্থাৎ গ্রাহকের।"}},
  {q:{en:"An access key is committed to a public GitHub repo. First step?",bn:"একটি অ্যাক্সেস কী পাবলিক GitHub রিপোতে কমিট হয়ে গেছে। প্রথম পদক্ষেপ?"},a:{en:"Revoke and rotate the key immediately, then review CloudTrail for its use.",bn:"সঙ্গে সঙ্গে কী বাতিল ও বদল করুন, তারপর CloudTrail-এ এর ব্যবহার পর্যালোচনা করুন।"}}
 ]
},
{
 n:29,
 title:{en:"Secure development, threat modelling and DevSecOps",bn:"সিকিউর ডেভেলপমেন্ট, থ্রেট মডেলিং ও DevSecOps"},
 goal:{en:"Build security into software from design to deployment instead of testing it in at the end.",bn:"শেষে টেস্ট করার বদলে ডিজাইন থেকে ডিপ্লয়মেন্ট পর্যন্ত সফটওয়্যারে নিরাপত্তা যুক্ত করুন।"},
 pts:[
  {en:"<b>Shift left</b>: a flaw fixed at design costs a fraction of one found in production.",bn:"<b>শিফট লেফট</b>: ডিজাইনের সময় ঠিক করা ত্রুটির খরচ প্রোডাকশনে পাওয়া ত্রুটির তুলনায় সামান্য।"},
  {en:"<b>STRIDE</b> threat modelling: Spoofing, Tampering, Repudiation, Information disclosure, Denial of service, Elevation of privilege.",bn:"<b>STRIDE</b> থ্রেট মডেলিং: Spoofing, Tampering, Repudiation, Information disclosure, Denial of service, Elevation of privilege।"},
  {en:"<b>Pipeline checks</b>: SAST (Semgrep), dependency scanning / SCA, secret scanning (gitleaks), DAST (OWASP ZAP), container and IaC scanning.",bn:"<b>পাইপলাইন চেক</b>: SAST (Semgrep), ডিপেন্ডেন্সি স্ক্যান / SCA, সিক্রেট স্ক্যান (gitleaks), DAST (OWASP ZAP), কন্টেইনার ও IaC স্ক্যান।"},
  {en:"<b>Supply chain</b>: pin versions, keep an SBOM, verify signatures — incidents like SolarWinds and the xz backdoor show why.",bn:"<b>সাপ্লাই চেইন</b>: ভার্সন পিন করুন, SBOM রাখুন, সিগনেচার যাচাই করুন — SolarWinds ও xz ব্যাকডোরের মতো ঘটনা এর কারণ দেখায়।"},
  {en:"Use OWASP ASVS as a checklist of what 'secure' means for your app.",bn:"আপনার অ্যাপের জন্য 'নিরাপদ' মানে কী, তার চেকলিস্ট হিসেবে OWASP ASVS ব্যবহার করুন।"}
 ],
 dia:{t:"cycle",items:[{en:"Plan + threat model",bn:"পরিকল্পনা + থ্রেট মডেল",hi:1},{en:"Code + SAST",bn:"কোড + SAST"},{en:"Build + SCA",bn:"বিল্ড + SCA"},{en:"Test + DAST",bn:"টেস্ট + DAST"},{en:"Deploy + IaC scan",bn:"ডিপ্লয় + IaC স্ক্যান"},{en:"Monitor",bn:"মনিটর"}],center:{en:"DevSecOps",bn:"DevSecOps"},
  cap:{en:"Every stage of the delivery loop gets an automated security check; threat modelling at planning catches design flaws no scanner can.",bn:"ডেলিভারি চক্রের প্রতিটি ধাপে স্বয়ংক্রিয় নিরাপত্তা চেক; পরিকল্পনায় থ্রেট মডেলিং এমন ডিজাইন ত্রুটি ধরে যা কোনো স্ক্যানার পারে না।"}},
 cmd:"# Static analysis\nsemgrep --config auto .\n# Leaked secrets in git history\ngitleaks detect --source .\n# Vulnerable dependencies\nnpm audit         # or: pip-audit\n# Dynamic scan of a test site\ndocker run -t ghcr.io/zaproxy/zaproxy:stable zap-baseline.py -t http://192.168.56.101",
 terms:["Shift left","STRIDE","SAST","DAST","SCA","SBOM","Secret scanning","ASVS"],
 lab:{en:"Draw a data-flow diagram of a simple login app (browser, API, database). Apply STRIDE to each arrow and list one threat and one mitigation per letter. Then run Semgrep on any small project.",bn:"একটি সাধারণ লগইন অ্যাপের (ব্রাউজার, API, ডাটাবেস) ডেটা-ফ্লো ডায়াগ্রাম আঁকুন। প্রতিটি তীরে STRIDE প্রয়োগ করে প্রতিটি অক্ষরের জন্য একটি হুমকি ও একটি প্রতিকার লিখুন। তারপর যেকোনো ছোট প্রজেক্টে Semgrep চালান।"},
 quiz:[
  {q:{en:"SAST vs DAST?",bn:"SAST বনাম DAST?"},a:{en:"SAST reads source code without running it; DAST attacks the running application from outside.",bn:"SAST না চালিয়ে সোর্স কোড পড়ে; DAST চলমান অ্যাপ্লিকেশনকে বাইরে থেকে আক্রমণ করে।"}},
  {q:{en:"Which STRIDE letter covers 'a user denies they made a transaction'?",bn:"'ব্যবহারকারী লেনদেন করার কথা অস্বীকার করে' — STRIDE-এর কোন অক্ষর?"},a:{en:"R — Repudiation; fix with signed, tamper-proof audit logs.",bn:"R — Repudiation; সমাধান: স্বাক্ষরিত, পরিবর্তন-প্রতিরোধী অডিট লগ।"}}
 ]
},
{
 n:30,
 title:{en:"Governance, risk, compliance and your career plan",bn:"গভর্ন্যান্স, রিস্ক, কমপ্লায়েন্স ও ক্যারিয়ার পরিকল্পনা"},
 goal:{en:"Connect technical work to business risk and standards, then plan your next six months.",bn:"টেকনিক্যাল কাজকে ব্যবসায়িক ঝুঁকি ও মানদণ্ডের সঙ্গে যুক্ত করুন, তারপর পরের ছয় মাসের পরিকল্পনা করুন।"},
 pts:[
  {en:"<b>Frameworks</b>: NIST CSF 2.0 (Govern, Identify, Protect, Detect, Respond, Recover), ISO/IEC 27001, CIS Controls v8, PCI DSS for card data.",bn:"<b>ফ্রেমওয়ার্ক</b>: NIST CSF 2.0 (Govern, Identify, Protect, Detect, Respond, Recover), ISO/IEC 27001, CIS Controls v8, কার্ড ডেটার জন্য PCI DSS।"},
  {en:"<b>Risk treatment</b>: mitigate, transfer (insurance), avoid, or accept — and record the decision in a risk register.",bn:"<b>ঝুঁকি মোকাবিলা</b>: কমানো, হস্তান্তর (বিমা), এড়ানো, অথবা মেনে নেওয়া — এবং সিদ্ধান্তটি রিস্ক রেজিস্টারে লিখে রাখা।"},
  {en:"<b>Policies</b>: acceptable use, access control, backup, incident response, vendor risk. Bangladesh Bank's ICT security guideline applies to banks and financial institutions.",bn:"<b>পলিসি</b>: গ্রহণযোগ্য ব্যবহার, অ্যাক্সেস কন্ট্রোল, ব্যাকআপ, ইনসিডেন্ট রেসপন্স, ভেন্ডর ঝুঁকি। ব্যাংক ও আর্থিক প্রতিষ্ঠানে বাংলাদেশ ব্যাংকের ICT সিকিউরিটি গাইডলাইন প্রযোজ্য।"},
  {en:"<b>Certification path</b>: CompTIA Security+ → (blue) CySA+, BTL1 or SC-200 / (red) eJPT, PNPT, OSCP → (lead) CISSP or CISM.",bn:"<b>সার্টিফিকেশন পথ</b>: CompTIA Security+ → (ব্লু) CySA+, BTL1 বা SC-200 / (রেড) eJPT, PNPT, OSCP → (লিড) CISSP বা CISM।"},
  {en:"<b>Portfolio beats paper</b>: a GitHub with write-ups, a home lab, CTF results and bug-bounty reports.",bn:"<b>সার্টিফিকেটের চেয়ে পোর্টফোলিও জোরালো</b>: রাইট-আপসহ GitHub, হোম ল্যাব, CTF ফলাফল ও বাগ-বাউন্টি রিপোর্ট।"}
 ],
 dia:{t:"flow",nodes:[{en:"Security+",bn:"Security+"},{en:"Blue or red track",bn:"ব্লু বা রেড ট্র্যাক"},{en:"Hands-on cert",bn:"হাতে-কলমে সার্টিফিকেট",hi:1},{en:"Specialise",bn:"বিশেষায়ন"},{en:"CISSP / lead",bn:"CISSP / নেতৃত্ব"}],
  edges:[{en:"months 0–3",bn:"মাস ০–৩"},{en:"choose",bn:"বেছে নিন"},{en:"1–2 years",bn:"১–২ বছর"},{en:"5 years exp.",bn:"৫ বছর অভিজ্ঞতা"}],bw:140,gap:90,
  cap:{en:"A common path: one broad foundation certificate, then a hands-on blue- or red-team certificate, with CISSP only after five years of paid experience.",bn:"প্রচলিত পথ: একটি বিস্তৃত ভিত্তি সার্টিফিকেট, তারপর ব্লু বা রেড টিমের হাতে-কলমে সার্টিফিকেট, এবং পাঁচ বছরের পেশাগত অভিজ্ঞতার পরেই CISSP।"}},
 terms:["GRC","NIST CSF 2.0","ISO 27001","CIS Controls","Risk register","Policy","Security+","OSCP","CISSP"],
 lab:{en:"Capstone: write a short security assessment of your lab — scope, method, five findings with CVSS and fixes, and an executive summary of half a page. Publish a sanitised version on GitHub as your first portfolio piece.",bn:"ক্যাপস্টোন: আপনার ল্যাবের একটি সংক্ষিপ্ত সিকিউরিটি অ্যাসেসমেন্ট লিখুন — স্কোপ, পদ্ধতি, CVSS ও সমাধানসহ পাঁচটি ফলাফল এবং আধা পাতার এক্সিকিউটিভ সামারি। সংবেদনশীল তথ্য বাদ দিয়ে এটি GitHub-এ আপনার প্রথম পোর্টফোলিও হিসেবে প্রকাশ করুন।"},
 quiz:[
  {q:{en:"Buying cyber insurance is which risk treatment?",bn:"সাইবার বিমা কেনা কোন ধরনের ঝুঁকি মোকাবিলা?"},a:{en:"Transfer.",bn:"হস্তান্তর (Transfer)।"}},
  {q:{en:"What function did NIST CSF 2.0 add in 2024?",bn:"২০২৪ সালে NIST CSF 2.0 কোন ফাংশন যোগ করেছে?"},a:{en:"Govern.",bn:"Govern।"}}
 ]
}
);
