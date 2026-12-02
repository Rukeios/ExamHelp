// 4.1: interactive lessons for CCST Networking levels 34-47 (shown as CCST Levels 1-14).
// Our own lessons, written from Cisco's public CCST Networking (100-150) exam topics. Nothing is
// copied from any course. Every example follows one made-up small business, Copperline Coffee:
// three cafés, a roastery and a small office. AI draft; no human expert has reviewed it yet.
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

/* ======================= Part 1 · Network basics ======================= */
lesson(34,"Networks, bits and speed","Copperline Coffee is wiring its first café. Before any cables go in, get the basics straight: what a network is, how data travels and how fast it really moves.",[
  FA("carriers","Three ways to carry a bit","Every file, text and video call is just a long run of ones and zeros. Pick a carrier to see how those bits travel.","ccst.bits-and-signals",[
    ["copper","Copper cable","Bits travel as pulses of electricity down copper wire. Cheap and everywhere, but electrical noise can garble it.","The café's front counter computer plugs into the wall with a copper Ethernet cable.",["Ethernet cable","Electrical pulses"]],
    ["fiber","Fiber-optic cable","Bits travel as flashes of light down a thin strand of glass. Fast, long distance and immune to electrical noise.","The internet provider runs fiber to the roastery because it's far from the street box.",["Light","Long distance"]],
    ["radio","Wireless","Bits travel as radio waves through the air. No cables, but walls, distance and other radios get in the way.","Customers' phones join the café Wi-Fi by radio.",["Wi-Fi","Cellular","Radio waves"]]],
    pr("The roastery's grinders and roasters throw off a lot of electrical noise, and the link to the office must cross the building.","Which carrier ignores electrical noise completely?",
      o("Fiber-optic cable","Light isn't affected by electrical interference."),x("Copper cable","Copper carries electricity, so nearby motors can disturb it."),x("Wireless","Radio can be disturbed by other devices and walls."))),
  CO("speed","Bandwidth vs throughput","Two numbers people mix up all the time. Switch between them and compare.","ccst.bandwidth-throughput",[
    ["bandwidth","Bandwidth","The most data a link can carry each second. Think of the number of lanes on a highway.","Copperline's internet plan is sold as 500 Mbps. That's the bandwidth."],
    ["throughput","Throughput","The data that actually got through each second. Think of the cars that made it past during rush hour.","At the 8 a.m. rush, with every customer streaming, a speed test shows 210 Mbps. That's throughput."]],
    [["What it measures","What the link could carry","What actually got through"],["Can it change minute to minute?","No, it's fixed by the link","Yes, with traffic and interference"],["Can it be the higher number?","Always the ceiling","Never above bandwidth"],["Unit","bits per second (Mbps)","bits per second (Mbps)"]],
    pr("The owner complains: 'We pay for 500 Mbps but only get 210 at the morning rush.'","Which number dropped?",
      o("Throughput","The plan's capacity didn't change; congestion lowered what gets through."),x("Bandwidth","Bandwidth is the 500 Mbps the plan provides; it stays the same."),x("Latency","Latency is delay, not the amount of data moved."))),
  FA("units","Bits, bytes and the size of a network","Two quick ideas that show up in questions all the time.","ccst.bits-and-signals",[
    ["bits","Bits and bytes","Speeds are in bits per second with a small b: Mbps. File sizes are in bytes with a capital B: MB. Eight bits make one byte, so 100 Mbps moves about 12.5 MB each second.","A 500 MB menu-photo upload on a 100 Mbps line takes about 40 seconds, not 5.",["8 bits = 1 byte","Mbps vs MB"]],
    ["internet","The internet","A network is two or more devices that can share data. The internet is a worldwide network of networks. No single company owns it.","Copperline's café network joins the internet through its provider, like a side street joining a highway system.",["Network of networks","No single owner"]]],
    pr("A barista says the café has '100 MB internet.'","What do they most likely mean?",
      o("100 megabits per second","Internet plans are sold in bits per second."),x("100 megabytes of storage","Storage isn't a connection speed."),x("100 megabytes per second","That would be 800 Mbps; plans are quoted in bits."))),
  DR("Quick drill: bits and speed","Pick the best answer. Your misses come back at the end.",[
    ["A link is rated for 1 Gbps. Which measured result is impossible?",o("1.4 Gbps","Throughput can never be higher than the bandwidth."),x("600 Mbps","That's possible on a busy link."),x("950 Mbps","That's close to the limit, but possible.")],
    ["Which carrier sends bits as light?",o("Fiber-optic cable","Fiber uses light."),x("Coaxial cable","Coax carries electrical signals."),x("Wi-Fi","Wi-Fi uses radio waves.")],
    ["How many bits are in a byte?",o("8","Eight bits make a byte."),x("10","That's a common guess, but it's eight."),x("4","Four bits is half a byte (a nibble).")],
    ["Ten people start video calls and the network slows down. What fell?",o("Throughput","Congestion lowers what actually gets through."),x("Bandwidth","The link's capacity hasn't changed."),x("The number of bits in a byte","That never changes.")]])
]);

