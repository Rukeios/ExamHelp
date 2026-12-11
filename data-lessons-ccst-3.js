// 4.3: interactive lessons for CCST Networking levels 60-67 (shown as CCST Levels 27-34).
// Same format and made-up business (Copperline Coffee) as the other CCST lesson files. Our own
// lessons from Cisco's public CCST exam topics; AI draft, not yet reviewed by a human expert.
(function(){
const REV="2026-12-11";
const TOPICS="https://learningcontent.cisco.com/documents/CCST+Networking+Objective+Domain_Cisco_Final_wCiscoLogo.pdf";
const L=window.LESSON_PILOTS=window.LESSON_PILOTS||{};
const o=(t,w)=>[t,true,w], x=(t,w)=>[t,false,w];
const pr=(s,q,...opts)=>({s,q,o:opts});
const its=a=>a.map(([id,name,say,example,tags])=>({id,name,say,example,tags}));
const FA=(id,title,lead,note,facets,practice)=>({id,type:"facets",title,lead,note,facets:its(facets),practice});
const CO=(id,title,lead,note,cols,rows,practice)=>({id,type:"compare",title,lead,note,cols:its(cols),rows,practice});
const LA=(id,title,lead,note,layers,practice)=>({id,type:"layers",title,lead,note,layers:its(layers),practice});
const ST=(id,title,lead,note,steps,practice)=>({id,type:"steps",title,lead,note,steps:its(steps),practice});
const DR=(title,lead,items)=>({id:"drill",type:"drill",title,lead,items:items.map((a,i)=>({id:"d"+i,s:a[0],o:a.slice(1)}))});
function lesson(d,title,subtitle,sections){
  L[d]={id:"lesson.ccst."+d,day:d,v:1,reviewed:REV,status:"drafted",src:[TOPICS],title,subtitle,
    sections:sections.concat([{id:"check",type:"check",title:"Level quiz",lead:"",from:[d],max:4}])};
}

/* ======================= Part 9 · Cisco devices and troubleshooting ======================= */
lesson(60,"Getting into a Cisco device","Copperline just bought a Cisco switch for the roastery. Get into it, find your way around and save your work.",[
  CO("access","Console vs SSH vs Telnet","Three ways in. Which one depends on whether the device has an IP address yet.","ccst.device-access",[
    ["console","Console port","A physical port and a console cable straight from a laptop. Works with no IP address, so it's how first setup happens.","The IT contractor plugs a console cable into the new switch to give it an address."],
    ["ssh","SSH","Remote management over the network, encrypted.","After setup, the contractor manages the switch from the office over SSH."],
    ["telnet","Telnet","Remote management in plain text. Passwords can be read by anyone on the path. Avoid it.","An old router still has Telnet on; it gets turned off."]],
    [["Needs an IP address","No","Yes","Yes"],["Encrypted","n/a (direct cable)","Yes","No"],["When to use","First setup, recovery","Everyday management","Never, if you can help it"]],
    pr("The new switch hasn't been configured at all yet.","How does the contractor connect first?",
      o("The console port with a console cable","It works without an IP address."),x("SSH","SSH needs an IP address first."),x("A web browser","Also needs an IP address."))),
  LA("modes","IOS modes, by prompt","The prompt tells you where you are. Start at the top level and go deeper.","ccst.device-access",[
    ["user","User EXEC: Switch>","Where you land after logging in. Look, don't touch: a few basic commands only.","The contractor logs in and sees Switch>."],
    ["priv","Privileged EXEC: Switch#","Type enable. The show commands live here.","show ip interface brief, run from Switch#."],
    ["global","Global config: Switch(config)#","Type configure terminal. This is where settings change.","Setting the switch's name and passwords."],
    ["intf","Interface config: Switch(config-if)#","Type interface and the port name to change one port's settings.","Turning a port on with no shutdown."]],
    pr("The prompt reads Switch#.","Which mode is the contractor in?",
      o("Privileged EXEC","The # means privileged."),x("User EXEC","That shows >."),x("Global configuration","That shows (config)#."))),
  FA("show","The show commands you'll actually use","Run these from privileged EXEC (#).","ccst.show-commands",[
    ["brief","show ip interface brief","Every interface on one screen with its IP address and up/down status.","Spotting that port 5 is down/down.",["Quick health check"]],
    ["run","show running-config","The live configuration in memory.","Checking which VLAN a port is in.",["Live config"]],
    ["route","show ip route","The routing table: connected, static and learned routes.","Confirming the default route points to the provider.",["Routing table"]],
    ["mac","show mac address-table","Which MAC address is on which switch port.","Finding which port the register is plugged into.",["Switches"]],
    ["save","copy running-config startup-config","Saves the running config to NVRAM. Without it, changes vanish on reboot.","Saving after setup so a power cut doesn't erase it.",["Save!"]]],
    pr("After a power cut, all the switch's new settings are gone.","What was missed?",
      o("copy running-config startup-config","Changes lived only in RAM."),x("show running-config","That only displays the config."),x("enable","That just enters privileged mode."))),
  DR("Quick drill: Cisco basics","Pick the best answer.",[
    ["Which command enters global configuration mode?",o("configure terminal","From # to (config)#."),x("enable","That goes from > to #."),x("show running-config","That only displays.")],
    ["Where is the saved configuration stored?",o("NVRAM (startup-config)","It loads at boot."),x("RAM (running-config)","Lost on reboot."),x("The console cable","Cables don't store anything.")],
    ["Which command shows the routing table?",o("show ip route","Routes the device knows."),x("show mac address-table","That's a switch's MAC table."),x("show version","Software and uptime.")],
    ["Why prefer SSH to Telnet?",o("SSH encrypts the session","Telnet is plain text."),x("SSH doesn't need an IP","It does."),x("Telnet can't reach switches","It can, just unsafely.")]])
]);

lesson(61,"Reading the tools","Café 3 says the payment site is unreachable. The commands give you clues; this lesson teaches you to read them.",[
  CO("ping","Reading ping results","Three outcomes you'll see, and what each one means.","ccst.icmp-output",[
    ["reply","Reply from… time=12ms","The path works both ways. The time is the round trip.","Pinging the café router gets four replies at about 2 ms."],
    ["timeout","Request timed out","No reply came back in time. The device may be off, unreachable, or a firewall drops ping.","The payment server times out but its website loads: it blocks ping."],
    ["unreach","Destination host unreachable","A router (or the sender itself) has no way to reach that address.","A typo'd address on another network comes back unreachable."]],
    [["Path works","Yes","Unknown","No"],["Next step","Move on to the next test","Check the service another way, then firewalls","Check addresses, gateway and routes"]],
    pr("Pinging the payment server times out, but its website loads normally.","What's the likely reason?",
      o("A firewall is blocking ping","The site loading proves it's up."),x("The server is off","Then the site wouldn't load."),x("DNS is broken","The site loads by name."))),
  ST("trace","Reading a tracert, hop by hop","Follow a trace from Café 3 to the payment site.","ccst.icmp-output",[
    ["h1","Hop 1: the café router","The first line is your default gateway, usually a few milliseconds away.","1  2 ms  1 ms  2 ms  192.168.30.1"],
    ["h2","Hops 2 to 4: the provider","Each line is one more router, with three round-trip times.","Times climb a little at each hop as the path gets longer."],
    ["stars","Asterisks","* * * means that hop didn't answer in time. One quiet hop in the middle is often fine: some routers never reply.","Hop 5: * * *, but hop 6 answers, so traffic is still getting through."],
    ["stop","Where it stops","If every line after a hop is asterisks, the trouble is at or just past the last router that answered.","Replies stop after hop 4: the provider's router at hop 4 is the place to look."]],
    pr("A tracert answers through hop 4, then shows only * * * to the end.","Where should you look?",
      o("At or just past the router at hop 4","It's the last one that answered."),x("At the café laptop","The first hops worked fine."),x("At the DNS server","tracert already had an IP to trace."))),
  FA("deeper","ICMP and packet captures","Two more ideas behind the tools.","ccst.packet-capture",[
    ["icmp","ICMP","The protocol that carries test and error messages for IP. Ping uses echo request and echo reply. Routers send time exceeded when a packet's TTL hits zero, which is how tracert finds each hop.","Each tracert line is a router's time exceeded message.",["Echo","Time exceeded","Unreachable"]],
    ["capture","Packet capture","A protocol analyzer such as Wireshark records the real packets on a link and decodes them. Save the capture to a file to share with an engineer.","Capturing at Café 3 shows the card reader never gets a DHCP reply.",["Wireshark","Save to file"]]],
    pr("Command output isn't explaining the problem.","How can you see exactly what's on the wire?",
      o("Run a packet capture with a protocol analyzer","It records the real traffic."),x("Run ipconfig again","It shows settings, not traffic."),x("Reboot the router","That's guessing, not looking."))),
  DR("Quick drill: reading output","Pick the best answer.",[
    ["Ping replies show time=12ms four times. That means…",o("The path works both ways","Replies came back."),x("The device is down","It answered."),x("DNS is broken","Ping already reached it.")],
    ["Which protocol does ping use?",o("ICMP","Echo request and reply."),x("TCP","No."),x("ARP","No.")],
    ["ICMP time exceeded means…",o("A packet's TTL hit zero at a router","That's how tracert works."),x("DNS timed out","Not ICMP's job."),x("The DHCP lease ran out","Not ICMP.")],
    ["Which tool records packets for inspection?",o("Wireshark","A protocol analyzer."),x("nslookup","DNS queries."),x("arp -a","ARP cache.")]])
]);

lesson(62,"Link-level problems","The register at Café 1 is offline. Before blaming the internet, check the bottom of the stack: cables, lights and interface status.",[
  FA("lights","Port lights","Read the switch before you touch anything. Colors vary by model, but most follow this pattern.","ccst.link-lights",[
    ["off","No light","No link. Check that the cable is seated at both ends and the device is powered on.","The register's port is dark: its cable was knocked loose.",["Cable","Power"]],
    ["green","Steady green","The link is up.","The printer's port is steady green.",["Link up"]],
    ["blink","Blinking green","The link is up and passing traffic.","The office PC's port flickers during a download.",["Activity"]],
    ["amber","Amber","Usually a problem or a port that's being blocked. Check the port's status and errors.","A port glows amber after someone plugged a cable back into the same switch, making a loop.",["Problem","Blocked"]]],
    pr("The register's switch port shows no light at all.","What do you check first?",
      o("The cable at both ends and the register's power","No light means no link."),x("The DNS server","Too far up the stack."),x("The VLAN settings","A VLAN doesn't turn the light off."))),
  CO("status","Interface status on a Cisco device","show ip interface brief gives two words per interface: the physical status, then the protocol status.","ccst.interface-status",[
    ["upup","up / up","Physical link and data link both working.","The office PC's port."],
    ["downdown","down / down","No physical link: unplugged, bad cable, or the other end is off.","The register's port with the loose cable."],
    ["updown","up / down","Cable connected, but the data link layer isn't working (for example, a settings mismatch with the other end).","A link to a switch configured differently at each end."],
    ["admin","admin down","Shown as administratively down: someone turned the port off with shutdown. Fix: no shutdown.","A spare port left disabled for security."]],
    [["Cause","Working","Cable or power","Layer 2 mismatch","Shut off on purpose"],["Fix","None","Reseat cable, power on","Match both ends","no shutdown"]],
    pr("A port shows administratively down.","What's the fix if it should be in use?",
      o("Run no shutdown on that interface","It was turned off in the config."),x("Replace the cable","It isn't a cable problem."),x("Restart the DHCP server","Unrelated."))),
  FA("other","Other physical culprits","Two more things that break links.","ccst.interface-status",[
    ["length","Cable too long","Copper Ethernet is rated for 100 meters. Longer runs drop or error. Use fiber or add a switch in between.","A 140-meter run to the patio keeps dropping.",["100 m"]],
    ["duplex","Duplex mismatch","One end full duplex, the other half: the link works but is slow with lots of errors. Let both auto-negotiate, or set both the same.","The old printer's port is half duplex while the switch is full.",["Slow + errors"]]],
    pr("A link works but is slow, with many errors. One end is full duplex, the other half.","What fixes it?",
      o("Make both ends match","A duplex mismatch."),x("Replace the router","Not the cause."),x("Change the IP address","Not the cause."))),
  DR("Quick drill: links","Hook: always start at Layer 1.",[
    ["down/down most likely means…",o("No physical link","Cable, power or the other end."),x("Someone ran shutdown","That shows administratively down."),x("DNS failure","Not a link issue.")],
    ["Blinking green usually means…",o("Link up, passing traffic","Activity."),x("Port shut down","No."),x("Duplex mismatch","No.")],
    ["A 140-meter copper run keeps dropping. Why?",o("It's past the 100-meter limit","Too long for copper."),x("It's in the wrong VLAN","Not this symptom."),x("DNS is down","Not physical.")],
    ["Which command turns a shut-down interface back on?",o("no shutdown","Re-enables it."),x("enable","Enters privileged mode."),x("show ip interface brief","Only displays.")]])
]);

lesson(63,"A method for troubleshooting","A manager calls: 'Nothing works at Café 2.' Random fixes waste time. Follow the same steps every time.",[
  ST("steps","The seven steps","Use them in order, every time.","ccst.method",[
    ["identify","1. Identify the problem","Ask questions and gather symptoms. What exactly fails? Who's affected? When did it start? What changed?","Only the card readers are down; the office PC is fine; it started after a power cut."],
    ["theory","2. Form a theory","Pick the most likely cause, simplest first.","The card readers' switch didn't come back after the power cut."],
    ["test","3. Test the theory","Check it without changing anything yet. If it's wrong, go back to step 2.","The switch's lights are all off: theory confirmed."],
    ["plan","4. Plan the fix","Decide what to do and what could go wrong.","Check the switch's power supply, then its outlet."],
    ["fix","5. Implement the fix","Make one change.","The switch was plugged into a tripped power strip. Reset it."],
    ["verify","6. Verify","Confirm it works from the user's side, not just that lights are on.","A barista runs a test sale and it goes through."],
    ["doc","7. Document","Record the symptom, cause and fix.","Ticket notes: 'Power strip tripped after outage. Reset. Consider a UPS.'"]],
    pr("The fix is in and the switch lights are green.","What comes next?",
      o("Verify a real sale works, then document","Verify from the user's side, then record it."),x("Close the ticket","Not before verifying."),x("Form a new theory","The problem is solved."))),
  CO("scope","One user or everyone?","The first answer narrows the search fast.","ccst.ask-escalate",[
    ["one","One person or device","Look at that device: its cable, Wi-Fi, settings and recent changes.","Only the manager's laptop can't connect."],
    ["all","Everyone at once","Look at shared equipment: the switch, router, internet link or the provider.","Every device at Café 2 went offline at 9:05."]],
    [["Start with","The user's device","Shared gear and the provider"],["Good first question","What changed on your device?","What changed for the whole site?"]],
    pr("Every device at one café went offline at the same moment.","Where do you start?",
      o("Shared equipment and the provider","Everyone at once points to something they share."),x("Each person's laptop","That would be many separate problems at once."),x("The DNS settings on one PC","Too narrow."))),
  FA("habits","Good habits","Small things that save hours.","ccst.ask-escalate",[
    ["one","Change one thing at a time","If you change three things and it works, you don't know which one fixed it.","Swap the cable, test; only then try the port.",["Test after each change"]],
    ["esc","Escalate with notes","If it's beyond your access or skills, or affects many people, pass it on with what you saw, tested and ruled out.","Escalating to the provider with tracert output attached.",["Clear handoff"]],
    ["ticket","Use the ticket","Record every step in the ticket so anyone can pick it up.","The next tech sees that the cable was already replaced.",["Documentation"]]],
    pr("Why change only one thing at a time?","Pick one.",
      o("So you know which change fixed it","Several at once hides the cause."),x("Devices only accept one change a day","Not true."),x("It removes the need to verify","You still verify."))),
  DR("Quick drill: method","Pick the best answer.",[
    ["The first troubleshooting step is…",o("Identify the problem","Gather symptoms and ask questions."),x("Implement a fix","Too soon."),x("Document","That's last.")],
    ["Right after forming a theory you…",o("Test it","Before you plan a fix."),x("Document it","Too soon."),x("Escalate it","Only if needed.")],
    ["The final step is…",o("Document","Record cause and fix."),x("Verify","That's sixth."),x("Test the theory","That's third.")],
    ["Only one laptop can't connect. Start with…",o("That laptop","One affected device."),x("The provider","Others work fine."),x("The core router","Others work fine.")]])
]);

lesson(64,"Common network problems","Most help-desk calls are the same handful of problems. Learn the tell-tale sign for each.",[
  FA("addr","Address problems","Read the address and settings first.","ccst.address-problems",[
    ["apipa","169.254.x.x","DHCP failed. Check the cable or Wi-Fi, then the DHCP server.","A card reader shows 169.254.10.4 after its cable was moved.",["DHCP"]],
    ["conflict","IP conflict warning","Two devices have the same address, often a static address inside the DHCP pool.","The new printer was given a static address the router also hands out.",["Duplicate"]],
    ["gw","Local works, nothing outside","Wrong or missing default gateway.","The office PC prints but can't reach any website, even by IP.",["Gateway"]],
    ["mask","Some local devices unreachable","Wrong subnet mask: the device thinks some local addresses are remote, or the reverse.","A /16 mask typed instead of /24 confuses what's local.",["Mask"]]],
    pr("Two devices pop up 'IP address conflict' warnings.","Most likely cause?",
      o("A duplicate address, often a static one inside the DHCP pool","Two devices, one address."),x("A DNS outage","DNS doesn't cause conflicts."),x("A long cable","Physical problems don't cause conflicts."))),
  CO("dnsgw","DNS or gateway?","The two most confused problems. One test tells them apart: ping an internet IP address.","ccst.name-wireless",[
    ["dns","DNS problem","Websites work by IP address but not by name.","ping 8.8.8.8 works; ping a website name fails."],
    ["gw","Gateway problem","Nothing outside the local network works, not even by IP.","ping 8.8.8.8 fails; the local printer still works."]],
    [["ping an internet IP","Works","Fails"],["ping a name","Fails","Fails"],["Local devices","Work","Work"],["Fix","DNS server setting, ipconfig /flushdns","Default gateway setting"]],
    pr("ping 8.8.8.8 fails, but the local printer still works.","DNS or gateway?",
      o("Gateway","Even an IP address outside fails."),x("DNS","DNS only matters for names; this fails by IP."),x("Neither; it's the printer","The printer works."))),
  FA("wifi","Wireless and slowness","Location and timing are clues.","ccst.name-wireless",[
    ["weak","Weak far away","Move closer, or use 2.4 GHz for range.","The patio tablet drops on 5 GHz.",["Range"]],
    ["interf","Slow near certain devices","Microwaves and cordless phones interfere with 2.4 GHz.","Wi-Fi dies whenever the break-room microwave runs.",["Interference"]],
    ["slowall","Slow for everyone at the same time","The shared internet link is overloaded.","Every day at noon, when staff stream video at lunch.",["Shared link"]],
    ["slowone","Slow for one device","A duplex mismatch, bad cable or weak signal on that device.","Only the back-office PC is slow; its cable is crushed.",["That device"]]],
    pr("Wi-Fi gets slow every time the microwave runs.","Why?",
      o("Microwaves interfere with 2.4 GHz","Same frequency range."),x("Microwaves change the DNS server","They don't."),x("The router needs a new IP address","Unrelated."))),
  DR("Quick drill: tell-tale signs","Pick the best answer.",[
    ["169.254.x.x means…",o("DHCP failed","Self-assigned address."),x("DNS failed","Different symptom."),x("IP conflict","Different warning.")],
    ["By IP works, by name fails:",o("DNS","Name resolution."),x("Gateway","IP would fail too."),x("Cable","Nothing would work.")],
    ["Which command clears the DNS cache on Windows?",o("ipconfig /flushdns","Clears stale answers."),x("ipconfig /release","Drops the DHCP lease."),x("tracert","Traces hops.")],
    ["Everyone is slow at the same time daily. Likely cause?",o("The shared internet link is overloaded","Shared capacity."),x("One bad cable","Would affect one device."),x("A duplex mismatch","Would affect one link.")]])
]);

/* ======================= Part 10 · Security ======================= */
lesson(65,"Threats and attacks","Copperline takes card payments, so it's a target. Learn the words and the attacks the exam expects you to recognize.",[
  ST("words","Four words, in order","These build on each other.","ccst.attacks",[
    ["vuln","Vulnerability","A weakness.","The card terminals run old, unpatched software."],
    ["threat","Threat","Anything that could take advantage of the weakness.","Criminals who look for unpatched terminals."],
    ["exploit","Exploit","The actual attack that uses the weakness.","Malicious code that breaks into that old software."],
    ["risk","Risk","How likely it is, and how bad it would be.","High: card data is valuable and the fix is overdue."]],
    pr("The terminals run software with a known, unpatched flaw.","What is the flaw itself?",
      o("A vulnerability","The weakness."),x("An exploit","The exploit is the attack that uses it."),x("A threat","The threat is who or what could use it."))),
  FA("malware","Malware types","Know what each one does.","ccst.malware",[
    ["virus","Virus","Attaches to a file and spreads when someone runs it.","An infected invoice attachment.",["Needs a click"]],
    ["worm","Worm","Spreads across the network on its own.","Malware that jumps from PC to PC overnight.",["Self-spreading"]],
    ["trojan","Trojan","Pretends to be something useful.","A free 'menu designer' app that installs a backdoor.",["Disguised"]],
    ["ransom","Ransomware","Encrypts files and demands payment to unlock them.","Every recipe and schedule file locked with a ransom note.",["Encrypts","Demands payment"]],
    ["spy","Spyware","Secretly collects information.","A hidden program logging keystrokes on the office PC.",["Watches"]]],
    pr("Malware spreads from computer to computer overnight with nobody opening anything.","What type?",
      o("A worm","Self-spreading."),x("A virus","Viruses need someone to run a file."),x("A Trojan","Trojans rely on being installed."))),
  CO("attacks","Attacks on people vs networks","Some attacks trick people; others overwhelm or intercept systems.","ccst.attacks",[
    ["phish","Phishing","A fake email or text that tricks someone into clicking or sharing details.","A 'payment processor' email asks the manager to log in through a link."],
    ["social","Social engineering","Any trick aimed at people: a caller pretending to be IT, or tailgating through a locked door.","Someone in a delivery uniform follows staff into the back office."],
    ["dos","DoS / DDoS","Flooding a target so real users can't reach it. Distributed means many machines at once.","The online ordering site is flooded and stops answering."],
    ["onpath","On-path (man-in-the-middle)","An attacker sits between two parties and reads or changes their traffic.","A fake hotspot near the café relays customers' traffic."]],
    [["Targets","People","People","Systems","Traffic"],["Defense","Training, email filtering, MFA","Training, badge rules","Filtering, provider protection","Encryption (HTTPS, VPN)"]],
    pr("Thousands of machines flood the ordering site so customers can't reach it.","What is it?",
      o("A DDoS attack","Many machines, one target."),x("Phishing","Phishing targets people."),x("On-path","On-path intercepts, it doesn't flood."))),
  DR("Quick drill: threats","Pick the best answer.",[
    ["A fake bank email asks staff to log in via a link:",o("Phishing","A fake message."),x("A worm","Malware."),x("DDoS","A flood.")],
    ["Files are encrypted and a ransom is demanded:",o("Ransomware","Encrypt and demand."),x("Spyware","Spies, doesn't lock."),x("Adware","Shows ads.")],
    ["Following someone through a badge door:",o("Tailgating","Social engineering."),x("Phishing","That's a message."),x("Spoofing","That fakes an address.")],
    ["A caller posing as IT asks for a password:",o("Social engineering","Tricking a person."),x("Brute force","Guessing passwords."),x("A worm","Malware.")]])
]);

lesson(66,"Defenses","Copperline needs to protect card data and keep the cafés running. Here are the ideas and tools that do it.",[
  FA("cia","The CIA triad","Every security control protects at least one of these.","ccst.cia-aaa",[
    ["c","Confidentiality","Only the right people can see the data.","Only managers can open the payroll folder.",["Who can see"]],
    ["i","Integrity","Data isn't changed without permission.","Nobody can quietly change a sale's amount.",["Not changed"]],
    ["a","Availability","Systems are up when they're needed.","The ordering site stays up during the morning rush.",["Up when needed"]]],
    pr("Ransomware takes the ordering system offline for a day.","Which part of the triad was hit hardest?",
      o("Availability","It wasn't usable when needed."),x("Integrity","The main harm was downtime."),x("Confidentiality","Nothing was necessarily exposed."))),
  ST("aaa","AAA: from sign-in to log","What happens when a manager signs in.","ccst.cia-aaa",[
    ["authn","Authentication","Prove who you are. With MFA, use two different kinds of proof: something you know (password), have (phone) or are (fingerprint).","Password plus a code from a phone app."],
    ["authz","Authorization","Decide what you're allowed to do. Least privilege: only what the job needs.","The manager can see schedules and sales, but not change payroll."],
    ["acct","Accounting","Record what you did.","The log shows who changed the menu prices and when."]],
    pr("A sign-in asks for a password and then a second password.","Is that MFA?",
      o("No: both are something you know","MFA needs different kinds of factor."),x("Yes, two of anything counts","Not true."),x("Yes, if both are long","Length doesn't add a factor."))),
  CO("tools","Firewall, IDS, IPS and VPN","Four tools you'll see on the exam.","ccst.firewall-vpn",[
    ["fw","Firewall","Allows or blocks traffic based on rules, such as addresses and port numbers.","Only port 443 to the payment company is allowed out from the card readers."],
    ["ids","IDS","Watches traffic, detects suspicious patterns and alerts someone. Doesn't block.","An alert fires when a device starts scanning the network."],
    ["ips","IPS","Detects suspicious traffic and blocks it automatically.","The scan is blocked as it starts."],
    ["vpn","VPN","An encrypted tunnel across an untrusted network.","The owner connects to the office from home over a VPN."]],
    [["Blocks traffic","Yes, by rules","No, alerts","Yes, automatically","Encrypts it"],["Main job","Filter","Detect","Detect and stop","Private connection"]],
    pr("Staff working from home need a secure connection to office systems.","What do they use?",
      o("A VPN","An encrypted tunnel across the internet."),x("An IDS","It only watches and alerts."),x("Telnet","Plain text."))),
  DR("Quick drill: defenses","Hook: IDS tells you, IPS stops it.",[
    ["Which part of AAA decides what you may do?",o("Authorization","What you can do."),x("Authentication","Who you are."),x("Accounting","What you did.")],
    ["Password plus a fingerprint is…",o("MFA","Know plus are."),x("Single-factor","Two kinds of factor."),x("Accounting","Not a sign-in factor.")],
    ["A cashier gets only the register app:",o("Least privilege","Only what the job needs."),x("Availability","Not a permission idea."),x("Accounting","That's logging.")],
    ["What does a firewall filter by?",o("Rules on addresses and ports","Allow or block."),x("Passwords","That's authentication."),x("Cable type","Physical, not filtering.")]])
]);

lesson(67,"Securing Wi-Fi and devices","Lock down Copperline's Wi-Fi, switches and back rooms. Most of this is settings you change once.",[
  CO("wifi","Wi-Fi security choices","Pick the right mode for each network.","ccst.wifi-security",[
    ["wpa3e","WPA3/WPA2-Enterprise","Each person signs in with their own account through 802.1X and a RADIUS server.","Staff Wi-Fi: every employee uses their own login."],
    ["wpa3p","WPA3/WPA2-Personal","One shared passphrase.","The guest network: one passphrase on a card at the counter."],
    ["bad","WEP or open","WEP was broken long ago; open has no encryption at all. Don't use either for private data.","An old access point still on WEP gets replaced."]],
    [["Sign-in","Own account","Shared passphrase","None or broken"],["Use for","Staff","Guests, homes","Nothing private"]],
    pr("Every employee should sign in to Wi-Fi with their own account.","Which mode?",
      o("WPA3/WPA2-Enterprise with 802.1X","Individual sign-in."),x("WPA3-Personal","That's one shared passphrase."),x("Open with a hidden name","No encryption."))),
  FA("myths","Settings that don't really secure anything","Common mistakes the exam likes to test.","ccst.wifi-security",[
    ["hide","Hiding the SSID","Scanning tools still find hidden networks. It's not a substitute for WPA2 or WPA3.","Hiding 'Copperline-Staff' doesn't stop a determined attacker.",["Not security"]],
    ["wps","Leaving WPS on","Push-button and PIN setup is easy to break into. Turn it off.","WPS is disabled on every café access point.",["Turn off"]]],
    pr("Is hiding the staff network's name enough to secure it?","Pick one.",
      o("No: it still needs WPA2 or WPA3","Hidden networks can be found."),x("Yes, nobody can join a hidden network","They can."),x("Yes, if WPS is on","WPS makes it worse."))),
  ST("harden","Hardening a new device","Do these on every switch, router and access point.","ccst.hardening",[
    ["pw","Change default passwords","Factory logins are published online.","The new switch's default login is replaced."],
    ["patch","Update firmware","Patches fix known weaknesses attackers already use.","The access points get the latest firmware."],
    ["off","Turn off what you don't use","Unused services and ports are extra ways in. Use SSH, not Telnet.","Telnet and unused switch ports are disabled."],
    ["phys","Lock it up","Anyone who can touch a device can unplug, reset or tap it. Lock network closets.","The back-room rack gets a locked door."],
    ["guest","Separate guests","Put customer Wi-Fi on its own network, away from staff and card readers.","Guest Wi-Fi on its own VLAN with internet access only."]],
    pr("Why put customer Wi-Fi on a separate network?","Pick one.",
      o("To keep visitors away from staff and payment devices","Limits what a visitor can reach."),x("So it's faster than staff Wi-Fi","Speed isn't the reason."),x("Because guests can't use encryption","They can."))),
  DR("Quick drill: securing Wi-Fi and devices","Pick the best answer.",[
    ["Best Wi-Fi security today:",o("WPA3 (WPA2 where needed)","Current standard."),x("WEP","Broken."),x("Open","No encryption.")],
    ["Which feature should be turned off?",o("WPS","Easy to break into."),x("WPA3","Keep it."),x("The firewall","Keep it.")],
    ["First thing to change on a new router:",o("The default admin password","It's public."),x("The LED brightness","Not security."),x("The Wi-Fi channel","Not first.")],
    ["Why lock the network closet?",o("Physical access defeats other controls","Anyone could reset devices."),x("It speeds up the network","No."),x("It stops phishing","Phishing targets people.")]])
]);
})();
