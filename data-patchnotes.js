// Patch notes. Newest entry FIRST — add new releases at the top of the array.
// window.PATCHNOTES = [ { v, date, title, tag, items:[] } ]
// tag: "feature" | "content" | "fix" | "balance"
window.PATCHNOTES = [

{ v:"4.6.2", date:"2026-12-18", title:"One exam at a time", tag:"change", items:[
  "The study plan picker now lists each exam on its own: SC-900, Security+ and CCST Networking. The combined SC-900 + Security+ plan is no longer offered.",
  "Already on the combined plan? Nothing changes for you, and switching exams never deletes your progress."
]},

{ v:"4.6.1", date:"2026-12-18", title:"No more Google Fonts", tag:"fix", items:[
  "The Subnet Lab and the class roster now use fonts served from this site instead of Google Fonts, so opening them no longer contacts Google.",
  "The Privacy page is updated to match."
]},

{ v:"4.6.0", date:"2026-12-18", title:"UI and UX pass", tag:"design", items:[
  "Your picked answer is obvious now: a solid stripe, a filled number and a \"Your answer\" tag.",
  "Mock exams show a progress bar with how many questions you've answered, how many are left and how many you've flagged.",
  "During a mock, Previous, Next and Submit stay pinned at the bottom of the screen, so they never scroll out of reach on long questions.",
  "The accessibility button keeps a visible label on phones (\"Display\") instead of a bare icon.",
  "Actions that wipe progress (prestige, restarting the campaign, replacing everything from an import) now need a press-and-hold, so one stray tap can't erase anything.",
  "A check mark draws itself on the right answer, and XP and mock scores count up. All of it switches off with Calm mode or your device's reduce-motion setting."
]},

{ v:"4.5.0", date:"2026-12-18", title:"A fresh batch of CCST scenarios", tag:"content", items:[
  "55 more exam-style CCST questions with new scenarios, across all six domains. That makes 110 in all.",
  "13 more on addressing: usable ranges, host counts, which address can't be assigned, same-subnet checks, and IPv6 formats.",
  "The CCST mock now has 24 of these harder questions out of 50, and it picks ones you haven't answered yet.",
  "New Privacy page (link in the footer): no accounts, no cookies, and your progress stays on your device.",
  "A proper \"page not found\" screen that sends you back to studying, and better link previews when you share the site."
]},

{ v:"4.4.1", date:"2026-12-17", title:"Scenario questions look like the rest", tag:"fix", items:[
  "Scenario questions now use the same numbered answer cards as every other multiple-choice question, so the mock looks the same from question to question.",
  "In quizzes they answer as soon as you tap, with no extra Submit step, and the 1-4 keys work on them too."
]},

{ v:"4.4.0", date:"2026-12-16", title:"Harder CCST questions", tag:"content", items:[
  "55 new exam-style CCST questions, harder than the level quizzes. Most are short scenarios where you have to work something out, like which subnet an address is in, before you can answer.",
  "Extra subnetting practice in Addressing: network and broadcast addresses, host counts, whether two devices share a subnet, and whether a gateway is valid.",
  "New question format: a scenario with one best answer. Yes/No and drop-down questions can now open with a scenario too.",
  "20 of the 50 questions in the CCST mock are now these harder ones, and the mock prefers ones you haven't seen.",
  "Find them under Exam-style in the Library, or in Think-mode level quizzes."
]},

{ v:"4.3.0", date:"2026-12-11", title:"CCST: troubleshooting and security", tag:"content", items:[
  "CCST Networking now covers all six exam domains, with 8 new levels (Levels 27-34) and an interactive lesson for each.",
  "Part 9 · Cisco devices and troubleshooting: IOS modes and show commands, reading ping and tracert output, port lights and interface status, a step-by-step troubleshooting method, and the tell-tale signs of common network problems.",
  "Part 10 · Security: threats and attacks, defenses (CIA, AAA, MFA, firewalls, IDS/IPS, VPNs), and securing Wi-Fi and devices.",
  "The CCST mock now draws from all six domains, spread evenly. Cisco doesn't publish domain weights, so the mock no longer claims to follow them.",
  "New Pocket Notes and recall cards for every new level."
]},

{ v:"4.2.0", date:"2026-12-02", title:"Deep-dive stats", tag:"feature", items:[
  "Progress has a new Deep dive for each exam. Pick SC-900, Security+ or CCST at the top and the page takes on that exam's look.",
  "Headline numbers: all-time accuracy, this week vs last week, how many questions you've mastered, delayed recall, your latest mock and total study time.",
  "By exam domain: accuracy, answers, how much of the domain you've seen, the weekly trend and a Drill button for each. Your weakest domain is flagged with the drill that helps most.",
  "Level heatmap: every level as a colored tile. Tap one to quiz just that level.",
  "Question mastery: every question sorted into solid, learning, shaky or not seen, with one-tap drills for the shaky and learning ones.",
  "Last 4 weeks: questions per day, colored by how many you got right.",
  "Speed vs accuracy and time of day: see whether rushing costs you points, and when you study best.",
  "Mock exams: every mock for that exam with its score, time and domain breakdown.",
  "CCST now shows up in the readiness tiles too."
]},

{ v:"4.1.0", date:"2026-12-02", title:"CCST lessons", tag:"content", items:[
  "CCST Networking got updated: every level now has an interactive lesson with tabs to explore, step-by-step walkthroughs, side-by-side comparisons, guided practice and a quick drill before the level quiz.",
  "Long IPv6 addresses wrap on phones instead of pushing the page sideways."
]},

{ v:"4.0.0", date:"2026-11-28", title:"Mock exam mega update", tag:"feature", items:[
  "Mock exams are open from day one. You no longer have to finish every level first. Mocks still never unlock levels; only the level quiz does.",
  "If you haven't finished the levels yet, the mock screen tells you how many you've done, so you know to expect some unstudied topics.",
  "Every mock now uses the questions you've seen least in earlier mocks, so back-to-back mocks get different questions. The mock screen shows how many you haven't had yet.",
  "Mocks taken in Instructor view don't count toward that, so your real mock history stays clean.",
  "The Security+ mock now opens with 3 performance-based questions, like the real exam. They're drawn from a new set of 12: firewall rule tables, placing systems in network zones, matching attacks to fixes, reading logs, ordering incident response and evidence collection, control types, Wi-Fi settings, PKI terms, ports, risk responses and data roles.",
  "Each PBQ scores a point per correct cell, and takes the place of a multiple-choice question from its own domain, so the mock is still 90 questions with the same domain weights. Your results review shows each missed PBQ with the right answers and why.",
  "Practice them on their own any time: Library, Security+, Hands-on, Exam PBQs. Check your answers cell by cell.",
  "New: a CCST Networking mock exam. 50 questions in 50 minutes (Cisco's exam time), mixed across the five CCST topics in roughly Cisco's weights, from modules 1 to 26. Open it from the Library under CCST Networking, Test day.",
  "New: Get the app. Steps for adding Rukeios Study to your iPhone, Android phone or computer, with your device's steps first. Chrome and Edge get a one-tap Install button. Find it on the Library card or the Get the app link in the footer. The card hides once you install or tap Not now.",
  "The questions, notes, flashcards and PBQs are now licensed CC BY 4.0. Anyone can reuse them in their own study tools, even paid ones, as long as they credit Rukeios Study. The app's code, the campaign and the artwork stay reserved. Details in LICENSE-CONTENT.md.",
  "Spot a mistake? Every question's Report a problem panel now has an Email it button that fills in the question ID and text for you. PBQs get a report link after you check them, and the Support window has a section for professionals reviewing the content.",
  "The levels now lead up to the mock. Once every level for an exam is done, the Study tab shows a Finish line card, and your first mock after that earns 250 bonus XP on top of the usual 100."
]},
{ v:"3.2.0", date:"2026-11-24", title:"Subnet Lab", tag:"feature", items:[
  "New page: the Subnet Lab. Type any IP address and slash (or a mask) and it shows the bits, the block the address falls in, and every step to the network, broadcast, usable range and host count.",
  "It teaches the magic-number method: find the octet, take the block size, count up by it. One small table covers /25 to /30.",
  "An endless subnet drill keeps your streak on this device. Show working sends any question to the calculator.",
  "It also has two 15-question scenario quizzes, one for Security+ and one for CCST Networking, with the why after every answer and a retry for the ones you missed.",
  "Open it from the Library (CCST Networking, Hands-on), from Optional extra practice on the CCST addressing levels, or from the footer.",
  "The Subnet Lab doesn't change your levels or XP."
]},
{ v:"3.1.0", date:"2026-11-13", title:"CCST modules 15 to 26", tag:"feature", items:[
  "12 new CCST Networking levels follow modules 15 to 26 of the Cisco NetAcad course, in Parts 5 to 8: TCP and UDP, application services, testing tools (ping, tracert, nslookup), network design, cloud and virtualization, binary and hex, switching and VLANs, the network layer, IPv4 address structure, ARP and IPv6 Neighbor Discovery, DNS and DHCP services, and the transport layer.",
  "That brings CCST to 26 levels, 208 level-quiz questions, 52 Pocket Notes and 104 flashcards.",
  "New Library topic for CCST: 5 Diagnosing problems, starting with the testing tools level.",
  "Like the first part, it's written in our own words from Cisco's public exam topics and hasn't been checked by a human expert yet.",
  "Still to come for CCST: modules 27 and up (Cisco IOS, ICMP, IPv6, troubleshooting and security), scenarios, a mock exam and acronyms."
]},

{ v:"3.0.1", date:"2026-11-12", title:"CCST wording", tag:"fix", items:[
  "CCST levels no longer talk about \"your class\". They are grouped as Parts 1 to 4 by course module, and the links point to the Cisco NetAcad course, so they read right whether you are in a class or studying on your own."
]},

{ v:"3.0.0", date:"2026-11-12", title:"CCST Networking and leaner lessons", tag:"feature", items:[
  "CCST Networking is here. The first 14 levels follow modules 1 to 14 of the Cisco NetAcad CCST Networking course, one level per module, in four parts. Each has a short review, terms, an exam trap and an 8-question level quiz: 112 questions, 28 Pocket Notes and 56 flashcards so far.",
  "To study it, open the Library, pick CCST Networking and choose Open the CCST level path. Your SC-900 and Security+ progress is kept, and picking Security+ in the Library gives you a one-tap way back.",
  "CCST content is written in our own words from Cisco's public exam topics. It is a first draft and has not been checked by a human expert yet.",
  "Every level is now three steps: Learn (the course links), Review (the lesson) and one Level quiz. Only the level quiz unlocks the next level, as before.",
  "Flashcards, Pocket Notes, scenarios and exam-style questions are no longer steps. They sit in a closed Optional extra practice fold under the quiz, and in the Library.",
  "The Study tab now shows your levels and nothing else. The row of nine tool tabs is gone; every tool is in the Library, and the Question Lab has a link at the bottom of it.",
  "Interactive lessons end on the Level quiz. The separate scenario check that came before it is now optional.",
  "Still to come for CCST: modules 15 and up, scenarios, a mock exam and acronyms."
]},

{ v:"2.7.1", date:"2026-11-12", title:"Header fix", tag:"fix", items:[
  "On medium-width screens, like a laptop window or a tablet, the level progress bar no longer sits on top of the app name. The top bar now uses two rows until there's room for one."
]},

{ v:"2.7.0", date:"2026-11-12", title:"Three looks and XP ranks", tag:"feature", items:[
  "Each exam has its own look now, and the whole app changes to it when you switch exams. SC-900 is Night Arcade (violet and teal, rounded), Security+ is Field Manual (olive and sand, stenciled capitals) and CCST is Signal (warm paper with an amber accent).",
  "Every look has a light and a dark version. Plan settings → Theme is now System, Light or Dark; System follows your phone or computer. If you used Ops, you're on Dark.",
  "A level always shows its own exam's look, so a Security+ level looks like Security+ even if the Library is on SC-900.",
  "XP and ranks are front and center in the Library: your rank, a progress bar to the next one, XP earned today and your study streak. The ladder runs 16 ranks from Recruit to Cyber All-Star, so a new rank comes every few study days.",
  "How you earn XP: 10 for each right answer in a quiz (more in Speed round and Written recall), 5 a flashcard (up to 150 a day), 2 for each right answer in a Port Lab round, 50 for clearing a level, 100 for finishing a mock exam, and a 10 XP bonus for your first study of the day.",
  "A small note pops up when you earn XP, and a bigger one when you rank up.",
  "XP is a reward only. It never unlocks a level; the level quiz still does that.",
  "CCST Networking can be picked in the Library to preview its look. Its notes, flashcards and quizzes arrive in 3.0.",
  "Installing the site as an app on your phone (from 2.6.0's notes) is live now, and it works offline after your first visit."
]},

{ v:"2.6.0", date:"2026-11-05", title:"The Library: study anything", tag:"feature", items:[
  "New Library tab, and the app now opens on it. Pick an exam, a topic and a tool, with no levels or steps in the way.",
  "The Home tab is gone. The Library is the front door now, and it shows your next level, due reviews, a paused quiz or sprint, and due flashcards at the top. Your levels are still in Study.",
  "Tools: flashcards, notes, acronyms, a quick quiz, a timed speed round, written recall, workplace scenarios, exam-style sets and a My misses round with only questions you've gotten wrong. Security+ also has Port Lab, Attack & Defense and the PBQs.",
  "Pick a topic to narrow any tool to one exam domain, like Security+ Architecture. Material from locked levels is open in the Library.",
  "A Library back button sits above any tool you open from it. The Study tab and its levels work exactly as before.",
  "On phones the main tabs move to a bar at the bottom of the screen, like an app.",
  "New users can pick \"Just study\" to go straight to the Library. Nothing in the Library unlocks levels; only the level quiz does. The mock exam still opens after its levels are done.",
  "The step circles in each level no longer show check marks. They were ticking off unreliably, so for now they just show the step number. Levels still show Done once you pass the level quiz.",
  "Install it like an app: on iPhone, open the site in Safari, tap Share, then Add to Home Screen. On Android, open it in Chrome, tap the menu, then Add to Home screen or Install app. It opens full screen with its own icon, and pages you've already visited work offline.",
  "CCST Networking shows in the Library as coming in 3.0."
]},

{ v:"2.5.0", date:"2026-11-04", title:"New look, Port Lab, Attack & Defense", tag:"feature", items:[
  "A new look across the whole site: Ops, a dark operations-console style with sharper panels, monospace labels and teal highlights. It's the new default. Light, Dark and System are still in Plan settings → Theme.",
  "New Port Lab tab under Study. Type the port for a real task, name the service on a port, pick the secure replacement for an old protocol, or browse a reference of 30 Security+ ports. Your best score in each mode is saved.",
  "New Attack & Defense tab with five sims: ARP poisoning, an evil twin hotspot, SQL injection, an amplified DDoS and phishing to ransomware. Watch each attack move across a network map, then replay it in Defense mode and pick the control that stops every step.",
  "Port Lab and the sims are practice only. They don't change your levels, and only the level quiz unlocks the next one. Like the rest of the Security+ track, they're an AI draft no human expert has reviewed."
]},

{ v:"2.4.1", date:"2026-11-04", title:"Security+ networking: maps and drills", tag:"content", items:[
  "Level 21 opens with a new click-through map: the network as an office building. Firewall, WAF, IDS vs IPS, load balancer, proxy, screened subnet, segmentation, jump server, 802.1X, VPN and SASE each get a familiar job, the exam version, clue words and a Watch out line.",
  "Level 14 opens with PKI as getting a driver's license: CSR, CA, root vs intermediate, chain of trust, self-signed, wildcard vs SAN, CRL, OCSP and stapling, pinning, key escrow and HSMs.",
  "New clue-word and pairs drills before Check yourself in Levels 14, 17, 21 and 23: 54 questions on look-alikes like IDS vs IPS, AH vs ESP, CRL vs OCSP, ARP vs DNS poisoning, CSRF vs SSRF and evil twin vs rogue AP.",
  "Level 31 gets a 12-question port drill and an 8-question firewall rule drill built like the PBQs: first match wins, shadowed rules, implicit deny and secure replacements.",
  "Three new study diagrams: ports and protocols grouped by job, how a certificate gets trusted, and where attacks hit along the path from Wi-Fi to the web app.",
  "Drills aren't scored or saved, and only the level quiz unlocks the next level. This is new Security+ material and, like the rest of the track, an AI draft no human expert has reviewed."
]},

{ v:"2.4.0", date:"2026-11-03", title:"Security+ content cleanup", tag:"content", items:[
  "Every Security+ level (13-32) has been through a full review, and all 156 issues it found are now fixed.",
  "Three factually wrong answers are corrected. The biggest: a screened subnet is the more exposed zone, not the safer one.",
  "84 questions could be answered by ruling out obviously off-topic options. Their wrong answers now come from the same topic, so you have to know the material to pick the right one. Yes/No sets also no longer always have two true statements and one false.",
  "Seven ambiguous questions are clarified. For example, an open cloud storage bucket is now taught as a misconfiguration, matching how CompTIA and Professor Messer classify it.",
  "Guided practice in the lessons no longer repeats the exact questions in Check yourself, so the scored check really tests what you learned.",
  "RTO and RPO now sit under objective 5.2 (risk management), where CompTIA lists them.",
  "New: already passed an exam? Plan settings now has an \"I passed it\" option for SC-900 and Security+. Pick the date you passed and every level of that exam is marked complete, so you're no longer held at its last levels. The levels stay open for practice. Marking an exam date as Passed offers the same thing.",
  "Undo removes only the levels this option marked. Levels you finished yourself stay complete.",
  "The Security+ content is still labelled as an AI draft that no human expert has reviewed. Your progress and history are untouched."
]},

{ v:"2.3.8", date:"2026-10-27", title:"Study diagrams", tag:"content", items:[
  "New: a set of one-page study diagrams at /study-diagrams/. Each one shows a topic as a flow you can redraw from memory, with every exam clue word on it.",
  "SC-900: the Entra ID sign-in flow (Levels 3–5), one web request through Azure's network defenses (Level 7), Sentinel and Defender XDR (Level 8), and two Purview pages (Levels 9 and 10).",
  "Security+: the seven incident response steps, with the NIST four-phase grouping and the \"what comes next?\" trap.",
  "The SC-900 facts match the lessons, which were checked against Microsoft Learn on 3 October 2026. No human expert has reviewed the diagrams. Nothing in the app itself changed, and your progress and history are untouched."
]},

{ v:"2.3.7", date:"2026-10-14", title:"Beta: new ways to learn Level 7", tag:"feature", items:[
  "Level 7 (Azure infrastructure security and Defender for Cloud) is where SC-900 turns into a list of look-alike products. This beta tries three new ways to make them stick. They're marked Beta in the lesson.",
  "Level 7 as an office building: a map that places each product where it would sit in a secured office building. DDoS Protection is crowd control at the entrance, Azure Firewall is the lobby security desk, the Web Application Firewall is mailroom screening, a network security group is a door's badge reader, Bastion is IT going through the front office to reach the server room, Key Vault is the locked key cabinet, and Defender for Cloud is the safety inspector, the inspection grade and the guards on the cameras. Each piece shows the Azure facts, the clue words the exam uses and where the comparison stops being true.",
  "Clue-word drill: 12 short situations, the way the exam asks. Pick the product, see why, then redo only the ones you missed.",
  "Pick the right one: 10 quick choices between the pairs people mix up most, such as network security group or Azure Firewall, posture management or workload protection, and secure score or compliance score.",
  "The drills are practice only, like guided practice: nothing is scored or saved. The original Level 7 sections, Check yourself and the level quiz haven't changed. If you were partway through the Level 7 lesson, it may open one section earlier than where you left off. Your progress and history are untouched."
]},

{ v:"2.3.6", date:"2026-10-10", title:"Shorter level quizzes", tag:"balance", items:[
  "Level quizzes now have at most 25 questions. Before this, a level quiz asked every question written for that level, so Levels 7 and 8 were 61 questions long.",
  "In Think mode, up to 5 of the 25 are exam-style (Yes/No, drop-down, choose two, matching).",
  "Each try draws a fresh set from the level's full pool, favouring questions you've missed or haven't seen yet, so retakes don't repeat the same 25.",
  "Passing works the same way as before, and every question is still in Practice if you want the full set. Review levels and exam-day levels keep their own sizes. Your progress and history are untouched."
]},

{ v:"2.3.5", date:"2026-10-09", title:"Pick your read-aloud voice", tag:"feature", items:[
  "New in Accessibility, under Read aloud: Voice. Choose any voice installed on your device, and tap Try it to hear a sample first.",
  "Automatic now picks the most natural-sounding English voice your device has, instead of whatever the browser defaults to. Voices named Natural, Neural, Online or Enhanced are listed first.",
  "Voices come from your device, so the list is different on a phone, a laptop and each browser. If you restore a backup on a device that doesn't have the voice you picked, Read aloud uses Automatic until you choose again.",
  "Speech still runs on your device. Nothing you read is sent anywhere. Your progress and history are untouched."
]},

{ v:"2.3.4", date:"2026-10-08", title:"Instructor view", tag:"feature", items:[
  "New in Plan settings: Instructor view. It opens every level, mock exam and boss without earning them, for a teacher reviewing the material or a class demo.",
  "Nothing done in Instructor view is kept. Turning it off puts your progress, history, XP and Review back exactly as they were when you turned it on.",
  "A banner on every page shows when it's on. Backups, device transfers, imports and summaries are paused until you turn it off, so they always carry your real progress.",
  "It's available in self-paced mode and stays on this device only.",
  "Fixed: on many phones the Plan settings panel ran off the left edge of the screen, hiding the labels and some buttons. It now stays on screen at every width."
]},

{ v:"2.3.3", date:"2026-10-07", title:"Mock exams under exam conditions", tag:"feature", items:[
  "New setting on the Mock exam page: Exam conditions. With it on, a mock ends the way a real exam does. You get your score, the breakdown by domain and the levels where you lost the most points. No answers or explanations are shown.",
  "In that mode nothing else in the app shows which questions you missed: they aren't added to Review, Most missed or your question history.",
  "The full detail goes into a results file instead: every question, your answer, the correct answer and the explanation. That part of the file is encoded, so it can't be read at a glance. Download or share it from the result screen and go through it later, alone or with a tutor. Your most recent file stays available on the Mock exam page.",
  "The setting is off by default, so mocks work as before until you turn it on. Your progress and history are untouched."
]},

{ v:"2.3.2", date:"2026-10-03", title:"SC-900 Levels 7-12 are now interactive", tag:"content", items:[
  "Every SC-900 level now has an interactive lesson. Levels 7-10 cover Azure network security and Defender for Cloud, Microsoft Sentinel and Defender XDR, and Microsoft Purview (trust, compliance, data protection, retention, insider risk, eDiscovery and audit). Each follows one fictional organization, with guided practice in every section and a scored Check yourself at the end.",
  "Level 11 is a guided review of ten short cases, each linked back to the lesson section and Pocket Note it tests, followed by an independent check across every level. Level 12 is an exam day plan, a clue-word-to-product guide and a final warm-up.",
  "Ten new check scenarios for Levels 7-10, so Check yourself isn't asking what the guided practice just showed you.",
  "Level 9 correction: Microsoft Learn now describes its privacy principles as four areas (data control, data location, data security, data defense). The app taught an earlier list of six. Two questions, the Pocket Note and the lesson now teach the four, and mention the six so an older practice question doesn't catch you out.",
  "Level 12 correction: the exam gives you 45 minutes to answer, inside a 65-minute appointment.",
  "All of this was checked against Microsoft Learn twice by an automated review: once on the draft, and again on the final text after fixes. The lessons follow the SC-900 skills outline dated October 21, 2026. No human expert has reviewed it. If something looks wrong, tell us. Your progress, notes and history are untouched, and the classic lesson view is still one tap away."
]},

{ v:"2.3.1", date:"2026-10-02", title:"Security+ now has the full level path", tag:"content", items:[
  "Every Security+ lesson level (13-31) now has what SC-900 has: an interactive lesson, Pocket Notes with recall flashcards, Don't Mix These Up comparisons, Real-World scenarios, a Check yourself step and exam-style questions. That's 94 notes (188 flashcards), 12 new comparisons, 166 scenarios and 73 exam-style questions.",
  "The review levels (19, 27, 32) have a guided review and an independent check that draws on the levels they cover. Level 31's PBQ drills cover ports, log reading and firewall rule order, with matching and drop-down questions.",
  "Each Security+ level lists the exact Professor Messer SY0-701 videos for its objectives, in order, plus the CompTIA objective numbers. Every video link opened on October 2.",
  "Three comparison cards that were waiting for Security+ notes are now live: threat vs vulnerability vs risk, IDS vs IPS, and RTO vs RPO.",
  "This content was drafted with AI help. An independent automated review then read every item: no answer key was wrong, three factual errors and seven ambiguous questions were fixed, and each lesson and note now says plainly that it is a draft. Some questions can still be answered by ruling out off-topic options, and no human expert has reviewed it. If something looks wrong, tell us. Your progress and history are untouched."
]},

{ v:"2.3.0", date:"2026-10-02", title:"Exam-style questions and a fuller path for each level", tag:"feature", items:[
  "New question formats that match what Microsoft exams use alongside multiple choice: Yes/No statement sets, drop-down sentences, choose two, and matching. There are 62 for SC-900, spread across every lesson level.",
  "Each correct selection is worth one point, so a three-statement question can earn one, two or three. After you submit, every part is marked and explained.",
  "Where they appear: in Think-mode level quizzes, in review, in a new Exam-style choice in Practice, and as their own step in each level. Blitz and Written quizzes stay multiple choice.",
  "The SC-900 mock exam is closer to the real thing: 45 minutes (Microsoft's exam time), 50 questions weighted by the published skills outline, and 20 of them in the exam-style formats. Your extra-time setting still applies.",
  "Each level's path now has up to seven numbered steps: Lesson, Microsoft Learn, Pocket Notes, Flashcards, Check yourself, Exam-style, Level quiz. Home's main button always names your next step. Only the level quiz unlocks the next level, as before.",
  "Course material is up front: every SC-900 level links straight to its matching Microsoft Learn modules, on Home and at the top of the lesson. Security+ levels link to the Professor Messer videos.",
  "All 62 questions were checked against Microsoft Learn on October 2 by an independent automated review, which also removed answer giveaways. They are original questions, not Microsoft's, and haven't had a human expert review."
]},

{ v:"2.2.5", date:"2026-10-01", title:"Move your progress to another device", tag:"feature", items:[
  "New: Move to another device, in Progress and in Plan settings. Your computer shows a short loop of codes, and your phone scans them with its camera. Everything comes across: levels, XP, bosses, your campaign run, quiz history, notes and settings.",
  "No account and no upload. The codes are made and read on your own devices. Only show them to your own phone, since they contain your study history.",
  "The first code opens the site on your phone straight to Receive. New on a phone? The first screen also has \"Move your progress here\".",
  "Codes change slower than three times a second (slower still with Calm mode or reduce motion), and you can pause and step through them one at a time.",
  "It works both ways: a phone can show the codes and a computer with a webcam can scan them. The steps on screen change to match which device you're on.",
  "Prefer a file? Share backup file sends it with AirDrop, Messages, email or a drive, and the phone opens it from Receive.",
  "Moving replaces what's on the receiving device, after showing you what's coming. A safety copy is kept, so you can undo it from Progress."
]},

{ v:"2.2.4", date:"2026-10-01", title:"Accessibility and focus", tag:"feature", items:[
  "New Accessibility button at the top of every page. Settings apply right away, save on this device, and are included in your backup.",
  "Time limits: Standard, 1.5×, 2× or No timer. This covers Blitz (including Blitz level quizzes from Prestige 1), timed acronym drills and the mock exam. With No timer, nothing runs out and the mock exam shows time used instead.",
  "Focus mode hides the level list, rewards, streaks and extras while you study. Home shows just your next step, with everything else folded under \"More on Home\".",
  "Calm mode turns off animations, effects and celebrations on any device, the same way your device's reduce-motion setting does.",
  "Reading: three text sizes, roomier line spacing, and an optional easy-to-read font (Atkinson Hyperlegible). The smallest text in the app is now larger.",
  "Read aloud adds a button to lessons, guided practice, cases and quiz questions. It uses your device's built-in voice, so nothing is sent anywhere. Reading stops when you move on.",
  "Start here: each level now shows its steps, Learn → Check yourself → Level quiz, with where you are highlighted. Tap a step to jump to it. Only the level quiz unlocks the next level, as before.",
  "Home picks up where you left off in an interactive lesson, naming the next section."
]},

{ v:"2.2.3", date:"2026-10-01", title:"Interactive lessons for Levels 2 to 6", tag:"feature", items:[
  "Levels 2 to 6 now use the interactive lesson layout from the Security basics pilot: short sections you can explore, guided practice beside each one, the matching Pocket Note, and an independent check at the end.",
  "Level 2 compares encryption, hashing and encoding side by side, and separates authentication, authorization and auditing with workplace examples.",
  "Level 3 explores identities at a fictional clinic on a simple map: members, guests, groups, devices and workload identities, with hybrid and external identities explained.",
  "Level 4 compares sign-in methods by factor type and phishing resistance, walks through a self-service password reset, and shows why more steps don't mean more factors.",
  "Level 5 evaluates sample access requests against a stated policy (a simplified exercise, not the full Entra policy engine) and separates roles from Conditional Access, risk and governance.",
  "Level 6 is a review checkpoint: six guided cases with links back to the right lesson and note, then an independent check drawn from Levels 1 to 5.",
  "11 new scored scenarios fill gaps so each check covers the lesson's main objectives without repeating questions. Guided practice still never counts toward your score, and unlocking still needs just the one level quiz.",
  "Content was checked against Microsoft Learn by an independent automated review. It hasn't had a human expert review yet."
]},


{ v:"2.2.2", date:"2026-10-01", title:"Interactive lesson pilot: Security basics", tag:"feature", items:[
  "Level 1, Security basics, is now an interactive lesson in five steps: the CIA triad, shared responsibility, defense in depth, Zero Trust, and a final check.",
  "Each step lets you pick what to look at (Confidentiality, Integrity or Availability; on-premises, IaaS, PaaS or SaaS; a defense layer; a Zero Trust principle) and shows a short explanation and a workplace example. Arrow keys move between the options.",
  "Guided practice sits beside each step: a workplace situation with feedback on every answer. Because the lesson is on screen, these answers are practice only. They aren't saved as scores and don't count toward readiness or unlocking the next level.",
  "The final step is an independent check: the lesson is hidden and you answer different scenarios, which count as normal scored practice.",
  "Each step has its Pocket Note with a Save button. Saved notes go to your Field Guide as before. Your place in the lesson is remembered.",
  "One quiz completes a level now, instead of three. Its mode depends on your prestige: Think on your first run, Blitz from Prestige 1, and Written from Prestige 4 (review levels are still Written from the Shadow IT tier). If you already finished the right quiz for your current level, it counts and the level is marked complete. Think, Blitz and Written all stay available in Practice.",
  "Prefer the old layout? Use \"Switch to the classic lesson view\" at the bottom of the lesson. Other lessons keep the current layout while this pilot is reviewed."
]},


{ v:"2.2.1", date:"2026-10-01", title:"Tighter Arena, lesson visuals", tag:"fix", items:[
  "The rename notice is now a small dismissible line on Home only, instead of a wide strip on every screen.",
  "Arena: the challenge button sits right under the boss's name and status, so it's visible without scrolling on a typical laptop screen. The artwork is still large, just shorter.",
  "Boss panels now take on the exact background color of each boss's artwork, so the image and the text read as one piece with no visible seam.",
  "Lessons get a few visuals where they help: a CIA triad diagram, a shared-responsibility table across on-premises, IaaS, PaaS and SaaS, the defense-in-depth layers, real hashing examples (expandable), the three MFA factor types, and the Conditional Access signals-to-decision flow."
]},


{ v:"2.2.0", date:"2026-10-01", title:"Rukeios Study: a cleaner, calmer look", tag:"feature", items:[
  "New name and logo: CertificationNation is now Rukeios Study, your certification field guide. Your progress, notes, campaign decisions, rewards and backups all carry over, and older backup files still import.",
  "One progress display in the header: your level in the plan. Rank, XP and your run moved to the Arena and Progress, where they're explained.",
  "Home leads with the one thing to do next, shows what the lesson covers, and previews your next boss with its artwork. Review and the five-minute sprint sit beside it in a compact list, and empty sections no longer take up space.",
  "The Arena opens on your next encounter: large artwork, what it tests, whether it's available, locked or defeated (shown with an icon and words, not just color), and a clear Challenge button. Pick any boss below to bring it forward. Rank, missions, achievements and seals are underneath.",
  "The Campaign tab now introduces Night Shift at Leon River Water properly: the story setup, where you are (or where you'll start), one Start or Resume button, and what carries over between modes.",
  "Lessons: the 33 level boxes are replaced by a level list grouped by exam domain, with your current level open and the rest one tap away. Lessons read better: shorter lines, clearer section headings, a cleaner terms list, a stronger exam-trap callout, and quick links to that level's Pocket Notes and flashcards.",
  "Study tools are grouped into Learn, Practice and Build.",
  "A new look throughout: paper-toned light theme, matching dark theme, new type, and fonts served with the app instead of from Google."
]},


{ v:"2.1.0", date:"2026-10-01", title:"CertificationNation 2.1: study your way", tag:"feature", items:[
  "ExamHelp is now CertificationNation. Nothing about your progress changed: levels, scores, campaign decisions, rewards and backups all carry over, and old ExamHelp backup files still import.",
  "New in Study: Notes & cards. Pocket Notes are short, copyable study cards for every SC-900 lesson (61 concepts), each with an exam clue and links to its Microsoft Learn sources. Copy a note, save it, or practice it.",
  "Flashcards built from the same notes: see the prompt, recall it, press Space to reveal, then rate yourself Again, Almost or Got it. Choose 5, 10 or an open-ended session. Your ratings decide when a card comes back; they're kept apart from quiz scores and never change your accuracy.",
  "Don't Mix These Up: 19 side-by-side comparisons of concepts people confuse, such as authentication vs authorization, hashing vs encryption, and Defender for Identity vs Entra ID Protection. Each has the difference, an exam clue, a small workplace example and why the other option doesn't fit.",
  "Real-World Practice: 78 SC-900 workplace scenarios, three for each concept group: identify what's happening, choose the next step, or pick what fits the constraints. Every answer explains why the other options don't fit and gives a copyable takeaway. Find them under Practice → Real-World, or finish any deck with one.",
  "My Field Guide collects everything you save. Search it, add your own notes (kept separate from the study content), copy one item or a selection, or print a clean copy.",
  "5-Minute Sprint: three notes, three recall cards and one scenario, with a short summary at the end. No countdown; stop and pick up later.",
  "Deck stamps and cosmetic titles for studying, plus a milestone the first time you remember a card on a later day. None of them add XP. The Night Shift achievement is retired: the app shouldn't reward staying up late. If you earned it, it stays on your profile.",
  "Security+ notes, flashcards and scenarios are next, in batches. This release covers SC-900 fully; the coverage report in the repo shows exactly what exists.",
  "Content was drafted with AI help and checked against Microsoft Learn by an independent automated review. It hasn't had a human expert review yet, so use Report a problem if something looks wrong.",
  "Full backups now include your saved items, flashcard progress, stamps, titles and any unfinished sprint or flashcard session."
]},


{ v:"2.0.1", date:"2026-09-30", title:"Honest results and a cleaner Home", tag:"fix", items:[
  "Ending a quiz early now says so up front: \"Session ended early: 1 of 5 answered.\" Unfinished sessions no longer get 80%-target praise, a Clean Sweep badge, or credit toward finishing a level's modes. A button lets you answer the questions you skipped.",
  "No more repeated questions. If a set has fewer unique questions than you asked for, the session is shorter and tells you why, with a separate retry round if you want another pass.",
  "Boss fights in small domains use the questions available instead of repeating them. You still need to finish at 80% or better with 3 mistakes or fewer.",
  "Home's headline is shorter: \"Continue: Security basics\", with the level's topics underneath in smaller text."
]},


{ v:"2.0.0", date:"2026-09-30", title:"ExamHelp 2.0: know what to do next, and remember it", tag:"feature", items:[
  "New Home screen. It tells you the one thing to do next and why: finish a quiz you left, review what's due, or continue your plan. The domain map shows how much of each area you've covered.",
  "Five places instead of eight tabs: Home, Study, Campaign, Arena and Progress. Lessons, Practice, Acronyms, PBQs, Mock exam and Question Lab all live under Study.",
  "Review that sticks. Every question you answer gets a schedule: get it right and it comes back in 1, 3, 7, then 14 days; miss it and it's back tomorrow. Answering it again the same day doesn't count twice. Review sessions show why each question was picked.",
  "Practice now actually favors your weak spots. Before, the picker ranked your weak questions and then shuffled the ranking away.",
  "Practice any domain, even ones your plan hasn't reached yet. Level unlocks still decide your progress and mock exams.",
  "Progress shows four honest numbers instead of one readiness score: coverage, recent accuracy, delayed recall and mock results, each with how many answers it's based on.",
  "Full backups. Download everything (levels, XP, bosses, your campaign run, every quiz) and restore it on another device. A damaged file changes nothing, and you can undo an import. The instructor summary still works with the roster.",
  "Leaving a quiz halfway now pauses it. Home offers to pick up where you stopped.",
  "Campaign: answer choices stay in place after you pick, the debrief shows what you chose next to the recommended call, endings only describe things you actually did, and a new facility map lights up zones as you finish missions. The old per-level missions in self-paced were retired; there is one campaign now.",
  "Bosses: 3 mistakes allowed, the fourth ends the fight, so 12 of 15 wins, matching the 80% on screen. Boss cards are now dossiers (what each tests, how to unlock it, your best score) and you earn a seal for each domain.",
  "Choose Light, Dark or System under Plan settings.",
  "Spot a bad question? 'Report a problem with this question' builds a report you can copy or open as a GitHub issue. Your answer is only included if you tick the box.",
  "The program picker shows real counts: SC-900 is 9 lessons + 3 checkpoints, Security+ is 17 lessons + 4 checkpoints.",
  "If your browser refuses to save, ExamHelp now tells you instead of failing silently."
]},

{ v:"1.9.3", date:"2026-09-29", title:"Acronym drill: one direction only", tag:"balance", items:[
  "Reverse mode is gone from the acronym drill. Picking the acronym from its full name was too easy, since you could just match the first letters.",
  "Every acronym question now shows the acronym and asks what it stands for, with look-alike wrong answers that share its initials."
]},

{ v:"1.9.2", date:"2026-09-29", title:"Take your time on acronyms", tag:"fix", items:[
  "The acronym drill no longer jumps to the next question on its own. After you answer, it shows the acronym and its full name and waits for you, so you can write it down. Press Next (or Enter) when you're ready.",
  "Only Blitz moves on automatically now, whether you picked it yourself or you're on a timed campaign quiz. Every other quiz waits for you."
]},

{ v:"1.9.1", date:"2026-09-29", title:"Campaign quizzes get a clock", tag:"balance", items:[
  "From the Shadow IT prestige tier up, campaign level quizzes are timed: 20 seconds per question, explanations at the end.",
  "A question that runs out of time counts as wrong. You still need 80% on the full quiz to move on, and you can retake it as often as you like."
]},

{ v:"1.9.0", date:"2026-09-29", title:"A cleaner ExamHelp, and campaign mode gets its own page", tag:"feature", items:[
  "New look up top: a slim ExamHelp bar and one status line with your level, progress and rank. Program, study mode, exam dates and start date now live under Plan settings.",
  "The level count matches your program: SC-900 shows 12 levels, Security+ shows 21, Both shows 33.",
  "Tabs stay pinned while you scroll, read in plain case, and swipe cleanly on phones. Locked levels on the plan are shown quietly instead of in red.",
  "Campaign mode is now its own page. No tabs, no detours: brief, intel, quiz, decisions, debrief, bosses, all in one place, always in the server hall. Leave any time with the button at the bottom.",
  "Campaign quizzes only pass if you answer every question. Ending a quiz early no longer counts.",
  "The Support link now goes to ExamHelp's real Ko-fi page. ExamHelp is still free, and if you're a student, please don't."
]},

{ v:"1.8.0", date:"2026-09-29", title:"Campaign mode", tag:"feature", items:[
  "New: choose how you study. Self-paced is everything you had before. Campaign walks you through the levels one at a time as a story.",
  "Each campaign level goes: mission brief, the lesson notes as intel, a quiz you pass at 80% (retake it as often as you need), then the mission's decisions and a debrief.",
  "Mission decisions are final for the run. A few of them quietly decide which of nine endings you reach. You get a clear warning before you start.",
  "A boss guards the end of every exam domain, and the final boss waits at the end.",
  "Both modes share your levels, quiz history and boss wins, so you can switch any time from the top of the page without losing anything. Starting a new campaign run never touches your stats."
]},

{ v:"1.7.5", date:"2026-09-29", title:"Harder acronyms, livelier answers", tag:"balance", items:[
  "The acronym drill no longer gives the answer away. Before, only the right option's first letters spelled the acronym. Now every option does: the wrong ones are near-misses like 'Security Assertion Management Language' for SAML.",
  "Going the other way ('Which acronym stands for…?'), the wrong answers are look-alikes such as SSO, SSL and SSH, not random picks.",
  "Right answers now pop, wrong answers shake, and tabs slide up when you switch. It all still switches off if your device is set to reduce motion."
]},

{ v:"1.7.4", date:"2026-09-29", title:"Small fixes", tag:"fix", items:[
  "The version button next to Patch notes no longer shows the word 'null' after you've read the latest notes.",
  "After an update, your browser now picks up the new version right away instead of showing the old one for a few minutes."
]},

{ v:"1.7.3", date:"2026-09-29", title:"A little motion", tag:"feature", items:[
  "Right answers glow green and wrong ones flash, so you feel the result before you read it.",
  "Tabs slide in, buttons ripple where you tap, and mock exams pulse when the clock starts.",
  "Beat a boss or pass a mock exam at 80% or better and your results get a gold victory glow.",
  "Everything stays quick and subtle. If your phone or computer is set to reduce motion, all of it switches off."
]},

{ v:"1.7.2", date:"2026-09-29", title:"Still free, no longer open source", tag:"fix", items:[
  "ExamHelp is still completely free to use, for your own studying or in a class. That isn't changing.",
  "The code and question bank are no longer open source. You can still see the code on GitHub and report problems there, but please don't copy or republish it. Details are in the LICENSE file."
]},

{ v:"1.7.1", date:"2026-09-29", title:"Dark mode gets a server hall", tag:"feature", items:[
  "In dark mode, the app now sits in a dark server hall. The Game tab, where the bosses live, switches to the arena.",
  "Light mode looks exactly the same as before.",
  "Phones load a smaller version of each background, so it won't eat your data."
]},

{ v:"1.7.0", date:"2026-09-29", title:"64 network questions, 57 fixes, and a fairer firewall builder", tag:"content", items:[
  "64 new Security+ questions on network attacks and tools: DNS poisoning and tunneling, MAC flooding, VLAN hopping, rogue DHCP, BGP hijacking, microsegmentation, common ports, and command-line tools. These were topics the bank didn't cover at all before.",
  "57 existing questions rewritten. In most of them the right answer was noticeably longer than the wrong ones, so you could spot it without knowing it. Not anymore.",
  "Removed about 130 questions that showed up twice under different levels, so a quiz won't hand you the same question twice.",
  "SC-900: Security Copilot is out (it's no longer on the exam objectives), replaced with Defender Vulnerability Management, threat intelligence, and advanced hunting. The Azure Firewall lesson now explains what actually separates it from an NSG: both track connection state, so 'stateful' was never the difference.",
  "Firewall builder now grades by running test packets through your rules instead of checking them against one answer key. Any order that blocks the bad traffic and lets the good traffic through is correct, and you see which rule caught each packet.",
  "The level 2 Prestige tier is now 'Shadow IT', another threat actor from the SY0-701 list. 'Rogue Insider' was still too close to the Insider Threat boss.",
  "Your progress and unlocks carry over, and nothing was renumbered. Answers you gave on the removed repeat questions no longer count in Stats, but the same questions are still in the bank under their other level."
]},

{ v:"1.6.0", date:"2026-09-28", title:"Days are now levels", tag:"feature", items:[
  "Every 'Day X' label — Plan tab, lesson header, quiz scope, campaign mission, most-missed list — now reads 'Level X'. Same content, same order, same pacing math, just a different name for the unit.",
  "Nothing was renumbered: your saved progress, attempt history, and unlock order are exactly what they were before this update."
]},

{ v:"1.5.0", date:"2026-09-29", title:"Pick your program: SC-900, Security+, or Both", tag:"feature", items:[
  "First launch now asks which exam you're studying for. SC-900 only, Security+ only, or Both — pick Both if you're doing what I'm doing.",
  "Whatever you pick, the Plan tab shows a clean day count for just that program (SC-900 runs 1-12, Security+ runs 1-21) — nothing under the hood was renumbered, so your existing attempt history still lines up.",
  "The final boss, Ransomware King, stays reachable in every program: clear the four SC-900 bosses, the five Security+ bosses, or all nine on Both.",
  "Switch programs anytime from the header. Switching only hides the other program's content — none of your progress is deleted, and it's all back the moment you switch again.",
  "Stats export/import now remembers your program choice (older files without one are treated as Both).",
  "roster.html: a student's domains outside their chosen program now show as n/a instead of looking like a missed gap, plus a Program column and filter."
]},

{ v:"1.4.0", date:"2026-09-28", title:"Save your stats, class rosters, and a free-forever notice", tag:"feature", items:[
  "Stats tab: export your progress to a file, copy a plain-text summary for email, and import a file back in — merge or replace, your call.",
  "New roster.html for instructors: drop a stack of students' exported files on it and get a class table, including which domains a student has never once attempted. Nothing uploads anywhere.",
  "40 more SC-900 questions rebalancing Security solutions coverage toward its real 35-40% exam weight.",
  "Support link next to patch notes: ExamHelp is free, no account, no ads, and it's staying that way. It's just a quiet way to chip in if it helped and you're able to.",
  "Renamed the Prestige tier that used to share a name with the Insider Threat boss — it's now 'Rogue Insider' so the two don't get mixed up in your run history."
]},

{ v:"1.3.0", date:"2026-09-27", title:"Patch notes, mock exams, acronym drill", tag:"feature", items:[
  "Quiet version number in the header — click it to see what changed.",
  "Full-length timed mock exams for SC-900 (50 questions, 65 minutes) and Security+ (90 questions, 90 minutes), built to real domain weighting.",
  "Mock exams give a readiness verdict and a raw percentage only — no invented scaled score.",
  "Acronym drill: 209 acronyms, built fresh every run so the same four options never repeat.",
  "557 more questions pulled in from the extended question banks."
]},

{ v:"1.2.0", date:"2026-09-26", title:"Prestige and exam-date camp mode", tag:"balance", items:[
  "Prestige now carries real tiers — Script Kiddie through Nation-State, then APT-5 and up — and the run actually gets harder each time instead of just resetting.",
  "Lifetime stats and custom questions now survive a prestige; only the current run resets.",
  "Exam dates are optional now. Turn on 'I have an exam booked' to get countdown cards back; leave it off and the app runs as a plain 33-day camp."
]},

{ v:"1.1.0", date:"2026-09-27", title:"Boss encounter animation", tag:"feature", items:[
  "Domain bosses now get a full intro: curtain, reveal, name slam, taunt, then the fight.",
  "In-fight flinch, rage, and damage-number effects, plus a life-pip HUD that breaks as you take hits.",
  "Skip the intro anytime with a click or Escape. Reduced-motion is fully respected."
]},

{ v:"1.0.0", date:"2026-09-26", title:"Boss artwork and packet tracer", tag:"content", items:[
  "Real artwork, names, and taunts for all nine domain bosses plus the Ransomware King.",
  "New Packet Tracer PBQ alongside Firewall Builder, Port Match, and Log Hunt.",
  "PBQs switched from drag-and-drop to tap-to-place so they work properly on touch screens.",
  "Added a Prestige button for once all 33 days are complete."
]},

{ v:"0.9.0", date:"2026-09-25", title:"Scenario campaign", tag:"feature", items:[
  "33 missions at a fictional Texas water utility, one per study day, covering every domain in both exams.",
  "Feedback after each decision and a debrief at the end of each mission.",
  "A day only unlocks the next day's campaign mission after that day's campaign is completed — no skipping ahead."
]},

{ v:"0.8.0", date:"2026-09-25", title:"Question Lab", tag:"feature", items:[
  "Generate fresh questions on your weakest domain, review them, and keep the good ones.",
  "Approved questions join that day's pool for good and flow into weak spots and stats."
]},

{ v:"0.7.0", date:"2026-09-24", title:"Game layer", tag:"feature", items:[
  "Rank ladder from Recruit to Cyber All-Star, XP for every correct answer with bonuses in Blitz and Written.",
  "Daily missions and achievements like Clean Sweep, Night Shift, and Crypto Sniper.",
  "A day now unlocks the next day only once all three quiz modes are completed — the old 'Complete day' button is gone."
]},

{ v:"0.6.0", date:"2026-09-24", title:"PBQ simulators", tag:"feature", items:[
  "Firewall Builder: order the rules, then watch test packets get allowed or blocked.",
  "Port Match: drag protocols onto port numbers against the clock.",
  "Log Hunt: click the log lines that show an attack and name the attack type."
]},

{ v:"0.5.0", date:"2026-09-24", title:"Stats and coaching", tag:"feature", items:[
  "Score trend, accuracy by domain against an 80% target, and a most-missed list with one-click reruns.",
  "Blitz vs Think vs Written comparison to separate slow recall from real gaps."
]},

{ v:"0.1.0", date:"2026-09-24", title:"First build", tag:"feature", items:[
  "33-day plan covering SC-900 and CompTIA Security+ SY0-701.",
  "Plain-English lesson, key terms, and one exam trap per day.",
  "Questions across three modes: Blitz, Think, and Written.",
  "Question order and answer positions reshuffle every run; missed and unseen questions come up more often."
]}

];