lesson(35,"Who asks and who answers","Copperline's office has a shared files computer, a printer and six laptops. Sort out who plays which role and how the whole place reaches the internet.",[
  CO("roles","Client, server or peer","Roles, not types of machine. Compare how each setup works.","ccst.client-server-p2p",[
    ["clientserver","Client-server","Clients ask for something; a dedicated server provides it. Accounts, files and security are managed in one place.","Laptops open the shared order sheets stored on the office file server."],
    ["p2p","Peer-to-peer","No dedicated server. Each computer shares directly with the others. Cheap and simple, but no central control.","Two baristas send a playlist file straight from one laptop to the other."]],
    [["Who provides the service","A dedicated server","Any computer, to any other"],["Central control and security","Yes","No"],["Grows to many users","Well","Poorly"],["Cost and setup","More","Less"]],
    pr("Copperline wants one place to manage who can open the payroll folder.","Which setup gives them that?",
      o("Client-server","A server manages access centrally."),x("Peer-to-peer","Every computer would manage its own sharing; nothing is central."),x("Either one, equally","Only client-server has one place to control access."))),
  FA("parts","The three kinds of network parts","Every network is built from the same three ingredients.","ccst.network-parts-isp",[
    ["end","End devices","Where messages start and finish: laptops, phones, printers, servers, card readers. Also called hosts.","The register tablet and the receipt printer are both end devices.",["Hosts","Source or destination"]],
    ["mid","Intermediary devices","They pass traffic along but aren't the destination: switches, routers, wireless access points.","The switch in the back room connects the register, printer and office PC.",["Switch","Router","Access point"]],
    ["media","Media","What carries the signal between them: copper cable, fiber or radio.","Copper cables run from the switch to each counter.",["Copper","Fiber","Wireless"]]],
    pr("A new card reader at the counter sends each sale to the payment company.","What is the card reader?",
      o("An end device","Sales start there, so it's a source."),x("An intermediary device","It doesn't pass other devices' traffic along."),x("Media","Media is the cable or radio, not the device."))),
  CO("isp","Ways to reach the internet","An internet service provider (ISP) connects your network to everything else. Compare the common options.","ccst.network-parts-isp",[
    ["cable","Cable","Runs over the TV coaxial line to a cable modem. Widely available and fast.","Café 1 uses cable from the local TV company."],
    ["dsl","DSL","Runs over the telephone line. Slower than cable or fiber, and it slows with distance from the phone company.","Café 2 is in an old building with only phone lines, so it uses DSL."],
    ["fiber","Fiber","Light all the way to the building. The fastest option where available.","The roastery gets fiber because it uploads large files."],
    ["cellsat","Cellular or satellite","Cellular uses the carrier's towers; satellite reaches remote places but adds delay because the signal goes to orbit and back.","The food truck uses a cellular hotspot; a mountain pop-up stand would need satellite."]],
    [["Carried over","TV coax","Phone line","Glass fiber","Radio"],["Typical speed","High","Lower","Highest","Varies"],["Best for","Most homes","Where only phone lines exist","Heavy use","On the move or remote"]],
    pr("Copperline opens a stand at a ski lodge with no cable, phone line or cell service.","Which connection is left?",
      o("Satellite","It works where nothing else reaches."),x("DSL","DSL needs a phone line."),x("Cable","Cable needs a coax line."))),
  DR("Quick drill: roles and parts","Pick the best answer.",[
    ["A browser asks a web server for a page. Which is the client?",o("The browser","It makes the request."),x("The web server","It answers the request."),x("The router","The router just passes traffic.")],
    ["Which is an intermediary device?",o("Wireless access point","It passes traffic along."),x("Laptop","It's an end device."),x("Printer","It's an end device.")],
    ["Which internet option runs over the telephone line?",o("DSL","DSL uses phone wiring."),x("Cable","Cable uses TV coax."),x("Fiber","Fiber uses glass strands.")],
    ["A weak point of peer-to-peer networks is…",o("No central control or security","Each computer manages itself."),x("It needs an expensive server","That's client-server."),x("It only works on Wi-Fi","It works on any network.")]])
]);

lesson(36,"Going wireless","Copperline runs on radio: café Wi-Fi, card readers, earbuds and the delivery driver's phone. Match each wireless technology to the job it does.",[
  LA("range","Wireless by range","From a tap to miles away. Start at the shortest and work out.","ccst.short-range-gps",[
    ["nfc","NFC","Near-field communication works only within a few centimeters. That's why you tap to pay.","A customer taps a phone on the card reader to pay."],
    ["bt","Bluetooth","Pairs nearby devices across a room, roughly 10 meters.","The manager's wireless earbuds and the receipt printer's Bluetooth link."],
    ["wifi","Wi-Fi","Connects devices to a local network through an access point. Covers a building, not a city.","Customers join the café's guest Wi-Fi."],
    ["cell","Cellular","Reaches the carrier's towers over miles. 5G is faster with less delay than 4G.","The delivery driver's phone stays online across town."]],
    pr("Payment must only happen when a phone is almost touching the reader.","Which technology fits?",
      o("NFC","It only works within a few centimeters."),x("Bluetooth","Bluetooth reaches across a room."),x("Wi-Fi","Wi-Fi covers a whole building."))),
  CO("wifivscell","Wi-Fi vs cellular","Both are wireless internet, but they work very differently.","ccst.cellular-wifi",[
    ["wifi","Wi-Fi","A local network you own, through an access point. Doesn't use a phone's data plan.","Staff phones use the office Wi-Fi so they don't burn through data."],
    ["cell","Cellular","The carrier's network through cell towers. Works almost anywhere, uses the data plan.","The catering van uses cellular because there's no Wi-Fi on the road."]],
    [["Who runs it","You (an access point)","The phone carrier"],["Range","A building","Miles"],["Uses the data plan","No","Yes"],["Sharing it with a laptop","n/a","Tethering or a hotspot"]],
    pr("A barista shares their phone's data with a laptop at a farmers market.","What is that called?",
      o("Tethering, or a mobile hotspot","The phone shares its cellular connection."),x("NFC pairing","NFC is only for very short, tiny exchanges."),x("GPS bridging","GPS only receives location signals."))),
  FA("gps","GPS only listens","One wireless technology never sends anything.","ccst.short-range-gps",[
    ["gps","GPS","A GPS receiver works out its location from several satellites' signals. The phone doesn't transmit to the satellites. It needs a view of the sky and struggles indoors.","The delivery app shows the driver's location using the phone's GPS.",["Receive only","Satellites","Needs open sky"]]],
    pr("A driver's map is accurate on the street but drifts inside a parking garage.","Why?",
      o("GPS needs a clear view of the sky","Concrete blocks the satellite signals."),x("The phone stopped sending its location to the satellites","GPS never sends to satellites."),x("The garage has no Wi-Fi","GPS doesn't depend on Wi-Fi."))),
  DR("Quick drill: wireless","Pick the best answer.",[
    ["Wireless earbuds connect to a phone with…",o("Bluetooth","Short-range pairing."),x("NFC","Too short-range for earbuds."),x("Cellular","That connects to the carrier.")],
    ["Which has the shortest range?",o("NFC","A few centimeters."),x("Bluetooth","About a room."),x("Wi-Fi","A building.")],
    ["Compared with 4G, 5G mainly gives…",o("More speed and less delay","That's the main improvement."),x("No need for towers","5G still uses towers."),x("Free data","Plans still apply.")],
    ["Which wireless technology only receives?",o("GPS","It listens to satellites."),x("Wi-Fi","Wi-Fi sends and receives."),x("Bluetooth","Bluetooth sends and receives.")]])
]);

