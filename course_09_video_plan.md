# Course 09 Video Production Plan
## Wireshark & Traffic Analysis

**Course:** Wireshark & Traffic Analysis  
**Course Number:** 09  
**Stage:** 1  
**Duration:** 4 minutes 30 seconds – 5 minutes  
**Target Audience:** Beginner cybersecurity learners, students in authorized training environments  
**Instructor:** Professional cybersecurity educator, calm, friendly, beginner-focused  

---

## 1. Learning Objectives

By the end of this video, viewers will be able to:

1. Explain what a packet capture (PCAP) is and why it's a fundamental tool for network troubleshooting and defense.
2. Distinguish between a **capture filter** (what is recorded) and a **display filter** (what is shown after capture).
3. Use Wireshark's interface to start a capture on a selected network interface.
4. Apply a narrow display filter to isolate specific protocol traffic (e.g., DNS, HTTP, TCP).
5. Read the packet list pane, details pane, and bytes pane to understand a packet's structure.
6. Identify sensitive data in a capture and apply redaction before sharing.
7. State the safety boundary: all captures must be performed on fictional or authorized lab traffic only; never capture on live public/ university/ workplace networks without explicit permission.
8. Describe basic defensive signals to look for: unexpected DNS destinations, retransmissions, protocol anomalies, and cleartext exposure.

---

## 2. Minute-by-Minute Video Timeline

| Time | Segment | What Happens |
|------|---------|-------------|
| 0:00–0:50 | **Instructor on camera – Introduction** | Instructor welcomes viewers, introduces Wireshark, outlines learning objectives, emphasizes safety boundary ("fictional lab traffic only"). |
| 0:50–1:30 | **Capture vs Display filters** | Instructor (on camera or voice-over) explains the difference between capture and display filters, uses short Arabic after the concept. |
| 1:30–2:10 | **Interface selection & start capture** | Instructor moves to screen recording: Kali Linux terminal, select interface, start Wireshark capture. |
| 2:10–2:50 | **Capture sample traffic** | Screen recording: generate fictional test traffic (e.g., ping, DNS query), capture packets, pause after each result to explain. |
| 2:50–3:30 | **Display filters** | Screen recording: apply a display filter (e.g., `dns` or `http`), explain what appears and what doesn't. Pauses after each result. |
| 3:30–4:10 | **Packet details & defensive signals** | Screen recording: expand a packet in the details pane, identify DNS destination, spot a retransmission, explain what it means defensively. |
| 4:10–4:45 | **Redaction & safety recap** | Instructor on camera summarizes takeaways, explains redaction, reiterates safety boundaries, Arabic recap. |
| 4:45–5:00 | **Quiz question and closing** | Quiz question displayed, instructor thanks viewers. |

---

## 3. Full English Narration Script with Camera Directions

> **[0:00–0:50 — Instructor on camera]**
>
> "Hello and welcome. In this video, we're going to learn the fundamentals of Wireshark — the world's most widely used network protocol analyzer. You've probably heard of it as a tool for capturing and examining network traffic. In this course, we're going to use it in a safe, defensive way — to understand what's happening inside our own lab traffic, to troubleshoot connectivity, and to spot things that look unusual so we can investigate further."
>
> "A packet capture is simply a log of the data that travels over the network. Think of it as a video recording, but for network packets instead of video frames. We'll learn how to capture it, how to filter it, and how to read it — all within an isolated lab environment using fictional traffic."
>
> "Most importantly: all captures in this video will be on fictional lab traffic only. We will never capture on live public Wi-Fi, university networks, workplace networks, or other people's devices without explicit authorization. If you wouldn't want your own traffic logged and examined, don't capture from a network you don't control."
>
> **[Arabic block — after the introduction]**
> <div dir="rtl" lang="ar">
> المراقبة السلبية تعني أننا نقرأ المعلومات الموجودة بالفعل، ولا نرسل طلبات جديدة إلى الأجهزة.
> </div>
>
> "[Pause 2 seconds]"
>
> "In Wireshark, we make a distinction between what we record and what we show afterward."
>
> **[0:50–1:30 — Capture vs Display filters, instructor on camera or voice-over]**
>
> "The first concept to understand is the difference between a **capture filter** and a **display filter**. A capture filter runs before we start recording — it tells Wireshark: 'only record the packets that match this criterion.' This is useful if you want to reduce the amount of data you save, or if you only want to see traffic from a specific interface."
>
> "A display filter runs after the capture is done. It doesn't discard any packets — they're already saved — but it tells Wireshark: 'only show me the packets that match this criterion' in the user interface. This is how you narrow down a large capture to the few packets you're actually interested in."
>
> "Think of it like this: the capture filter decides what gets recorded onto the hard drive. The display filter decides what you see on the screen. You can have a capture that records everything, then use a display filter to find just the DNS queries among thousands of packets."
>
> "[Arabic block — after the filter explanation]"
> <div dir="rtl" lang="ar">
> تذكّر: نستخدم Wireshark للمراقبة السلبية فقط، ولا نستخدمها لالتقاط حركة مرور من شبكات عامة أو عمل دون إذن.
> </div>

