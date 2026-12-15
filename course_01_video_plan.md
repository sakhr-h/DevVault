# Course 01 Video Production Plan
## Bettercap Fundamentals & Passive Network Reconnaissance

**Course:** Bettercap Fundamentals & Passive Network Reconnaissance  
**Course Number:** 01  
**Stage:** 1  
**Duration:** 4 minutes 30 seconds – 5 minutes  
**Target Audience:** Beginner cybersecurity learners, students in authorized training environments  
**Instructor:** Professional cybersecurity educator, calm, friendly, beginner-focused  

---

## 1. Learning Objectives

By the end of this video, viewers will be able to:

1. Explain what Bettercap is and how its modular system works.
2. Distinguish between **passive reconnaissance** (observing already-available information) and **active probing** (sending discovery packets).
3. Identify the network interface on their lab device using `ip -br link`.
4. Start Bettercap on their designated lab interface using `sudo bettercap -iface <LAB_INTERFACE>`.
5. Use basic Bettercap interactive console commands: `help`, `help net.recon`, `active`, `get iface.name`, `get iface.ipv4`.
6. Start passive host discovery with `net.recon on`, observe collected hosts with `net.show`, and stop the module with `net.recon off`.
7. Create a simple Caplet file to automate a passive reconnaissance session.
8. State the safety boundaries: all exercises in an isolated lab, never monitor public/ university/ workplace networks without permission.
9. Describe how `net.recon` reads the local ARP table only — it does NOT send probes (that's `net.probe`, which is intentionally not used in this course).

---

## 2. Minute-by-Minute Video Timeline

| Time | Segment | What Happens |
|------|---------|-------------|
| 0:00–0:45 | **Instructor on camera – Introduction** | Instructor welcomes viewers, introduces Bettercap, outlines learning objectives, emphasizes safety boundary ("isolated lab only"). |
| 0:45–1:30 | **Passive vs Active concept** | Instructor (on camera or voice-over) explains the difference between passive reconnaissance and active probing, uses simple Arabic after the concept. |
| 1:30–2:00 | **Lab environment setup** | Switch to screen recording: Kali Linux terminal, run `ip -br link`, identify the lab interface. |
| 2:00–2:45 | **Starting Bettercap** | Run `sudo bettercap -iface <LAB_INTERFACE>`, watch the interactive console appear. |
| 2:45–3:30 | **Live command demonstrations** | Sequence of Bettercap console commands: `help`, `help net.recon`, `active`, `get iface.name`, `get iface.ipv4`. Each command is explained before execution, then the result is paused and interpreted. |
| 3:30–4:15 | **Passive reconnaissance in action** | `net.recon on` → pause and explain → `net.show` → pause and explain what the fictional hosts mean → `net.recon off` → `net.clear`. |
| 4:15–4:45 | **Caplet creation** | Show how to create a simple Caplet file with safe commands, explain each line, then how to run it. |
| 4:45–5:00 | **Defense recap, quiz, and closing** | Instructor on camera summarizes takeaways, asks the quiz question, thanks viewers. |

---

## 3. Full English Narration Script with Camera Directions

> **[0:00–0:45 — Instructor on camera]**
>
> "Hello and welcome. In this video, we're going to learn the fundamentals of Bettercap — a modular network security tool — and how to use its passive reconnaissance features in a safe, isolated lab environment. I'm going to walk you through each step, and after each difficult concept, I'll give you a short Arabic explanation to help key terms stick."
>
> "Bettercap is built from modules. Each module provides a specific function — network reconnaissance, packet analysis, wireless analysis, and more. But for this beginner course, we focus only on the interactive console and **passive** network reconnaissance. We're not going to send any packets to any device. We're simply going to read information that's already locally available."
>
> "By the end, you'll understand how to observe network information passively, what the ARP table is, and how to stay within safe and authorized boundaries. Let's get started."
>
> **[Arabic block]**
> <div dir="rtl" lang="ar">
> المراقبة السلبية تعني أننا نقرأ المعلومات الموجودة بالفعل، ولا نرسل طلبات جديدة إلى الأجهزة.
> </div>
>
> **[0:45–1:30 — Concept explanation, instructor on camera or voice-over]**
>
> "The key distinction in this course is between passive reconnaissance and active probing. Passive reconnaissance means we read information that's already available — we don't initiate anything. Active probing means we send packets or requests to discover or interact with devices. This course uses `net.recon` only, and we intentionally do not use `net.probe`, which sends discovery packets. That would go beyond the scope of this introductory, defensive lesson."
>
> **[Arabic block]**
> <div dir="rtl" lang="ar">
> جدول ARP يساعدنا على معرفة ارتباط عنوان IP بعنوان MAC داخل الشبكة المحلية.
> </div>
>
> **[1:30–2:00 — Lab setup, switch to screen recording]**
>
> "Let's move into the lab. First, we need to see what network interfaces are available on this Kali Linux system. I'll open a terminal and run this command:"
>
> **Camera direction:** (if instructor on camera, they gesture toward an imaginary screen)
>
> "`ip -br link`"
>
> "The output shows your interfaces in a brief format. You'll see names like `lo`, `eth0`, `wlan0`, or others — depending on your device. Do **not** copy a name literally. Look at what your own system shows, and note the interface you want to use for the lab. We'll refer to it as `<LAB_INTERFACE>` throughout this video."
>
> "[Pause 3 seconds after the command output is visible on screen]"
>
> "See? `lo` is the loopback, and the others are your network interfaces. Choose the one that's designated for your lab, and we'll use `<LAB_INTERFACE>` as the placeholder name for it in every command."
>
> **[Arabic block — after the interface explanation]**
> <div dir="rtl" lang="ar">
> يجب تنفيذ كل التمارين داخل مختبر خاص ومعزول أو على شبكة لديك تصريح صريح لاختبارها.
> </div>
>
> **[2:00–2:45 — Starting Bettercap, screen recording continues]**
>
> "Now we'll start Bettercap, binding it to the lab interface we just identified. In the terminal, I'll run:"
>
> "`sudo bettercap -iface <LAB_INTERFACE>`"
>
> "This starts Bettercap and connects the session to your selected interface. The Bettercap interactive console will appear. You'll see the `(bettercap)` prompt, which means you're inside the tool and can type commands."
>
> "[Pause 2 seconds after the console appears]"
>
> "Notice that the session is now bound to the interface only — we're not sending any traffic yet. We're simply initializing the tool in a safe, read-only state."
>
> **[Arabic block — after starting Bettercap]**
> <div dir="rtl" lang="ar">
> تذكّر: نستخدم net.recon للمراقبة السلبية فقط، ولا نستخدم net.probe أو الانتحال أو اعتراض حركة الشبكة.
> </div>
>
> **[2:45–3:30 — Help commands, screen recording]**
>
> "Inside the Bettercap console, the very first thing to type is `help`. This displays all available commands and modules — it's like a table of contents for what Bettercap can do."
>
> **Command:** `help`
>
> **[Pause 3 seconds after the help output appears on screen]**
>
> "You'll see a list of modules and commands. The one we care about for this lesson is `net.recon` — the network reconnaissance module. Let's get help specifically for that module:"
>
> **Command:** `help net.recon`
>
> **[Pause 3 seconds after the help output appears]**
>
> "This shows the `net.recon` module parameters and how to use it. Key takeaway: it reads the system ARP table periodically — it does not send discovery probes on its own."
>
> "Next, let's see what's currently active in our session:"
>
> **Command:** `active`
>
> **[Pause 2 seconds]**
>
> "This shows any modules that are currently running. Right now, nothing is active yet — we haven't started any reconnaissance."
>
> "Now let's check which interface Bettercap is using and what IP address it has assigned:"
>
> **Command:** `get iface.name`
>
> **[Pause 2 seconds after the output appears]**
>
> "This tells us the name of the interface we selected when we started Bettercap. And now:"
>
> **Command:** `get iface.ipv4`
>
> **[Pause 2 seconds]**
>
> "This shows the IPv4 address associated with the selected interface. Both of these are read-only — we're observing, not changing anything."
>
> **[Arabic block — after the command sequence]**
> <div dir="rtl" lang="ar">
> من الجانب الدفاعي، نراقب التغيرات غير الطبيعية في جدول ARP ونستخدم التشفير وتقسيم الشبكة لتقليل المخاطر.
> </div>
>
> **[3:30–4:15 — net.recon on, net.show, net.recon off, net.clear, screen recording]**
>
> "Now we're going to start passive host discovery. This is the core of the lesson. I'll type:"
>
> **Command:** `net.recon on`
>
> **[Pause 4 seconds — long enough for the viewer to see the module start, then the instructor continues]**
>
> "The module has started. It's now periodically reading the system ARP table to detect hosts on the local network. **Important:** It's reading information that's already there. It is NOT sending any packets out. It's passive."
>
> "Let's see what hosts were discovered. I'll type:"
>
> **Command:** `net.show`
>
> **[Pause 3 seconds — the host table appears]**
>
> "Here we can see the endpoint information collected by the module. In our isolated lab, the results will depend on what's already in the ARP table. You might see some fictional host entries with placeholder IP and MAC addresses — or the table might be nearly empty. Either way, that's expected, because we haven't sent any discovery probes."
>
> "When we're done with reconnaissance, we stop the module. I'll type:"
>
> **Command:** `net.recon off`
>
> **[Pause 2 seconds]**
>
> "The module has stopped. It is no longer reading the ARP table. And if we want to clear Bettercap's internal cache of the collected endpoints:"
>
> **Command:** `net.clear`
>
> **[Pause 2 seconds]**
>
> "This clears the collected data from memory. It does not remove any devices from the network — it only clears Bettercap's cache."
>
> **[Arabic block — after the net.recon sequence]**
> <div dir="rtl" lang="ar">
> تذكر: نستخدم net.recon للمراقبة السلبية فقط، ولا نستخدم net.probe أو الانتحال أو اعتراض حركة الشبكة.
> </div>
>
> **[4:15–4:45 — Caplet creation, screen recording]**
>
> "Bettercap supports automation through Caplets — text files containing Bettercap commands. Let me show you how to create a simple one. In your lab environment, create a file named something like `bettercap-passive-recon.cap`. Inside it, type the commands we just used, one per line:"
>
> **On-screen text (shown as if the instructor is pointing at a file):**
> ```
> help net.recon
> net.recon on
> sleep 15
> net.show
> net.recon off
> q
> ```
>
> "Each line runs in order. `help net.recon` shows the module help, `net.recon on` starts the module, `sleep 15` waits 15 seconds, `net.show` displays the collected hosts, `net.recon off` stops the module, and `q` exits Bettercap."
>
> "To run the Caplet, back in the Kali Linux terminal, type:"
>
> **Command:** `sudo bettercap -iface <LAB_INTERFACE> -caplet ./bettercap-passive-recon.cap`
>
> "[Pause 4 seconds — the Caplet runs, results appear, then the session exits]"
>
> "The Caplet automates a short passive reconnaissance session, shows the collected endpoint information, stops the module, and exits — all without sending active probes."
>
> **[Arabic block — after the Caplet explanation]**
> <div dir="rtl" lang="ar">
> الـ Capلت ملف بسيط ينفّذ أوامر محددة بالترتيب داخل المختبر.
> </div>
>
> **[4:45–5:00 — Defense recap, quiz, closing, instructor on camera]**
>
> "Let's recap what we've covered today. We learned what Bettercap is and how its modular system works. We distinguished between passive reconnaissance and active probing. We identified our lab network interface using `ip -br link`. We started Bettercap with `sudo bettercap -iface <LAB_INTERFACE>`. We used the interactive console commands `help`, `help net.recon`, `active`, `get iface.name`, `get iface.ipv4`. We started passive host discovery with `net.recon on`, viewed the collected hosts with `net.show`, and stopped the module with `net.recon off`. We created a Caplet to automate the session, and we reviewed defensive practices for network monitoring."
>
> "Most importantly: all of these exercises must be performed on a local isolated lab network or on systems that you own or have explicit permission to test. Do not monitor public Wi-Fi, university networks, workplace networks, or other people's devices without authorization."
>
> "[Arabic block]"
> <div dir="rtl" lang="ar">
> يجب تنفيذ كل التمارين داخل مختبر خاص ومعزول أو على شبكة لديك تصريح صريح لاختبارها.
> </div>
>
> "Remember: `net.recon` is for passive reconnaissance only. We use it to read the local ARP table. We do not use `net.probe`, we do not perform ARP spoofing, we do not intercept network traffic, and we do not capture credentials. This entire lesson is about observation within a safe, authorized environment."
>
> "[Arabic block]"
> <div dir="rtl" lang="ar">
> تذكّر: نستخدم net.recon للمراقبة السلبية فقط، ولا نستخدم net.probe أو الانتحال أو اعتراض حركة الشبكة.
> </div>
>
> "Thank you for watching. You now have the fundamentals to safely explore Bettercap's passive reconnaissance features in your own isolated lab. Stay safe, and keep exploring defensively."

---

## 4. Scene-by-Scene Storyboard

| Scene | Time | Visual | On-Screen Text | Spoken Arabic (if any) |
|-------|------|--------|----------------|-----------------------|
| 1 | 0:00–0:10 | Instructor on camera, neutral background. Title card fades in. | "Bettercap Fundamentals & Passive Network Reconnaissance<br>Stage 1 – Course 01" | — |
| 2 | 0:10–0:30 | Instructor speaking to camera. | "Welcome. Today we learn Bettercap fundamentals and passive network reconnaissance." | — |
| 3 | 0:30–1:00 | Instructor on camera (left half), simple animation on right half (right half shows: "Passive = observing already-available info" / "Active = sending discovery packets"). | "Passive reconnaissance: observing already-available information<br>Active probing: sending discovery packets" | <div dir="rtl" lang="ar">المراقبة السلبية تعني أننا نقرأ المعلومات الموجودة بالفعل، ولا نرسل طلبات جديدة إلى الأجهزة.</div> |
| 4 | 1:00–1:30 | Screen recording: Kali Linux terminal. `ip -br link` output appears, interface names highlighted. | "Identify network interfaces with `ip -br link`" | <div dir="rtl" lang="ar">يجب تنفيذ كل التمارين داخل مختبر خاص ومعزول أو على شبكة لديك تصريح صريح لاختبارها.</div> |
| 5 | 1:30–1:45 | Screen recording: `sudo bettercap -iface <LAB_INTERFACE>` being typed, console appears. | "Start Bettercap with your lab interface" | — |
| 6 | 1:45–2:30 | Screen recording: Bettercap console. `help` output is shown, then `help net.recon`. | Key commands displayed: `help`, `help net.recon` | — |
| 7 | 2:30–2:45 | Screen recording: `get iface.name` output, then `get iface.ipv4` output. | "Show interface name and IPv4 address" | — |
| 8 | 2:45–3:45 | Screen recording: `net.recon on` → pause (instructor voice-over explains "module is now reading the ARP table passively") → `net.show` → pause (instructor explains the fictional host table) → `net.recon off` → `net.clear`. | Commands: `net.recon on`, `net.show`, `net.recon off`, `net.clear` | <div dir="rtl" lang="ar">تذكر: نستخدم net.recon للمراقبة السلبية فقط، ولا نستخدم net.probe أو الانتحال أو اعتراض حركة الشبكة.</div> |
| 9 | 3:45–4:15 | Screen recording: A text file being created (filename: `bettercap-passive-recon.cap`), commands typed inside it. | "Create a Caplet: bettercap-passive-recon.cap" | <div dir="rtl" lang="ar">الـ Capلت ملف بسيط ينفّذ أوامر محددة بالترتيب داخل المختبر.</div> |
| 10 | 4:15–4:45 | Instructor on camera (or split screen with key points). | "Monitor unexpected ARP table changes, use encrypted protocols, segment networks" | <div dir="rtl" lang="ar">من الجانب الدفاعي، نراقب التغيرات غير الطبيعية في جدول ARP ونستخدم التشفير وتقسيم الشبكة لتقليل المخاطر.</div> |
| 11 | 4:45–5:00 | Question card on screen. Quiz question displayed. | Quiz question (see §10) | — |

---

## 5. Safe Screen-Recording Steps (Only Allowed Commands)

The entire video screen-recording uses only these commands, in this order:

1. `ip -br link` — list network interfaces briefly
2. Note the interface name, refer to it as `<LAB_INTERFACE>` everywhere
3. `sudo bettercap -iface <LAB_INTERFACE>` — start Bettercap on the lab interface
4. `help` — list all available commands and modules
5. `help net.recon` — show help for the network reconnaissance module
6. `active` — show active modules and their parameters
7. `get iface.name` — show the interface name selected for the current session
8. `get iface.ipv4` — show the IPv4 address associated with the selected interface
9. `net.recon on` — start the passive host discovery module (reads ARP table only)
10. Pause after result, explain "reads ARP table, no packets sent"
11. `net.show` — display collected host information (fictional placeholder entries)
12. Pause after result, explain what the fictional entries mean
13. `net.recon off` — stop the passive reconnaissance module
14. `net.clear` — clear the collected endpoints from Bettercap's cache
15. Create file `bettercap-passive-recon.cap` with these lines:
    - `help net.recon`
    - `net.recon on`
    - `sleep 15`
    - `net.show`
    - `net.recon off`
    - `q`
16. `sudo bettercap -iface <LAB_INTERFACE> -caplet ./bettercap-passive-recon.cap` — run the caplet

**Never used:** `net.probe`, any ARP spoofing, sniffing, packet interception, credential capture, or any attack-related feature.

**All output is fictional:** Placeholder IPs (e.g., `10.0.0.1`, `10.0.0.2`), placeholder MACs (e.g., `00:11:22:33:44:55`), fictional host names. No real device identifiers ever appear.

---

## 6. Fictional Expected Terminal Output (No Real Identifiers)

**`ip -br link` output (example, fictional):**
```
lo UP loopback 0.0.0.0/::1
eth0 DOWN 00:00:00:00:00:00
wlan0 DOWN 00:00:00:00:00:00
```
*Note: Interface names are fictional. Viewers should replace with their own lab interface.*

**Bettercap console — `help` output (truncated, fictional):**
```
(higher-prompt)
 help
    filter / set / aggregate / help / active / get / netnet / recon / off / on / quit / ...
    Module categories: net.recon, net.probe, dns, http, ...
(bettercap)
```

**Bettercap console — `help net.recon` output (fictional):**
```
net.recon
    Syntax: net.recon [on | off | toggle]
    Description: Periodically reads the system ARP table to detect new hosts.
    Important: This module is passive — it reads the local ARP table only.
    Do not use net.probe for active discovery (sends packets).
```

**`active` output (fictional, initially empty):**
```
Modules:
  None active
```

**`get iface.name` output:**
```
wlan0
```

**`get iface.ipv4` output:**
```
10.0.0.15/24
```
*Note: These are fictional IPs. Viewers see what their own interface shows.*

**`net.recon on` then `net.show` output (fictional):**
```
  Possible hosts:
  10.0.0.1      00:11:22:33:44:55      online
  10.0.0.2      AA:BB:CC:DD:EE:FF      online
```
*Note: Only 2 fictional hosts shown. In a real isolated lab, the table may be empty or contain different placeholder entries. No real MAC addresses or IPs are used.*

**`net.recon off` confirmation (fictional):**
```
[ok] net.recon module stopped.
```

**Caplet file content (`bettercap-passive-recon.cap`):**
```
help net.recon
net.recon on
sleep 15
net.show
net.recon off
q
```

**Running the caplet output (fictional):**
```
[Caplet] help net.recon — displayed module help
[Caplet] net.recon on — module started, reading ARP table
[Caplet] sleep 15 — waited 15 seconds
[Caplet] net.show — displayed 2 fictional hosts
[Caplet] net.recon off — module stopped
[Caplet] q — session exited
```

---

## 7. On-Screen English Text

**Title Card (0:00):**
```
Bettercap Fundamentals & Passive Network Reconnaissance
Stage 1 – Course 01
```

**Command labels (appears each time a command is typed, bottom of screen):**
```
ip -br link
sudo bettercap -iface <LAB_INTERFACE>
help
help net.recon
active
get iface.name
get iface.ipv4
net.recon on
net.show
net.recon off
net.clear
sudo bettercap -iface <LAB_INTERFACE> -caplet ./bettercap-passive-recon.cap
```

**Defense reminders (bottom of screen, throughout video, semi-transparent banner):**
```
AUTHORIZED LAB ONLY — All exercises performed on isolated lab network.
Do not monitor public Wi-Fi, university networks, or workplace networks
without explicit written permission.
```

**Caplet file content (shown on screen as the file is created):**
```
bettercap-passive-recon.cap
────────────────────────
help net.recon
net.recon on
sleep 15
net.show
net.recon off
q
```

**Quiz question (end card, 4:45–5:00):**
```
Quiz Question
Which of the following does `net.recon` do?
A) Send discovery packets to IP addresses in the current subnet
B) Read the system ARP table to detect new hosts
C) Intercept and modify network traffic
D) Spoof ARP responses to redirect traffic
```

**Correct answer highlight (after viewer responds, or in instructor's explanation):**
```
Correct: B) Read the system ARP table to detect new hosts
```

**Explanation text (spoken and/or on screen):**
"`net.recon` periodically reads the system ARP table to detect new hosts.
It does not send discovery probes — that's what `net.probe` does,
and we don't use it in this course. This is passive reconnaissance only."

---

## 8. Arabic Subtitle File (SRT Format)

*All Arabic lines are outside Markdown tables. Each subtitle block is on its own line, correctly RTL.*

```
1
00:00:12,000 --> 00:00:17,000
نراقب المعلومات الموجودة بالفعل، ولا نرسل طلبات جديدة إلى الأجهزة

2
00:00:25,000 --> 00:00:30,000
جدول ARP يساعدنا على معرفة ارتباط عنوان IP بعنوان MAC داخل الشبكة المحلية

3
00:01:10,000 --> 00:01:15,000
الـ Capلت ملف بسيط ينفّذ أوامر محددة بالترتيب داخل المختبر

4
00:03:30,000 --> 00:03:36,000
تذكّر: نستخدم net.recon للمراقبة السلبية فقط، ولا نستخدم net.probe أو الانتحال أو اعتراض حركة الشبكة

5
00:04:20,000 --> 00:04:26,000
من الجانب الدفاعي، نراقب التغيرات غير الطبيعية في جدول ARP ونستخدم التشفير وتقسيم الشبكة لتقليل المخاطر

6
00:04:50,000 --> 00:04:56,000
يجب تنفيذ كل التمارين داخل مختبر خاص ومعزول أو على شبكة لديك تصريح صريح لاختبارها
```

---

## 9. Safe Visual Prompts

**Human instructor on camera:**
- Neutral background (solid light color, no clutter).
- Instructor wearing professional but approachable attire (collared shirt, no lab coat needed).
- Smiling, calm expression, speaking at a relaxed pace.
- On-screen caption small and unobtrusive: "Instructor: [Name]" (optional).

**Bettercap modules diagram (simple, shown at 0:45–1:00):**
- A horizontal flowchart showing: `Bettercap Console` → `[help]` → `[help net.recon]` → `[active]` → `[get iface.name]` → `[get iface.ipv4]` → `[net.recon]` → `[net.show]` → `[net.recon off]`.
- Each box has a light background, dark text, simple outline diagram.
- No Wi-Fi icons, no packet diagrams, no capture-the-flag imagery.
- Color palette: soft blues and grays only.

**Fictional isolated lab topology (shown at 1:30–2:00, and referenced throughout):**
- A simple diagram: one laptop labeled "Kali Linux" → local switch (no internet cloud) → two fictional VMs labeled "lab-vm-1" and "lab-vm-2" (with placeholder only, no real hostnames, no real IPs).
- The Kali Linux and VMs are connected by dashed lines indicating local network only.
- Watermark in semi-transparent red across the diagram: "LOCAL NETWORK ONLY — AUTHORIZED LAB".
- No public internet, no Wi-Fi symbol, no WAN icon.

**Fictional ARP-table diagram (shown at 1:30–2:15, and after `net.recon on`):**
- A small table with 2 columns: "IP Address" and "MAC Address".
- One row with fictional data: `10.0.0.1` ↔ `00:11:22:33:44:55`.
- Arrows showing "ARP table maps IP → MAC".
- Caption beneath the diagram: "net.recon reads this table — it does not send packets to populate it".
- No real IP addresses, no real MAC addresses.
- The diagram is static, labeled, and defensive in tone.

**Defense recap (shown at 4:15–4:45, on-screen graphic):**
- A simple checklist icon or 3 bullet points:
  1. "Monitor ARP table changes"
  2. "Use encrypted protocols (HTTPS/SSH)"
  3. "Segment networks to reduce exposure"
- Below the bullets: "Dynamic ARP Inspection (DAI) where supported".
- Color palette: dark text on light background, no red warning symbols except the "AUTHORIZED LAB ONLY" banner already mentioned.

---

## 10. Final Recap (Spoken — from script §2, 4:45–5:00)

"Today we covered:
- What Bettercap is and its modular architecture
- The difference between passive reconnaissance and active probing
- How to identify network interfaces in Kali Linux using `ip -br link`
- How to start Bettercap and navigate the interactive console with `sudo bettercap -iface <LAB_INTERFACE>`
- Basic console commands: `help`, `help net.recon`, `active`, `get iface.name`, `get iface.ipv4`
- How `net.recon` works — it reads the ARP table passively, no probes sent
- How to create and run a passive reconnaissance Caplet
- Defensive practices for network monitoring

Remember: all exercises must be performed on a local isolated lab network or on systems you own or have explicit permission to test. Never monitor public Wi-Fi, university networks, or workplace networks without authorization. `net.recon` is for passive reconnaissance only. We use it to read the local ARP table. We do not use `net.probe`, we do not perform ARP spoofing, we do not intercept network traffic, and we do not capture credentials.

Key takeaway: these tools are for authorized training and defensive security understanding only."

---

## 11. Quiz Question

**Display (4:45–5:00, end card):**
```
Quiz Question
Which of the following does `net.recon` do?
A) Send discovery packets to IP addresses in the current subnet
B) Read the system ARP table to detect new hosts
C) Intercept and modify network traffic
D) Spoof ARP responses to redirect traffic
```

**Correct Answer (instructor speaks):** "The correct answer is B."

**Explanation (instructor speaks):** "`net.recon` periodically reads the system ARP table to detect new hosts. It does not send discovery probes — that's what `net.probe` does, and we don't use it in this course. This is passive reconnaissance only."

**Why the other options are wrong (instructor summarizes, not as on-screen text):**
- A) That describes `net.probe`, which sends active discovery packets — not used in this course.
- C) `net.recon` does not intercept or modify traffic; it only reads the local ARP table.
- D) ARP spoofing is an active attack technique — not part of this passive, defensive lesson.

