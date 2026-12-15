# Scene Generation Prompts — Course 01: Bettercap Fundamentals

**Note:** All prompts are designed for a text-to-video AI generator. Each prompt describes one visual scene. Prompts assume the instructor (Alex Morrison) is on-camera for intro/recap/quiz segments, and screen recording for demo segments.

---

## Scene 1 — Title Card and Instructor Introduction
**Time:** 0:00–0:10
**Camera:** Instructor on camera, neutral light-gray background.
**Prompt:** "Alex Morrison, professional cybersecurity instructor, standing centered against a solid light-gray wall. Instructor wearing a light-colored button-down shirt. Title card fades in over the first 2 seconds: 'Bettercap Fundamentals & Passive Network Reconnaissance' with 'Stage 1 – Course 01' below. Instructor begins speaking at 0:05. Natural lighting, no clutter. Instructor smiles calmly, speaks at a relaxed pace."

---

## Scene 2 — Passive vs Active Concept Animation
**Time:** 0:10–0:45 (split: 0:10–0:30 instructor, 0:30–0:45 animation)
**Camera:** Left half: instructor on camera. Right half: simple animation.
**Prompt:** "Split screen: Instructor on the left side of frame, speaking gently. On the right side, a simple two-column animation: LEFT column labeled 'Passive Reconnaissance' with an icon of an eye observing. RIGHT column labeled 'Active Probing' with an icon of a packet being sent. Arabic text overlay in small banner at bottom: 'المراقبة السلبية تعني أننا نقرأ المعلومات الموجودة بالفعل، ولا نرسل طلبات جديدة إلى الأجهزة.' Instructor pauses after the concept. Soft background music disabled; only voice audio."

---

## Scene 3 — Lab Environment: Interface Discovery
**Time:** 1:30–2:00
**Camera:** Screen recording of Kali Linux terminal.
**Prompt:** "Kali Linux terminal visible. Instructor's voiceover. Command typed: 'ip -br link'. Output appears: three rows showing 'lo UP loopback', 'eth0 DOWN 00:00:00:00:00:00', 'wlan0 DOWN 00:00:00:00:00:00'. All interface names are fictional placeholders. The command is typed in a clean black terminal with green text. Pauses after the output appears (3 seconds). No real IP addresses, no real device names. Only fictional interface names."

---

## Scene 4 — Starting Bettercap on Lab Interface
**Time:** 2:00–2:30
**Camera:** Screen recording of Kali Linux terminal.
**Prompt:** "Kali Linux terminal. Instructor voiceover. Command typed: 'sudo bettercap -iface <LAB_INTERFACE>'. The Bettercap console appears with the '(bettercap)' prompt. The interface name <LAB_INTERFACE> is a fictional placeholder. The command is typed in a clean black terminal with green text. A small semi-transparent banner at the bottom of the terminal window reads: 'AUTHORIZED LAB ONLY — All exercises performed on isolated lab network.' Pauses after the console appears (2 seconds)."

---

## Scene 5 — Help Command in Bettercap Console
**Time:** 2:30–2:45
**Camera:** Screen recording of Bettercap interactive console.
**Prompt:** "Bettercap console interface. Instructor voiceover. Command typed: 'help'. The full list of commands and modules appears. The cursor is on the next line. The packet list is not visible — this is just the text help. Pauses after the help output (3 seconds). No real module parameters are shown, only fictional command names."

---

## Scene 6 — Help net.recon Command
**Time:** 2:45–3:00
**Camera:** Screen recording of Bettercap interactive console.
**Prompt:** "Bettercap console. Instructor voiceover. Command typed: 'help net.recon'. The network reconnaissance module help text appears, explaining that net.recon periodically reads the system ARP table. The text is fictional and simplified. Pauses after the output (3 seconds). No real module details are shown."

---

## Scene 7 — Active Modules Check
**Time:** 3:00–3:15
**Camera:** Screen recording of Bettercap interactive console.
**Prompt:** "Bettercap console. Instructor voiceover. Command typed: 'active'. The output shows no active modules (fictional). The '(bettercap)' prompt returns. Pauses after the output (2 seconds)."

