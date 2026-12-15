// CCST Networking Pocket Notes and recall cards, part 3 (levels 60-67).
// Our own words, organized by Cisco's public CCST Networking (100-150) exam topics.
(function(){
const REV="2026-12-11";
const TOPICS="https://learningcontent.cisco.com/documents/CCST+Networking+Objective+Domain_Cisco_Final_wCiscoLogo.pdf";
const O={
  "4.1":"Identify the status lights on a Cisco device when given instruction by an engineer",
  "5.1":"Demonstrate effective troubleshooting methodologies and help desk best practices",
  "5.2":"Perform a packet capture with Wireshark and save it to a file",
  "5.3":"Run basic diagnostic commands and interpret the results",
  "5.4":"Differentiate between different ways to access and collect data about network devices",
  "5.5":"Run basic show commands on a Cisco network device",
  "6.1":"Describe how firewalls operate to filter traffic",
  "6.2":"Describe foundational security concepts",
  "6.3":"Configure basic wireless security on a home router (WPAx)"
};
const D={60:"4 Infrastructure",61:"5 Diagnosing problems",62:"5 Diagnosing problems",63:"5 Diagnosing problems",64:"5 Diagnosing problems",65:"6 Security",66:"6 Security",67:"6 Security"};
const C=(id,day,obj,topic,title,lines,clue,cards)=>({
  id:"ccst."+id,cert:"ccst",day,dom:D[day],obj,objTitle:O[obj],topic,title,lines,clue,
  cards:cards.map((c,i)=>({id:"ccst."+id+".c"+(i+1),kind:c[0],q:c[1],a:c[2]})),
  src:[TOPICS],reviewed:REV,status:"drafted",v:1});
const concepts=[
/* 60 */
C("device-access",60,"5.4","Access","Getting into a Cisco device",[
  "Console port and cable: first setup, no IP address needed.",
  "SSH: encrypted remote management once the device has an IP.",
  "Telnet: same job in plain text. Avoid it.",
  "Prompts: > user EXEC, # privileged EXEC, (config)# configuration."
],"No IP yet? Console. Has an IP? SSH.",[
  ["term","What does the # prompt mean on a Cisco device?","Privileged EXEC mode, reached with enable."],
  ["use","How do you first connect to a brand-new switch with no IP?","Through the console port with a console cable."]]),
C("show-commands",60,"5.5","IOS","Show commands and saving",[
  "show ip interface brief: interfaces, IPs, up/down.",
  "show running-config: live config in RAM.",
  "show ip route: routing table. show mac address-table: switch MAC table.",
  "copy running-config startup-config saves to NVRAM."
],"Changes gone after reboot? Nobody saved to startup-config.",[
  ["term","Which command saves a Cisco device's configuration?","copy running-config startup-config."],
  ["use","Which command shows every interface's IP and status on one screen?","show ip interface brief."]]),
/* 61 */
C("icmp-output",61,"5.3","Diagnostics","Reading ping and tracert",[
  "Ping uses ICMP echo request and echo reply.",
  "Replies with times: the path works both ways.",
  "Request timed out: no reply. Could be a firewall.",
  "tracert: * * * means that hop didn't answer."
],"Website loads but ping times out: a firewall blocks ICMP.",[
  ["term","What does ICMP time exceeded mean?","A router dropped a packet because its TTL reached zero."],
  ["use","tracert answers through hop 4, then only asterisks. Where's the problem?","At or just past the router at hop 4."]]),
C("packet-capture",61,"5.2","Diagnostics","Packet captures",[
  "A protocol analyzer like Wireshark records real packets.",
  "It shows who asked, who answered and what was inside.",
  "Use it when command output isn't enough.",
  "Save the capture to a file to share with an engineer."
],"Need to see what's really on the wire? Capture it.",[
  ["term","What does a protocol analyzer do?","Captures and decodes the packets crossing a link."],
  ["use","Name a common free packet capture tool.","Wireshark."]]),
/* 62 */
C("link-lights",62,"4.1","Physical","Port lights",[
  "No light: no link. Check cable and power.",
  "Steady green: link up.",
  "Blinking green: traffic.",
  "Amber: usually a problem or a blocked port."
],"No light? Start with the cable.",[
  ["term","What does a blinking green port light usually mean?","The link is up and passing traffic."],
  ["use","A port shows no light after plugging in a PC. Check what first?","The cable and whether the PC is powered on."]]),
C("interface-status",62,"5.5","IOS","Interface status",[
  "up/up: working at Layers 1 and 2.",
  "down/down: no physical link.",
  "up/down: cable connected, Layer 2 problem.",
  "administratively down: shut off; fix with no shutdown."
],"administratively down is never a cable problem.",[
  ["term","What does administratively down mean?","Someone shut the interface off with the shutdown command."],
  ["use","An interface shows down/down. Most likely cause?","No physical link: unplugged or bad cable, or the other end is off."]]),
/* 63 */
C("method",63,"5.1","Troubleshooting","The troubleshooting steps",[
  "Identify the problem; theory of cause; test the theory.",
  "Plan the fix; implement it.",
  "Verify it works for the user.",
  "Document what happened and what fixed it."
],"Don't stop at 'it works'. Verify, then document.",[
  ["term","What are the last two troubleshooting steps?","Verify it works, then document."],
  ["use","What comes right after forming a theory of the cause?","Test the theory."]]),
C("ask-escalate",63,"5.1","Troubleshooting","Questions and escalation",[
  "Ask: what fails, who's affected, when, what changed?",
  "One person affected: their device. Everyone: shared gear.",
  "Change one thing at a time.",
  "Escalate with notes on what you tested and ruled out."
],"One user? Their device. Everyone? Shared equipment.",[
  ["term","Why change one thing at a time?","So you know which change fixed it."],
  ["use","The whole office lost internet at once. First question?","Did anything change, and is shared equipment or the provider down?"]]),
/* 64 */
C("address-problems",64,"5.3","Troubleshooting","Address problems",[
  "169.254.x.x: DHCP failed.",
  "IP conflict: two devices share an address.",
  "Wrong gateway: local works, nothing outside.",
  "Wrong mask: some local devices unreachable."
],"Local only? Gateway. 169.254? DHCP.",[
  ["term","What usually causes an IP address conflict?","A duplicate address, often a static one inside the DHCP pool."],
  ["use","A PC reaches the local printer but nothing outside. Check what?","The default gateway."]]),
C("name-wireless",64,"5.3","Troubleshooting","Name and Wi-Fi problems",[
  "By IP works, by name fails: DNS.",
  "ipconfig /flushdns clears stale DNS answers.",
  "Weak signal far away: move closer or use 2.4 GHz.",
  "Slow near microwaves: 2.4 GHz interference."
],"Name fails, IP works: DNS.",[
  ["term","Which command clears the DNS cache on Windows?","ipconfig /flushdns."],
  ["use","Wi-Fi slows whenever the microwave runs. Why?","Microwaves interfere with the 2.4 GHz band."]]),
/* 65 */
C("malware",65,"6.2","Threats","Malware types",[
  "Virus: spreads when an infected file is run.",
  "Worm: spreads across the network by itself.",
  "Trojan: pretends to be something useful.",
  "Ransomware: encrypts files, demands payment."
],"Spreads on its own: worm. Needs a click: virus.",[
  ["term","What is ransomware?","Malware that encrypts files and demands payment to unlock them."],
  ["use","Malware spreads across a network with no one running anything. What type?","A worm."]]),
C("attacks",65,"6.2","Threats","Attacks on people and networks",[
  "Phishing: a fake message that tricks people.",
  "Social engineering: tricking people, like tailgating.",
  "DoS/DDoS: flooding a target so real users can't get in.",
  "On-path: an attacker between two parties reads traffic."
],"Many machines flooding one target: DDoS.",[
  ["term","What is tailgating?","Following someone through a secured door without badging in."],
  ["use","An attacker on hotel Wi-Fi relays and reads a guest's traffic. What attack?","An on-path (man-in-the-middle) attack."]]),
/* 66 */
C("cia-aaa",66,"6.2","Concepts","CIA, AAA and MFA",[
  "CIA: confidentiality, integrity, availability.",
  "AAA: authentication, authorization, accounting.",
  "MFA: two kinds of proof: know, have, are.",
  "Least privilege: only the access the job needs."
],"Two passwords isn't MFA.",[
  ["term","What are the three parts of AAA?","Authentication (who), authorization (what you can do), accounting (what you did)."],
  ["use","Password plus a code from a phone app. What is it?","Multi-factor authentication."]]),
C("firewall-vpn",66,"6.1","Defenses","Firewalls, IDS, IPS and VPNs",[
  "Firewall: allows or blocks traffic by rules (addresses, ports).",
  "IDS: detects and alerts.",
  "IPS: detects and blocks.",
  "VPN: encrypted tunnel across an untrusted network."
],"IDS tells you. IPS stops it.",[
  ["term","What does a firewall use to filter traffic?","Rules based on things like IP addresses and port numbers."],
  ["use","Staff need secure access to the office from home. What do they use?","A VPN."]]),
/* 67 */
C("wifi-security",67,"6.3","Wireless","Wi-Fi security settings",[
  "Use WPA3, or WPA2 where needed.",
  "Personal: shared passphrase. Enterprise: own sign-in via 802.1X.",
  "Never WEP or open. Turn off WPS.",
  "Hiding the SSID isn't security."
],"Encryption secures Wi-Fi. Hiding the name doesn't.",[
  ["term","Why turn off WPS?","Its push-button and PIN setup is easy to break into."],
  ["use","Each employee should sign in to Wi-Fi with their own account. Which mode?","WPA2/WPA3-Enterprise with 802.1X."]]),
C("hardening",67,"6.2","Defenses","Hardening devices",[
  "Change default admin passwords first.",
  "Install updates and firmware patches.",
  "Turn off unused services and ports.",
  "Lock network closets; separate guest Wi-Fi."
],"Default password still set? Change it first.",[
  ["term","What does hardening a device mean?","Reducing its weak points: patches, passwords, fewer services."],
  ["use","Why keep the network closet locked?","Anyone with physical access can unplug, reset or tap into devices."]])
];
(window.CN_PACKS=window.CN_PACKS||[]).push({id:"ccst-3",cert:"ccst",label:"CCST Networking part 3",version:"4.3.0",reviewed:REV,objectives:O,concepts});
})();