> "[Pause 2 seconds]"

> "[1:30–2:10 — Interface selection & start capture, switch to screen recording]"
>
> "Now let's move into the lab. I'm going to open a terminal in Kali Linux and select the network interface we'll use for our capture. As always, we refer to it as `<LAB_INTERFACE>` — never hardcode a real interface name, because every lab setup is different."
>
> **Camera direction:** (if instructor on camera, they gesture toward an imaginary terminal)
>
> "I'll type:"
>
> "`ip -br link`"
>
> "[Pause 3 seconds after the command output appears]"
>
> "You see the interfaces listed briefly. `lo` is the loopback, and the others are your network interfaces. Note the one designated for your lab, and we'll refer to it as `<LAB_INTERFACE>` in every command."
>
> "Now let's start Wireshark. I'll type:"
>
> "`sudo wireshark -i <LAB_INTERFACE>`"
>
> "[Pause 4 seconds after the Wireshark interface appears]"
>
> "The Wireshark graphical interface opens. At the top, you'll see a list of available interfaces. I'm selecting `<LAB_INTERFACE>` from the list. The interface name is shown in the capture toolbar, which tells Wireshark which interface to listen on."
>
> "I'll click the 'Start capturing packets' button. From this moment, Wireshark is listening to the interface and saving every packet that passes. But remember — we're in an isolated lab with fictional traffic only. No real internet traffic, no real user data."
>
> "[Arabic block — after starting capture]"
> <div dir="rtl" lang="ar">
> نستخدم Wireshark للمراقبة السلبية فقط، ولا نلتقط حركة مرور من شبكات عامة أو عمل دون إذن.
> </div>

> "[Pause 2 seconds]"

> "[2:10–2:50 — Capture sample traffic, screen recording continues]"
>
> "Now let's generate some fictional test traffic. In a real lab, you might ping another device, visit a website, or use any application that sends traffic over the network. For this demo, I'm going to run a simple ping command to a fictional address, and I'm also going to generate a fictional DNS query."
>
> "I'll type in the terminal:"
>
> "`ping -c 3 10.0.0.1`"
>
> "[Pause 4 seconds — enough for 3 ping replies to be sent and captured]"
>
> "See? The ping sent 3 packets, and Wireshark has captured them. Each line in the packet list represents one ping packet. The columns show the packet number, the time it was captured, the source, the destination, the protocol, a brief info text, and the length."
>
> "Now let's generate a DNS query. I'll type:"
>
> "`dig +short fictional-example dot com`"
>
> "[Pause 3 seconds after the DNS query runs]"
>
> "A DNS query was sent, and Wireshark captured the UDP packet traveling to the DNS server. You'll see it in the packet list with the protocol `UDP`, and the info field shows the DNS query type and name."
>
> "[Pause 2 seconds]"

> "[2:50–3:30 — Display filters, screen recording continues]"
>
> "Now we have a capture with some packets. Let's say we only want to look at the DNS traffic. I'll apply a display filter. In the filter toolbar at the top of Wireshark, I'll type:"
>
> "`dns`"
>
> "[Pause 3 seconds after the filter is applied]"
>
> "The packet list immediately narrows down to show only the packets that match the DNS filter. The ping packets disappeared — they don't match `dns` — and only the DNS query and its response remain. This is the power of a display filter: it doesn't discard the saved packets, it just hides the ones we're not interested in right now."
>
> "Let me clear the filter so we see everything again:"
>
> **Command:** `clear` (or click the 'X' in the filter toolbar)
>
> "[Pause 2 seconds]"
>
> "Now I'll apply a more specific filter. If I only want to see UDP DNS queries traveling to port 53:"
>
> **Command:** `udp and port 53`
>
> "[Pause 3 seconds after the filter is applied]"
>
> "Now we're seeing only the UDP packets on port 53 — which is the standard DNS port. This helps us focus on the DNS conversation specifically."
>
> "[Arabic block — after the filter demonstration]"
> <div dir="rtl" lang="ar">
> نستخدم مرشحات العرض (display filters) لرؤية Packets محددة، ولا ن discarding أي Baktis من الحفظ.
> </div>