lesson(37,"Setting up a home router","Copperline's owner works from home on weekends. Set up a home router the right way, from the box to a secure Wi-Fi network.",[
  FA("box","Four devices in one box","A home router is really several devices sharing one case.","ccst.home-router-setup",[
    ["router","Router","Connects your home network to the internet provider and moves traffic between them.","The owner's laptop reaches the café's order system over the internet.",["Internet side","Routing"]],
    ["switch","Switch","The wired ports on the back. Devices plugged in can talk to each other.","The smart TV plugs into a back port.",["LAN ports"]],
    ["ap","Wireless access point","Lets devices join over Wi-Fi.","Phones and the laptop join wirelessly.",["Wi-Fi"]],
    ["dhcp","DHCP server","Hands every device an address automatically, so nobody types settings in.","A visiting relative's phone gets an address the moment it joins.",["Automatic addresses"]]],
    pr("A new phone joins the owner's home Wi-Fi and gets an IP address without anyone typing anything.","Which part of the router did that?",
      o("The DHCP server","It hands out addresses automatically."),x("The switch","The switch moves traffic between wired devices."),x("The access point","It provides the radio connection, not the address."))),
  CO("bands","2.4 GHz vs 5 GHz","Most routers broadcast on both bands. Compare them.","ccst.wifi-bands-standards",[
    ["24","2.4 GHz","Reaches farther and gets through walls better, but it's slower and crowded: microwaves, cordless phones and Bluetooth share it.","The TV in the far bedroom stays connected on 2.4 GHz."],
    ["5","5 GHz","Faster with less interference, but shorter range.","The laptop in the same room as the router uses 5 GHz for video calls."]],
    [["Range and walls","Better","Worse"],["Speed","Lower","Higher"],["Interference","More (microwaves, Bluetooth)","Less"],["Best for","Far rooms, older devices","Close by, fast devices"]],
    pr("A printer two rooms away keeps dropping off Wi-Fi.","What's the best first fix?",
      o("Move it to the 2.4 GHz band","2.4 GHz reaches farther and through walls."),x("Move it to the 5 GHz band","5 GHz has shorter range."),x("Turn off DHCP","That would stop devices getting addresses."))),
  ST("setup","First-time setup, in order","Do these in order and the network starts out safe.","ccst.home-router-setup",[
    ["pw","Change the admin password","The default admin username and password are printed in manuals and online. Change them before anything else.","The owner replaces the factory login with a long, unique password."],
    ["ssid","Name the network","The SSID is the network's name. Use one that doesn't reveal your address or the router model.","The network becomes 'Kettle-and-Beans' instead of 'Router-5G-Apt4B'."],
    ["sec","Turn on WPA2 or WPA3","Pick WPA3, or WPA2 if a device can't do WPA3, with a strong passphrase. Never open or WEP.","WPA3 with a 16-character passphrase."],
    ["dhcp","Leave DHCP on","Devices get addresses automatically. A device set to a manual address by mistake often can't get online.","A laptop set to a leftover manual address starts working once it's set back to automatic (DHCP)."]],
    pr("Which Wi-Fi security should the owner choose?","Pick the best option.",
      o("WPA3 with a strong passphrase","Current and strong. WPA2 if a device needs it."),x("WEP","WEP was broken years ago."),x("Open, with the network name hidden","Hiding the name isn't security; traffic is still unencrypted."))),
  DR("Quick drill: home router","Pick the best answer.",[
    ["Which standard is Wi-Fi 6?",o("802.11ax","Wi-Fi 6 is 802.11ax."),x("802.11ac","That's Wi-Fi 5."),x("802.11n","That's Wi-Fi 4.")],
    ["Who publishes the 802.11 Wi-Fi standards?",o("IEEE","The IEEE runs the 802 standards."),x("IETF","The IETF does internet protocols (RFCs)."),x("ICANN","ICANN manages names and numbers.")],
    ["What is an SSID?",o("The Wi-Fi network's name","It's what you pick from the list."),x("The router's admin password","That's separate."),x("The public IP address","That comes from the provider.")],
    ["What should you change first on a new router?",o("The default admin password","Default logins are public."),x("The Wi-Fi channel","Useful later, not first."),x("The LED brightness","Not a security setting.")]])
]);

/* ======================= Part 2 · How devices talk ======================= */
lesson(38,"Rules of the road","Copperline's register, printer and payment company all come from different makers, yet they understand each other. That's down to protocols, standards and layered models.",[
  FA("protocols","Protocols and standards","Why different brands can talk at all.","ccst.protocols-standards",[
    ["protocol","Protocol","An agreed set of rules for a conversation: message format, size, timing, addressing and how delivery is confirmed. Both sides must follow the same one.","The register and the payment company both follow the same protocol for sending a sale.",["Rules","Both sides agree"]],
    ["ietf","IETF and RFCs","The IETF writes internet standards and publishes them as RFCs (Requests for Comments). IP, TCP, DNS and DHCP are defined in RFCs.","The way the café's devices look up website names is set out in RFCs.",["Internet protocols","RFC"]],
    ["ieee","IEEE","Publishes the 802 standards: 802.3 for wired Ethernet and 802.11 for Wi-Fi.","Any brand of Wi-Fi card works with any brand of access point because both follow 802.11.",["802.3 Ethernet","802.11 Wi-Fi"]]],
    pr("A new printer from an unfamiliar brand works with the café's existing switch on day one.","What makes that possible?",
      o("Open standards both devices follow","Standards let different makers' gear work together."),x("Both came from the same store","Where you buy it doesn't matter."),x("The printer has a public IP address","Addresses don't make brands compatible."))),
  LA("osi","The OSI model, layer by layer","Seven layers used to describe and troubleshoot networks. Layer 1 is the bottom.","ccst.osi-tcpip-models",[
    ["l7","7 Application","Where network apps' protocols live: HTTP, DNS, email.","The order website the customer opens."],
    ["l6","6 Presentation","Formats, compresses and encrypts data so both sides can read it.","The page's encryption and character set."],
    ["l5","5 Session","Opens, manages and closes conversations.","Keeping one customer's checkout session separate from another's."],
    ["l4","4 Transport","Segments, port numbers, TCP and UDP. Delivers to the right app.","Port 443 sends the traffic to the web browser."],
    ["l3","3 Network","Packets and IP addresses. Routers work here.","The router forwards the order toward the web server's IP address."],
    ["l2","2 Data Link","Frames and MAC addresses. Switches work here.","The switch sends the frame to the register's port by MAC address."],
    ["l1","1 Physical","Bits on the wire, light or radio. Cables, connectors, signals.","The Ethernet cable and its electrical pulses."]],
    pr("A technician says, 'The switch forwards by MAC address.'","Which OSI layer is that?",
      o("Layer 2, Data Link","MAC addresses and switches are Layer 2."),x("Layer 3, Network","Layer 3 is IP addresses and routers."),x("Layer 1, Physical","Layer 1 is just signals and cables."))),
  CO("models","OSI vs TCP/IP","Two models of the same thing. Compare how the layers line up.","ccst.osi-tcpip-models",[
    ["osi","OSI (7 layers)","A teaching and troubleshooting model with seven layers.","Technicians say 'it's a Layer 1 problem' when a cable is bad."],
    ["tcpip","TCP/IP (4 layers)","The model the internet actually runs on: Application, Transport, Internet, Network Access.","The café's traffic is built by TCP/IP software on every device."]],
    [["Top","Application, Presentation, Session","Application"],["Middle","Transport","Transport"],["Addressing between networks","Network","Internet"],["Bottom","Data Link, Physical","Network Access"]],
    pr("Which TCP/IP layer matches OSI Layer 3?","Pick one.",
      o("Internet","Both handle IP addressing and routing."),x("Network Access","That matches OSI Layers 1 and 2."),x("Transport","That matches OSI Layer 4."))),
  DR("Quick drill: layers","Memory hook, from Layer 1 up: Please Do Not Throw Sausage Pizza Away.",[
    ["Routers forward packets by IP address at which OSI layer?",o("Layer 3","Network layer."),x("Layer 2","That's switches and MAC addresses."),x("Layer 4","That's ports, TCP and UDP.")],
    ["TCP and UDP live at which OSI layer?",o("Layer 4, Transport","Transport handles ports and delivery."),x("Layer 3","That's IP."),x("Layer 7","That's application protocols.")],
    ["How many layers does TCP/IP have?",o("Four","Application, Transport, Internet, Network Access."),x("Seven","That's OSI."),x("Five","Some books use five, but the standard model has four.")],
    ["Wrapping data with each layer's header on the way down is called…",o("Encapsulation","Each layer adds its own wrapper."),x("Routing","Routing is choosing a path."),x("Flooding","Flooding is a switch behavior.")]])
]);

