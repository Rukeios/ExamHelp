// CCST Networking (Cisco 100-150), part 3: levels 60-67 (shown as CCST Levels 27-34).
// Cisco devices, troubleshooting and security. Written in our own words from Cisco's public CCST
// exam topics; nothing is copied from any course. AI draft, not yet reviewed by a human expert.
// q: [question, [options...], correctIndex, why]  (answer at index 0, shuffled when shown)
(function(){
const S9="Part 9 · Cisco devices and troubleshooting", S10="Part 10 · Security";
const D4="4 Infrastructure", D5="5 Diagnosing problems", D6="6 Security";
const L=[
/* ================= Part 9 ================= */
{d:60,track:"ccst",dom:D4,grp:S9,min:40,title:"Getting into a Cisco device: console, SSH, IOS modes and show commands",
pts:[
"Ways in|A brand-new Cisco switch or router has no IP address yet, so the first connection is through its console port with a console cable. Once it has an address, you manage it remotely over SSH, which is encrypted. Telnet does the same job in plain text and should be avoided.",
"IOS modes|The prompt tells you where you are. Router> is user EXEC: look, don't touch. Typing enable gets you Router#, privileged EXEC, where the show commands live. configure terminal gets you Router(config)#, global configuration, where you change settings.",
"Show commands|show ip interface brief lists every interface with its IP address and up/down status on one screen. show running-config is the live configuration in memory. show ip route is the routing table. show mac address-table is a switch's MAC table. show version shows the software version and uptime.",
"Save your work|Changes go into the running configuration in RAM and are lost on a reboot. copy running-config startup-config saves them to NVRAM so they survive a restart."],
terms:[["Console port","A physical management port used with a console cable, for setup when the device has no IP address"],["Privileged EXEC","The # prompt, reached with enable; where show commands run"],["Running config","The live configuration in RAM"],["Startup config","The saved configuration in NVRAM, loaded at boot"]],
trap:"If a question says changes vanished after a reboot, the answer is that nobody ran copy running-config startup-config.",
q:[
["A brand-new Cisco switch has no IP address configured. How does a technician connect to it for the first time?",["Through the console port with a console cable","Over SSH","Over Telnet","Through a web browser"],0,"SSH, Telnet and the web all need an IP address. The console port works without one."],
["A router's prompt shows Router#. Which mode is it in?",["Privileged EXEC","User EXEC","Global configuration","Interface configuration"],0,"The # sign means privileged EXEC, reached with enable. User EXEC shows >."],
["Which command shows every interface with its IP address and up/down status on one screen?",["show ip interface brief","show running-config","show ip route","show version"],0,"show ip interface brief is the one-screen interface summary."],
["An admin configures a router, reboots it, and every change is gone. What step was missed?",["copy running-config startup-config","show running-config","configure terminal","enable secret"],0,"Without saving to the startup config, changes live only in RAM and vanish on reboot."],
["Why should SSH be used instead of Telnet to manage a switch?",["SSH encrypts the session, including the password","Telnet can't reach switches","SSH doesn't need an IP address","Telnet only works over the console port"],0,"Telnet sends everything in plain text."],
["Which command enters global configuration mode from privileged EXEC?",["configure terminal","enable","show running-config","copy running-config startup-config"],0,"configure terminal takes you from Router# to Router(config)#."],
["Which command displays a router's routing table?",["show ip route","show mac address-table","show ip interface brief","show version"],0,"show ip route shows the routes the router knows."],
["Where is a Cisco device's saved configuration stored so it survives a restart?",["NVRAM (startup-config)","RAM (running-config)","The console cable","The routing table"],0,"The startup configuration lives in NVRAM and loads at boot."]]},

{d:61,track:"ccst",dom:D5,grp:S9,min:40,title:"Reading the tools: ICMP messages, ping and tracert output, and packet captures",
pts:[
"ICMP|ICMP carries test and error messages for IP. Ping sends ICMP echo requests and expects echo replies. Routers send ICMP messages back when something goes wrong, such as destination unreachable or time exceeded.",
"Reading ping results|Replies with times means the path works both ways. Request timed out means no reply came back: the device may be off, unreachable, or blocking ping. Destination host unreachable means a router or the sender itself couldn't find a way there.",
"Reading tracert|Each line is one router hop with its round-trip times. A line of asterisks (* * *) means that hop didn't answer. If every line after a certain hop is asterisks, the trouble is at or just past the last router that answered.",
"Packet captures|A protocol analyzer such as Wireshark records the actual packets on a link so you can see what really happened: which device asked, which answered and what was inside. It's the next step when command output isn't enough."],
terms:[["ICMP","Internet Control Message Protocol: test and error messages for IP"],["Echo request / reply","The ICMP messages ping sends and expects back"],["Request timed out","No reply arrived in time"],["Protocol analyzer","A tool like Wireshark that captures and decodes packets"]],
trap:"Request timed out isn't proof a device is down. Firewalls often drop ping. Check the service itself before blaming the device.",
q:[
["Which protocol carries ping's echo requests and replies?",["ICMP","TCP","UDP","ARP"],0,"Ping uses ICMP echo request and echo reply."],
["A ping returns 'Request timed out' four times, but the server's website loads fine. What's most likely?",["A firewall is blocking ping","The server is turned off","The cable is unplugged","DNS is broken"],0,"The site loading proves the server is up; the ping is being blocked."],
["A tracert shows replies from hops 1 to 4, then only * * * from hop 5 on. Where should you look?",["At or just past the router at hop 4","At your own network card","At the DNS server","At hop 1"],0,"Hop 4 was the last router to answer, so the trouble starts there or just beyond."],
["Which tool records the actual packets crossing a link so you can inspect them?",["A protocol analyzer such as Wireshark","nslookup","ipconfig","arp -a"],0,"Packet capture tools record and decode traffic."],
["A ping shows replies with times of 12 ms, 11 ms, 13 ms and 12 ms. What does that tell you?",["The path works both ways, with about 12 ms round trip","The destination is down","DNS is failing","The packets are being dropped"],0,"Replies with times mean the round trip works."],
["What does ICMP 'time exceeded' usually mean?",["A packet's TTL reached zero at a router","The DNS lookup took too long","The DHCP lease expired","The cable is too long"],0,"Routers send time exceeded when they drop a packet whose TTL hit zero. Tracert relies on this."],
["In tracert output, what does a line of three asterisks mean?",["That hop didn't reply in time","That hop is the destination","The connection is encrypted","The hop is a switch"],0,"Asterisks mean no reply from that hop. Some routers never reply to traceroute."],
["Command output isn't explaining a strange problem. What's a good next step to see exactly what's on the wire?",["Run a packet capture","Reboot every device","Change the DNS server","Replace the cable first"],0,"A capture shows the real traffic instead of guessing."]]},

{d:62,track:"ccst",dom:D5,grp:S9,min:40,title:"Link-level problems: cables, port lights, interface status and duplex",
pts:[
"Start at Layer 1|Most network problems are physical. Check that the cable is plugged in at both ends, isn't damaged, is the right type and isn't longer than 100 meters for copper.",
"Port lights|On most switches, no light means no link: check the cable and that the other device is on. A steady green light means the link is up. Blinking green means traffic. Amber usually means a problem or a port that's blocked.",
"Interface status|Cisco shows two words. up/up means the physical link and the data link layer both work. down/down means no physical link: unplugged, bad cable or the other end is off. up/down means the cable is connected but the data link layer has a problem. administratively down means someone shut the port off; no shutdown turns it back on.",
"Speed and duplex|A duplex mismatch (one end full, the other half) gives a link that works but is slow with lots of errors. Let both ends auto-negotiate, or set both the same."],
terms:[["Link light","The port LED showing whether a physical link exists"],["up/up","Interface working at Layers 1 and 2"],["administratively down","The port was turned off with the shutdown command"],["Duplex mismatch","One end full duplex, the other half: slow with errors"]],
trap:"administratively down isn't a cable problem. Someone ran shutdown on that interface. The fix is no shutdown.",
q:[
["A switch port shows no light at all after a PC is plugged in. What should you check first?",["The cable and whether the PC is powered on","The DNS server","The VLAN number","The routing table"],0,"No light means no physical link. Start at Layer 1."],
["show ip interface brief lists an interface as 'administratively down'. What does that mean?",["Someone shut the interface off with the shutdown command","The cable is unplugged","The other device is off","The IP address is wrong"],0,"It was turned off in the configuration. no shutdown turns it on."],
["An interface shows down/down. What's the most likely cause?",["No physical link: unplugged cable, bad cable or the other end is off","A wrong DNS server","A duplex mismatch","The interface was shut down by an admin"],0,"down/down means the physical layer isn't working."],
["A link works but is slow and shows many errors. One end is full duplex, the other half. What fixes it?",["Set both ends to match, or let both auto-negotiate","Replace the switch","Change the IP address","Turn off DHCP"],0,"A duplex mismatch is fixed by making both ends agree."],
["Which interface status means everything is working at Layers 1 and 2?",["up/up","up/down","down/down","administratively down"],0,"up/up is healthy."],
["A copper Ethernet cable runs 140 meters and the link keeps dropping. What's the likely problem?",["The run is longer than the 100-meter limit","The cable is fiber","The port is administratively down","DNS is failing"],0,"Twisted-pair Ethernet is rated for 100 meters."],
["On most switches, what does a blinking green port light usually mean?",["The link is up and passing traffic","The port is shut down","The cable is too long","There's a duplex mismatch"],0,"Steady green is link; blinking green is activity."],
["Which command turns an administratively down interface back on?",["no shutdown","enable","show ip interface brief","copy running-config startup-config"],0,"no shutdown re-enables the interface."]]},

{d:63,track:"ccst",dom:D5,grp:S9,min:30,title:"A method for troubleshooting: steps, questions to ask and when to escalate",
pts:[
"Use the same steps every time|1. Identify the problem: ask questions, gather symptoms, find out what changed. 2. Form a theory of the likely cause, simplest first. 3. Test the theory. 4. Plan the fix. 5. Fix it. 6. Verify it works, from the user's side. 7. Document what happened and what fixed it.",
"Ask good questions|What exactly doesn't work? Is it one person or everyone? When did it start? Did anything change? A whole office offline points at shared gear; one person points at their device.",
"Change one thing at a time|If you change three things and it starts working, you don't know which one fixed it. Test, then change, then test again.",
"Know when to escalate|If the fix is beyond your access or skills, or the problem affects many people, escalate to the next level with clear notes: what you saw, what you tested and what you ruled out."],
terms:[["Theory of probable cause","Your best guess at the cause, tested before you act"],["Verify","Confirm the fix works from the user's point of view"],["Document","Record the problem, cause and fix for next time"],["Escalate","Hand the issue to someone with more access or expertise"]],
trap:"Don't stop at 'it works now'. Verify from the user's side, then document. Both are steps on the exam.",
q:[
["A user says 'the internet is down'. What's the first troubleshooting step?",["Identify the problem by asking questions and gathering symptoms","Replace the router","Reboot every switch","Document the fix"],0,"Start by finding out exactly what's wrong and what changed."],
["Only one person in a 20-person office can't get online. Where should you look first?",["That person's device, cable or settings","The internet provider","The core router","Every switch in the building"],0,"One person affected points at their own device or connection."],
["You've fixed a problem. What should you do before closing the ticket?",["Verify it works for the user, then document it","Nothing; it's fixed","Reboot the server","Escalate it"],0,"Verify and document are the last two steps."],
["Why change only one thing at a time while troubleshooting?",["So you know which change actually fixed it","It's faster","Devices can only take one change a day","It avoids needing documentation"],0,"Several changes at once hide the real cause."],
["A problem needs access you don't have, and it affects the whole site. What do you do?",["Escalate with notes on what you tested and ruled out","Keep trying random fixes","Tell users to wait","Close the ticket"],0,"Escalate with clear notes so the next person doesn't start over."],
["Which step comes right after forming a theory of the likely cause?",["Test the theory","Document the fix","Implement the solution","Verify full functionality"],0,"Test it before you plan and make a fix."],
["Everyone in an office lost internet at the same time this morning. What's the best first question?",["Did anything change, and is shared equipment like the router or provider down?","Did each person restart their PC?","Are the monitors on?","What browser are they using?"],0,"Everyone at once points at shared equipment or a recent change."],
["Why document a fix after solving a problem?",["So the next person can solve it faster if it happens again","Documentation is required before testing","It makes the fix work","It reboots the device"],0,"A record of cause and fix saves time next time."]]},

{d:64,track:"ccst",dom:D5,grp:S9,min:40,title:"Common network problems and their tell-tale signs",
pts:[
"Address problems|169.254.x.x means DHCP failed. An IP conflict warning means two devices have the same address, often a static address inside the DHCP pool. A wrong subnet mask or default gateway lets a device reach some places but not others.",
"Name problems|Websites work by IP address but not by name: DNS. Check the DNS server setting, then test with nslookup. Clearing the DNS cache (ipconfig /flushdns) can fix stale answers.",
"Wireless problems|Weak signal far from the access point: move closer or use 2.4 GHz. Slow near microwaves or cordless phones: interference on 2.4 GHz. Can't join at all: wrong passphrase or wrong network.",
"Slowness|Slow for everyone: an overloaded internet link or a busy device. Slow for one device: duplex mismatch, a bad cable or Wi-Fi signal. Check before you change anything."],
terms:[["IP conflict","Two devices using the same IP address"],["APIPA","A self-assigned 169.254.x.x address when DHCP fails"],["ipconfig /flushdns","Clears the Windows DNS cache"],["Interference","Other radio devices disrupting Wi-Fi"]],
trap:"A device that reaches local printers but no websites by any means has a gateway problem. One that reaches websites by IP but not by name has a DNS problem.",
q:[
["Two PCs show an 'IP address conflict' warning. What's the likely cause?",["Two devices have the same IP address, often a static one inside the DHCP pool","The DNS server is down","The cable is too long","Wi-Fi interference"],0,"A conflict means a duplicate address."],
["Websites load when typed as an IP address but not by name. What should you check?",["The DNS server setting","The default gateway","The network cable","The subnet mask"],0,"Only name resolution is failing."],
["A laptop's Wi-Fi is fast near the router but slow and patchy in the far bedroom. What helps?",["Use the 2.4 GHz band or move closer","Use the 5 GHz band","Turn off DHCP","Change the DNS server"],0,"2.4 GHz has longer range and passes through walls better."],
["Which Windows command clears stale DNS answers on a PC?",["ipconfig /flushdns","ipconfig /release","arp -a","tracert"],0,"/flushdns empties the DNS cache."],
["A PC shows 169.254.10.4 after a cable was moved. What's the most likely problem?",["It can't reach the DHCP server","DNS is broken","It has an IP conflict","The router's default route is missing"],0,"169.254 means DHCP failed, often from a bad connection."],
["The whole office is slow every day at noon, then fine. What's the likeliest cause?",["The shared internet link is overloaded at that time","One PC has a bad cable","A duplex mismatch on one port","A wrong subnet mask"],0,"Everyone, at a regular time, points at shared capacity."],
["Wi-Fi gets slow every time someone uses the break room microwave. Why?",["Microwaves interfere with the 2.4 GHz band","Microwaves use DHCP","Microwaves block DNS","Microwaves change the SSID"],0,"Microwave ovens operate around 2.4 GHz."],
["A device can print to a local printer but can't reach any website, even by IP. What's the likely issue?",["The default gateway","DNS","The printer","Wi-Fi interference"],0,"Local works but nothing outside: the way out is broken."]]},

/* ================= Part 10 ================= */
{d:65,track:"ccst",dom:D6,grp:S10,min:40,title:"Threats and attacks: malware, phishing, social engineering, DoS and on-path",
pts:[
"Key words|A vulnerability is a weakness. A threat is anything that could exploit it. An exploit is the actual attack. Risk is how likely it is and how bad it would be.",
"Malware|Viruses attach to files and spread when they're run. Worms spread across networks on their own. Trojans pretend to be something useful. Ransomware encrypts files and demands payment. Spyware secretly collects information.",
"Attacks on people|Phishing is a fake message that tricks people into clicking or sharing details. Social engineering is any trick that targets people instead of systems, like pretending to be IT on the phone or following someone through a locked door (tailgating).",
"Attacks on networks|A denial-of-service (DoS) attack floods a target so real users can't reach it; a distributed one (DDoS) uses many machines. An on-path (man-in-the-middle) attacker sits between two parties and reads or changes their traffic. Brute-force attacks guess passwords over and over."],
terms:[["Vulnerability","A weakness that could be exploited"],["Ransomware","Malware that encrypts files and demands payment"],["Phishing","A fake message that tricks people"],["DDoS","Many machines flooding one target"]],
trap:"Worm vs virus: a worm spreads across the network by itself; a virus needs a person to run an infected file.",
q:[
["An email that looks like it's from the bank asks users to log in through a link to 'verify' their account. What is it?",["Phishing","A worm","A DDoS attack","Tailgating"],0,"A fake message designed to steal details is phishing."],
["Malware encrypts a company's files and demands payment for the key. What type is it?",["Ransomware","Spyware","Adware","A worm"],0,"Encrypt and demand payment: ransomware."],
["Thousands of infected computers flood a website so customers can't reach it. What attack is this?",["A distributed denial-of-service (DDoS) attack","Phishing","An on-path attack","Brute force"],0,"Many machines flooding one target is DDoS."],
["Someone follows an employee through a badge-controlled door without badging in. What is this called?",["Tailgating","Phishing","Spoofing","Brute force"],0,"Following someone through a secured door is tailgating, a form of social engineering."],
["Which malware spreads across a network on its own, without anyone running a file?",["A worm","A virus","A Trojan","Spyware"],0,"Worms self-propagate; viruses need someone to run the infected file."],
["An attacker on hotel Wi-Fi secretly relays and reads traffic between a guest and a website. What is this?",["An on-path (man-in-the-middle) attack","A DDoS attack","Tailgating","Ransomware"],0,"Sitting between two parties is an on-path attack."],
["A weakness in software that hasn't been patched yet is called a…",["Vulnerability","Threat","Exploit","Firewall"],0,"A vulnerability is the weakness; an exploit is the attack that uses it."],
["A caller claims to be from IT and asks an employee for their password to 'fix an account'. What is this?",["Social engineering","A worm","A DoS attack","Port scanning"],0,"Tricking a person rather than a system is social engineering."]]},

{d:66,track:"ccst",dom:D6,grp:S10,min:40,title:"Defenses: the CIA triad, AAA, MFA, least privilege, firewalls and VPNs",
pts:[
"CIA triad|Confidentiality: only the right people see the data. Integrity: the data isn't changed without permission. Availability: systems are up when needed. Every security control protects at least one of the three.",
"AAA and MFA|Authentication proves who you are. Authorization decides what you can do. Accounting records what you did. Multi-factor authentication (MFA) requires two or more kinds of proof: something you know (password), have (phone, key) or are (fingerprint).",
"Least privilege and patching|Give each person only the access their job needs. Keep systems patched, because most attacks use known, already-fixed weaknesses. Change default passwords and turn off services you don't use.",
"Firewalls, IDS, IPS and VPNs|A firewall allows or blocks traffic based on rules, such as addresses and port numbers. An IDS detects suspicious traffic and alerts; an IPS detects and blocks it. A VPN builds an encrypted tunnel across an untrusted network like the internet."],
terms:[["CIA triad","Confidentiality, integrity, availability"],["MFA","Two or more kinds of proof: know, have, are"],["Least privilege","Only the access a job needs"],["IDS vs IPS","Detects and alerts vs detects and blocks"]],
trap:"Two passwords is not MFA: both are something you know. MFA needs two different kinds of factor.",
q:[
["A login requires a password and a code from an app on the user's phone. What is this?",["Multi-factor authentication","Least privilege","Accounting","A VPN"],0,"Something you know plus something you have."],
["Which part of AAA decides what a signed-in user is allowed to do?",["Authorization","Authentication","Accounting","Availability"],0,"Authentication proves who; authorization decides what."],
["A ransomware attack takes the order system offline for a day. Which part of the CIA triad was hit hardest?",["Availability","Confidentiality","Integrity","Authorization"],0,"The system wasn't usable when needed."],
["A new cashier is given access only to the register app, not payroll or admin tools. Which principle is this?",["Least privilege","Defense in depth","Non-repudiation","Availability"],0,"Only the access the job needs."],
["What's the difference between an IDS and an IPS?",["An IDS detects and alerts; an IPS detects and blocks","An IDS blocks; an IPS only logs","They're the same thing","An IPS is a type of VPN"],0,"Detection system vs prevention system."],
["Staff working from home need a secure connection to the office network across the internet. What should they use?",["A VPN","A hub","Telnet","Port forwarding without encryption"],0,"A VPN encrypts traffic across untrusted networks."],
["What does a basic firewall use to allow or block traffic?",["Rules based on things like addresses and port numbers","The user's password","The DNS server","The cable type"],0,"Firewalls filter by rules."],
["A login asks for a password and then a second password. Is that MFA?",["No: both are something you know","Yes: two passwords is two factors","Yes, if the passwords are long","Only on Wi-Fi"],0,"MFA needs different kinds of factor."]]},

{d:67,track:"ccst",dom:D6,grp:S10,min:30,title:"Securing Wi-Fi and devices: WPA2/WPA3, default passwords, updates and physical security",
pts:[
"Wireless security|Use WPA3, or WPA2 where a device can't do WPA3. Personal mode uses one shared passphrase; Enterprise mode makes each person sign in with their own account through 802.1X. Never use WEP or an open network for private data. Turn off WPS, which is easy to break into.",
"Hiding the network name isn't security|A hidden SSID still shows up to scanning tools. It's not a substitute for WPA2 or WPA3.",
"Harden every device|Change default admin passwords, install updates and firmware patches, turn off services and ports you don't use, and use SSH instead of Telnet.",
"Physical security|Lock network closets and server rooms. Anyone who can touch a switch or router can unplug it, reset it or plug in their own device. Guest Wi-Fi should be separated from staff and payment devices."],
terms:[["WPA3","The newest Wi-Fi security standard"],["WPS","Push-button Wi-Fi setup; weak, should be turned off"],["Hardening","Reducing a device's weak points"],["Guest network","A separate network that keeps visitors away from internal devices"]],
trap:"Hiding the SSID and filtering MAC addresses are not real security. Encryption (WPA2/WPA3) is.",
q:[
["Which Wi-Fi security setting should a small office choose today?",["WPA3, or WPA2 where needed","WEP","Open with a hidden SSID","WPS only"],0,"WPA3 is the current standard; WEP is broken."],
["Is hiding the Wi-Fi network name (SSID) enough to secure it?",["No: scanning tools still find it, so it needs WPA2 or WPA3","Yes, nobody can join a hidden network","Yes, if MAC filtering is also on","Only on 5 GHz"],0,"Hiding the name isn't encryption."],
["Which feature should be turned off on a router because it's easy to break into?",["WPS","WPA3","DHCP","The firewall"],0,"WPS push-button and PIN setup has well-known weaknesses."],
["Each employee should sign in to Wi-Fi with their own account. Which mode does that?",["WPA2/WPA3-Enterprise with 802.1X","WPA2-Personal","WEP","An open network"],0,"Enterprise mode authenticates each user."],
["A new switch still uses its factory admin password. What's the risk?",["Default passwords are public, so anyone could log in","It slows the switch","It breaks DHCP","Nothing"],0,"Change default credentials first."],
["Why keep the network closet locked?",["Anyone with physical access can unplug, reset or tap into devices","Locks speed up the network","It stops phishing","It's required for DHCP"],0,"Physical access defeats many other controls."],
["Why put customer Wi-Fi on a separate guest network?",["To keep visitors away from staff and payment devices","To make it faster than staff Wi-Fi","Guests can't use encrypted networks","To avoid needing a router"],0,"Separation limits what a visitor's device can reach."],
["Which is a good hardening step for a router?",["Turn off services and ports you don't use","Enable Telnet for convenience","Share the admin password","Turn off updates"],0,"Fewer services means fewer ways in."]]}
];
L.forEach(d=>window.DAYS.push(d));
})();