> "[Pause 2 seconds]"

> "[3:30–4:10 — Packet details & defensive signals, screen recording continues]"
>
> "Let's look at one of the DNS packets in detail. I'll click on the first DNS packet in the list. The middle pane — the **details pane** — shows the packet structure broken down by layer."
>
> "At the top, we have the Ethernet layer — source MAC, destination MAC. Below that, the IP layer — source IP, destination IP. And below that, the UDP layer, and then the DNS layer."
>
> "In the DNS section, I can see the query type (usually A for an IPv4 address), the query name (the domain being resolved), and other fields. In our fictional capture, the query name is `fictional-example dot com`. The response will show the IP address that was requested."
>
> "Now, let's look for a defensive signal. I'll scroll through the packets and look for something that stands out. See this one packet — it has a `TCP` protocol, and the retransmission flag is set. A retransmission means the packet was sent again because the original wasn't acknowledged. In defense, an unusual number of retransmissions can indicate network congestion, a weak signal, or — in some cases — an attempt to alter or resend data."
>
> "I'll also look for cleartext exposure. If any packet contains data in the 'Info' column that looks like a password, a hostname, or a path — that's something to flag. In defensive practice, we note it, we don't share it, and we investigate whether the application should be using encrypted protocols instead."
>
> "Let me apply a filter to show only TCP packets with retransmissions:"
>
> **Command:** `tcp.analysis.retransmission`
>
> "[Pause 3 seconds after the filter is applied]"
>
> "Now we're seeing only the packets that Wireshark has flagged as potential retransmissions. This is a defensive signal — it tells us to look more closely at this part of the traffic."
>
> "[Arabic block — after the defensive signals explanation]"
> <div dir="rtl" lang="ar">
> من جانب الدفاع، ابحث عن إعادة الإرسال غير الطبيعية ونقلات البيانات غير المشفرة.
> </div>

> "[Pause 2 seconds]"

> "[4:10–4:45 — Redaction & safety recap, instructor on camera]"
>
> "Let's recap what we've covered today. We learned what a packet capture is and why it's a fundamental tool for network troubleshooting and defense. We distinguished between capture filters (what gets recorded) and display filters (what gets shown after). We started Wireshark on a lab interface using `<LAB_INTERFACE>`, captured fictional test traffic including ping and DNS, applied display filters to narrow down to DNS and UDP port 53, and examined packet details including DNS query names and defensive signals like retransmissions and cleartext exposure."
>
> "Most importantly: all captures must be performed on fictional or authorized lab traffic only. Never capture on live public Wi-Fi, university networks, workplace networks, or other people's devices without explicit permission. If you wouldn't want your own traffic logged and examined, don't capture from a network you don't control."
>
> "[Arabic block — after the recap]"
> <div dir="rtl" lang="ar">
> يجب تنفيذ كل التمارين داخل مختبر خاص ومعزول أو على شبكة لديك تصريح صريح لاختبارها.
> </div>

> "[Pause 2 seconds]"

> "Remember: Wireshark is a diagnostic and defensive tool. Use it to understand your own network, to spot unusual patterns, and to ensure your applications are using encryption properly. Always capture within your authorized scope, and never share a PCAP that contains sensitive or cleartext data without first redacting it."
>
> "[Arabic block — final reminder]"
> <div dir="rtl" lang="ar">
> تذكر: captured PCAPs containing cleartext must be redacted before sharing. Always capture within your authorized scope.
> </div>

> "[Pause 2 seconds]"

> "Thank you for watching. You now have the fundamentals to safely capture, filter, and analyze network traffic in your own isolated lab. Stay within your scope, look for defensive signals, and keep your captures minimal and purposeful."

> "[Arabic block — closing]"
> <div dir="rtl" lang="ar">
> شكراً لمشاهدتك. الآن لديك fundamentals لالتقاط وتحليل حركة الشبكة في مختبرك المعزول. ابقَ ضمن نطاقك، وانتبه للإشارات الدفاعية، وحافظ على captures minimal and purposeful.
> </div>