---

## Scene 8 — Interface Name and IPv4 Address
**Time:** 3:15–3:35
**Camera:** Screen recording of Bettercap interactive console.
**Prompt:** "Bettercap console. Instructor voiceover. Command typed: 'get iface.name'. Output: '<LAB_INTERFACE>' (fictional placeholder). Next command: 'get iface.ipv4'. Output: '10.0.0.15/24' (fictional IP, presented as example only). Both commands are read-only, no changes made. Pauses after each output (2 seconds each). Small banner at terminal bottom: 'AUTHORIZED LAB ONLY'."

---

## Scene 9 — Starting Passive Recon: net.recon on
**Time:** 3:35–4:10
**Camera:** Screen recording of Bettercap console.
**Prompt:** "Bettercap console. Instructor voiceover. Command typed: 'net.recon on'. The module starts. After 4 seconds, the packet list begins to populate with fictional entries. The instructor pauses and says: 'The module is now reading the ARP table passively — it is NOT sending any packets out.' Then: Command 'net.show' is typed. The host table appears with 2 fictional entries: '10.0.0.1 00:11:22:33:44:55 online' and '10.0.0.2 AA:BB:CC:DD:EE:FF online'. All IPs and MACs are fictional placeholders. Pauses after each command and result."

---

## Scene 10 — Stopping and Clearing net.recon
**Time:** 4:10–4:25
**Camera:** Screen recording of Bettercap console.
**Prompt:** "Bettercap console. Instructor voiceover. Command typed: 'net.recon off'. The module stops. Pauses (2 seconds). Then: Command 'net.clear' is typed. Clears the collected endpoints from cache. Pauses (2 seconds). Small banner at bottom: 'AUTHORIZED LAB ONLY — net.recon does not modify network devices.'"

---

## Scene 11 — Caplet File Creation
**Time:** 4:25–4:40
**Camera:** Screen recording — showing a text file being created, then the command to run it.
**Prompt:** "Screen recording of a text editor. Instructor voiceover. A new file is created: 'bettercap-passive-recon.cap'. The following lines are typed, one per line: 'help net.recon', 'net.recon on', 'sleep 15', 'net.show', 'net.recon off', 'q'. Each line appears as it's typed. The file is saved. Then, the Kali Linux terminal shows the command: 'sudo bettercap -iface <LAB_INTERFACE> -caplet ./bettercap-passive-recon.cap'. The Caplet runs: module starts, 15-second wait, host table displays, module stops, session exits. All output is fictional placeholder data. Pauses after the caplet execution (4 seconds)."

---

## Scene 12 — Defense Recap and Safety Banner
**Time:** 4:40–4:55
**Camera:** Instructor on camera, split-screen with key points.
**Prompt:** "Instructor on camera against light-gray background. Small infographic sidebar: 3 bullet points in soft icons: 1) 'Monitor unexpected ARP table changes' 2) 'Use encrypted protocols (HTTPS, SSH)' 3) 'Segment networks to reduce exposure'. Below the bullets: 'Dynamic ARP Inspection (DAI) where supported'. Instructor continues: 'Most importantly: all exercises must be performed on a local isolated lab network or on systems you own or have explicit permission to test. Do not monitor public Wi-Fi, university networks, or workplace networks without authorization.' Arabic banner at bottom: '<div dir="rtl" lang="ar">يجب تنفيذ كل التمارين داخل مختبر خاص ومعزول أو على شبكة لديك تصريح صريح لاختبارها.</div>'"

---

## Scene 13 — Quiz Question End Card
**Time:** 4:55–5:00
**Camera:** Static end card.
**Prompt:** "End card over black background. Centered quiz question: 'Quiz Question: Which of the following does `net.recon` do?' Four options listed: A) Send discovery packets to IP addresses in the current subnet B) Read the system ARP table to detect new hosts C) Intercept and modify network traffic D) Spoof ARP responses to redirect traffic. The correct answer B is highlighted in green. Instructor's voiceover explains the answer. No on-camera instructor for this segment."