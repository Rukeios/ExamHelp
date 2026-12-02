// 4.1: interactive lessons for CCST Networking levels 48-59 (shown as CCST Levels 15-26).
// Same format and same made-up business (Copperline Coffee) as data-lessons-ccst-1.js. Our own
// lessons from Cisco's public CCST exam topics; AI draft, not yet reviewed by a human expert.
(function(){
const REV="2026-12-02";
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

/* ======================= Part 5 · Transport and services ======================= */
lesson(48,"Reliable or fast","Copperline's network carries card payments, menu updates and the owner's video calls. Each app picks a way to deliver its data. Learn TCP, UDP and the port numbers that sort it all out.",[
  CO("tcpudp","TCP vs UDP","Two ways to deliver data. Compare them.","ccst.tcp-vs-udp",[
    ["tcp","TCP","Like a tracked parcel. Sets up a connection first, numbers every piece, confirms delivery and resends anything lost.","Card payments and menu downloads use TCP: every byte must arrive."],
    ["udp","UDP","Like dropping postcards in a mailbox. No setup, no tracking, nothing resent. Faster, with less overhead.","The owner's video call uses UDP: a late scrap of audio is worse than a missing one."]],
    [["Sets up a connection","Yes (handshake)","No"],["Confirms delivery","Yes","No"],["Resends lost data","Yes","No"],["Puts pieces in order","Yes","No"],["Best for","Payments, web pages, email, files","Live voice, video, games, quick lookups"]],
    pr("A video call app would rather skip a lost scrap of audio than wait for it.","Which protocol fits?",
      o("UDP","No resends, so no waiting."),x("TCP","TCP would pause to resend, causing stutter."),x("ARP","ARP finds MAC addresses; it doesn't carry calls."))),
  FA("ports","Port numbers","The IP address gets data to the right device. The port gets it to the right program on that device.","ccst.common-ports",[
    ["web","Web","HTTP 80, plain text. HTTPS 443, encrypted.","The online order page loads over 443.",["80","443"]],
    ["mail","Email","SMTP 25 sends mail. POP3 110 and IMAP 143 read it.","The café's email app sends with SMTP and reads with IMAP.",["25","110","143"]],
    ["admin","Remote access and files","SSH 22 (encrypted), Telnet 23 (plain text), FTP 20 and 21, RDP 3389.","The IT contractor manages the router over SSH on 22.",["22","23","20/21","3389"]],
    ["infra","Behind the scenes","DNS 53, DHCP 67 and 68, NTP 123, SNMP 161.","Every device uses DNS on 53 to find websites by name.",["53","67/68","123","161"]]],
    pr("A firewall must allow secure web traffic to the order site.","Which port?",
      o("443","HTTPS."),x("80","That's plain HTTP."),x("22","That's SSH."))),
  FA("pick","Picking the right one","Important doesn't mean TCP. Ask: must every byte arrive, or must it arrive on time?","ccst.tcp-vs-udp",[
    ["complete","Must arrive complete","Use TCP. Downloads, web pages, email, payments, file transfers.","A firmware update for the card readers.",["TCP"]],
    ["ontime","Must arrive on time","Use UDP. Live voice and video, online games. A late packet is useless.","The drive-through headset system.",["UDP"]],
    ["quick","Quick one-question lookups","Usually UDP. DNS lookups and DHCP are short exchanges where retrying is simple.","Looking up the order site's address.",["DNS","DHCP"]]],
    pr("A large software download must arrive complete and in order.","Which protocol carries it?",
      o("TCP","Ordering and resends guarantee a complete file."),x("UDP","UDP could leave gaps."),x("ICMP","ICMP is for test and error messages."))),
  DR("Quick drill: ports and transport","Pick the best answer.",[
    ["Which port does DNS use?",o("53","DNS is 53."),x("25","That's SMTP."),x("110","That's POP3.")],
    ["Which service uses port 22?",o("SSH","Encrypted remote access."),x("Telnet","That's 23."),x("FTP","That's 20 and 21.")],
    ["What does UDP NOT do?",o("Resend lost data","No tracking at all."),x("Use port numbers","UDP uses ports."),x("Travel over IP","It does.")],
    ["The port number identifies…",o("The program on the device","IP finds the device."),x("The device on the network","That's the IP address."),x("The router used","Not related.")]])
]);

lesson(49,"Everyday services","Copperline runs on services it never thinks about: web, email, file transfer, remote management and the clock. Learn what each one does and which version is safe.",[
  CO("email","Sending and reading email","Three protocols, two jobs.","ccst.email-protocols",[
    ["smtp","SMTP","Sends mail: from your app to your mail server, and between mail servers.","The manager's email app sends the weekly order with SMTP."],
    ["pop3","POP3","Downloads mail to one device, usually removing it from the server.","An old office PC that downloads everything locally."],
    ["imap","IMAP","Leaves mail on the server and keeps every device in sync.","The owner reads mail on a phone, a laptop and webmail, and it matches everywhere."]],
    [["Job","Send","Read","Read"],["Mail stays on the server","n/a","Usually no","Yes"],["Several devices","n/a","Poorly","Well"]],
    pr("The owner wants mail marked read on the phone to show as read on the laptop too.","Which protocol?",
      o("IMAP","It syncs mail kept on the server."),x("POP3","POP3 downloads to one device."),x("SMTP","SMTP only sends."))),
  CO("secure","Plain text vs encrypted","Each job has an old plain-text protocol and a safe one. Know both.","ccst.secure-vs-plain",[
    ["plain","Plain text (avoid)","Anyone on the network path can read it, passwords included.","Telnet to manage the router would expose its password."],
    ["safe","Encrypted (use)","The same job, with the traffic scrambled for outsiders.","SSH to manage the router keeps the password private."]],
    [["Web","HTTP 80","HTTPS 443"],["Remote command line","Telnet 23","SSH 22"],["File transfer","FTP 20/21","SFTP (over SSH) 22"]],
    pr("Why use SSH instead of Telnet to manage a router?","Pick one.",
      o("SSH encrypts the session, password included","Telnet sends everything in plain text."),x("Telnet can't reach routers","It can, it's just unsafe."),x("SSH is faster over long cables","Speed isn't the difference."))),
  FA("background","Services in the background","They work quietly until they don't.","ccst.secure-vs-plain",[
    ["dns","DNS","Turns names into IP addresses so people can type names instead of numbers.","orders.copperline.example becomes an IP address.",["Names to addresses"]],
    ["dhcp","DHCP","Hands out IP settings automatically.","New tablets get addresses when they join.",["Automatic addresses"]],
    ["ntp","NTP","Keeps every device's clock in sync. Logs, certificates and sign-ins all depend on the right time.","Receipts and security logs agree on the time across all three cafés.",["Clock sync","Port 123"]]],
    pr("Card terminals start rejecting secure connections because their clocks are an hour off.","Which service should keep the clocks right?",
      o("NTP","Network Time Protocol syncs clocks."),x("DNS","DNS resolves names."),x("SMTP","SMTP sends email."))),
  DR("Quick drill: services","Pick the best answer.",[
    ["Which protocol sends email?",o("SMTP","Send is SMTP."),x("IMAP","That reads."),x("POP3","That reads.")],
    ["Encrypted web traffic is…",o("HTTPS","HTTP plus encryption."),x("HTTP","Plain text."),x("FTP","File transfer.")],
    ["A mail app downloads messages and they disappear from the server. Likely protocol?",o("POP3","Download and remove."),x("IMAP","IMAP leaves mail on the server."),x("SMTP","SMTP sends.")],
    ["Which transfers files encrypted, over SSH?",o("SFTP","SSH File Transfer Protocol."),x("FTP","Plain text."),x("TFTP","Plain text, no login.")]])
]);

lesson(50,"Testing tools","Café 2 says 'the internet is down.' Before guessing, a technician runs a few commands. Learn which tool answers which question, and what the results mean.",[
  CO("settings","See the settings","Different systems, same idea: show me this device's network settings.","ccst.ipconfig-family",[
    ["win","Windows","ipconfig shows address, mask and gateway. ipconfig /all adds the MAC address, DHCP server and DNS servers. ipconfig /release then /renew asks for a fresh DHCP address.","The register shows 169.254.x.x in ipconfig, so DHCP failed."],
    ["linux","Linux","ip address (ip a) shows each interface's addresses. ip route shows the routes.","The roastery's label printer runs Linux; ip a shows its address."],
    ["mac","Mac","ifconfig shows interface addresses, or check System Settings, Network.","The owner's MacBook shows its Wi-Fi address with ifconfig."]],
    [["Show addresses","ipconfig","ip address","ifconfig"],["Full detail (MAC, DNS)","ipconfig /all","ip address + resolvectl","ifconfig + scutil --dns"],["Routes","route print","ip route","netstat -rn"]],
    pr("You need the register's MAC address and DNS servers on Windows.","Which command?",
      o("ipconfig /all","Plain ipconfig leaves those out."),x("ipconfig","Shows only address, mask and gateway."),x("tracert","Shows router hops."))),
  ST("ladder","The ping ladder","Ping from close to far. The first rung that fails is where the problem is.","ccst.ping-trace-nslookup",[
    ["loop","Ping 127.0.0.1","Tests the device's own network software. Never leaves the device.","Works: the register's network stack is fine."],
    ["self","Ping your own IP","Tests the network card and its address.","Works: the card is up."],
    ["gw","Ping the default gateway","Tests the local network and the cable or Wi-Fi to the router.","Works: the café network is fine."],
    ["ip","Ping an internet IP, like 8.8.8.8","Tests the way out to the internet.","Works: the internet connection is up."],
    ["name","Ping a name","Tests DNS on top of everything else.","Fails with 'could not find host': it's DNS."]],
    pr("Pinging 8.8.8.8 works, but pinging a website by name fails.","What's the problem?",
      o("DNS","The connection works; name lookup doesn't."),x("The default gateway","The internet is reachable by address."),x("The cable","Traffic is clearly flowing."))),
  FA("more","When ping isn't enough","Two more tools.","ccst.ping-trace-nslookup",[
    ["trace","tracert / traceroute","Lists every router on the way to a destination with its delay. The hop where replies stop, or the delay jumps, is where to look. Windows: tracert. Linux and Mac: traceroute.","The trace to the order site stops at the provider's second router.",["Each hop","Where it stops"]],
    ["ns","nslookup","Asks a DNS server for a name's address. Proves whether DNS works.","nslookup orders.copperline.example returns no answer: DNS is the problem.",["Test DNS"]],
    ["fw","No reply isn't proof","Many firewalls block ping (ICMP). If the website loads, the server is up even if ping fails.","The payment server ignores ping but processes sales fine.",["Firewalls block ICMP"]]],
    pr("A server doesn't answer ping, but its website loads fine.","Most likely reason?",
      o("A firewall blocks ping","The site loading proves the server is up."),x("The server is off","Then the site wouldn't load."),x("Its cable is unplugged","Same: the site wouldn't load."))),
  DR("Quick drill: tools","Pick the best answer.",[
    ["Which protocol does ping use?",o("ICMP","Echo request and echo reply."),x("TCP","Ping doesn't use TCP."),x("ARP","ARP finds MACs.")],
    ["Which Windows command lists each router hop?",o("tracert","Trace route."),x("ping","Ping tests one destination."),x("nslookup","That tests DNS.")],
    ["Pinging 127.0.0.1 succeeds. That proves…",o("The device's own TCP/IP software works","Loopback never leaves the device."),x("The internet works","It doesn't test that."),x("DNS works","It doesn't test that.")],
    ["Which command tests whether DNS can resolve a name?",o("nslookup","It queries DNS directly."),x("arp -a","Shows the ARP cache."),x("ipconfig /release","Drops the DHCP lease.")]])
]);

/* ======================= Part 6 · Design, cloud and numbers ======================= */
lesson(51,"Planning a network","Copperline is adding a fourth café and a training kitchen. Plan the network: how big, what shape and how it's layered.",[
  LA("sizes","Network sizes, smallest to largest","Each step covers more ground.","ccst.network-sizes",[
    ["pan","PAN","Personal area network: the devices around one person.","The manager's phone, watch and earbuds."],
    ["lan","LAN and WLAN","Local area network: one home or building. A WLAN is a LAN over Wi-Fi.","Everything inside Café 1."],
    ["can","CAN","Campus area network: several buildings on one site.","The roastery, warehouse and training kitchen on one lot."],
    ["man","MAN","Metropolitan area network: across a city.","A city fiber network linking all the cafés downtown."],
    ["wan","WAN","Wide area network: long distances through a provider. The internet is the biggest WAN.","Linking the cafés to a supplier in another state."]],
    pr("The roastery, warehouse and training kitchen share one lot and are linked together.","What kind of network is that?",
      o("CAN","Several buildings on one site."),x("PAN","That's around one person."),x("MAN","That's across a city."))),
  CO("topo","Topologies","The shape of the network.","ccst.topology-layers",[
    ["star","Star","Every device connects to one central switch. The most common layout today.","Each café's devices all run back to its switch."],
    ["mesh","Mesh","Devices link to several others, so there are backup paths. Costs the most cabling.","The cafés' routers each connect to two others, so one broken link doesn't cut a café off."]],
    [["Single point of failure","The central switch","None (backup paths)"],["Cabling cost","Low","High"],["Easy to manage","Yes","Harder"]],
    pr("Every PC in the office cables to one switch.","What topology is this?",
      o("Star","Everything meets at one central point."),x("Mesh","Mesh has many links per device."),x("Bus","Bus is an old single shared cable."))),
  LA("layers","The three-layer design","Bigger networks are built in layers. Start at the bottom, where people plug in.","ccst.topology-layers",[
    ["core","Core","The fast backbone between parts of the network. Its job is speed.","The high-speed link joining the roastery, warehouse and office."],
    ["dist","Distribution","Gathers the access switches and applies rules between them.","Switches that join each building's access switches and enforce policy."],
    ["access","Access","Where users and devices plug in.","The switches the registers, PCs and access points connect to."]],
    pr("Where do registers and staff PCs connect in a three-layer design?","Pick one.",
      o("The access layer","End devices plug in there."),x("The core layer","The core is the backbone."),x("The distribution layer","It gathers access switches."))),
  DR("Quick drill: design","Pick the best answer.",[
    ["Two offices in different states linked through a provider form a…",o("WAN","Long distance through a provider."),x("LAN","One building."),x("PAN","One person.")],
    ["The main weakness of a star topology:",o("The central switch is a single point of failure","Lose it and everything on it drops."),x("It needs a cable between every pair","That's full mesh."),x("It can't use Ethernet","It usually does.")],
    ["Voice calls break up during big downloads. Which design feature helps?",o("Quality of service (QoS)","Gives voice priority."),x("More cabling","Doesn't prioritize traffic."),x("A bigger default route","Not a thing that helps here.")],
    ["Small sites often merge distribution and core into one. That's called…",o("A collapsed core","Two layers in one."),x("A mesh","That's a topology."),x("A WAN","That's a network size.")]])
]);

lesson(52,"Virtual machines and the cloud","Copperline is replacing its dusty back-room server. Learn how virtualization and cloud services work, and who manages what in each model.",[
  CO("hyper","Type 1 vs Type 2 hypervisors","A hypervisor runs virtual machines (VMs): software computers with their own operating systems.","ccst.virtualization",[
    ["t1","Type 1 (bare metal)","Runs directly on the hardware. What data centers and cloud providers use.","The new office server runs a Type 1 hypervisor hosting the files VM and the backup VM."],
    ["t2","Type 2 (hosted)","Runs as an app on a normal operating system.","The IT contractor runs a Linux VM inside an app on a Windows laptop for testing."]],
    [["Runs on","The hardware itself","A normal OS"],["Typical use","Servers, data centers","Labs, testing, learning"],["Overhead","Lower","Higher"]],
    pr("A student runs a Linux VM in an app on their Windows laptop.","Which hypervisor type?",
      o("Type 2","It runs on top of Windows."),x("Type 1","Type 1 runs directly on hardware."),x("Bare metal","That's Type 1."))),
  CO("models","IaaS, PaaS, SaaS","Who manages what. Down the list, you manage less.","ccst.cloud-models",[
    ["iaas","IaaS","Infrastructure as a service. Rent virtual servers, storage and networks. You install and patch the operating system and apps.","Copperline rents a cloud server and installs its own inventory software."],
    ["paas","PaaS","Platform as a service. A ready platform to run your code; no servers to manage.","A developer deploys the online ordering app to a platform."],
    ["saas","SaaS","Software as a service. Finished software you just sign in and use.","Staff use web-based email and the online scheduling app."]],
    [["You manage the OS","Yes","No","No"],["You manage the app","Yes","Your code","No"],["Example","Rented virtual server","App hosting platform","Webmail"]],
    pr("Copperline rents virtual servers and patches their operating systems itself.","Which model?",
      o("IaaS","With IaaS, the customer manages the OS."),x("SaaS","SaaS is finished software."),x("PaaS","PaaS hides the OS."))),
  FA("deploy","Where it runs","Deployment models.","ccst.cloud-models",[
    ["public","Public cloud","Runs on a provider's shared infrastructure, used by many customers.","The online ordering app runs in a public cloud.",["Shared","Provider-run"]],
    ["private","Private cloud","Cloud-style infrastructure used by one organization only.","A bank runs its own private cloud.",["One organization"]],
    ["hybrid","Hybrid","A mix of public cloud with private cloud or on-premises systems.","Payroll stays in the office; the ordering site runs in the public cloud.",["Mix"]],
    ["onprem","On-premises","You own and run the hardware in your own building.","The old back-room server was on-premises.",["Your building"]]],
    pr("Payroll stays on Copperline's own server; the website runs at a cloud provider.","Which deployment model?",
      o("Hybrid","A mix of on-premises and public cloud."),x("Public","Not everything is in the public cloud."),x("Private","A private cloud isn't the same as one in-house server plus public cloud."))),
  DR("Quick drill: cloud","Pick the best answer.",[
    ["Web-based email you just sign in to is…",o("SaaS","Finished software."),x("IaaS","That's rented servers."),x("PaaS","That's an app platform.")],
    ["What lets one server run several VMs?",o("A hypervisor","It shares out the hardware."),x("A firewall","Firewalls filter traffic."),x("A router","Routers move packets.")],
    ["A main benefit of virtualization:",o("Fewer physical servers, saving power and space","Many VMs per box."),x("No operating systems needed","VMs have OSes."),x("No backups needed","Still needed.")],
    ["On-premises means…",o("Your own hardware in your own building","Not a provider's."),x("Rented by the month","That's cloud."),x("Only in a browser","That's SaaS.")]])
]);

lesson(53,"Counting like a computer","Subnet masks, MAC addresses and IPv6 all make sense once you can read binary and hexadecimal. It's just place values.",[
  ST("tobin","Binary to decimal","Each bit in an octet has a place value. Add the places that hold a 1.","ccst.binary",[
    ["places","Write the place values","From left to right: 128, 64, 32, 16, 8, 4, 2, 1.","Eight places, one per bit."],
    ["line","Line up the bits","Put the binary number under the places.","11000000 → 1 under 128, 1 under 64, 0 everywhere else."],
    ["add","Add the 1s","Add every place value that has a 1 under it.","128 + 64 = 192."],
    ["check","Know the big ones","All ones is 255. One 1 at the far left is 128.","11111111 = 255. 10000000 = 128."]],
    pr("What is 10101000 in decimal?","Pick one.",
      o("168","128 + 32 + 8."),x("170","That would be 10101010."),x("160","That would be 10100000."))),
  ST("todec","Decimal to binary","Work from the biggest place down, subtracting as you go.","ccst.binary",[
    ["start","Start at 128","Is your number at least 128? If yes, write 1 and subtract 128. If no, write 0.","65 is less than 128: write 0."],
    ["next","Move right","Try 64 with what's left.","65 is at least 64: write 1, leaving 1."],
    ["keep","Keep going to 1","Fill the remaining places the same way.","32, 16, 8, 4, 2 are all too big for 1: write 0s. The 1 place: write 1."],
    ["verify","Check by adding","Add the places back up. If it doesn't match, redo it.","01000001 = 64 + 1 = 65. Correct."]],
    pr("What is 65 in binary?","Pick one.",
      o("01000001","64 + 1."),x("01001110","That's 78. Add the places back up to check."),x("10000001","That's 129."))),
  FA("hex","Hexadecimal","Base 16: digits 0 to 9, then a to f.","ccst.hexadecimal",[
    ["digits","Sixteen digits","After 9 come a (10), b (11), c (12), d (13), e (14), f (15).","The MAC address 3C:52:82:1A:9F:07 uses hex digits.",["0–9","a–f"]],
    ["four","One hex digit = four bits","Four bits count from 0 to 15, exactly one hex digit. Two hex digits make a byte: 00 to ff.","ff = 11111111 = 255.",["4 bits","ff = 255"]],
    ["where","Where you see it","MAC addresses and IPv6 addresses are written in hex because it's short and maps neatly onto bits.","Each group of an IPv6 address is four hex digits, 16 bits.",["MAC","IPv6"]]],
    pr("What is hex ff in decimal?","Pick one.",
      o("255","Two hex digits at max = eight 1 bits."),x("16","That's hex 10."),x("15","That's a single f."))),
  DR("Quick drill: numbers","Pick the best answer.",[
    ["11000000 in decimal is…",o("192","128 + 64."),x("128","Only one bit would be on."),x("224","That's 11100000.")],
    ["The leftmost bit of an octet is worth…",o("128","128, 64, 32, 16, 8, 4, 2, 1."),x("256","Out of range."),x("1","That's the rightmost.")],
    ["Why is 255.255.255.0 written /24?",o("It's 24 ones followed by 8 zeros","The slash counts the 1 bits."),x("It allows 24 hosts","It allows 254."),x("It's the 24th mask","Not how it works.")],
    ["How many bits does one hex digit hold?",o("4","0 to 15."),x("8","That's two hex digits."),x("16","That's four hex digits.")]])
]);

/* ======================= Part 7 · Switching and subnets ======================= */
lesson(54,"Switch features","Copperline's new switch has settings the old one didn't. Learn duplex, auto-MDIX, VLANs and trunks, and how they keep staff, guests and card readers apart.",[
  CO("duplex","Full vs half duplex","How a link takes turns, or doesn't.","ccst.duplex-mdix",[
    ["full","Full duplex","Sends and receives at the same time, like a phone call. Modern switch ports run full duplex.","The office PC uploads and downloads at once."],
    ["half","Half duplex","Takes turns, like a walkie-talkie. Old hubs worked this way.","An ancient printer that only supports half duplex."]],
    [["Talk and listen at once","Yes","No"],["Used today","Almost always","Rarely"],["If the ends disagree","Duplex mismatch: slow, with errors","Duplex mismatch: slow, with errors"]],
    pr("A link works but is slow and full of errors. One end is full duplex, the other half.","What is this?",
      o("A duplex mismatch","The ends disagree on taking turns."),x("A VLAN mismatch","VLANs don't cause this symptom."),x("A broadcast storm","That floods everything, not one link."))),
  FA("vlans","VLANs and trunks","One physical switch, several separate networks.","ccst.vlans-trunks",[
    ["vlan","VLAN","A virtual LAN splits one switch into separate logical networks. Each VLAN is its own broadcast domain.","Staff PCs on VLAN 10, card readers on VLAN 20, guest Wi-Fi on VLAN 30, all on one switch.",["Separate networks","Own broadcast domain"]],
    ["route","Between VLANs","Devices in different VLANs can't talk unless a router or a Layer 3 switch routes between them.","The office PC on VLAN 10 reaches the printer on VLAN 20 only through the router.",["Needs routing"]],
    ["trunk","Trunk","One link that carries several VLANs between switches. The 802.1Q standard tags each frame with its VLAN number.","The link from the back-room switch to the front-counter switch carries VLANs 10, 20 and 30.",["802.1Q","Tagged"]],
    ["access","Access port","A port in one VLAN, for one end device.","The register's port is an access port in VLAN 20.",["One VLAN"]]],
    pr("Guest Wi-Fi must stay apart from the card readers on the same switch.","What do you use?",
      o("Separate VLANs","Each VLAN is its own network."),x("Full duplex","Duplex is about taking turns, not separation."),x("Auto-MDIX","That's about cable types."))),
  FA("auto","Settings that fix themselves","Two features you'll rarely have to touch.","ccst.duplex-mdix",[
    ["neg","Auto-negotiation","The two ends agree on speed and duplex by themselves.","The register and switch settle on 1 Gbps full duplex automatically.",["Speed","Duplex"]],
    ["mdix","Auto-MDIX","The port adjusts so either a straight-through or a crossover cable works.","Any spare patch cable works between two switches.",["Any cable type"]],
    ["poe","Power over Ethernet (PoE)","Power travels over the network cable, so devices like phones, cameras and access points need no separate power cord.","The ceiling access point gets power and data from one cable.",["802.3af/at","One cable"]]],
    pr("Which feature lets a port work with either a straight-through or a crossover cable?","Pick one.",
      o("Auto-MDIX","It adjusts to the cable."),x("802.1Q","That's VLAN tagging."),x("PoE","That's power over the cable."))),
  DR("Quick drill: switch features","Hook: between VLANs means routing.",[
    ["Which standard tags frames on a trunk?",o("802.1Q","VLAN tagging."),x("802.11","Wi-Fi."),x("802.3af","PoE.")],
    ["PCs in VLAN 10 and VLAN 20 must talk. What's needed?",o("A router or Layer 3 switch","Routing between VLANs."),x("A hub","Hubs don't route."),x("A crossover cable","Cables don't route.")],
    ["A link carrying several VLANs between switches is a…",o("Trunk","Many VLANs, one link."),x("Access link","One VLAN only."),x("Loopback","Self-test address.")],
    ["Full duplex means…",o("Sending and receiving at once","Like a phone call."),x("Twice the speed one way","No."),x("Taking turns","That's half.")]])
]);

lesson(55,"Packets on the move","A sale leaves the register and crosses several routers to reach the payment company. Learn what IP promises along the way, and the counter that stops packets wandering forever.",[
  FA("promise","What IP promises, and doesn't","Three properties of the Internet Protocol.","ccst.ip-properties",[
    ["conn","Connectionless","Nothing is set up before sending. Each packet travels on its own.","The register just sends; there's no 'hello' at the IP level.",["No setup"]],
    ["best","Best effort","IP tries to deliver but doesn't guarantee it. Lost packets aren't resent by IP.","If a packet is dropped, IP doesn't notice. TCP, above it, does.",["No guarantee"]],
    ["media","Media independent","IP works the same over copper, fiber or Wi-Fi.","The same sale crosses Wi-Fi, copper and the provider's fiber unchanged.",["Any medium"]]],
    pr("What does 'best effort' mean for IP?","Pick one.",
      o("It doesn't guarantee packets arrive","Reliability comes from TCP."),x("It always picks the fastest path","Not a promise IP makes."),x("It encrypts every packet","IP doesn't encrypt."))),
  ST("ttl","Time to Live in action","Follow a packet's TTL as it crosses routers.","ccst.ttl-hop-limit",[
    ["start","It starts with a number","The sending device sets the TTL, often 64 or 128.","The register's packet leaves with TTL 128."],
    ["hop","Each router subtracts one","Every router lowers the TTL by one before forwarding.","After three routers it's 125."],
    ["zero","At zero, it's dropped","If a packet is caught in a loop, its TTL eventually hits zero and the router throws it away. No packet circles forever.","A misconfigured loop between two routers can't trap a packet for good."],
    ["trace","traceroute uses it on purpose","traceroute sends packets with TTL 1, 2, 3… Each router that drops one reports back, revealing the path.","tracert lists every hop to the payment company."]],
    pr("A packet's TTL reaches zero at a router.","What happens?",
      o("The router drops it","That's what TTL is for."),x("The router resets it to 255","TTL is never reset."),x("It's sent to the default route","It's discarded."))),
  CO("hostdecide","How a device decides where to send","Before sending, a device compares the destination with its own network.","ccst.ip-properties",[
    ["local","Same network","Deliver directly to the destination.","Register to printer, both 192.168.10.x."],
    ["remote","Different network","Send to the default gateway; the router takes it from there.","Register to the payment company."]],
    [["Sends to","The destination itself","The default gateway"],["See the device's routes","route print (Windows)","route print (Windows)"]],
    pr("A host's destination is on a different network.","Where does it send the packet?",
      o("To its default gateway","The router handles other networks."),x("Straight to the destination's MAC","It can't reach it directly."),x("Out as a broadcast","Broadcasts stay local."))),
  DR("Quick drill: the network layer","Pick the best answer.",[
    ["Which IPv6 field does the TTL's job?",o("Hop Limit","Same idea, new name."),x("Flow Label","Different purpose."),x("Next Header","Different purpose.")],
    ["IP working the same over copper, fiber and Wi-Fi is called…",o("Media independence","Any medium."),x("Best effort","That's about delivery."),x("Encapsulation","That's wrapping.")],
    ["Which kind of address does IPv6 NOT have?",o("Broadcast","IPv6 uses multicast instead."),x("Unicast","It has unicast."),x("Multicast","It has multicast.")],
    ["Which layer resends lost data?",o("Transport, using TCP","IP doesn't."),x("Network, using IP","IP is best effort."),x("Physical","Cables don't resend.")]])
]);

lesson(56,"Carving up IPv4","Copperline gives each café its own small network. Learn to find a network's first and last addresses and count its hosts, using the magic-number method.",[
  FA("ends","Network and broadcast addresses","Every network has two addresses you can't give to a device.","ccst.network-broadcast",[
    ["net","Network address","All host bits set to 0. It names the network itself.","192.168.10.0/24 names Café 1's network.",["First address","Host bits all 0"]],
    ["bcast","Broadcast address","All host bits set to 1. It reaches every device on the network.","192.168.10.255 reaches every device in Café 1.",["Last address","Host bits all 1"]],
    ["usable","Usable range","Everything between them can go to devices.","Café 1 can use 192.168.10.1 to 192.168.10.254.",["First+1 to last−1"]]],
    pr("What's the broadcast address of 192.168.10.0/24?","Pick one.",
      o("192.168.10.255","All host bits set to 1."),x("192.168.10.0","That's the network address."),x("192.168.10.1","That's the first usable address."))),
  ST("magic","The magic-number method","Find the network for 192.168.20.77/27.","ccst.network-broadcast",[
    ["octet","Find the octet","The slash lands in the 4th octet for /25 to /30, the 3rd for /17 to /24.","/27 is in the 4th octet."],
    ["block","Get the block size","256 minus the mask number in that octet. /25=128, /26=64, /27=32, /28=16, /29=8, /30=4.","/27 → block size 32."],
    ["count","Count up by the block","0, 32, 64, 96… Stop at the last number not bigger than your address's number.","77 falls in the 64 block. Network: 192.168.20.64."],
    ["finish","Next block minus 1 is broadcast","The next block starts at 96, so the broadcast is .95. Usable: .65 to .94.","30 usable hosts."]],
    pr("A host has 192.168.1.130/25.","What's its network address?",
      o("192.168.1.128","Block 128: 0 and 128. 130 is in the 128 block."),x("192.168.1.0","That's the other half."),x("192.168.1.129","That's the first usable address."))),
  CO("counts","Host counts and classes","Usable hosts = 2 to the power of host bits, minus 2.","ccst.host-counts-classes",[
    ["counts","Host counts","/24: 254. /25: 126. /26: 62. /27: 30. /28: 14. /29: 6. /30: 2, just right for a link between two routers.","Each café gets a /26: room for 62 devices."],
    ["classes","Old address classes","Still on exams. Class A: first octet 1–126, /8. Class B: 128–191, /16. Class C: 192–223, /24. Class D: 224–239, multicast.","172.20.5.1 is Class B."]],
    [["Remember","Always subtract 2","127 is loopback, not Class A"],["Quick check","/26 = 64 addresses, 62 usable","192.168.x.x is Class C"]],
    pr("How many usable hosts are in a /30?","Pick one.",
      o("2","4 addresses minus 2."),x("4","That's total addresses."),x("30","That's the prefix, not a host count."))),
  DR("Quick drill: subnetting","Practice more in the Subnet Lab, linked under Optional extra practice.",[
    ["Usable hosts in a /24?",o("254","256 minus 2."),x("256","Subtract 2."),x("255","Subtract 2.")],
    ["Usable hosts in a /26?",o("62","64 minus 2."),x("64","Subtract 2."),x("126","That's /25.")],
    ["Broadcast address of 172.16.5.70/26?",o("172.16.5.127","Block 64: the 64 block ends at 127."),x("172.16.5.63","That's the 0 block's broadcast."),x("172.16.5.255","That's /24.")],
    ["Borrowing one more host bit…",o("Doubles the subnets and halves each one's hosts","Every bit doubles and halves."),x("Doubles each subnet's hosts","The opposite."),x("Removes the broadcast","Every subnet keeps one.")]])
]);

/* ======================= Part 8 · Resolution and TCP ======================= */
lesson(57,"ARP's weak spots and IPv6 Neighbor Discovery","ARP keeps Copperline's IPv4 devices talking, but it trusts too easily. IPv6 does the same job differently. Learn both.",[
  FA("risks","Where ARP falls short","Two weaknesses worth knowing.","ccst.arp-risks",[
    ["noise","Broadcast noise","Every ARP request is a broadcast, so every device must stop and read it. Big flat networks get noisy.","A huge single network with 500 devices spends time on ARP chatter.",["Broadcasts"]],
    ["spoof","ARP spoofing","ARP believes any reply. An attacker on the same network can send fake replies tying the gateway's IP to their own MAC, so traffic flows through them.","Someone on the guest Wi-Fi tries to pose as the router. Separate VLANs keep guests away from staff devices.",["Fake replies","On-path"]]],
    pr("An attacker sends fake ARP replies so others send gateway traffic to the attacker's PC.","What is this?",
      o("ARP spoofing","Also called ARP poisoning."),x("DNS poisoning","That fakes name lookups."),x("Phishing","That's a fake message to a person."))),
  ST("nd","IPv6 Neighbor Discovery","IPv6 has no ARP. Neighbor Discovery, part of ICMPv6, does the job, using multicast instead of broadcast.","ccst.neighbor-discovery",[
    ["rs","Router Solicitation","A new IPv6 device asks: 'Any routers here?'","A new tablet joins Café 3's network."],
    ["ra","Router Advertisement","Routers announce themselves with the network prefix and default gateway.","The café router replies with its prefix. The tablet now knows its network."],
    ["ns","Neighbor Solicitation","To reach a neighbor, a device asks for its MAC address.","The tablet asks for the printer's MAC."],
    ["na","Neighbor Advertisement","The neighbor answers with its MAC address.","The printer replies; the tablet can send."]],
    pr("How can an IPv6 device learn its network prefix and gateway without DHCP?","Pick one.",
      o("From a Router Advertisement","Routers announce the prefix and gateway."),x("From an ARP reply","IPv6 doesn't use ARP."),x("From its MAC address table","Devices don't have one."))),
  CO("arpvsnd","ARP vs Neighbor Discovery","Same job, two protocols.","ccst.neighbor-discovery",[
    ["arp","ARP (IPv4)","Finds a MAC for an IPv4 address using a broadcast question and a unicast answer.","IPv4 devices at every café."],
    ["nd","Neighbor Discovery (IPv6)","Finds a MAC for an IPv6 address with Neighbor Solicitation and Advertisement, sent by multicast. Part of ICMPv6.","IPv6 devices at Café 3."]],
    [["Protocol family","ARP","ICMPv6"],["How the question is sent","Broadcast","Multicast"],["Also finds routers","No","Yes (RS/RA)"]],
    pr("Which protocol does IPv6 use instead of ARP?","Pick one.",
      o("Neighbor Discovery, part of ICMPv6","Solicitations and advertisements."),x("ARPv6","No such protocol."),x("DHCPv6","DHCPv6 hands out settings, not MACs."))),
  DR("Quick drill: ARP and ND","Trap: if an IPv6 question offers ARP, rule it out.",[
    ["Which IPv6 message asks for a neighbor's MAC?",o("Neighbor Solicitation","It asks."),x("Neighbor Advertisement","That answers."),x("Router Advertisement","That announces a router.")],
    ["Neighbor Discovery messages belong to…",o("ICMPv6","Built on ICMPv6."),x("TCP","No."),x("ARP","IPv6 doesn't use ARP.")],
    ["Which message does a router send to announce itself and its prefix?",o("Router Advertisement","Routers advertise."),x("Router Solicitation","Hosts send that."),x("Neighbor Solicitation","That asks for a MAC.")],
    ["Why does ARP add load on big networks?",o("Every request is a broadcast","Everyone has to read it."),x("It encrypts traffic","It doesn't."),x("It needs DNS","It doesn't.")]])
]);

lesson(58,"Behind the names","Customers type orders.copperline.example, not an IP address. Learn how DNS finds the address, the records it uses, and two more services that hand out addresses.",[
  ST("lookup","How a DNS lookup works","A customer's phone looks up orders.copperline.example.","ccst.dns-lookup",[
    ["cache","Check the local cache","The phone first checks its own saved answers.","Not there; it hasn't visited before."],
    ["server","Ask a DNS server","It asks its configured DNS server, usually one from the router or provider.","The provider's DNS server takes the question."],
    ["root","Root servers","If the server doesn't know, it asks a root server, which points to the servers for .example.","The root says: ask the .example servers."],
    ["tld","Top-level domain servers","The .example servers point to the servers for copperline.example.","They say: ask Copperline's DNS host."],
    ["auth","The domain's own servers","They give the answer. Every server along the way caches it for next time.","orders.copperline.example → its IP address. The page loads."]],
    pr("When looking up a name, where does a device look first?","Pick one.",
      o("Its own DNS cache","A saved answer skips the trip."),x("A root server","Roots come later, if needed."),x("The website's server","It doesn't know the address yet."))),
  FA("records","DNS records","Each record type answers a different question.","ccst.records-relay-slaac",[
    ["a","A and AAAA","A maps a name to an IPv4 address. AAAA maps a name to an IPv6 address.","orders.copperline.example has both an A and an AAAA record.",["A = IPv4","AAAA = IPv6"]],
    ["mx","MX","Names the mail server that accepts email for the domain.","Mail to @copperline.example goes to the server in the MX record.",["Mail"]],
    ["cname","CNAME","An alias: one name points to another name.","www.copperline.example is a CNAME for copperline.example.",["Alias"]],
    ["ns","NS","Names the servers that hold the domain's records.","Copperline's NS records point to its DNS host.",["Name servers"]]],
    pr("Which record tells senders where to deliver email for a domain?","Pick one.",
      o("MX","Mail exchanger."),x("A","That's an IPv4 address."),x("CNAME","That's an alias."))),
  FA("relay","Getting addresses across routers, and in IPv6","Two more address services.","ccst.records-relay-slaac",[
    ["relayagent","DHCP relay agent","A DHCP Discover is a broadcast, and routers don't forward broadcasts. A router set up as a relay agent passes the request to a DHCP server on another network.","Café 3's devices get addresses from the server at the office, through the café router's relay.",["Across routers"]],
    ["slaac","SLAAC","An IPv6 device builds its own address from the prefix in a Router Advertisement. No DHCP server needed for the address.","Café 3's IPv6 tablets make their own addresses.",["Self-made address"]],
    ["dhcpv6","DHCPv6","Stateless DHCPv6: SLAAC for the address, plus a server for extras like DNS servers. Stateful DHCPv6: the server hands out the address, much like IPv4 DHCP.","The office uses stateful DHCPv6 to track exactly who has which address.",["Stateless","Stateful"]]],
    pr("Clients on another network from the DHCP server keep getting 169.254 addresses.","What does the router need?",
      o("To act as a DHCP relay agent","It forwards the requests."),x("NAT","NAT doesn't help DHCP reach across."),x("A trunk link","That carries VLANs."))),
  DR("Quick drill: DNS and addressing","Hook: four As for the address four times as long.",[
    ["Which record maps a name to an IPv6 address?",o("AAAA","IPv6."),x("A","IPv4."),x("MX","Mail.")],
    ["After the root, a lookup for example.com goes to…",o("The .com servers","The top-level domain."),x("The DHCP server","Not involved."),x("The nearest router","Routers don't answer DNS.")],
    ["An IPv6 device makes its own address from a Router Advertisement. That's…",o("SLAAC","Stateless address autoconfiguration."),x("APIPA","That's IPv4's 169.254."),x("NAT","Not related.")],
    ["Which record makes one name an alias for another?",o("CNAME","Canonical name."),x("NS","Name servers."),x("AAAA","IPv6 address.")]])
]);

lesson(59,"Inside a TCP conversation","The register opens a TCP connection to the payment company for every sale. Watch the conversation from hello to goodbye.",[
  FA("sockets","Segments, ports and sockets","How one device keeps many conversations apart.","ccst.ports-sockets",[
    ["seg","Segments","The transport layer cuts data into segments and labels each with a source and destination port.","The register's sale is split into segments.",["Transport layer"]],
    ["ranges","Port ranges","Well-known 0–1023 for common services. Registered 1024–49151. Dynamic 49152–65535, picked by clients for their side of each conversation.","The payment server listens on 443; the register uses a random dynamic port like 52144.",["0–1023","1024–49151","49152–65535"]],
    ["socket","Socket","An IP address plus a port: one end of a conversation.","192.168.10.25:52144 talking to the payment server's address on port 443.",["IP + port"]]],
    pr("Which port range does a client pick its own port from?","Pick one.",
      o("49152 to 65535 (dynamic)","Clients use a random dynamic port."),x("0 to 1023 (well-known)","Those are for services."),x("1024 to 49151 (registered)","Registered ports are for specific apps."))),
  ST("hand","Open, talk, close","The life of one TCP connection.","ccst.handshake-window",[
    ["syn","SYN","The register asks to open a connection.","'Let's talk.'"],
    ["synack","SYN-ACK","The payment server agrees, in one combined reply.","'Agreed, let's talk.'"],
    ["ack","ACK","The register confirms. The connection is open.","'Confirmed.' The sale data starts flowing."],
    ["fin","FIN, each side","When done, each side sends a FIN and the other acknowledges it.","Both sides close cleanly."]],
    pr("What's the order of the TCP three-way handshake?","Pick one.",
      o("SYN, SYN-ACK, ACK","Ask, agree, confirm."),x("SYN, ACK, SYN-ACK","The server's reply is the combined SYN-ACK, second."),x("ACK, SYN, FIN","FIN closes, it doesn't open."))),
  FA("reliable","How TCP stays reliable","Three tools.","ccst.handshake-window",[
    ["seq","Sequence numbers","Each segment is numbered so the receiver can put them back in order.","Segments that arrive out of order are reassembled correctly.",["Ordering"]],
    ["ackn","Acknowledgments","The receiver confirms what arrived; the sender resends what didn't.","A lost segment of the sale is sent again.",["Resends"]],
    ["win","Window size","How much data can be sent before waiting for an acknowledgment. That's flow control: it stops a fast sender swamping a slow receiver.","A busy server shrinks its window so the register slows down.",["Flow control"]]],
    pr("Which TCP feature controls how much is sent before waiting for an acknowledgment?","Pick one.",
      o("The window size","Flow control."),x("The sequence number","That's for ordering."),x("The port number","That picks the app."))),
  DR("Quick drill: TCP","Pick the best answer.",[
    ["Which flag ends a connection normally?",o("FIN","Finish."),x("SYN","That opens."),x("ACK","That confirms.")],
    ["Which range holds ports 80 and 443?",o("0 to 1023","Well-known."),x("1024 to 49151","Registered."),x("49152 to 65535","Dynamic.")],
    ["How does one PC keep browser and email traffic apart?",o("Each app uses its own port","Ports identify apps."),x("Each app gets its own IP","One IP is shared."),x("The router sorts them by MAC","Not how it works.")],
    ["A socket is…",o("An IP address plus a port","One end of a conversation."),x("A network jack","That's a physical port."),x("A DNS record","Not related.")]])
]);
})();