lesson(39,"Cables and connectors","Copperline is wiring its new roastery: counters, an office and a link to the warehouse across the lot. Pick the right cable for each run.",[
  CO("media","Three kinds of cable","Compare them by distance, speed and interference.","ccst.coax-fiber",[
    ["utp","Twisted pair (UTP)","Eight copper wires in four twisted pairs, with RJ-45 plugs. The twists cancel interference. Good for 100 meters per run.","Every counter and desk connects to the switch with UTP."],
    ["coax","Coaxial","One copper core inside a metal shield. Brings cable TV and cable internet to the modem.","The cable company's line comes into the roastery on coax."],
    ["fiber","Fiber-optic","Light through glass. Longest distances, highest speeds, immune to electrical noise. Costs more and needs careful handling.","The 300-meter run to the warehouse, past the roasters, is fiber."]],
    [["Signal","Electricity","Electricity","Light"],["Distance","100 m per run","Long (provider lines)","Kilometers"],["Electrical noise","Some protection (twists)","Shielded","Immune"],["Connector","RJ-45","F-type","LC, SC, ST"]],
    pr("The run from the office to a desk is 15 meters inside the building.","What's the normal choice?",
      o("A UTP patch cable","Short runs to desks use twisted pair."),x("Fiber","Works, but costs more than needed here."),x("Coaxial","Coax isn't used for desk Ethernet."))),
  FA("conn","Connectors you should recognize","Name the plug and you often know the job.","ccst.twisted-pair",[
    ["rj45","RJ-45","The wider eight-pin plug on Ethernet cables.","Every network cable at the counters ends in RJ-45.",["Ethernet","8 pins"]],
    ["rj11","RJ-11","The smaller telephone plug. Not interchangeable with RJ-45.","The fax line and DSL modem use RJ-11.",["Phone","DSL"]],
    ["fiberconn","LC, SC, ST","Fiber connectors. LC is small, SC is square and snaps in, ST twists on.","The warehouse fiber ends in LC connectors at the switch.",["Fiber"]],
    ["ftype","F-type","The screw-on connector for coaxial cable.","The cable modem's coax input.",["Coax"]]],
    pr("A technician holds a cable with a small four-wire phone-style plug.","What is it?",
      o("RJ-11","The smaller phone and DSL plug."),x("RJ-45","RJ-45 is wider with eight pins."),x("LC","LC is a fiber connector."))),
  FA("choose","Picking a cable","Ask four questions: how far, how fast, what's in the way, and what does it cost?","ccst.twisted-pair",[
    ["far","Over 100 meters","Twisted pair is rated for 100 meters per run. Past that, use fiber or add a switch in the middle.","The 300-meter warehouse link is fiber.",["100 m limit"]],
    ["noise","Near motors or power lines","Electrical noise disturbs copper. Fiber isn't affected.","Runs beside the roasters use fiber or shielded cable.",["EMI","Interference"]],
    ["cheap","Short, ordinary runs","Twisted pair is cheap, easy and fast enough for desks and devices.","Counters, printers and the office PC use UTP.",["Cost"]]],
    pr("A run must cross 150 meters of warehouse floor.","What should you use?",
      o("Fiber","Twisted pair stops at 100 meters per run."),x("A longer UTP cable","UTP isn't rated past 100 meters."),x("RJ-11 phone cable","Phone cable isn't for Ethernet."))),
  DR("Quick drill: cables","Pick the best answer.",[
    ["How far can one twisted-pair Ethernet run go?",o("100 meters","That's the rating."),x("10 meters","Much farther than that."),x("1 kilometer","That's fiber territory.")],
    ["Why are the wire pairs twisted?",o("To cancel interference and crosstalk","The twists balance out noise."),x("To make the cable stronger","Not the reason."),x("To carry light","Copper carries electricity.")],
    ["Which medium is immune to electrical noise?",o("Fiber","Light isn't affected by EMI."),x("UTP","Twists help but don't make it immune."),x("Coax","The shield helps, but it's still copper.")],
    ["How many wires are in a standard Ethernet cable?",o("8","Four twisted pairs."),x("4","Four pairs, eight wires."),x("2","Far too few.")]])
]);

