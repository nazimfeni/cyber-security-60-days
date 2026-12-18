// Days 31–40 · Advanced track: Active Directory + start of exploit development
window.DAYS = window.DAYS || [];
window.DAYS.push(
{
 n:31,
 title:{en:"Active Directory fundamentals and lab",bn:"অ্যাক্টিভ ডিরেক্টরির মৌলিক বিষয় ও ল্যাব"},
 goal:{en:"Understand how a Windows domain is structured and build a small AD lab to attack and defend.",bn:"একটি উইন্ডোজ ডোমেইন কীভাবে সাজানো থাকে তা বুঝুন এবং আক্রমণ ও প্রতিরক্ষার জন্য একটি ছোট AD ল্যাব তৈরি করুন।"},
 pts:[
  {en:"<b>Hierarchy</b>: forest &gt; domain &gt; organisational units (OUs) &gt; objects (users, computers, groups).",bn:"<b>হায়ারার্কি</b>: ফরেস্ট &gt; ডোমেইন &gt; অর্গানাইজেশনাল ইউনিট (OU) &gt; অবজেক্ট (ইউজার, কম্পিউটার, গ্রুপ)।"},
  {en:"<b>Domain controller (DC)</b> runs AD DS and holds the NTDS.dit database with every password hash.",bn:"<b>ডোমেইন কন্ট্রোলার (DC)</b> AD DS চালায় এবং NTDS.dit ডাটাবেসে প্রতিটি পাসওয়ার্ড হ্যাশ রাখে।"},
  {en:"<b>Group Policy (GPO)</b> pushes settings and scripts to many machines — powerful for admins and attackers alike.",bn:"<b>গ্রুপ পলিসি (GPO)</b> অনেক মেশিনে সেটিংস ও স্ক্রিপ্ট পাঠায় — অ্যাডমিন ও আক্রমণকারী উভয়ের জন্যই শক্তিশালী।"},
  {en:"<b>Key groups</b>: Domain Admins, Enterprise Admins, and the local Administrators of every host.",bn:"<b>গুরুত্বপূর্ণ গ্রুপ</b>: Domain Admins, Enterprise Admins এবং প্রতিটি হোস্টের লোকাল Administrators।"},
  {en:"Why it matters: most companies run on AD, so one domain-admin account usually means the whole network.",bn:"কেন গুরুত্বপূর্ণ: বেশিরভাগ প্রতিষ্ঠান AD-তে চলে, তাই একটি ডোমেইন-অ্যাডমিন অ্যাকাউন্ট মানেই সাধারণত পুরো নেটওয়ার্ক।"}
 ],
 dia:{t:"flow",nodes:[{en:"Forest",bn:"ফরেস্ট"},{en:"Domain",bn:"ডোমেইন"},{en:"OUs",bn:"OU"},{en:"Users + computers",bn:"ইউজার + কম্পিউটার"},{en:"Domain controller",bn:"ডোমেইন কন্ট্রোলার",hi:1}],
  edges:[{en:"contains",bn:"ধারণ করে"},{en:"groups",bn:"গ্রুপ"},{en:"objects",bn:"অবজেক্ট"},{en:"authenticates",bn:"যাচাই করে"}],bw:140,gap:80,
  cap:{en:"Every object in the forest ultimately authenticates against a domain controller; compromising the DC compromises everything it stores.",bn:"ফরেস্টের প্রতিটি অবজেক্ট শেষ পর্যন্ত ডোমেইন কন্ট্রোলারে যাচাই হয়; DC হ্যাক হলে এর সংরক্ষিত সবকিছুই হ্যাক হয়।"}},
 cmd:"# Build a lab the easy way: GOAD (Game of Active Directory) or a manual DC\n# On a Windows Server VM, promote it to a domain controller (PowerShell)\nInstall-WindowsFeature AD-Domain-Services -IncludeManagementTools\nInstall-ADDSForest -DomainName corp.local -InstallDns\n# Create test users and groups\nNew-ADUser -Name \"Rahim\" -SamAccountName rahim -Enabled $true -AccountPassword (Read-Host -AsSecureString)\nNew-ADGroup -Name \"Helpdesk\" -GroupScope Global",
 terms:["Forest","Domain","OU","Domain controller","NTDS.dit","GPO","Domain Admins","AD DS"],
 lab:{en:"Build a lab with one Windows Server DC (corp.local) and one Windows 10 workstation joined to it. Add three users and two groups. Keep Kali on the same host-only network.",bn:"একটি Windows Server DC (corp.local) ও একটি ডোমেইন-জয়েন করা Windows 10 ওয়ার্কস্টেশন নিয়ে ল্যাব বানান। তিনজন ইউজার ও দুটি গ্রুপ যোগ করুন। Kali একই host-only নেটওয়ার্কে রাখুন।"},
 quiz:[
  {q:{en:"Where are domain password hashes stored?",bn:"ডোমেইন পাসওয়ার্ড হ্যাশ কোথায় থাকে?"},a:{en:"In NTDS.dit on the domain controller.",bn:"ডোমেইন কন্ট্রোলারে NTDS.dit ফাইলে।"}},
  {q:{en:"Why are GPOs a target for attackers?",bn:"GPO আক্রমণকারীদের লক্ষ্য কেন?"},a:{en:"Write access to a GPO lets you run code on every machine it applies to.",bn:"একটি GPO-তে লেখার অধিকার পেলে এটি প্রযোজ্য প্রতিটি মেশিনে কোড চালানো যায়।"}}
 ]
},
{
 n:32,
 title:{en:"AD enumeration and BloodHound",bn:"AD এনুমারেশন ও BloodHound"},
 goal:{en:"Map users, groups and permissions in a domain and find the shortest path to Domain Admin.",bn:"একটি ডোমেইনে ইউজার, গ্রুপ ও অনুমতি ম্যাপ করুন এবং Domain Admin পর্যন্ত সবচেয়ে ছোট পথ খুঁজুন।"},
 pts:[
  {en:"Even a normal user can read most of AD — that is by design, and it is the attacker's starting map.",bn:"একজন সাধারণ ইউজারও AD-র বেশিরভাগ পড়তে পারে — এটি ডিজাইন অনুযায়ীই, এবং এটিই আক্রমণকারীর প্রথম মানচিত্র।"},
  {en:"<b>BloodHound</b> collects relationships and draws attack paths as a graph (\"who can reach Domain Admin\").",bn:"<b>BloodHound</b> সম্পর্কগুলো সংগ্রহ করে অ্যাটাক পাথকে গ্রাফ হিসেবে আঁকে (\"কে Domain Admin পর্যন্ত পৌঁছাতে পারে\")।"},
  {en:"<b>Dangerous rights</b>: GenericAll, WriteDACL, ForceChangePassword, AddMember — these let one object control another.",bn:"<b>বিপজ্জনক অধিকার</b>: GenericAll, WriteDACL, ForceChangePassword, AddMember — এগুলো এক অবজেক্টকে আরেকটি নিয়ন্ত্রণ করতে দেয়।"},
  {en:"<b>Low-hanging fruit</b>: passwords in user descriptions, old service accounts, computers where a privileged user is logged on.",bn:"<b>সহজ লক্ষ্য</b>: ইউজার ডেসক্রিপশনে পাসওয়ার্ড, পুরনো সার্ভিস অ্যাকাউন্ট, যেসব কম্পিউটারে প্রিভিলেজড ইউজার লগইন আছে।"},
  {en:"Defence: tier your admins, reduce excessive rights, and watch for mass LDAP queries from one host.",bn:"প্রতিরক্ষা: অ্যাডমিনদের টিয়ারে ভাগ করুন, অতিরিক্ত অধিকার কমান এবং এক হোস্ট থেকে ব্যাপক LDAP কোয়েরি লক্ষ্য রাখুন।"}
 ],
 dia:{t:"flow",nodes:[{en:"Normal user",bn:"সাধারণ ইউজার"},{en:"Member of Helpdesk",bn:"Helpdesk সদস্য"},{en:"GenericAll on admin",bn:"অ্যাডমিনে GenericAll",hi:1},{en:"Reset password",bn:"পাসওয়ার্ড রিসেট"},{en:"Domain Admin",bn:"Domain Admin"}],
  edges:[{en:"MemberOf",bn:"MemberOf"},{en:"has right",bn:"অধিকার আছে"},{en:"abuse",bn:"অপব্যবহার"},{en:"owned",bn:"দখল"}],bw:140,gap:80,
  cap:{en:"BloodHound turns scattered permissions into a single clickable path; defenders use the same graph to find and cut the edge that enables it.",bn:"BloodHound ছড়ানো অনুমতিগুলোকে একটি ক্লিকযোগ্য পথে রূপ দেয়; ডিফেন্ডাররা একই গ্রাফ দিয়ে সেই সংযোগ খুঁজে কেটে দেন।"}},
 cmd:"# Lab only. Collect data with SharpHound, then open in BloodHound\n# From a domain-joined host or with valid creds\n.\\SharpHound.exe -c All\n# Python collector from Kali\nbloodhound-python -u rahim -p 'Password1' -d corp.local -ns 192.168.56.10 -c All\n# Quick manual enumeration with PowerView\nGet-NetUser | select samaccountname,description\nGet-NetGroupMember \"Domain Admins\"",
 terms:["LDAP","BloodHound","SharpHound","PowerView","GenericAll","WriteDACL","Attack path"],
 lab:{en:"Run SharpHound in your lab, import the data into BloodHound, and use the \"Shortest paths to Domain Admins\" query. Write down every edge on the shortest path and how you would remove one.",bn:"ল্যাবে SharpHound চালান, ডেটা BloodHound-এ ইমপোর্ট করুন এবং \"Shortest paths to Domain Admins\" কোয়েরি ব্যবহার করুন। সবচেয়ে ছোট পথের প্রতিটি সংযোগ ও একটি কীভাবে সরাবেন তা লিখুন।"},
 quiz:[
  {q:{en:"Why can a low-privileged user enumerate most of AD?",bn:"কম-অনুমতির ইউজারও AD-র বেশিরভাগ এনুমারেট করতে পারে কেন?"},a:{en:"Authenticated users have read access to the directory by default so that domain services work.",bn:"ডোমেইন সার্ভিস চালু রাখতে অথেনটিকেটেড ইউজারদের ডিফল্টে ডিরেক্টরি পড়ার অধিকার থাকে।"}},
  {q:{en:"What does GenericAll on a user let you do?",bn:"একজন ইউজারে GenericAll কী করতে দেয়?"},a:{en:"Full control — including resetting their password and taking over the account.",bn:"পূর্ণ নিয়ন্ত্রণ — পাসওয়ার্ড রিসেট করে অ্যাকাউন্ট দখল সহ।"}}
 ]
},
{
 n:33,
 title:{en:"Kerberos attacks: Kerberoasting and AS-REP roasting",bn:"কারবেরোস আক্রমণ: Kerberoasting ও AS-REP roasting"},
 goal:{en:"See how Kerberos tickets can be requested and cracked offline, and how to shut the door.",bn:"কীভাবে কারবেরোস টিকিট চেয়ে নিয়ে অফলাইনে ক্র্যাক করা যায় এবং কীভাবে তা বন্ধ করবেন — দেখুন।"},
 pts:[
  {en:"Kerberos issues tickets so passwords are not sent each login (recall Day 8). Some tickets are encrypted with an account's password hash.",bn:"কারবেরোস টিকিট দেয় যাতে প্রতি লগইনে পাসওয়ার্ড পাঠাতে না হয় (দিন ৮ মনে করুন)। কিছু টিকিট একটি অ্যাকাউন্টের পাসওয়ার্ড হ্যাশ দিয়ে এনক্রিপ্ট করা থাকে।"},
  {en:"<b>Kerberoasting</b>: any user can request service tickets (TGS) for accounts with an SPN, then crack them offline to recover the service account password.",bn:"<b>Kerberoasting</b>: যেকোনো ইউজার SPN থাকা অ্যাকাউন্টের জন্য সার্ভিস টিকিট (TGS) চাইতে পারে, তারপর অফলাইনে ক্র্যাক করে সার্ভিস অ্যাকাউন্টের পাসওয়ার্ড বের করে।"},
  {en:"<b>AS-REP roasting</b>: accounts with \"do not require pre-authentication\" hand out a crackable blob to anyone.",bn:"<b>AS-REP roasting</b>: \"pre-authentication প্রয়োজন নেই\" সেট করা অ্যাকাউন্ট যে কাউকে একটি ক্র্যাকযোগ্য ব্লব দেয়।"},
  {en:"Both work because the weak link is a human-chosen service-account password, not the protocol.",bn:"দুটোই কাজ করে কারণ দুর্বল দিকটি হলো মানুষের বেছে নেওয়া সার্ভিস-অ্যাকাউন্ট পাসওয়ার্ড, প্রোটোকল নয়।"},
  {en:"<b>Defence</b>: long random passwords or group Managed Service Accounts (gMSA), remove needless SPNs, require pre-auth, and alert on many TGS requests.",bn:"<b>প্রতিরক্ষা</b>: লম্বা র‍্যান্ডম পাসওয়ার্ড বা gMSA, অপ্রয়োজনীয় SPN সরানো, pre-auth বাধ্যতামূলক করা এবং বহু TGS রিকোয়েস্টে অ্যালার্ট।"}
 ],
 dia:{t:"seq",actors:[{en:"Attacker (any user)",bn:"আক্রমণকারী (যেকোনো ইউজার)"},{en:"Domain controller",bn:"ডোমেইন কন্ট্রোলার"}],col:280,msgs:[
  {f:0,t:1,l:{en:"Request TGS for SQLSvc (SPN)",bn:"SQLSvc-এর জন্য TGS চায় (SPN)"}},
  {f:1,t:0,l:{en:"TGS encrypted with SQLSvc hash",bn:"SQLSvc হ্যাশে এনক্রিপ্টেড TGS"},hi:1},
  {f:0,t:0,l:{en:"Crack offline with Hashcat",bn:"Hashcat দিয়ে অফলাইন ক্র্যাক"},hi:1}],
  cap:{en:"The DC willingly hands over a ticket encrypted with the service account's password; cracking happens entirely offline, so the domain sees only one normal-looking request.",bn:"DC স্বেচ্ছায় সার্ভিস অ্যাকাউন্টের পাসওয়ার্ডে এনক্রিপ্টেড টিকিট দেয়; ক্র্যাকিং পুরোটাই অফলাইনে হয়, তাই ডোমেইন শুধু একটি স্বাভাবিক রিকোয়েস্ট দেখে।"}},
 cmd:"# Lab only, with valid domain creds\n# Kerberoasting with impacket\nGetUserSPNs.py corp.local/rahim:Password1 -dc-ip 192.168.56.10 -request -outputfile tgs.txt\n# AS-REP roasting\nGetNPUsers.py corp.local/ -usersfile users.txt -dc-ip 192.168.56.10 -no-pass\n# Crack offline\nhashcat -m 13100 tgs.txt /usr/share/wordlists/rockyou.txt   # TGS\nhashcat -m 18200 asrep.txt /usr/share/wordlists/rockyou.txt  # AS-REP",
 terms:["Kerberos","TGT","TGS","SPN","Kerberoasting","AS-REP roasting","gMSA","Pre-authentication"],
 lab:{en:"Create a service account with a weak password and an SPN. Kerberoast it from a normal user, crack it with Hashcat, then fix it by switching to a gMSA and re-test.",bn:"দুর্বল পাসওয়ার্ড ও একটি SPN সহ একটি সার্ভিস অ্যাকাউন্ট বানান। সাধারণ ইউজার থেকে এটি Kerberoast করে Hashcat দিয়ে ক্র্যাক করুন, তারপর gMSA-তে বদলে আবার পরীক্ষা করুন।"},
 quiz:[
  {q:{en:"Why can Kerberoasting be done by any domain user?",bn:"Kerberoasting যেকোনো ডোমেইন ইউজার করতে পারে কেন?"},a:{en:"Requesting a service ticket for an SPN is a normal Kerberos operation available to all authenticated users.",bn:"একটি SPN-এর জন্য সার্ভিস টিকিট চাওয়া একটি স্বাভাবিক কারবেরোস কাজ, যা সব অথেনটিকেটেড ইউজারের জন্য উন্মুক্ত।"}},
  {q:{en:"Best single fix for Kerberoasting?",bn:"Kerberoasting-এর সেরা একক সমাধান?"},a:{en:"Use long, random, machine-managed passwords (gMSA) so offline cracking fails.",bn:"লম্বা, র‍্যান্ডম, মেশিন-নিয়ন্ত্রিত পাসওয়ার্ড (gMSA) ব্যবহার, যাতে অফলাইন ক্র্যাকিং ব্যর্থ হয়।"}}
 ]
},
{
 n:34,
 title:{en:"Credential theft and lateral movement",bn:"ক্রেডেনশিয়াল চুরি ও ল্যাটারাল মুভমেন্ট"},
 goal:{en:"Understand how attackers reuse stolen credentials to move between hosts, and how to detect it.",bn:"আক্রমণকারীরা কীভাবে চুরি করা ক্রেডেনশিয়াল দিয়ে হোস্ট থেকে হোস্টে চলাফেরা করে এবং কীভাবে তা শনাক্ত করবেন — বুঝুন।"},
 pts:[
  {en:"Windows caches credentials in memory (LSASS, Day 8). Tools can read hashes and Kerberos tickets from it.",bn:"Windows মেমোরিতে (LSASS, দিন ৮) ক্রেডেনশিয়াল রাখে। টুল সেখান থেকে হ্যাশ ও কারবেরোস টিকিট পড়তে পারে।"},
  {en:"<b>Pass-the-hash</b>: with an NTLM hash you authenticate without ever knowing the plaintext password.",bn:"<b>Pass-the-hash</b>: একটি NTLM হ্যাশ দিয়ে প্লেইনটেক্সট পাসওয়ার্ড না জেনেই অথেনটিকেট করা যায়।"},
  {en:"<b>Pass-the-ticket</b> reuses a stolen Kerberos ticket; <b>overpass-the-hash</b> turns a hash into a ticket.",bn:"<b>Pass-the-ticket</b> চুরি করা কারবেরোস টিকিট পুনঃব্যবহার করে; <b>overpass-the-hash</b> একটি হ্যাশকে টিকিটে রূপ দেয়।"},
  {en:"<b>Lateral movement</b> uses admin rights plus remote tools (SMB, WMI, WinRM, PsExec) to run code on the next host.",bn:"<b>ল্যাটারাল মুভমেন্ট</b> অ্যাডমিন অধিকার ও রিমোট টুল (SMB, WMI, WinRM, PsExec) দিয়ে পরের হোস্টে কোড চালায়।"},
  {en:"<b>Defence</b>: Credential Guard, LAPS (unique local admin passwords), least privilege, and detections on 4624 type 3/network logons and PsExec service creation.",bn:"<b>প্রতিরক্ষা</b>: Credential Guard, LAPS (প্রতিটি হোস্টে আলাদা লোকাল অ্যাডমিন পাসওয়ার্ড), লিস্ট প্রিভিলেজ এবং 4624 type 3 লগইন ও PsExec সার্ভিস তৈরিতে ডিটেকশন।"}
 ],
 dia:{t:"flow",nodes:[{en:"Host A (user shell)",bn:"হোস্ট A (ইউজার শেল)"},{en:"Dump LSASS",bn:"LSASS ডাম্প"},{en:"Admin hash/ticket",bn:"অ্যাডমিন হ্যাশ/টিকিট",hi:1},{en:"Auth to Host B",bn:"হোস্ট B-তে অথ"},{en:"Repeat",bn:"পুনরাবৃত্তি"}],
  edges:[{en:"local admin",bn:"লোকাল অ্যাডমিন"},{en:"steal",bn:"চুরি"},{en:"pass-the-hash",bn:"pass-the-hash"},{en:"spread",bn:"ছড়ানো"}],bw:140,gap:80,
  cap:{en:"One shared local-admin password lets the same hash unlock every workstation; LAPS breaks the chain by making each password unique.",bn:"একটি শেয়ার করা লোকাল-অ্যাডমিন পাসওয়ার্ড একই হ্যাশ দিয়ে সব ওয়ার্কস্টেশন খুলে দেয়; LAPS প্রতিটি পাসওয়ার্ড আলাদা করে চেইন ভেঙে দেয়।"}},
 cmd:"# Conceptual / lab only. Understand the detections for each step.\n# Credential material lives in LSASS; EDR and Credential Guard defend it.\n# Pass-the-hash example (impacket, your lab)\npsexec.py -hashes :<NTLMHASH> Administrator@192.168.56.11\n# Detect: Security 4624 LogonType 3 + 4672, Sysmon 1/10, service 7045 for PsExec\nGet-WinEvent -FilterHashtable @{LogName='Security';Id=4624} | Where {$_.Message -match 'Logon Type:\\s+3'}",
 terms:["LSASS","NTLM hash","Pass-the-hash","Pass-the-ticket","PsExec","WinRM","LAPS","Credential Guard"],
 lab:{en:"In your lab, enable Sysmon on two workstations. Simulate lateral movement with a known local-admin hash, then find the event trail (4624 type 3, 4672, service creation). Deploy LAPS and show the attack now fails.",bn:"ল্যাবে দুটি ওয়ার্কস্টেশনে Sysmon চালু করুন। একটি পরিচিত লোকাল-অ্যাডমিন হ্যাশ দিয়ে ল্যাটারাল মুভমেন্ট সিমুলেট করুন, তারপর ইভেন্টের চিহ্ন (4624 type 3, 4672, সার্ভিস তৈরি) খুঁজুন। LAPS চালু করে দেখান আক্রমণ এখন ব্যর্থ হয়।"},
 quiz:[
  {q:{en:"How does pass-the-hash work without the password?",bn:"পাসওয়ার্ড ছাড়া pass-the-hash কীভাবে কাজ করে?"},a:{en:"NTLM authentication proves knowledge of the hash itself, so the hash is as good as the password.",bn:"NTLM অথেনটিকেশন হ্যাশটি জানার প্রমাণ চায়, তাই হ্যাশই পাসওয়ার্ডের সমান।"}},
  {q:{en:"What problem does LAPS solve?",bn:"LAPS কোন সমস্যা সমাধান করে?"},a:{en:"Shared local-admin passwords across machines, which enable one hash to unlock them all.",bn:"মেশিনগুলোতে একই লোকাল-অ্যাডমিন পাসওয়ার্ড, যা এক হ্যাশ দিয়ে সব খুলে দেয়।"}}
 ]
},
{
 n:35,
 title:{en:"AD delegation and privilege escalation",bn:"AD ডেলিগেশন ও প্রিভিলেজ এস্কেলেশন"},
 goal:{en:"Learn the misconfigurations that let a low-privileged account become Domain Admin.",bn:"যেসব ভুল কনফিগারেশন একটি কম-অনুমতির অ্যাকাউন্টকে Domain Admin বানায় তা শিখুন।"},
 pts:[
  {en:"<b>Kerberos delegation</b> lets a service act on a user's behalf. Misconfigured, it becomes an escalation path.",bn:"<b>কারবেরোস ডেলিগেশন</b> একটি সার্ভিসকে ইউজারের হয়ে কাজ করতে দেয়। ভুলভাবে সেট হলে এটি এস্কেলেশনের পথ হয়।"},
  {en:"<b>Unconstrained delegation</b>: a host can store users' TGTs — capture a Domain Admin's ticket and reuse it.",bn:"<b>আনকনস্ট্রেইনড ডেলিগেশন</b>: একটি হোস্ট ইউজারদের TGT রাখতে পারে — একজন Domain Admin-এর টিকিট ধরে পুনঃব্যবহার করা যায়।"},
  {en:"<b>Constrained / resource-based delegation</b> can be abused when you control an object's attributes.",bn:"<b>কনস্ট্রেইনড / রিসোর্স-বেসড ডেলিগেশন</b> অপব্যবহার করা যায় যখন আপনি একটি অবজেক্টের অ্যাট্রিবিউট নিয়ন্ত্রণ করেন।"},
  {en:"<b>ACL abuse</b>: WriteDACL or GenericWrite on a group or user chains into higher privilege (the paths BloodHound draws).",bn:"<b>ACL অপব্যবহার</b>: একটি গ্রুপ বা ইউজারে WriteDACL বা GenericWrite উচ্চতর প্রিভিলেজে রূপ নেয় (BloodHound যে পথ আঁকে)।"},
  {en:"<b>Defence</b>: avoid unconstrained delegation, protect sensitive accounts (\"Account is sensitive and cannot be delegated\"), audit ACLs regularly.",bn:"<b>প্রতিরক্ষা</b>: আনকনস্ট্রেইনড ডেলিগেশন এড়ান, সংবেদনশীল অ্যাকাউন্ট রক্ষা করুন (\"Account is sensitive and cannot be delegated\"), নিয়মিত ACL অডিট করুন।"}
 ],
 dia:{t:"flow",nodes:[{en:"Control an object",bn:"একটি অবজেক্ট নিয়ন্ত্রণ"},{en:"Abuse delegation/ACL",bn:"ডেলিগেশন/ACL অপব্যবহার",hi:1},{en:"Impersonate admin",bn:"অ্যাডমিন সাজা"},{en:"Access DC",bn:"DC-তে প্রবেশ"},{en:"Domain compromise",bn:"ডোমেইন দখল"}],
  edges:[{en:"WriteDACL",bn:"WriteDACL"},{en:"get ticket",bn:"টিকিট নেওয়া"},{en:"as DA",bn:"DA হিসেবে"},{en:"full",bn:"সম্পূর্ণ"}],bw:150,gap:74,
  cap:{en:"Privilege escalation in AD is usually a chain of small misconfigurations, not one bug; cutting any single edge breaks the chain.",bn:"AD-তে প্রিভিলেজ এস্কেলেশন সাধারণত ছোট ভুল কনফিগারেশনের শৃঙ্খল, একটি বাগ নয়; যেকোনো একটি সংযোগ কাটলেই শৃঙ্খল ভাঙে।"}},
 cmd:"# Lab only. Find risky delegation with PowerView\nGet-NetComputer -Unconstrained | select name\nGet-NetUser -TrustedToAuth | select samaccountname,msds-allowedtodelegateto\n# Find accounts that are NOT protected from delegation\nGet-NetUser | ? {$_.useraccountcontrol -notmatch 'NOT_DELEGATED'} | select samaccountname",
 terms:["Delegation","Unconstrained","Constrained","RBCD","ACL","WriteDACL","Protected Users"],
 lab:{en:"In your lab, set unconstrained delegation on a member server. Capture a privileged ticket when an admin connects, and explain the detection. Then enable \"Protected Users\" and show the ticket is no longer delegated.",bn:"ল্যাবে একটি মেম্বার সার্ভারে আনকনস্ট্রেইনড ডেলিগেশন সেট করুন। অ্যাডমিন সংযোগ করলে একটি প্রিভিলেজড টিকিট ধরুন এবং শনাক্তকরণ ব্যাখ্যা করুন। তারপর \"Protected Users\" চালু করে দেখান টিকিটটি আর ডেলিগেট হয় না।"},
 quiz:[
  {q:{en:"Why is unconstrained delegation so dangerous?",bn:"আনকনস্ট্রেইনড ডেলিগেশন এত বিপজ্জনক কেন?"},a:{en:"The host stores the full TGT of anyone who connects, including Domain Admins, ready to reuse.",bn:"হোস্টটি সংযোগকারী যে কারো (Domain Admin সহ) পূর্ণ TGT সংরক্ষণ করে, পুনঃব্যবহারের জন্য প্রস্তুত।"}},
  {q:{en:"What does the \"Protected Users\" group help with?",bn:"\"Protected Users\" গ্রুপ কীসে সাহায্য করে?"},a:{en:"It applies stronger protections (no delegation, no NTLM, short ticket life) to sensitive accounts.",bn:"এটি সংবেদনশীল অ্যাকাউন্টে শক্তিশালী সুরক্ষা (ডেলিগেশন নেই, NTLM নেই, ছোট টিকিট আয়ু) প্রয়োগ করে।"}}
 ]
},
{
 n:36,
 title:{en:"AD persistence and detection",bn:"AD স্থায়িত্ব ও শনাক্তকরণ"},
 goal:{en:"Know the persistence tricks attackers use after domain compromise so you can hunt for them.",bn:"ডোমেইন দখলের পর আক্রমণকারীরা যেসব স্থায়িত্বের কৌশল ব্যবহার করে তা জানুন, যাতে আপনি খুঁজে বের করতে পারেন।"},
 pts:[
  {en:"<b>Golden Ticket</b>: with the krbtgt hash an attacker forges TGTs for any user, valid until krbtgt is reset twice.",bn:"<b>Golden Ticket</b>: krbtgt হ্যাশ দিয়ে আক্রমণকারী যেকোনো ইউজারের TGT জাল করে, যা krbtgt দুইবার রিসেট না হওয়া পর্যন্ত বৈধ।"},
  {en:"<b>Silver Ticket</b>: forged service ticket for a single service, quieter because it never touches the DC.",bn:"<b>Silver Ticket</b>: একটি নির্দিষ্ট সার্ভিসের জন্য জাল টিকিট, যা DC স্পর্শ না করায় আরও নীরব।"},
  {en:"<b>DCSync</b> abuses replication rights to pull hashes (including krbtgt) straight from the DC.",bn:"<b>DCSync</b> রেপ্লিকেশন অধিকার কাজে লাগিয়ে DC থেকে সরাসরি হ্যাশ (krbtgt সহ) টেনে আনে।"},
  {en:"Other persistence: hidden admin accounts, malicious GPOs, AdminSDHolder tampering, Skeleton Key.",bn:"অন্যান্য স্থায়িত্ব: লুকানো অ্যাডমিন অ্যাকাউন্ট, ক্ষতিকর GPO, AdminSDHolder পরিবর্তন, Skeleton Key।"},
  {en:"<b>Detection</b>: watch 4662 for replication rights (DCSync), anomalies in ticket lifetimes, and changes to privileged group membership and AdminSDHolder.",bn:"<b>শনাক্তকরণ</b>: রেপ্লিকেশন অধিকারের জন্য 4662 (DCSync), টিকিট আয়ুতে অস্বাভাবিকতা এবং প্রিভিলেজড গ্রুপ সদস্যপদ ও AdminSDHolder-এ পরিবর্তন লক্ষ্য রাখুন।"}
 ],
 dia:{t:"flow",nodes:[{en:"Domain Admin",bn:"Domain Admin"},{en:"DCSync krbtgt",bn:"DCSync krbtgt",hi:1},{en:"Forge Golden Ticket",bn:"Golden Ticket জাল"},{en:"Any identity, anytime",bn:"যেকোনো পরিচয়, যেকোনো সময়"}],
  edges:[{en:"replication",bn:"রেপ্লিকেশন"},{en:"krbtgt hash",bn:"krbtgt হ্যাশ"},{en:"persist",bn:"স্থায়ী"}],bw:150,gap:84,
  cap:{en:"Once krbtgt is stolen, a Golden Ticket outlives password resets; full recovery means rotating krbtgt twice, so detecting the theft early is critical.",bn:"krbtgt চুরি হলে Golden Ticket পাসওয়ার্ড রিসেটের পরও টেকে; পূর্ণ পুনরুদ্ধারে krbtgt দুইবার রোটেট করতে হয়, তাই চুরি দ্রুত শনাক্ত করা জরুরি।"}},
 cmd:"# Detection focus. These events reveal the techniques above.\n# DCSync: Security 4662 with replication GUIDs from a non-DC account\n# Golden/Silver ticket anomalies: unusual 4769/4768, tickets with long lifetimes\nGet-WinEvent -FilterHashtable @{LogName='Security';Id=4662} -MaxEvents 50 |\n  Where {$_.Message -match 'Replicating Directory Changes'}\n# If krbtgt is suspected stolen: reset it twice (with time between resets)\nReset-ComputerMachinePassword   # (krbtgt reset is done via a Microsoft script)",
 terms:["krbtgt","Golden Ticket","Silver Ticket","DCSync","AdminSDHolder","Event 4662","Replication"],
 lab:{en:"Study the Golden Ticket and DCSync detections. In your lab, grant a user replication rights, trigger DCSync, and confirm the 4662 event appears. Write a Sigma-style rule describing the detection.",bn:"Golden Ticket ও DCSync শনাক্তকরণ অধ্যয়ন করুন। ল্যাবে একজন ইউজারকে রেপ্লিকেশন অধিকার দিন, DCSync চালান এবং 4662 ইভেন্ট দেখা যায় কিনা নিশ্চিত করুন। শনাক্তকরণ বর্ণনা করে একটি Sigma-ধাঁচের রুল লিখুন।"},
 quiz:[
  {q:{en:"Why must krbtgt be reset twice to kill a Golden Ticket?",bn:"Golden Ticket বন্ধ করতে krbtgt দুইবার রিসেট করতে হয় কেন?"},a:{en:"The DC keeps the current and previous password, so one reset still accepts old tickets.",bn:"DC বর্তমান ও পূর্ববর্তী পাসওয়ার্ড রাখে, তাই একবার রিসেটে পুরনো টিকিট এখনো গ্রহণ হয়।"}},
  {q:{en:"Which event ID helps spot DCSync?",bn:"কোন ইভেন্ট আইডি DCSync ধরতে সাহায্য করে?"},a:{en:"4662 with directory-replication access rights requested by a non-DC account.",bn:"4662, যখন নন-DC অ্যাকাউন্ট ডিরেক্টরি-রেপ্লিকেশন অধিকার চায়।"}}
 ]
},
{
 n:37,
 title:{en:"Attacking and defending AD Certificate Services",bn:"AD সার্টিফিকেট সার্ভিসে আক্রমণ ও প্রতিরক্ষা"},
 goal:{en:"Understand why misconfigured certificate templates (the ESC flaws) lead to domain takeover.",bn:"ভুল কনফিগার করা সার্টিফিকেট টেমপ্লেট (ESC ত্রুটি) কেন ডোমেইন দখলে নিয়ে যায় তা বুঝুন।"},
 pts:[
  {en:"<b>AD CS</b> issues certificates used to log in. A certificate that proves identity is as strong as a password.",bn:"<b>AD CS</b> লগইনে ব্যবহৃত সার্টিফিকেট দেয়। পরিচয় প্রমাণকারী সার্টিফিকেট একটি পাসওয়ার্ডের মতোই শক্তিশালী।"},
  {en:"<b>ESC1</b>: a template that lets a user request a certificate for <i>any</i> identity means anyone can become Domain Admin.",bn:"<b>ESC1</b>: যে টেমপ্লেট একজন ইউজারকে <i>যেকোনো</i> পরিচয়ের জন্য সার্টিফিকেট চাইতে দেয়, তা মানে যে কেউ Domain Admin হতে পারে।"},
  {en:"Other ESC flaws cover template ACLs, enrolment agents, and vulnerable CA settings (ESC1–ESC8+).",bn:"অন্যান্য ESC ত্রুটি টেমপ্লেট ACL, এনরোলমেন্ট এজেন্ট ও দুর্বল CA সেটিংস ঘিরে (ESC1–ESC8+)।"},
  {en:"<b>Certipy</b> (attack) and <b>PSPKIAudit</b> (audit) find these quickly; certificates also enable stealthy long-term persistence.",bn:"<b>Certipy</b> (আক্রমণ) ও <b>PSPKIAudit</b> (অডিট) এগুলো দ্রুত খুঁজে দেয়; সার্টিফিকেট নীরব দীর্ঘমেয়াদি স্থায়িত্বও দেয়।"},
  {en:"<b>Defence</b>: remove \"supply subject in request\" where not needed, restrict enrolment rights, enable manager approval, and monitor certificate requests.",bn:"<b>প্রতিরক্ষা</b>: অপ্রয়োজনে \"supply subject in request\" সরান, এনরোলমেন্ট অধিকার সীমিত করুন, ম্যানেজার অনুমোদন চালু করুন এবং সার্টিফিকেট রিকোয়েস্ট মনিটর করুন।"}
 ],
 dia:{t:"flow",nodes:[{en:"Normal user",bn:"সাধারণ ইউজার"},{en:"Vulnerable template (ESC1)",bn:"দুর্বল টেমপ্লেট (ESC1)",hi:1},{en:"Cert as Domain Admin",bn:"Domain Admin হিসেবে সার্ট"},{en:"Authenticate as DA",bn:"DA হিসেবে অথ"}],
  edges:[{en:"enrol",bn:"এনরোল"},{en:"any SAN",bn:"যেকোনো SAN"},{en:"login",bn:"লগইন"}],bw:160,gap:84,
  cap:{en:"A single over-permissive template turns certificate enrolment into a one-step path to Domain Admin; the fix is a template setting, not a patch.",bn:"একটি অতিরিক্ত-অনুমতির টেমপ্লেট সার্টিফিকেট এনরোলমেন্টকে Domain Admin পর্যন্ত এক ধাপের পথে রূপ দেয়; সমাধান একটি টেমপ্লেট সেটিং, প্যাচ নয়।"}},
 cmd:"# Lab only. Audit first (defender) then understand the attack.\n# Find vulnerable templates\ncertipy find -u rahim@corp.local -p 'Password1' -dc-ip 192.168.56.10 -vulnerable\n# PowerShell audit alternative\n# Invoke-PSPKIAudit on the CA host\n# Defence: review template flags\nGet-CATemplate | select Name   # then inspect enrolment rights and EKUs",
 terms:["AD CS","Certificate template","ESC1","EKU","SAN","Certipy","Enrolment rights","PKINIT"],
 lab:{en:"In your lab, deploy AD CS and create one vulnerable template. Run Certipy with -vulnerable to detect it, read why it is flagged, then fix the template and confirm it is no longer vulnerable.",bn:"ল্যাবে AD CS ডিপ্লয় করে একটি দুর্বল টেমপ্লেট বানান। Certipy -vulnerable দিয়ে শনাক্ত করুন, কেন চিহ্নিত হলো পড়ুন, তারপর টেমপ্লেটটি ঠিক করে দেখান এটি আর দুর্বল নয়।"},
 quiz:[
  {q:{en:"Why is a login certificate as powerful as a password?",bn:"লগইন সার্টিফিকেট পাসওয়ার্ডের মতো শক্তিশালী কেন?"},a:{en:"It authenticates you to the domain; a certificate for 'Administrator' logs you in as Administrator.",bn:"এটি ডোমেইনে আপনাকে যাচাই করে; 'Administrator'-এর সার্টিফিকেট আপনাকে Administrator হিসেবে লগইন করায়।"}},
  {q:{en:"What single template setting causes ESC1?",bn:"কোন একটি টেমপ্লেট সেটিং ESC1 ঘটায়?"},a:{en:"Allowing the requester to supply an arbitrary subject (SAN) combined with an auth EKU and low enrolment rights.",bn:"রিকোয়েস্টারকে ইচ্ছামতো subject (SAN) দিতে দেওয়া, সঙ্গে auth EKU ও সহজ এনরোলমেন্ট অধিকার।"}}
 ]
},
{
 n:38,
 title:{en:"Defending and hardening Active Directory",bn:"অ্যাক্টিভ ডিরেক্টরি প্রতিরক্ষা ও হার্ডেনিং"},
 goal:{en:"Put the attacks of days 31–37 into one defensive architecture for a real domain.",bn:"দিন ৩১–৩৭-এর আক্রমণগুলোকে একটি বাস্তব ডোমেইনের জন্য একক প্রতিরক্ষা স্থাপত্যে বসান।"},
 pts:[
  {en:"<b>Tiered administration</b>: Tier 0 (DCs, identity), Tier 1 (servers), Tier 2 (workstations). Admin credentials never move down a tier.",bn:"<b>টিয়ার্ড অ্যাডমিনিস্ট্রেশন</b>: Tier 0 (DC, আইডেন্টিটি), Tier 1 (সার্ভার), Tier 2 (ওয়ার্কস্টেশন)। অ্যাডমিন ক্রেডেনশিয়াল কখনো নিচের টিয়ারে নামে না।"},
  {en:"<b>Privileged access workstations (PAW)</b> for admins, separate admin accounts, and just-in-time access.",bn:"অ্যাডমিনদের জন্য <b>প্রিভিলেজড অ্যাক্সেস ওয়ার্কস্টেশন (PAW)</b>, আলাদা অ্যাডমিন অ্যাকাউন্ট এবং জাস্ট-ইন-টাইম অ্যাক্সেস।"},
  {en:"<b>Reduce attack surface</b>: LAPS, disable legacy protocols (NTLMv1, LLMNR, SMBv1), Protected Users, gMSA.",bn:"<b>অ্যাটাক সারফেস কমান</b>: LAPS, পুরনো প্রোটোকল বন্ধ (NTLMv1, LLMNR, SMBv1), Protected Users, gMSA।"},
  {en:"<b>Monitor and audit</b>: ship security and Sysmon logs to a SIEM, run BloodHound against yourself, and review privileged group membership.",bn:"<b>মনিটর ও অডিট</b>: সিকিউরিটি ও Sysmon লগ SIEM-এ পাঠান, নিজের উপর BloodHound চালান এবং প্রিভিলেজড গ্রুপ সদস্যপদ পর্যালোচনা করুন।"},
  {en:"<b>Recover</b>: tested offline backups of AD, a documented forest-recovery plan, and a known-good krbtgt reset procedure.",bn:"<b>পুনরুদ্ধার</b>: AD-র পরীক্ষিত অফলাইন ব্যাকআপ, নথিভুক্ত ফরেস্ট-রিকভারি প্ল্যান এবং পরিচিত-সঠিক krbtgt রিসেট পদ্ধতি।"}
 ],
 dia:{t:"stack",items:[
  {l:{en:"Tier 0 — DCs, AD CS, identity",bn:"Tier 0 — DC, AD CS, আইডেন্টিটি"},r:{en:"Admin only from PAW; most protected",bn:"শুধু PAW থেকে অ্যাডমিন; সর্বোচ্চ সুরক্ষা"},hi:1},
  {l:{en:"Tier 1 — servers, apps, data",bn:"Tier 1 — সার্ভার, অ্যাপ, ডেটা"},r:{en:"Separate server-admin accounts",bn:"আলাদা সার্ভার-অ্যাডমিন অ্যাকাউন্ট"}},
  {l:{en:"Tier 2 — workstations, users",bn:"Tier 2 — ওয়ার্কস্টেশন, ইউজার"},r:{en:"LAPS, least privilege, EDR",bn:"LAPS, লিস্ট প্রিভিলেজ, EDR"}}],
  cap:{en:"Tiering stops the single most common AD attack: a Tier 0 credential cached on a Tier 2 machine, where malware can steal it.",bn:"টিয়ারিং সবচেয়ে সাধারণ AD আক্রমণটি থামায়: Tier 2 মেশিনে ক্যাশ হওয়া Tier 0 ক্রেডেনশিয়াল, যা ম্যালওয়্যার চুরি করতে পারে।"}},
 cmd:"# Hardening checks (PowerShell)\n# Is SMBv1 gone?\nGet-WindowsOptionalFeature -Online -FeatureName SMB1Protocol\n# Disable LLMNR via GPO (registry equivalent)\nSet-ItemProperty 'HKLM:\\Software\\Policies\\Microsoft\\Windows NT\\DNSClient' EnableMulticast 0\n# Who is in Tier 0 groups?\nGet-ADGroupMember 'Domain Admins'; Get-ADGroupMember 'Enterprise Admins'\n# Confirm LAPS is applied\nGet-ADComputer -Filter * -Properties ms-Mcs-AdmPwd | select Name,ms-Mcs-AdmPwd",
 terms:["Tiering","PAW","Just-in-time","LAPS","LLMNR","SMBv1","Forest recovery","Hardening"],
 lab:{en:"Write a one-page AD hardening checklist for a 50-person company, grouped into Prevent, Detect and Recover. Apply three items in your lab and re-run BloodHound to show the attack paths you removed.",bn:"৫০ জনের একটি কোম্পানির জন্য এক পাতার AD হার্ডেনিং চেকলিস্ট লিখুন, Prevent, Detect ও Recover-এ ভাগ করে। ল্যাবে তিনটি প্রয়োগ করে BloodHound আবার চালিয়ে সরানো অ্যাটাক পাথগুলো দেখান।"},
 quiz:[
  {q:{en:"What is the core rule of tiered administration?",bn:"টিয়ার্ড অ্যাডমিনিস্ট্রেশনের মূল নিয়ম কী?"},a:{en:"Higher-tier credentials are never used on or exposed to lower-tier systems.",bn:"উচ্চ-টিয়ারের ক্রেডেনশিয়াল কখনো নিচু-টিয়ার সিস্টেমে ব্যবহার বা প্রকাশ করা হয় না।"}},
  {q:{en:"Why disable LLMNR and NTLMv1?",bn:"LLMNR ও NTLMv1 কেন বন্ধ করবেন?"},a:{en:"They enable easy credential capture and relay attacks on the local network.",bn:"এগুলো লোকাল নেটওয়ার্কে সহজ ক্রেডেনশিয়াল ধরা ও রিলে আক্রমণ সম্ভব করে।"}}
 ]
},
{
 n:39,
 title:{en:"Assembly, memory and how programs crash",bn:"অ্যাসেম্বলি, মেমোরি ও প্রোগ্রাম কীভাবে ক্র্যাশ করে"},
 goal:{en:"Build the low-level mental model you need for exploit development and reverse engineering.",bn:"এক্সপ্লয়েট ডেভেলপমেন্ট ও রিভার্স ইঞ্জিনিয়ারিংয়ের জন্য প্রয়োজনীয় নিম্নস্তরের ধারণা গড়ে তুলুন।"},
 pts:[
  {en:"<b>Registers</b>: small CPU storage. On x86-64, RIP is the instruction pointer, RSP the stack pointer, RBP the base pointer.",bn:"<b>রেজিস্টার</b>: CPU-র ছোট স্টোরেজ। x86-64-তে RIP হলো ইনস্ট্রাকশন পয়েন্টার, RSP স্ট্যাক পয়েন্টার, RBP বেস পয়েন্টার।"},
  {en:"<b>The stack</b> grows downward and holds local variables, saved registers and return addresses for each function call.",bn:"<b>স্ট্যাক</b> নিচের দিকে বাড়ে এবং প্রতিটি ফাংশন কলের লোকাল ভেরিয়েবল, সেভ করা রেজিস্টার ও রিটার্ন অ্যাড্রেস রাখে।"},
  {en:"When a function returns, the CPU jumps to the saved <b>return address</b> on the stack — control the stack, control execution.",bn:"ফাংশন রিটার্ন করলে CPU স্ট্যাকে সেভ করা <b>রিটার্ন অ্যাড্রেসে</b> লাফ দেয় — স্ট্যাক নিয়ন্ত্রণ মানে এক্সিকিউশন নিয়ন্ত্রণ।"},
  {en:"<b>Endianness</b>: x86 is little-endian, so addresses are written byte-reversed in memory.",bn:"<b>এন্ডিয়াননেস</b>: x86 লিটল-এন্ডিয়ান, তাই মেমোরিতে অ্যাড্রেস বাইট-উল্টো করে লেখা হয়।"},
  {en:"Tools: a debugger (GDB with pwndbg, or x64dbg on Windows) shows registers, stack and memory as code runs.",bn:"টুল: একটি ডিবাগার (GDB + pwndbg, বা Windows-এ x64dbg) কোড চলার সময় রেজিস্টার, স্ট্যাক ও মেমোরি দেখায়।"}
 ],
 dia:{t:"stack",items:[
  {l:{en:"Local buffer[64]",bn:"লোকাল buffer[64]"},r:{en:"Your input lands here",bn:"আপনার ইনপুট এখানে আসে"}},
  {l:{en:"Saved RBP",bn:"সেভ করা RBP"},r:{en:"Previous base pointer",bn:"আগের বেস পয়েন্টার"}},
  {l:{en:"Return address",bn:"রিটার্ন অ্যাড্রেস"},r:{en:"Where the CPU jumps on return",bn:"রিটার্নে CPU যেখানে লাফ দেয়"},hi:1},
  {l:{en:"Caller's frame",bn:"কলারের ফ্রেম"},r:{en:"The function that called this one",bn:"যে ফাংশন এটিকে ডেকেছে"}}],
  cap:{en:"A stack frame for one function call; overflowing the local buffer upward overwrites the saved return address — the heart of the next lesson.",bn:"একটি ফাংশন কলের স্ট্যাক ফ্রেম; লোকাল বাফার উপরের দিকে ওভারফ্লো করলে সেভ করা রিটার্ন অ্যাড্রেস মুছে যায় — পরের পাঠের মূল কথা।"}},
 cmd:"# Compile a tiny C program and inspect it (lab)\ngcc -g -o demo demo.c\ngdb ./demo\n# Inside GDB (with pwndbg installed)\nbreak main\nrun\ninfo registers\nx/16xw $rsp        # examine 16 words at the stack pointer\ndisassemble main",
 terms:["Register","RIP","RSP","Stack frame","Return address","Little-endian","GDB","x64dbg"],
 lab:{en:"Write a 10-line C program with a function that calls another. In GDB, set a breakpoint, step through, and watch RSP and the return address change on call and return. Draw the stack frame.",bn:"একটি ফাংশন আরেকটিকে ডাকে — এমন ১০ লাইনের C প্রোগ্রাম লিখুন। GDB-তে ব্রেকপয়েন্ট দিয়ে ধাপে ধাপে চলুন এবং কল ও রিটার্নে RSP ও রিটার্ন অ্যাড্রেস বদলানো দেখুন। স্ট্যাক ফ্রেম আঁকুন।"},
 quiz:[
  {q:{en:"What does the CPU do with the return address?",bn:"CPU রিটার্ন অ্যাড্রেস নিয়ে কী করে?"},a:{en:"On function return it loads that address into RIP and continues executing there.",bn:"ফাংশন রিটার্নে সেটি RIP-তে লোড করে সেখান থেকে এক্সিকিউশন চালায়।"}},
  {q:{en:"In which direction does the stack grow on x86?",bn:"x86-এ স্ট্যাক কোন দিকে বাড়ে?"},a:{en:"Toward lower memory addresses (downward).",bn:"ছোট মেমোরি অ্যাড্রেসের দিকে (নিচের দিকে)।"}}
 ]
},
{
 n:40,
 title:{en:"Stack buffer overflow in the lab",bn:"ল্যাবে স্ট্যাক বাফার ওভারফ্লো"},
 goal:{en:"Exploit a classic stack overflow in a deliberately vulnerable program to redirect execution.",bn:"এক্সিকিউশন ঘোরাতে একটি ইচ্ছাকৃত দুর্বল প্রোগ্রামে ক্লাসিক স্ট্যাক ওভারফ্লো এক্সপ্লয়েট করুন।"},
 pts:[
  {en:"Unsafe functions (<code>gets</code>, <code>strcpy</code>) copy input with no length check, so a long input runs past the buffer.",bn:"অনিরাপদ ফাংশন (<code>gets</code>, <code>strcpy</code>) দৈর্ঘ্য যাচাই ছাড়াই ইনপুট কপি করে, তাই লম্বা ইনপুট বাফার পেরিয়ে যায়।"},
  {en:"<b>Step 1</b>: crash it and find the exact offset that overwrites the return address (cyclic pattern).",bn:"<b>ধাপ ১</b>: ক্র্যাশ করিয়ে ঠিক কোন অফসেটে রিটার্ন অ্যাড্রেস মুছে যায় তা বের করুন (সাইক্লিক প্যাটার্ন)।"},
  {en:"<b>Step 2</b>: control the return address, then point it at your chosen code or a helper function.",bn:"<b>ধাপ ২</b>: রিটার্ন অ্যাড্রেস নিয়ন্ত্রণ করুন, তারপর আপনার পছন্দের কোড বা একটি হেল্পার ফাংশনে নির্দেশ করুন।"},
  {en:"This is taught on purpose-built targets (protostar, exploit.education, OSCP-style VMs) with protections off.",bn:"এটি সুরক্ষা বন্ধ রাখা উদ্দেশ্য-নির্মিত টার্গেটে (protostar, exploit.education, OSCP-ধাঁচের ভিএম) শেখানো হয়।"},
  {en:"<b>Why it still matters</b>: understanding the bug class explains most memory-corruption CVEs and the mitigations in the next lesson.",bn:"<b>কেন এখনো গুরুত্বপূর্ণ</b>: এই বাগ শ্রেণি বোঝা বেশিরভাগ মেমোরি-করাপশন CVE ও পরের পাঠের প্রতিরক্ষাগুলো ব্যাখ্যা করে।"}
 ],
 dia:{t:"flow",nodes:[{en:"Send long input",bn:"লম্বা ইনপুট পাঠান"},{en:"Buffer overflows",bn:"বাফার ওভারফ্লো"},{en:"Return address overwritten",bn:"রিটার্ন অ্যাড্রেস বদল",hi:1},{en:"Jump to chosen address",bn:"নির্বাচিত অ্যাড্রেসে লাফ"}],
  edges:[{en:"no bounds check",bn:"সীমা যাচাই নেই"},{en:"past buffer",bn:"বাফার পেরিয়ে"},{en:"control RIP",bn:"RIP নিয়ন্ত্রণ"}],bw:160,gap:84,
  cap:{en:"The overflow overwrites the saved return address with an address you supply, so the function returns into code of your choosing.",bn:"ওভারফ্লো সেভ করা রিটার্ন অ্যাড্রেসকে আপনার দেওয়া অ্যাড্রেস দিয়ে বদলে দেয়, তাই ফাংশন আপনার পছন্দের কোডে রিটার্ন করে।"}},
 cmd:"# Lab only, protections disabled for learning:\ngcc -fno-stack-protector -z execstack -no-pie -g -o vuln vuln.c\n# Find the offset with a cyclic pattern\ngdb ./vuln\npattern create 200      # pwndbg\nrun                     # paste the pattern, it crashes\npattern offset $rsp     # tells you the exact offset\n# Build the input in Python\npython3 -c \"import sys; sys.stdout.buffer.write(b'A'*72 + b'\\xef\\xbe\\xad\\xde')\"",
 terms:["Buffer overflow","Offset","Cyclic pattern","Return address","gets","strcpy","execstack","CWE-121"],
 lab:{en:"On exploit.education Phoenix (or a protostar VM), solve the first stack overflow level: find the offset, overwrite the return address, and redirect execution to the \"win\" function. Document each step.",bn:"exploit.education Phoenix (বা protostar ভিএম)-এ প্রথম স্ট্যাক ওভারফ্লো লেভেল সমাধান করুন: অফসেট বের করুন, রিটার্ন অ্যাড্রেস বদলান এবং এক্সিকিউশন \"win\" ফাংশনে ঘোরান। প্রতিটি ধাপ নথিভুক্ত করুন।"},
 quiz:[
  {q:{en:"Why find the offset before writing the exploit?",bn:"এক্সপ্লয়েট লেখার আগে অফসেট বের করা কেন?"},a:{en:"It tells you exactly how many bytes to send before the bytes that overwrite the return address.",bn:"রিটার্ন অ্যাড্রেস মোছা বাইটের আগে কত বাইট পাঠাতে হবে তা এটি সঠিকভাবে জানায়।"}},
  {q:{en:"Why are protections disabled in these exercises?",bn:"এই অনুশীলনে সুরক্ষা বন্ধ রাখা হয় কেন?"},a:{en:"To learn the core bug first; modern mitigations (next lesson) make the raw attack much harder.",bn:"আগে মূল বাগটি শেখার জন্য; আধুনিক প্রতিরক্ষা (পরের পাঠ) কাঁচা আক্রমণকে অনেক কঠিন করে।"}}
 ]
}
);