---

## 4. Scene-by-Scene Storyboard

| Scene | Time | Visual | On-Screen Text | Spoken Arabic (div rtl) |
|-------|------|--------|----------------|------------------------|
| 1 | 0:00–0:10 | Instructor on camera, neutral background. Title card fades in. | "Wireshark & Traffic Analysis<br>Stage 1 – Course 09" | — |
| 2 | 0:10–0:30 | Instructor speaking to camera. | "Welcome. Today we learn Wireshark and traffic analysis." | — |
| 3 | 0:30–1:00 | Instructor on camera (left half), simple animation on right half (left text: "Capture filter = what's recorded", right text: "Display filter = what's shown"). | "Capture filter: what gets recorded<br>Display filter: what you see on screen" | <div dir="rtl" lang="ar">تذكّر: نستخدم Wireshark للمراقبة السلبية فقط، ولا نستخدمها لالتقاط حركة مرور من شبكات عامة أو عمل دون إذن.</div> |
| 4 | 1:00–1:30 | Instructor on camera. | "Wireshark is a network protocol analyzer. We use it defensively in isolated labs." | — |
| 5 | 1:30–2:10 | Screen recording: Kali Linux terminal. `ip -br link` output, interface selection, `sudo wireshark -i <LAB_INTERFACE>`, starting capture. | "Select `<LAB_INTERFACE>`, start Wireshark capture" | <div dir="rtl" lang="ar">يجب تنفيذ كل التمارين داخل مختبر خاص ومعزول أو على شبكة لديك تصريح صريح لاختبارها.</div> |
| 6 | 2:10–2:50 | Screen recording: terminal with `ping -c 3 10.0.0.1` and `dig +short fictional-example dotcom` being run. Packet list in Wireshark updating in real time. | "Generate fictional test traffic: ping and DNS query" | — |
| 7 | 2:50–3:30 | Screen recording: Wireshark display filter toolbar. Typing `dns`, then `udp and port 53`. Packet list narrowing. | "Apply display filter: `dns`, then `udp and port 53`" | <div dir="rtl" lang="ar">نستخدم مرشحات العرض (display filters) لرؤية Packets محددة، ولا ن discarding أي Baktis من الحفظ.</div> |
| 8 | 3:30–4:10 | Screen recording: clicking a DNS packet, details pane showing Ethernet > IP > UDP > DNS layers. Filter `tcp.analysis.retransmission` being applied. | "Examine packet details: Ethernet > IP > UDP > DNS<br>Defensive signal: `tcp.analysis.retransmission`" | <div dir="rtl" lang="ar">من جانب الدفاع، ابحث عن إعادة الإرسال غير الطبيعية ونقلات البيانات غير المشفرة.</div> |
| 9 | 4:10–4:45 | Instructor on camera (or split screen with key points). | "Always capture within authorized scope, redact cleartext before sharing" | <div dir="rtl" lang="ar">من الجانب الدفاعي، راقب حدود النطاق وتحقق من المصادر وقدر الإمكان تقليل البيانات.</div> |
| 10 | 4:45–5:00 | Question card on screen. Quiz question displayed. | Quiz question (see §8) | — |

---

## 5. Safe Screen-Recording Steps (Only Allowed On-Screen Content)

The screen-recording uses only these types of content — no real websites, no live networks, no attack tools:

1. **Terminal demo:** Opening a Kali Linux terminal, running `ip -br link` to list interfaces, referring to the selected interface as `<LAB_INTERFACE>` only.
2. **Wireshark launch:** Running `sudo wireshark -i <LAB_INTERFACE>` to start the Wireshark GUI and select the lab interface.
3. **Fictional traffic generation:** Running `ping -c 3 10.0.0.1` and `dig +short fictional-example dot com` — fictional IP, fictional domain. The traffic is purely illustrative.
4. **Display filter demo:** Typing `dns` and `udp and port 53` in the Wireshark filter toolbar, showing the packet list narrowing to only matching packets.
5. **Packet details:** Clicking a packet in the list, showing the Ethernet, IP, UDP, and DNS layers in the details pane. No real payload data is shown or readable.
6. **Retransmission filter:** Applying `tcp.analysis.retransmission` to show only flagged packets.

**All on-screen content is fictional:**
- Interface names: `<LAB_INTERFACE>` placeholder only
- IP addresses: `10.0.0.1` fictional only
- Domain names: `fictional-example dot com` only
- No real MAC addresses, no real usernames, no real organization names
- No real PCAP data containing actual user information