lesson(40,"Inside the switch","The back room at Café 1 has a 24-port switch. Follow a frame through it and see how a switch learns where everyone is.",[
  FA("frames","Frames and MAC addresses","How data is packaged inside the local network.","ccst.frames-mac",[
    ["frame","Ethernet frame","Before data leaves a device, the IP packet is wrapped in an Ethernet frame. The frame's header holds the source and destination MAC addresses.","The register's sale goes out as a frame addressed to the router's MAC address.",["Layer 2","Encapsulation"]],
    ["mac","MAC address","A 48-bit hardware address, written as 12 hexadecimal digits, like 3C:52:82:1A:9F:07. The first half identifies the manufacturer.","Each café device's network card has its own MAC address from the factory.",["48 bits","Hexadecimal","Manufacturer ID"]]],
    pr("Which addresses does an Ethernet frame header carry?","Pick one.",
      o("Source and destination MAC addresses","Frames use MAC addresses."),x("Source and destination IP addresses","Those are in the packet inside the frame."),x("Port numbers","Ports belong to the transport layer."))),
  ST("learn","How a switch learns and forwards","Follow one frame from the register to the printer.","ccst.switch-learning",[
    ["arrive","A frame arrives","The register sends a frame into port 3. The switch reads the frame's source MAC address.","Source: the register's MAC. Destination: the printer's MAC."],
    ["record","It records the source","The switch notes 'the register's MAC is on port 3' in its MAC address table.","Next time anything is addressed to the register, the switch knows to use port 3."],
    ["lookup","It looks up the destination","The switch checks its table for the printer's MAC.","The printer hasn't sent anything yet, so the switch doesn't know where it is."],
    ["flood","Unknown? Flood it","If the destination isn't in the table, the switch sends the frame out every port except the one it came in on.","Every device gets a copy; only the printer keeps it."],
    ["reply","The reply teaches the switch","When the printer answers, the switch learns its port too. From then on, frames go only to the right port.","Printer is on port 9. Future print jobs go straight there."]],
    pr("The switch receives a frame for a MAC address that isn't in its table.","What does it do?",
      o("Floods it out every port except the one it came in on","Unknown destinations are flooded."),x("Drops it","Routers drop unknown destinations; switches flood."),x("Sends it back to the sender","It never sends it back out the same port."))),
  CO("hubswitch","Hub vs switch","Why nobody buys hubs anymore.","ccst.switch-learning",[
    ["hub","Hub","Repeats every signal out every port. Every device hears everything, and only one device can talk at a time.","An old hub in the storeroom made the whole network slow."],
    ["switch","Switch","Reads the destination MAC and sends the frame only out the port that needs it.","The new switch lets the register and the office PC talk at the same time."]],
    [["Decides by","Nothing; repeats all","Destination MAC address"],["OSI layer","1","2"],["Privacy and speed","Poor","Good"]],
    pr("Why is a switch better than a hub?","Pick one.",
      o("It sends frames only where they need to go","A hub copies everything everywhere."),x("It uses IP addresses","A standard switch uses MAC addresses."),x("It's wireless","Neither is wireless."))),
  DR("Quick drill: switching","Hook: learn from the source, forward by the destination.",[
    ["A switch fills its MAC table using…",o("The source MAC of frames that arrive","That's how it learns."),x("The destination IP of packets","Switches don't learn from IP."),x("A list from the router","It learns on its own.")],
    ["How long is a MAC address?",o("48 bits","12 hex digits."),x("32 bits","That's IPv4."),x("128 bits","That's IPv6.")],
    ["The first half of a MAC address identifies…",o("The manufacturer","The vendor's ID."),x("The network","MACs don't identify networks."),x("The user","MACs are about hardware.")],
    ["A standard Ethernet switch works at OSI layer…",o("2","Data Link."),x("3","That's routers."),x("1","That's hubs and cables.")]])
]);

/* ======================= Part 3 · IP addressing ======================= */
lesson(41,"Reading an IPv4 address","The register at Café 1 has the address 192.168.10.25. Learn to read it: what each part means and what else it needs to reach the internet.",[
  FA("anatomy","Anatomy of an IPv4 address","32 bits, written as four numbers.","ccst.ipv4-structure",[
    ["octets","Four octets","An IPv4 address is 32 bits split into four 8-bit octets, each written as a number from 0 to 255: 192.168.10.25.","The register's address has four octets: 192, 168, 10 and 25.",["32 bits","0 to 255"]],
    ["parts","Network part and host part","Part of the address names the network; the rest names the device on it. Like a street name and a house number.","Every device at Café 1 starts with 192.168.10. The last number is each device's own.",["Network","Host"]],
    ["mask","Subnet mask","The mask shows where the network part ends. 255.255.255.0 means the first three octets are the network. It's also written /24, because 24 bits are network bits.","Café 1's mask is 255.255.255.0, or /24.",["255.255.255.0","/24"]]],
    pr("The register is 192.168.10.25 with mask 255.255.255.0.","Which address is on the same network?",
      o("192.168.10.200","Same first three octets."),x("192.168.11.25","The third octet differs."),x("10.168.10.25","The first octet differs."))),
  ST("needs","Three settings to get online","A device needs all three to reach other networks.","ccst.host-settings",[
    ["ip","IP address","Identifies this device on the network.","The register: 192.168.10.25."],
    ["mask","Subnet mask","Tells the device which addresses are local.","255.255.255.0 means 192.168.10.anything is local."],
    ["gw","Default gateway","The router address used for anything that isn't local. Without it, the device can only talk to its own network.","192.168.10.1, the café's router."]],
    pr("The office PC can print to the local printer but can't load any website.","Which setting do you check first?",
      o("The default gateway","Local works, so the way out is the problem."),x("The subnet mask","Local traffic works, so the mask is probably fine."),x("The MAC address","MAC addresses are built in."))),
  FA("valid","Valid or not?","Quick checks that catch bad addresses.","ccst.ipv4-structure",[
    ["range","Each octet is 0 to 255","Eight bits can only count to 255. Any number above that is invalid.","192.168.10.256 can't exist.",["Max 255"]],
    ["four","Exactly four octets","Three or five numbers isn't an IPv4 address.","10.0.254 is missing an octet.",["Four numbers"]],
    ["prefix","The /number","The number after the slash counts the network bits. /8, /16 and /24 end on octet boundaries.","172.16.0.0/16 means the first two octets are the network.",["/8","/16","/24"]]],
    pr("Which is a valid IPv4 address?","Pick one.",
      o("10.0.0.254","Four octets, all 255 or less."),x("10.0.0.256","256 is too big for one octet."),x("10.0.254","Only three octets."))),
  DR("Quick drill: IPv4 basics","Pick the best answer.",[
    ["How many bits are in an IPv4 address?",o("32","4 octets × 8 bits."),x("48","That's a MAC address."),x("128","That's IPv6.")],
    ["Which prefix equals 255.255.255.0?",o("/24","Three octets of 1s."),x("/16","That's 255.255.0.0."),x("/8","That's 255.0.0.0.")],
    ["With mask 255.255.0.0, the host part of 172.16.5.9 is…",o("5.9","The last two octets."),x("172.16","That's the network part."),x("9","The mask covers only two octets.")],
    ["The largest value one octet can hold is…",o("255","Eight bits max out at 255."),x("256","That needs nine bits."),x("999","Far too big.")]])
]);