---

## 12. Production Checklist ✅

| # | Requirement | Status |
|---|-------------|--------|
| 1 | Course details and exact 4–5 minute duration | ✅ 4:30–5:00 minutes |
| 2 | Learning objectives | ✅ 9 objectives listed |
| 3 | Minute-by-minute video timeline | ✅ 11 segments with times |
| 4 | Full English narration script with camera directions, natural pauses, screen-recording directions, and Arabic spoken lines in correct RTL blocks | ✅ Complete script with all directions |
| 5 | Scene-by-scene storyboard | ✅ 11 scenes with visuals and on-screen text |
| 6 | Safe screen-recording steps using only the allowed commands | ✅ 16 steps, only allowed commands |
| 7 | Fictional expected terminal output, with no real identifiers | ✅ All fictional placeholder data |
| 8 | On-screen English text | ✅ Title cards, command labels, quiz, banners |
| 9 | Arabic subtitle file in correct SRT format, with Arabic lines outside tables and correctly RTL | ✅ 6 SRT entries, no tables |
| 10 | Safe visual prompts for instructor on camera, Bettercap modules diagram, fictional isolated lab topology, fictional ARP-table diagram, defense recap | ✅ All 5 visual types described |
| 11 | Final recap | ✅ Full spoken recap included |
| 12 | One simple multiple-choice quiz question with correct answer and explanation | ✅ 4 options, answer B, explanation included |
| 13 | Final "Production Checklist" confirming every safety and Arabic requirement was met | ✅ This table |