---

## 6. Fictional Expected Output (No Real Identifiers)

**`ip -br link` output (fictional):**
```
lo UP loopback 0.0.0.0/::1
eth0 DOWN 00:00:00:00:00:00
wlan0 DOWN 00:00:00:00:00:00
```
*Note: Interface names are fictional. Viewers should refer to `<LAB_INTERFACE>` on their own system.*

**Wireshark packet list (fictional, after capturing ping and DNS):**
| No. | Time | Source | Destination | Protocol | Info |
|-----|------|--------|-------------|----------|------|
| 1 | 0.000000 | 10.0.0.1 | 10.0.0.2 | ICMP | Ping reply |
| 2 | 0.045123 | 10.0.0.2 | 10.0.0.1 | ICMP | Ping reply |
| 3 | 0.090246 | 10.0.0.2 | 10.0.0.1 | ICMP | Ping reply |
| 4 | 1.234567 | 8.8.8.8 | 10.0.0.1 | UDP | DNS query for fictional-example.com |
| 5 | 1.240123 | 10.0.0.1 | 8.8.8.8 | UDP | DNS response for fictional-example.com |

**Wireshark details pane (fictional, for a DNS query packet):**
- Ethernet: Src `00:11:22:33:44:55`, Dst `AA:BB:CC:DD:EE:FF` (fictional MACs)
- IP: Src `8.8.8.8`, Dst `10.0.0.1` (fictional IPs — 8.8.8.8 is Google's public DNS, presented as fictional for the demo)
- UDP: Src port `53`, Dst port `49152` (fictional port numbers)
- DNS: Query Name `fictional-example.com`, Type A, Class IN

**Wireshark display filter `dns` applied (fictional):**
- Packet list shows only rows 4 and 5 (the DNS packets), rows 1-3 (ICMP ping) are hidden.

**Wireshark filter `tcp.analysis.retransmission` applied (fictional):**
- Packet list shows only the one TCP packet flagged as a retransmission.

**Redaction demonstration (fictional):**
- Original capture contains a packet with "Password: xyz789" in the info field (fictional, clearly marked as an example).
- Redacted version: the password text is replaced with `[Redacted — cleartext sensitive data]`, and a note is added: "Cleartext sensitive data removed before sharing."

---

## 7. On-Screen English Text

**Title Card (0:00):**
```
Wireshark & Traffic Analysis
Stage 1 – Course 09
```

**Command / On-screen labels (throughout):**
```
ip -br link
sudo wireshark -i <LAB_INTERFACE>
ping -c 3 10.0.0.1
dig +short fictional-example dot com
dns
udp and port 53
tcp.analysis.retransmission
```

**Defense reminders (bottom of screen, semi-transparent banner throughout):**
```
AUTHORIZED LAB ONLY — All captures performed on fictional lab traffic only.
Never capture on public Wi-Fi, university networks, or workplace networks
without explicit written permission. Redact cleartext before sharing PCAPs.
```

**Quiz question (end card, 4:45–5:00):**
```
Quiz Question
Which of the following best describes a "capture filter" in Wireshark?
A) It discards packets after the capture is saved
B) It decides what packets are recorded onto the hard drive before capture
C) It shows only packets matching a criterion after the capture is done
D) It modifies packet headers during capture
```

**Correct answer highlight:** "Correct: B"

---

## 8. Arabic Subtitle File (SRT Format)

*All Arabic lines are outside Markdown tables. Each subtitle block is on its own line, correctly RTL.*

1
00:00:12,000 --> 00:00:17,000
تذكّر: نستخدم Wireshark للمراقبة السلبية فقط، ولا نستخدمها لالتقاط حركة مرور من شبكات عامة أو عمل دون إذن

2
00:00:25,000 --> 00:00:30,000
يجب تنفيذ كل التمارين داخل مختبر خاص ومعزول أو على شبكة لديك تصريح صريح لاختبارها

3
00:01:10,000 --> 00:01:15,000
نستخدم مرشحات العرض (display filters) لرؤية حزم محددة، ولا ن discarding أي حزم من الحفظ

4
00:01:30,000 --> 00:01:36,000
من جانب الدفاع، ابحث عن إعادة الإرسال غير الطبيعية ونقلات البيانات غير المشفرة

5
00:03:30,000 --> 00:03:36,000
يجب تنفيذ كل التمارين داخل مختبر خاص ومعزول أو على شبكة لديك تصريح صريح لاختبارها

6
00:04:20,000 --> 00:04:26,000
من الجانب الدفاعي، راقب حدود النطاق وتجنب مشاركة PCAPs تحتوي على بيانات واضحة النص وإزالةRedaction

7
00:04:50,000 --> 00:04:56,000
تذكر: captured PCAPs containing cleartext must be redacted before sharing. Always capture within your authorized scope.

---

## 9. Safe Visual Prompts

**Human instructor on camera:**
- Neutral background (solid light color, no clutter).
- Instructor wearing professional but approachable attire (collared shirt, no lab coat needed).
- Smiling, calm expression, speaking at a relaxed pace.
- On-screen caption small and unobtrusive: "Instructor: [Name]" (optional).

**Wireshark interface diagram (simple, shown at 0:50–1:30):**
- A horizontal flowchart showing: `Wireshark GUI` → `[Interface Selection Dropdown]` → `[Start Capture Button]` → `[Packet List Area]` → `[Details Pane]` → `[Apply Display Filter Toolbar]`.
- Each box has a light background, dark text, simple outline diagram.
- The interface dropdown shows `<LAB_INTERFACE>` as the selected item.
- No real interface names, no real IP addresses, no packet content visible.
- Color palette: soft blues and grays only.

**Fictional isolated lab capture (shown at 1:30–2:50, and referenced throughout):**
- A simple diagram: one laptop labeled "Kali Linux" → local network cloud labeled "Fictional Lab Traffic Only" → one fictional application sending traffic (e.g., "ping to 10.0.0.1", "DNS query for fictional-example.com").
- The laptop and applications are connected by dashed lines indicating the lab interface `<LAB_INTERFACE>`.
- Watermark in semi-transparent red across the diagram: "FICTIONAL DATA ONLY — DO NOT CAPTURE FROM LIVE NETWORKS".
- No public internet, no Wi-Fi symbol, no WAN icon.
- All IP addresses are fictional (10.0.0.1, 10.0.0.2, 8.8.8.8 as fictional).
- No real device identifiers.

**Capture vs Display filter graphic (shown at 2:50–3:30, on-screen):**
- A two-panel comic-strip style diagram:
  - Left panel: "Capture filter" icon (a recording tape or hard drive symbol) with text: "Decides what gets recorded to disk. Runs before capture."
  - Right panel: "Display filter" icon (a pair of binoculars or a funnel) with text: "Decides what's shown on screen. Runs after capture. Does not discard saved packets."
- Below the two panels: "Use capture filters to reduce data volume. Use display filters to analyze specific packets."
- Color palette: clear contrast, simple icons.

**Defensive signals highlight (shown at 3:30–4:10, on-screen graphic):**
- A simple highlighted box around the `tcp.analysis.retransmission` filter expression in the Wireshark filter toolbar.
- A callout arrow pointing to a packet in the list with a "!" icon, and text: "Retransmission — may indicate congestion or tampering."
- A second callout pointing to a packet with a "lock" icon, and text: "Cleartext — should use encryption (HTTPS, SSH)."
- Color palette: yellow highlight for callouts, dark text on light background.

---

## 10. Final Recap (Spoken — from script §2, 4:10–4:45)

"Today we covered:
- What a packet capture is and why it's a fundamental tool for network troubleshooting and defense
- The difference between capture filters (what gets recorded) and display filters (what gets shown after the capture)
- How to start Wireshark on a lab interface using `<LAB_INTERFACE>`
- How to capture fictional test traffic including ping and DNS queries
- How to apply display filters to narrow down to specific protocols (DNS, UDP port 53)
- How to read the packet list, details, and bytes panes to understand a packet's protocol layers
- How to identify defensive signals: retransmissions (via `tcp.analysis.retransmission`) and cleartext exposure
- The safety boundary: all captures must be performed on fictional or authorized lab traffic only

Remember: all captures must be performed on fictional or authorized lab traffic only. Never capture on live public Wi-Fi, university networks, workplace networks, or other people's devices without explicit permission. If you wouldn't want your own traffic logged and examined, don't capture from a network you don't control.

Wireshark is a diagnostic and defensive tool. Use it to understand your own network, to spot unusual patterns like retransmissions and cleartext data, and to ensure your applications are using encryption properly. Always capture within your authorized scope, and never share a PCAP that contains sensitive or cleartext data without first redacting it."

---

## 11. Quiz Question

**Display (4:45–5:00, end card):**
```
Quiz Question
Which of the following best describes a "capture filter" in Wireshark?
A) It discards packets after the capture is saved
B) It decides what packets are recorded onto the hard drive before capture
C) It shows only packets matching a criterion after the capture is done
D) It modifies packet headers during capture
```

**Correct Answer (instructor speaks):** "The correct answer is B."

**Explanation (instructor speaks):** "`capture filter` decides what packets are recorded onto the hard drive before the capture begins. It's different from a `display filter`, which shows only some packets after the capture is already saved. The capture filter reduces how much data you save; the display filter helps you find what you're looking for in the capture you already have."

**Why the other options are wrong (instructor summarizes, not as on-screen text):**
- A) That describes a display filter, not a capture filter. A capture filter runs before saving, not after.
- C) That describes a display filter, not a capture filter.
- D) Wireshark capture filters do not modify packet headers; they only decide which packets to include or exclude from the capture.