lesson(42,"Who gets the message","Copperline's devices send some messages to one device, some to everyone and some to a group. Learn the three kinds, plus the special addresses that tell you what's going on.",[
  CO("cast","Unicast, broadcast, multicast","Three ways to address a message.","ccst.uni-broad-multi",[
    ["uni","Unicast","One sender to one receiver.","The register sends a sale to the payment server."],
    ["broad","Broadcast","One sender to every device on the local network. Routers don't forward broadcasts.","A new laptop shouts 'Is there a DHCP server here?' to everyone."],
    ["multi","Multicast","One sender to a group of devices that asked to receive it.","The menu screens in all three cafés join one video stream."]],
    [["Receivers","One","Everyone on the local network","Only devices that joined"],["Crosses routers?","Yes","No","Only if set up"],["Example","Loading a web page","Asking for DHCP","A shared video feed"]],
    pr("A device sends one message that every device on its network receives.","What kind is it?",
      o("Broadcast","Everyone on the local network gets it."),x("Unicast","Unicast goes to one device."),x("Multicast","Multicast only reaches devices that joined."))),
  FA("special","Addresses that tell you something","Spot these and you often know the problem.","ccst.private-special",[
    ["private","Private ranges","Reserved for inside networks and not routed on the internet: 10.0.0.0/8, 172.16.0.0 to 172.31.255.255, and 192.168.0.0/16. Anyone can reuse them.","All three cafés use 192.168 addresses inside.",["10.x","172.16–31","192.168"]],
    ["loop","127.0.0.1 (loopback)","A device uses it to test its own network software. Traffic never leaves the device.","A technician pings 127.0.0.1 to check the register's network stack.",["Self-test"]],
    ["apipa","169.254.x.x","The device asked for an address, no DHCP server answered, so it gave itself one. It can't reach the internet like this.","A new card reader shows 169.254.33.7: its cable wasn't seated.",["DHCP failed","APIPA"]]],
    pr("A laptop shows the address 169.254.18.7.","What happened?",
      o("It couldn't reach a DHCP server","169.254 is self-assigned."),x("It has a public address","169.254 is never a real public address."),x("It's using loopback","Loopback is 127.0.0.1."))),
  FA("segment","Why split a network","Broadcasts reach everyone, so one huge network gets noisy.","ccst.uni-broad-multi",[
    ["domain","Broadcast domain","All the devices that hear each other's broadcasts. Routers stop broadcasts, so each router interface is its own broadcast domain.","Café 1 and Café 2 are separate networks; Café 1's broadcasts never reach Café 2.",["Routers stop broadcasts"]],
    ["why","Smaller networks","Splitting one big network into several smaller ones means less broadcast traffic and easier security.","The office and the guest Wi-Fi get separate networks.",["Less noise","Better security"]]],
    pr("Which device stops a broadcast from reaching another network?","Pick one.",
      o("A router","Routers don't forward broadcasts."),x("A switch","Switches forward broadcasts to every port."),x("An access point","It passes broadcasts to wireless clients."))),
  DR("Quick drill: address types","Trap: the middle private range ends at 172.31, not 172.32.",[
    ["Which is a private address?",o("172.20.4.1","Inside 172.16–172.31."),x("172.32.4.1","Just outside the private range."),x("11.0.0.1","Public.")],
    ["127.0.0.1 is used to…",o("Test the device's own network software","It's loopback."),x("Reach the router","That's the gateway."),x("Broadcast to everyone","That's a broadcast address.")],
    ["A video stream sent only to devices that joined is…",o("Multicast","A group that asked for it."),x("Broadcast","That's everyone."),x("Unicast","That's one device.")],
    ["Why can millions of homes all use 192.168.1.x?",o("Private addresses are reused inside each network","They never travel the internet."),x("Each home rents them","They're free to use."),x("Switches change them","Switches don't change addresses.")]])
]);

lesson(43,"IPv6: long addresses and how to shorten them","Copperline's new provider hands out IPv6 too. Learn to read the long addresses and the two rules that shorten them.",[
  FA("why","Why IPv6 exists","IPv4 has about 4.3 billion addresses, and the world ran out of new ones.","ccst.ipv6-format",[
    ["size","128 bits","IPv6 addresses are 128 bits: four times longer than IPv4's 32. That's more addresses than anyone could use.","Every device at every Copperline café can have its own global address.",["128 bits"]],
    ["format","Eight groups of hex","Written as eight groups of four hexadecimal digits (0–9 and a–f), separated by colons. Each group is 16 bits.","2001:0db8:0000:0000:0000:0000:0000:0001",["Hexadecimal","Colons"]]],
    pr("How many bits are in an IPv6 address?","Pick one.",
      o("128","Eight groups of 16 bits."),x("32","That's IPv4."),x("64","That's the usual network part (/64), not the whole address."))),
  ST("shorten","Shorten an address in two moves","Start with 2001:0db8:0000:0000:0000:0000:0000:0001.","ccst.ipv6-format",[
    ["lead","Drop leading zeros","In each group, drop zeros at the front. 0db8 becomes db8, 0000 becomes 0, 0001 becomes 1. Never drop zeros at the end: 0a00 becomes a00.","2001:db8:0:0:0:0:0:1"],
    ["dbl","Replace one zero run with ::","Swap one run of all-zero groups for a double colon. Pick the longest run.","2001:db8::1"],
    ["once","Use :: only once","Two double colons would make it impossible to tell how many zeros each one stands for.","2001:db8::12::1 is invalid."]],
    pr("What is the shortest correct form of 2001:0db8:0000:0000:0000:0000:0000:0001?","Pick one.",
      o("2001:db8::1","Leading zeros dropped, one :: for the zero run."),x("2001:db8::0::1","Two double colons isn't allowed."),x("2001:db8:0:1","That throws away groups without the ::."))),
  CO("together","Running IPv4 and IPv6 together","They can't talk to each other directly, so networks use one of three approaches.","ccst.ipv4-ipv6-together",[
    ["dual","Dual stack","Devices run IPv4 and IPv6 at the same time.","Copperline's router and laptops have both kinds of address."],
    ["tunnel","Tunneling","IPv6 packets travel inside IPv4 packets to cross an IPv4-only network.","A branch on an older provider carries IPv6 through an IPv4 tunnel."],
    ["xlate","Translation","A device converts between IPv4 and IPv6.","An IPv6-only phone reaches an old IPv4-only website through a translator."]],
    [["How it works","Both at once","IPv6 wrapped in IPv4","Converts between them"],["Most common","Yes","Sometimes","Sometimes"]],
    pr("Every Copperline device has both an IPv4 and an IPv6 address.","What approach is this?",
      o("Dual stack","Both protocols run side by side."),x("Tunneling","Tunneling wraps one inside the other."),x("Translation","Translation converts between them."))),
  DR("Quick drill: IPv6","Trap: only leading zeros can be dropped.",[
    ["Which is NOT a valid IPv6 address?",o("2001:db8::12::1","Two double colons."),x("2001:db8::1","Valid."),x("::1","Valid: the loopback.")],
    ["How is 0a00 correctly shortened?",o("a00","Only the leading zero goes."),x("a","Trailing zeros are part of the value."),x("0a","Wrong end.")],
    ["IPv6 is written in which number system?",o("Hexadecimal","0–9 and a–f."),x("Decimal","That's IPv4."),x("Binary","Too long to write.")],
    ["The main reason IPv6 was created:",o("IPv4 ran out of addresses","32 bits wasn't enough."),x("IPv4 couldn't run on Wi-Fi","It can."),x("IPv4 was too slow","Speed wasn't the reason.")]])
]);