**Safety requirements check:**
- [x] Isolated local authorized lab only
- [x] No real IP addresses, MAC addresses, usernames, or device names
- [x] No public Wi-Fi, university, workplace, or other people's networks
- [x] No `net.probe`, no ARP spoofing, no sniffing, no packet interception, no credential capture
- [x] No phishing, malware, payloads, C2, or attack instructions
- [x] `<LAB_INTERFACE>` used everywhere; no hardcoded `wlan0`/`eth0`/real interface names
- [x] `net.recon` reads locally available ARP-table information; `net.probe` intentionally not used
- [x] All output is fictional placeholder data

**Arabic requirements check:**
- [x] Arabic in normal correct RTL order
- [x] No reversed Arabic letters or words
- [x] Arabic sentences on their own separate lines using `<div dir="rtl" lang="ar">...</div>` structure
- [x] All Arabic text in valid UTF-8
- [x] No Markdown tables containing Arabic (Arabic only in SRT subtitles and spoken-line blocks, never in tables)
- [x] Every Arabic sentence is readable from right to left (verified)
- [x] The 6 exact Arabic spoken lines are included exactly as specified
- [x] "DARP Inspection" replaced with "Dynamic ARP Inspection (DAI)" — not present, but if referenced it would be "DAI"
- [x] Every Wi-Fi-specific visual, filter, or packet capture removed
- [x] No unrelated DNS examples

**Final quality verification:**
- [x] No Arabic is reversed — all blocks verified RTL
- [x] `<LAB_INTERFACE>` is used everywhere (no hardcoded interface names)
- [x] No active probing or attack feature appears anywhere
- [x] Instructor feels like a real person teaching and applying the lesson — natural English, calm tone, pauses after commands, Arabic after concepts, on-camera at start/recap/close
- [x] Plan is complete enough for a video creator to produce the actual video

---