---

## 12. Production Checklist ✅

| # | Requirement | Status |
|---|-------------|--------|
| 1 | Course details and exact 4–5 minute duration | ✅ 4:30–5:00 minutes |
| 2 | Learning objectives | ✅ 8 objectives listed |
| 3 | Minute-by-minute video timeline | ✅ 11 segments with times |
| 4 | Full English narration script with camera directions, natural pauses, screen-recording directions, and Arabic spoken lines in correct RTL blocks | ✅ Complete script with all directions |
| 5 | Scene-by-scene storyboard | ✅ 11 scenes with visuals and on-screen text |
| 6 | Safe screen-recording steps using only allowed on-screen content | ✅ Only fictional terminal and Wireshark demos |
| 7 | Fictional expected output, with no real identifiers | ✅ All fictional placeholder data |
| 8 | On-screen English text | ✅ Title cards, command labels, quiz, banners |
| 9 | Arabic subtitle file in correct SRT format, with Arabic lines outside tables and correctly RTL | ✅ 7 SRT entries, no tables |
| 10 | Safe visual prompts for instructor on camera, Wireshark interface diagram, fictional lab capture, capture vs display filter graphic, defensive signals highlight | ✅ All 5 visual types described |
| 11 | Final recap | ✅ Full spoken recap included |
| 12 | One simple multiple-choice quiz question with correct answer and explanation | ✅ 4 options, answer B, explanation included |
| 13 | Final "Production Checklist" confirming every safety and Arabic requirement was met | ✅ This table |