lesson(44,"Automatic addresses","Every phone, laptop and card reader at Copperline needs an address. Learn when to set one by hand and how DHCP hands them out automatically.",[
  CO("staticdyn","Static vs dynamic","Typed in once, or handed out automatically.","ccst.static-dynamic",[
    ["static","Static","Typed in by hand and never changes. Use it for things others must always find in the same place.","The office printer and the router keep fixed addresses."],
    ["dynamic","Dynamic (DHCP)","Handed out automatically by a DHCP server for a set time (a lease).","Staff and customer phones get addresses when they join the Wi-Fi."]],
    [["Set by","A person","A DHCP server"],["Changes?","No","Can, when the lease ends"],["Best for","Servers, printers, routers","Everything else"],["Risk","Typos, duplicates","Needs a working DHCP server"]],
    pr("Staff keep losing the office printer because its address changes.","What's the fix?",
      o("Give the printer a static address","Devices others must find get fixed addresses."),x("Turn off DHCP for everyone","Everything else should stay automatic."),x("Change the printer's MAC address","The MAC isn't the issue."))),
  ST("dora","The DHCP handshake: DORA","Four messages, in order. Follow a new laptop joining the café Wi-Fi.","ccst.dora",[
    ["d","Discover","The laptop has no address yet, so it broadcasts: 'Is there a DHCP server here?'","The broadcast reaches every device on the café network."],
    ["o","Offer","The DHCP server offers an address and settings.","'You can have 192.168.10.57.'"],
    ["r","Request","The laptop asks to take that offer.","'I'd like 192.168.10.57, please.'"],
    ["a","Acknowledge","The server confirms. The lease starts.","The laptop now has its address, mask, gateway and DNS servers."]],
    pr("A laptop just received a DHCP Offer.","What does it send next?",
      o("A DHCP Request","Discover, Offer, Request, Acknowledge."),x("A DHCP Acknowledge","The server sends the Acknowledge, last."),x("Another Discover","It already found a server."))),
  FA("gives","What DHCP hands out","More than just the address.","ccst.static-dynamic",[
    ["settings","The settings","IP address, subnet mask, default gateway and DNS server addresses.","The laptop learns that 192.168.10.1 is its gateway.",["Address","Mask","Gateway","DNS"]],
    ["lease","The lease","Each address is lent for a set time. If it isn't renewed, it goes back in the pool for another device.","A customer's phone that left yesterday frees its address up.",["Lease time","Address pool"]],
    ["fail","When nobody answers","No DHCP server reply means a 169.254 address and no internet. Check the cable or Wi-Fi first, then the server.","A card reader with a loose cable shows 169.254.x.x.",["169.254"]]],
    pr("Which of these does a DHCP server NOT hand out?","Pick one.",
      o("The device's MAC address","That's burned into the network card."),x("The default gateway","DHCP includes it."),x("DNS servers","DHCP includes them."))),
  DR("Quick drill: DHCP","Remember DORA.",[
    ["The first DHCP message, sent as a broadcast, is…",o("Discover","The client has no address yet."),x("Request","That's third."),x("Offer","The server sends that.")],
    ["Which message finishes the process?",o("Acknowledge, from the server","It confirms the lease."),x("Request, from the client","That's third."),x("Offer, from the server","That's second.")],
    ["In a home or small office, the DHCP server is usually…",o("The router","Routers usually run DHCP."),x("Each laptop","Laptops are clients."),x("The printer","Printers are clients.")],
    ["The main benefit of DHCP is…",o("Less manual work and fewer typos","Automatic settings."),x("Addresses never change","They can."),x("It works without a network","It needs one.")]])
]);

/* ======================= Part 4 · Between networks ======================= */
lesson(45,"The way out","Café 1's devices use private addresses, yet they reach the whole internet. Learn the two pieces that make it work: the default gateway and NAT.",[
  FA("gw","The default gateway","The door out of the local network.","ccst.default-gateway",[
    ["what","What it is","The router's address on your own network. Anything not local goes there.","Café 1's gateway is 192.168.10.1.",["Router","Way out"]],
    ["same","It must be on your network","A device can only reach a gateway that shares its network part. A PC at 192.168.10.50/24 can't use 192.168.11.1.","A typo in the gateway setting cuts a register off from the internet but not from the printer.",["Same network part"]],
    ["two","Two sides of the router","The inside (LAN) side has a private address. The outside (WAN) side gets a public address from the internet provider.","Inside: 192.168.10.1. Outside: an address from the provider.",["LAN","WAN"]]],
    pr("A PC at 192.168.10.50/24 has its gateway set to 192.168.11.1.","What happens?",
      o("It reaches local devices but nothing beyond","The gateway isn't on its network."),x("It reaches nothing at all","Local traffic still works."),x("It works normally","It can't reach that gateway."))),
  ST("nat","How NAT works","Follow a web request from the register out to the internet and back.","ccst.nat",[
    ["out","The request leaves","The register (192.168.10.25) asks a website for a page. Private addresses aren't allowed on the internet.","Source: 192.168.10.25."],
    ["swap","The router swaps the address","NAT replaces the private source address with the router's public address, and remembers which inside device asked.","Source becomes the café's one public address."],
    ["back","The reply comes back","The website answers the public address. The router looks up its notes and sends the reply to the register.","Destination swapped back to 192.168.10.25."],
    ["many","Many devices, one address","Every device in the café shares the one public address.","Twenty devices browsing; websites see one address."]],
    pr("Ten devices at Café 2 browse at once.","How many public IPv4 addresses do websites see?",
      o("One: the router's public address","NAT shares it."),x("Ten","NAT hides the private addresses behind one."),x("None","They see the router's address."))),
  FA("whynat","Why NAT matters","Two reasons it's everywhere.","ccst.nat",[
    ["save","Saves IPv4 addresses","There aren't enough public IPv4 addresses for every device. NAT lets a whole building share one.","All three cafés need just one public address each.",["Conserves addresses"]],
    ["hide","Hides inside addresses","Outsiders only see the router's public address, not the private ones behind it.","The internet never sees 192.168.10.25.",["Privacy"]]],
    pr("What problem does NAT mainly solve?","Pick one.",
      o("Too few public IPv4 addresses","Many devices share one."),x("Slow Wi-Fi","NAT doesn't change wireless speed."),x("Missing MAC addresses","MACs are built in."))),
  DR("Quick drill: gateway and NAT","Pick the best answer.",[
    ["A home router's inside address is most likely…",o("192.168.1.1","A private address."),x("8.8.8.8","That's a public DNS server."),x("127.0.0.1","That's loopback.")],
    ["The router's outside (WAN) address comes from…",o("The internet provider","The ISP assigns it."),x("Its own DHCP pool","That's for inside devices."),x("The laptop","Laptops don't assign addresses.")],
    ["Private addresses can't be used on the internet because…",o("Internet routers don't route them","They're reused everywhere."),x("They're too long","Same length."),x("They only work on Wi-Fi","They work on any network.")],
    ["What is a device's default gateway?",o("The router's address on its own network","The way out."),x("The nearest switch","Switches don't route."),x("The DNS server","DNS resolves names.")]])
]);

