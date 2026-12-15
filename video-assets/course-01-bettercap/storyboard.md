# Storyboard — Course 01: Bettercap Fundamentals

**Total Duration:** 5:00 (300 seconds)  
**Instructor:** Alex Morrison (off-screen voice for demos, on-camera for intro/recap/quiz)  
**Art Style:** Calm, beginner-friendly, educational. All on-screen text in clear sans-serif font. Safety banner present throughout.

| Scene | Duration | Camera View | On-Screen Text | Transitions |
|-------|----------|-------------|----------------|-------------|
| 1 | 0:10 (0:00–0:10) | Instructor on camera, neutral light-gray background. | 'Bettercap Fundamentals & Passive Network Reconnaissance' / 'Stage 1 – Course 01' | Fade in over first 2 seconds. Instructor begins speaking at 0:05. |
| 2 | 0:20 (0:10–0:30) | Instructor left half, simple animation right half. | 'Passive Reconnaissance: observing already-available information' / 'Active Probing: sending discovery packets' | Cross-dissolve to animation at 0:30. Instructor continues voiceover. |
| 3 | 0:30 (0:30–1:00) | Instructor on camera. | 'OSINT concept explained. Passive = no probes, no interception.' | Instructor continues. Arabic banner fades out at 1:00. |
| 4 | 0:30 (1:00–1:30) | Screen recording: `ip -br link` in Kali terminal. | Interface names shown as fictional placeholders: `lo`, `eth0`, `wlan0`. | Terminal demo begins. Command appears on screen. |
| 5 | 0:30 (1:30–2:00) | Screen recording: `sudo bettercap -iface <LAB_INTERFACE>`. | 'Starting Bettercap on lab interface' / '<LAB_INTERFACE> = fictional placeholder' | Transition from terminal command to console appearance. Small AUTHORIZED LAB ONLY banner fades in. |
| 6 | 0:15 (2:00–2:15) | Screen recording: Bettercap console `help`. | 'help — shows all available commands and modules' | Help output appears. Pauses 3s. |
| 7 | 0:15 (2:15–2:30) | Screen recording: Bettercap console `help net.recon`. | 'help net.recon — shows module parameters, reads ARP table only' | Help output appears. Pauses 3s. |
| 8 | 0:15 (2:30–2:45) | Screen recording: `active`. | 'active — shows no active modules yet' | Active output appears. Pauses 2s. |
| 9 | 0:20 (2:45–3:05) | Screen recording: `get iface.name` then `get iface.ipv4`. | 'get iface.name — shows selected interface' / 'get iface.ipv4 — shows IPv4 address' | Both outputs appear. Pauses 2s each. |
| 10 | 0:35 (3:05–3:40) | Screen recording: `net.recon on` then `net.show`. | 'net.recon on — starts passive host discovery' / 'net.show — displays collected hosts (fictional entries)' | Module starts after 4s pause. Host table appears with 2 fictional entries. |
| 11 | 0:15 (3:40–3:55) | Screen recording: `net.recon off` then `net.clear`. | 'net.recon off — stops module' / 'net.clear — clears cache from memory' | Both commands appear. Pauses 2s each. |
| 12 | 0:15 (3:55–4:10) | Screen recording: Caplet file creation and execution. | 'Caplet: bettercap-passive-recon.cap' / 'Run: sudo bettercap -iface <LAB_INTERFACE> -caplet ./bettercap-passive-recon.cap' | Text editor shows file being saved. Then terminal shows caplet execution. Pauses 4s total. |
| 13 | 0:15 (4:10–4:25) | Instructor on camera, split-screen with key defense points. | 'Defense: monitor ARP changes, use encrypted protocols, segment networks' / 'Dynamic ARP Inspection (DAI) where supported' | Instructor continues. Arabic banner fades in at bottom. |
| 14 | 0:15 (4:25–4:40) | Instructor on camera. | 'All exercises must be performed on isolated lab or authorized systems. Do not monitor public Wi-Fi, university, workplace networks without permission.' | Instructor continues. Safety banner visible throughout. |
| 15 | 0:10 (4:40–4:50) | Static end card. | 'Quiz Question: Which of the following does `net.recon` do?' | Quiz question appears. Instructor voiceover explains. |
| 16 | 0:10 (4:50–5:00) | Static end card. | 'Correct Answer: B) Read the system ARP table to detect new hosts' / 'Explanation: `net.recon` reads ARP table passively; does not send probes.' | Quiz answer highlighted in green. Fade out. |

**Visual Style Notes:**
- All fictional IPs: 10.0.0.x range, clearly marked as example.
- All fictional MACs: 00:11:22:33:44:55, AA:BB:CC:DD:EE:FF, clearly marked as placeholder.
- AUTHORIZED LAB ONLY banner: semi-transparent red, bottom of terminal or screen, present in every screen-recording scene.
- No real device identifiers, no real hostnames, no real organization names.
- Color palette: clean blacks/greens for terminal, soft blues/lights for instructor on camera.
- Arabic text: only in the `<div dir="rtl" lang="ar">` blocks specified in the Arabic lines file, displayed as subtitles or on-screen captions when the instructor speaks the Arabic phrase.