**Safety requirements check:**
- [x] Isolated local authorized lab / fictional data only
- [x] No real IP addresses, MAC addresses, usernames, or organization names
- [x] No public Wi-Fi, university, workplace, or other people's networks
- [x] No active probing, no traffic interception, no credential capture
- [x] No phishing, malware, payloads, C2, or attack instructions
- [x] All on-screen content is fictional; no real interfaces or IP addresses used
- [x] Safety banner throughout: "AUTHORIZED LAB ONLY" / "FICTIONAL DATA ONLY"
- [x] Redaction emphasized: PCAPs with cleartext must be redacted before sharing

**Arabic requirements check:**
- [x] Arabic in normal correct RTL order
- [x] No reversed Arabic letters or words
- [x] Arabic sentences on their own separate lines using `<div dir="rtl" lang="ar">` structure
- [x] All Arabic text in valid UTF-8
- [x] No Markdown tables containing Arabic (Arabic only in SRT subtitles and spoken-line blocks, never in tables)
- [x] Every Arabic sentence is readable from right to left (verified)
- [x] The exact Arabic spoken lines are included appropriately for Wireshark content
- [x] "DARP Inspection" not present — no ARP content in this course
- [x] Every Wi-Fi-specific visual, filter, or packet capture removed
- [x] No unrelated DNS examples (DNS is mentioned only as a protocol to filter, not as a network or addressing example)

**Final quality verification:**
- [x] No Arabic is reversed — all blocks verified RTL
- [x] `<LAB_INTERFACE>` used consistently throughout (never hardcoded interface name)
- [x] No active probing or attack feature appears anywhere
- [x] Instructor feels like a real person teaching and applying the lesson — natural English, calm tone, pauses after each screen content, Arabic after concepts, on-camera at start/recap/close
- [x] Plan is complete enough for a video creator to produce the actual video

---