lesson(46,"Matching IP to MAC","The register knows the printer's IP address but needs its MAC address to build a frame. ARP fills that gap.",[
  CO("twoaddr","Two addresses, two jobs","Why a device needs both.","ccst.local-vs-remote",[
    ["ip","IP address","Says where the packet is finally going. It stays the same for the whole trip.","A sale to the payment company keeps the same destination IP all the way."],
    ["mac","MAC address","Says which device gets the frame on this one hop. It changes at every router.","Inside the café, the frame goes to the router's MAC; past the router, a new frame gets new MACs."]],
    [["Layer","3, Network","2, Data Link"],["Scope","End to end","One hop"],["Changes at routers?","No","Yes"]],
    pr("A packet crosses four routers on its way to a server.","Which address stays the same the whole way?",
      o("The destination IP address","IP is end to end."),x("The destination MAC address","MACs change at every hop."),x("Both","Only the IP stays."))),
  ST("arp","How ARP finds a MAC","The register wants to print to 192.168.10.40.","ccst.arp",[
    ["cache","Check the ARP cache","The register first checks its saved list of IP-to-MAC matches. On Windows, arp -a shows it.","No entry for 192.168.10.40 yet."],
    ["ask","Broadcast an ARP request","It asks everyone on the local network: 'Who has 192.168.10.40?'","Every device hears it."],
    ["answer","The owner replies","Only the printer answers, directly to the register (unicast), with its MAC address.","'192.168.10.40 is at 3C:52:82:1A:9F:07.'"],
    ["save","Save it and send","The register saves the answer in its cache and builds the frame.","The print job goes out; next time, no question needed."]],
    pr("How is an ARP request sent?","Pick one.",
      o("As a broadcast to everyone on the local network","The sender doesn't know who owns the address."),x("As a unicast to the router","It doesn't know the owner yet."),x("Through the internet","ARP stays local."))),
  CO("localremote","Local or remote destination","Whose MAC address goes in the frame?","ccst.local-vs-remote",[
    ["local","Same network","ARP for the destination's own MAC and send straight to it.","Register to printer, both in 192.168.10.0/24."],
    ["remote","Different network","ARP for the default gateway's MAC. The frame goes to the router, which takes it from there.","Register to the payment company's server across the internet."]],
    [["Destination IP","The real destination","The real destination"],["Destination MAC","The destination's","The default gateway's"],["ARP asks for","The destination","The gateway"]],
    pr("The register sends a sale to a server on another network.","Whose MAC goes in the frame?",
      o("The default gateway's","ARP never crosses a router."),x("The server's","The register can't ARP across the router."),x("The switch's","Switches don't have the frame addressed to them."))),
  DR("Quick drill: ARP","Pick the best answer.",[
    ["ARP finds…",o("The MAC for a known IPv4 address","IP to MAC."),x("The IP for a website name","That's DNS."),x("A free IP address","That's DHCP.")],
    ["How is an ARP reply sent?",o("As a unicast to the asker","Only the asker needs it."),x("As a broadcast","Only the request is broadcast."),x("To the DNS server","DNS isn't involved.")],
    ["Which command shows the ARP cache on Windows?",o("arp -a","Lists saved IP-to-MAC matches."),x("ipconfig /all","Shows adapter settings."),x("tracert","Shows router hops.")],
    ["Why keep an ARP cache?",o("To avoid asking for every frame","Saves broadcasts."),x("To store passwords","Not related."),x("To block broadcasts","It doesn't block anything.")]])
]);

lesson(47,"How routers pick a path","Copperline's three cafés and the roastery are separate networks. Routers connect them. Learn how a router decides where each packet goes.",[
  FA("job","What a router does","Switches move frames inside one network. Routers move packets between networks.","ccst.routing-table",[
    ["forward","Forwards by destination IP","A router reads each packet's destination IP address and sends it toward the right network.","A packet for the roastery's server leaves Café 1's router toward the roastery.",["Layer 3","Destination IP"]],
    ["table","Uses a routing table","Its list of known networks and which interface or next router leads to each.","Café 1's router knows 192.168.10.0/24 is local and everything else goes to the provider.",["Routing table"]],
    ["drop","Drops what it can't place","No matching route and no default route? The packet is dropped. Routers don't flood.","A packet for a mistyped network is thrown away.",["Drop, don't flood"]]],
    pr("A router gets a packet for a network not in its table, and it has no default route.","What happens?",
      o("It drops the packet","Routers drop what they can't route."),x("It floods it out every interface","That's what switches do with unknown frames."),x("It holds it until a route appears","Routers don't queue for missing routes."))),
  CO("sources","Where routes come from","Three ways a route gets into the table.","ccst.route-sources",[
    ["conn","Directly connected","The router has an interface on that network, so it knows it automatically.","Café 1's router has an interface in 192.168.10.0/24."],
    ["static","Static","An administrator typed the route in by hand.","The IT contractor adds a route to the roastery's network."],
    ["dynamic","Dynamic","Routers share what they know with each other using a routing protocol, such as OSPF.","When the warehouse opens, routers learn its network on their own."]],
    [["Added by","Configuring an interface","A person","A routing protocol"],["Updates itself?","Yes, with the interface","No","Yes"],["Good for","Local networks","Small, stable networks","Larger, changing networks"]],
    pr("An administrator types a route to the roastery into the router.","What kind of route is it?",
      o("Static","Entered by hand."),x("Dynamic","Dynamic routes are learned automatically."),x("Directly connected","It's not on the router's own interface."))),
  FA("default","The default route","The catch-all.","ccst.routing-table",[
    ["def","0.0.0.0/0","Matches anything not listed elsewhere: 'send everything else this way.' On a small business router, it points to the internet provider.","Café 1's router sends anything not local to the provider.",["Catch-all","Toward the ISP"]],
    ["why","Why it matters","Without it, a router could only reach networks it knows by name. The internet is far too big to list.","The router doesn't need to know every website's network.",["Small tables"]]],
    pr("On a café's router, where does the default route point?","Pick one.",
      o("Toward the internet provider","Everything not local goes out."),x("Toward the receipt printer","Printers aren't routers."),x("Toward the loopback address","Loopback never leaves the device."))),
  DR("Quick drill: routing","Hook: switches flood the unknown, routers drop it.",[
    ["A router forwards by…",o("Destination IP address","Layer 3."),x("Destination MAC address","That's a switch."),x("Source port","Ports are Layer 4.")],
    ["Which device lets two different IP networks talk?",o("A router","It moves packets between networks."),x("A hub","Hubs just repeat."),x("A longer cable","Cables don't route.")],
    ["Routes learned from other routers are…",o("Dynamic","Learned by a routing protocol."),x("Static","Static routes are typed in."),x("Directly connected","Those are on the router's own interfaces.")],
    ["A network on one of the router's own interfaces appears as…",o("Directly connected","Known automatically."),x("Dynamic","Not learned from others."),x("It doesn't appear","It does.")]])
]);
})();
