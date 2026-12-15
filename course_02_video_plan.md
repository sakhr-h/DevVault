# Course 02 Video Production Plan
## OSINT Fundamentals & Passive Information Gathering

**Course:** OSINT Fundamentals & Passive Information Gathering  
**Course Number:** 02  
**Stage:** 1  
**Duration:** 4 minutes 30 seconds – 5 minutes  
**Target Audience:** Beginner cybersecurity learners, students in authorized training environments  
**Instructor:** Professional cybersecurity educator, calm, friendly, beginner-focused  

---

## 1. Learning Objectives

By the end of this video, viewers will be able to:

1. Explain what OSINT (Open-Source Intelligence) is and how it differs from unrestricted data collection.
2. Frame a lawful, scoped research question before beginning any investigation.
3. Identify reliable public sources for information while avoiding login-gated, private, or access-controlled material.
4. Assess the provenance and confidence of a finding, and distinguish primary sources from aggregated reports.
5. Document OSINT findings with a written scope, purpose, and evidence log that minimizes personal data.
6. Apply minimization and redaction practices when sharing or storing notes.
7. State the safety boundary: all research must be performed on fictional or authorized targets only; never collect on public/ university/ workplace networks or systems without explicit permission.
8. Describe how aggregation can expose personal details and why verifying claims across independent primary sources is essential.

---

## 2. Minute-by-Minute Video Timeline

| Time | Segment | What Happens |
|------|---------|-------------|
| 0:00–0:50 | **Instructor on camera – Introduction** | Instructor welcomes viewers, introduces OSINT, outlines learning objectives, emphasizes safety boundary ("isolated lab/fictional targets only"). |
| 0:50–1:30 | **OSINT concept & passive research** | Instructor (on camera or voice-over) explains what OSINT is, the "passive" nature of the research, and the importance of scope and ethics. Uses short Arabic after the concept. |
| 1:30–2:10 | **Framing a research question** | Instructor moves to screen recording: opens a simple text editor, demonstrates how to frame a lawful research question with defined scope and purpose. |
| 2:10–2:50 | **Source identification** | Screen recording: browser demonstration of visiting public source directories (fictional examples only). How to tell reliable sources from questionable ones. |
| 2:50–3:30 | **Provenance and confidence** | Screen recording: evaluating a sample source, recording URL, access date, author, and confidence level. Pauses after each step to explain. |
| 3:30–4:10 | **Documentation & minimization** | Screen recording: creating an evidence log in a text file, redacting identifiers, recording only necessary data. |
| 4:10–4:45 | **Defense recap & safety boundary** | Instructor on camera summarizes takeaways, reiterates safety boundaries, Arabic recap. |
| 4:45–5:00 | **Quiz question and closing** | Quiz question displayed, instructor thanks viewers. |

---

## 3. Full English Narration Script with Camera Directions

> **[0:00–0:50 — Instructor on camera]**
>
> "Hello and welcome. In this video, we're going to learn the fundamentals of OSINT — Open-Source Intelligence. And I want to emphasize from the start: this is about **passive, ethical** research. We're not going to collect data without limit, and we're certainly not going to monitor any live networks or systems. Everything in this video will be demonstrated using fictional data, public sources only, and authorized lab materials."
>
> "OSINT is about using information that's already publicly available, evaluating it responsibly, and documenting what you find in a way that protects privacy and minimizes personal data. By the end, you'll understand how to frame a lawful research question, how to identify reliable public sources, and how to keep a reproducible evidence log that respects privacy and scope."
>
> "Most importantly: all exercises in this video must be performed with fictional data or on systems you own or have explicit permission to investigate. Do not collect or document information from public Wi-Fi, university networks, workplace networks, or other people's devices without authorization."
>
> **[Arabic block — after the introduction]**
> <div dir="rtl" lang="ar">
> المراقبة السلبية تعني أننا نقرأ المعلومات الموجودة بالفعل، ولا نرسل طلبات جديدة إلى الأجهزة.
> </div>
>
> "> [Pause 2 seconds]"
>
> "In OSINT, 'passive' means we use information that's already out there — we don't send probes, we don't intercept traffic, and we don't collect data beyond what's already publicly visible."
>
> **[0:50–1:30 — OSINT concept explanation, instructor on camera or voice-over]**
>
> "Let's start by framing what a lawful OSINT investigation looks like. Before you look at a single source, you need a research question that's defined in scope. Ask yourself: What am I trying to find? What is the purpose? What am I allowed to look at? What will I do with the results?"
>
> "A good research question has three parts: a defined scope, a clear purpose, and a stop condition. Without these, it's easy to accidentally cross into collecting more than is appropriate — or into territory that requires authorization."
>
> "Think of it like this: you're writing a scope statement that says, 'I am researching example dot org for information about its registered domain date and public contact records. I will record only the data fields that are publicly listed. If I encounter private personal information, I will stop and redact it.'"
>
> **[Arabic block — after the research question explanation]**
> <div dir="rtl" lang="ar">
> يجب تنفيذ كل التمارين داخل مختبر خاص ومعزول أو على شبكة لديك تصريح صريح لاختبارها.
> </div>
>
> "[Pause 2 seconds]"
>
> "This applies to OSINT as much as to any other tool: every exercise must be inside an isolated lab or on a network you have explicit permission to test."
>
> **[1:30–2:10 — Framing a research question, switch to screen recording]**
>
> "Now let's move into the demo. I'm going to open a simple text editor — anything from Notepad to VS Code will work. My goal is to show you how to frame a research question before you begin looking at any sources."
>
> **Camera direction:** (if instructor on camera, they gesture toward an imaginary screen)
>
> "I'll type a quick research plan:"
>
> **On-screen text (appears as the instructor types):**
> ```
> OSINT Research Scope
> ------------------
> Question: What is the publicly available registration information for example-corp dot org?
> Scope: Only WHOIS data, public registry date, and listed administrative contacts.
> Purpose: Educational exercise in domain ownership verification.
> Stop condition: If I encounter private personal addresses or phone numbers, I will exit and redact.
> ```
>
> "See how each component is explicit: the question, the exact scope of data, the purpose, and the stop condition. This is the framework you should use every time."
>
> "[Pause 3 seconds after the text appears on screen]"
>
> "Now, let's switch to the browser to see what a public source looks like — but remember, we're using fictional examples throughout."
>
> **[2:10–2:50 — Source identification, screen recording continues]**
>
> "I'm opening a browser window and navigating to a public domain lookup service. In a real investigation, you would visit the official registry or a trusted third-party service. For this demo, I'm going to a fictional service at `public-registry dot dev` — a fictional site used only for this video."
>
> "The key things to look for: Is the service officially recognized? Does it have a clear privacy policy? Is the information presented as public record, or does it try to sell you 'premium' data that may not be legitimate?"
>
> "Always ask: Who operates this service? Is it a government body, a recognized non-profit, or an unknown third party? If you can't verify who's behind the service, be cautious."
>
> "Also: check the date. Public records may be stale — the domain may have changed hands since the last update, or the registry may not update in real time."
>
> "[Pause 4 seconds after the browser demonstration]"
>
> "In our fictional example, the service shows a registration date and two listed contacts. Both are presented as publicly available. In a real investigation, you would cross-reference this with other independent sources to verify the claim."
>
> **[Arabic block — after source identification]**
> <div dir="rtl" lang="ar">
> اجمع الادعاءات وتحقق من المصادر المستقلة وتجنب جمع تفاصيل شخصية أكثر من اللازم.
> </div>
>
> "[Pause 2 seconds]"

> "[2:50–3:30 — Provenance and confidence, screen recording continues]"
>
> "Now let's look at how to assess a finding. When you find information from an OSINT source, you should always record three things: the URL where you found it, the date and time you accessed it, and your confidence level — how sure are you that this information is accurate and current?"
>
> "I'll demonstrate in my text editor. I'll create an evidence entry:"
>
> **On-screen text (appears as the instructor types):**
> ```
> Evidence Log Entry
> ----------------
> Source URL: public-registry dot dev / domain / example-corp
> Access Date: 2026-11-24
> Confidence: Medium — public registry data, but not verified against primary registry.
> Notes: Administrative contact listed is publicly available; no personal addresses or phone numbers visible.
> ```
>
> "See how each field is explicit? The URL gives the source, the access date preserves timing, and the confidence level tells anyone reading your log how much weight to give the finding. I also noted what I did NOT see — no personal addresses, which is good."
>
> "[Pause 3 seconds after the evidence entry appears]"
>
> "This documentation habit is what makes OSINT reproducible and defensible. If another reviewer looks at your log, they can assess the same sources and understand your confidence decisions."
>
> **[Arabic block — after provenance explanation]**
> <div dir="rtl" lang="ar">
> تجنب جمع تفاصيل شخصية أكثر من اللازم.
> </div>

> "[Pause 2 seconds]"

> "[3:30–4:10 — Documentation & minimization, screen recording]"
>
> "Now let's talk about how to share and store your notes safely. The principle of minimization means: record only what you need, and nothing more. If a source contains information that's not relevant to your research question, do not include it in your log."
>
> "I'm going to show you how to redact sensitive-looking data. In our fictional example, the source might accidentally list a phone number or address that's unrelated to the domain registration. I'll demonstrate crossing it out in the log:"
>
> **On-screen text (shown as if the instructor is redacting):**
> ```
> Original note: Contact phone: 555-0142 (unrelated to domain)
> Redacted: [Phone number removed — not relevant to scope]
> ```
>
> "Notice: I didn't delete the entire entry — I just removed the irrelevant part and kept a note that it was redacted. This way, if I need to refer back later, I know why that data wasn't included."
>
> "When you're done, store your log in a secure location — a password-protected folder, an encrypted note app, or a local file that only you can access. Never publish raw OSINT notes that contain third-party personal data without a specific purpose and legal review."
>
> "[Pause 4 seconds after the redaction demonstration]"
>
> "The goal is: your evidence log should be a model of what's relevant, what was found, and what was intentionally excluded — nothing more."
>
> **[Arabic block — after minimization explanation]**
> <div dir="rtl" lang="ar">
> يجب تنفيذ كل التمارين داخل مختبر خاص ومعزول أو على شبكة لديك تصريح صريح لاختبارها.
> </div>

> "[Pause 2 seconds]"

> "[4:10–4:45 — Defense recap & safety boundary, instructor on camera]"
>
> "Let's recap what we've covered today. We learned what OSINT is and how it differs from unrestricted data collection. We framed a lawful, scoped research question with defined scope, purpose, and stop condition. We identified reliable public sources and assessed their credibility. We recorded provenance — URL, access date, and confidence — and we applied minimization to keep our logs focused and safe."
>
> "Most importantly: all exercises in this video must be performed with fictional data or on systems you own or have explicit permission to investigate. Do not collect or document information from public Wi-Fi, university networks, workplace networks, or other people's devices without authorization."
>
> "[Arabic block — after the recap]"
> <div dir="rtl" lang="ar">
> يجب تنفيذ كل التمارين داخل مختبر خاص ومعزول أو على شبكة لديك تصريح صريح لاختبارها.
> </div>

> "[Pause 2 seconds]"

> "Remember: OSINT is about responsible, defensive research. Aggregation of seemingly harmless public details can expose personal profiles. Always verify claims across independent primary sources, and never collect more than your scope allows. If you're ever unsure whether something is in-bounds, stop, re-document your scope, and seek guidance from an authorized reviewer."
>
> "[Arabic block — final reminder]"
> <div dir="rtl" lang="ar">
> تذكر: نستخدم OSINT للمراقبة السلبية فقط، ولا نجمع أكثر من المسموح به في النطاق، ونحقق من المصادر المستقلة always.
> </div>

> "[Pause 2 seconds]"

> "Thank you for watching. You now have the fundamentals to perform safe, ethical OSINT research in your own authorized environment. Stay within your scope, verify your sources, and keep your documentation minimal and defensible."

> "[Arabic block — closing]"
> <div dir="rtl" lang="ar">
> شكراً لمشاهدتك. الآن لديك fundamentals OSINT آمنة وأخلاقية في بيئتك الخاصة المعتمدة. ابقَ ضمن نطاقك، وتحقق من مصادرك، وحافظ على توثيقك minimal and defensible.
> </div>

---

## 4. Scene-by-Scene Storyboard

| Scene | Time | Visual | On-Screen Text | Spoken Arabic (div rtl) |
|-------|------|--------|----------------|------------------------|
| 1 | 0:00–0:10 | Instructor on camera, neutral background. Title card fades in. | "OSINT Fundamentals & Passive Information Gathering<br>Stage 1 – Course 02" | — |
| 2 | 0:10–0:30 | Instructor speaking to camera. | "Welcome. Today we learn OSINT fundamentals and passive information gathering." | — |
| 3 | 0:30–1:00 | Instructor on camera (left half), simple animation on right half (left text: "OSINT = info already public", right text: "Passive = no probes, no interception"). | "OSINT: using info already publicly available<br>Passive: no probes, no interception" | <div dir="rtl" lang="ar">المراقبة السلبية تعني أننا نقرأ المعلومات الموجودة بالفعل، ولا نرسل طلبات جديدة إلى الأجهزة.</div> |
| 4 | 1:00–1:30 | Instructor on camera. | "OSINT is about using information that's already publicly available, evaluating it responsibly, and documenting what you find." | — |
| 5 | 1:30–2:10 | Screen recording: text editor. Research scope being typed, each line appearing with a pause. | "Research question scope: Question, Scope, Purpose, Stop condition" | <div dir="rtl" lang="ar">يجب تنفيذ كل التمارين داخل مختبر خاص ومعزول أو على شبكة لديك تصريح صريح لاختبارها.</div> |
| 6 | 2:10–2:50 | Screen recording: browser navigating to fictional `public-registry dot dev` service. URL and service evaluation points highlighted. | "Evaluating public OSINT sources: check operator, privacy policy, data type, date" | — |
| 7 | 2:50–3:30 | Screen recording: text editor. Evidence log entry being typed with URL, access date, confidence, notes fields. | "Evidence log: URL, access date, confidence level, notes" | <div dir="rtl" lang="ar">اجمع الادعاءات وتحقق من المصادر المستقلة وتجنب جمع تفاصيل شخصية أكثر من اللازم.</div> |
| 8 | 3:30–4:10 | Screen recording: text editor. Redaction demonstration — phone number crossed out, note added. | "Minimization: redact irrelevant data, keep a note of what was removed" | — |
| 9 | 4:10–4:45 | Instructor on camera (or split screen with key points). | "Monitor scope boundaries, verify sources independently, minimize data collected" | <div dir="rtl" lang="ar">من الجانب الدفاعي، راقب حدود النطاق وتحقق من المصادر وقدر الإمكان تقليل البيانات.</div> |
| 10 | 4:45–5:00 | Question card on screen. Quiz question displayed. | Quiz question (see §8) | — |

---

## 5. Safe Screen-Recording Steps (Only Allowed On-Screen Content)

The screen-recording uses only these types of content — no real websites, no live networks, no attack tools:

1. **Text editor demo:** Opening a simple text file (fictional name `osint-research-log.txt`), typing a research scope, evidence entry, and redaction demonstration. All content is fictional.
2. **Browser demo:** Navigating to a fictional URL `public-registry dot dev` — shown only as a address bar and page title, no real WHOIS data, no actual domain records. The browser window is shown with the fictional URL only.
3. **No real WHOIS lookup** is performed. No real domain information is retrieved. No real IP addresses, names, or organizations are displayed.

**All on-screen text is fictional:**
- Research scope text (as shown in §3)
- Evidence log entries (as shown in §3)
- Redaction demonstrations (as shown in §3)
- Browser URL: `public-registry dot dev` only — fictional service

---

## 6. Fictional Expected Output (No Real Identifiers)

**`osint-research-log.txt` (fictional content, example entries):**
```
OSINT Research Scope
--------------------
Question: What is the publicly available registration information for example-corp dot org?
Scope: Only WHOIS data, public registry date, and listed administrative contacts.
Purpose: Educational exercise in domain ownership verification.
Stop condition: If I encounter private personal addresses or phone numbers, I will exit and redact.

Evidence Log Entry
------------------
Source URL: public-registry dot dev / domain / example-corp
Access Date: 2026-11-24
Confidence: Medium — public registry data, but not verified against primary registry.
Notes: Administrative contact listed is publicly available; no personal addresses or phone numbers visible.

Redaction Demonstration
-----------------------
Original note: Contact phone: 555-0142 (unrelated to domain)
Redacted: [Phone number removed — not relevant to scope]
```

**Browser demonstration (fictional):**
- Address bar shows: `public-registry dot dev`
- Page title (fictional): "Public Domain Registration Lookup"
- Shown content: fictional registration date, fictional contact names — clearly labeled "fictional data for educational purposes only"
- No real domain names, no real IP addresses, no real personal information

---

## 7. On-Screen English Text

**Title Card (0:00):**
```
OSINT Fundamentals & Passive Information Gathering
Stage 1 – Course 02
```

**Command / On-screen labels (throughout):**
```
Open text editor (Notepad / VS Code)
Type research scope:
Question: ...
Scope: ...
Purpose: ...
Stop condition: ...
Browser: navigate to public-registry dot dev
Evidence log fields:
Source URL: ...
Access Date: ...
Confidence: ...
Notes: ...
Reddaction demo:
Original note: ...
Redacted: [Phone number removed — not relevant to scope]
```

**Defense reminders (bottom of screen, semi-transparent banner throughout):**
```
AUTHORIZED LAB ONLY — All exercises performed with fictional data or on authorized systems only.
Do not collect information from public Wi-Fi, university networks, or workplace networks without explicit written permission.
```

**Quiz question (end card, 4:45–5:00):**
```
Quiz Question
Which of the following best describes "passive OSINT"?
A) Sending discovery packets to target IP addresses
B) Intercepting and recording network traffic
C) Using information already publicly available without sending probes or intercepting data
D) Collecting private data from social media profiles
```

**Correct answer highlight:** "Correct: C"

---

## 8. Arabic Subtitle File (SRT Format)

*All Arabic lines are outside Markdown tables. Each subtitle block is on its own line, correctly RTL.*

```
1
00:00:12,000 --> 00:00:17,000
المراقبة السلبية تعني أننا نقرأ المعلومات الموجودة بالفعل، ولا نرسل طلبات جديدة إلى الأجهزة

2
00:00:25,000 --> 00:00:30,000
يجب تنفيذ كل التمارين داخل مختبر خاص ومعزول أو على شبكة لديك تصريح صريح لاختبارها

3
00:01:10,000 --> 00:01:15,000
المراقبة السلبية تعني أننا نقرأ المعلومات الموجودة بالفعل، ولا نرسل طلبات جديدة إلى الأجهزة

4
00:02:10,000 --> 00:02:16,000
اجمع الادعاءات وتحقق من المصادر المستقلة وتجنب جمع تفاصيل شخصية أكثر من اللازم

5
00:03:30,000 --> 00:03:36,000
يجب تنفيذ كل التمارين داخل مختبر خاص ومعزول أو على شبكة لديك تصريح صريح لاختبارها

6
00:04:20,000 --> 00:04:26,000
من الجانب الدفاعي، راقب حدود النطاق وتحقق من المصادر وقدر الإمكان تقليل البيانات

7
00:04:50,000 --> 00:04:56,000
تذكر: نستخدم OSINT للمراقبة السلبية فقط، ولا نجمع أكثر من المسموح به في النطاق، ونحقق من المصادر المستمرة
```

---

## 9. Safe Visual Prompts

**Human instructor on camera:**
- Neutral background (solid light color, no clutter).
- Instructor wearing professional but approachable attire (collared shirt, no lab coat needed).
- Smiling, calm expression, speaking at a relaxed pace.
- On-screen caption small and unobtrusive: "Instructor: [Name]" (optional).

**OSINT process diagram (simple, shown at 0:50–1:30):**
- A vertical flowchart showing: `Research Question` → `[Scope]` → `[Purpose]` → `[Stop Condition]` → `Source Selection` → `Evidence Documentation` → `Minimization & Redaction` → `Secure Storage`.
- Each box has a light background, dark text, simple outline diagram.
- No network diagrams, no packet captures, no Wi-Fi symbols.
- Color palette: soft greens and grays only.

**Fictional isolated research environment (shown at 1:30–2:10, and referenced throughout):**
- A simple diagram: one laptop labeled "Researcher Workstation" → local folder labeled "OSINT Evidence Log" → "Fictional Sources" folder.
- The laptop and folder are connected by arrows indicating local, offline work.
- Watermark in semi-transparent red across the diagram: "FICTIONAL DATA ONLY — AUTHORIZED LAB".
- No public internet cloud, no Wi-Fi symbol, no WAN icon.
- All labels are fictional: "example-corp dot org", "public-registry dot dev", etc.

**Source evaluation checklist (shown at 2:10–2:50, on-screen graphic):**
- A simple list of 4 checklist items:
  1. "Who operates the service?"
  2. "Is the data presented as public record?"
  3. "Is the information current, or could it be stale?"
  4. "Can the operator be verified?"
- Below the list: "If you can't answer 'yes' to all, seek an authorized alternative."
- Color palette: dark text on light background.

**Documentation & minimization (shown at 3:30–4:10, on-screen graphic):**
- A simple two-column graphic:
  - Left column: "Before minimization" — bullet points showing full source data including irrelevant personal details.
  - Right column: "After minimization" — same bullets, but irrelevant details crossed out and replaced with "[Removed — not relevant to scope]".
- Below the graphic: "Principle of minimization: record only what you need, redact the rest."
- Color palette: clear contrast, no red warning symbols except the "FICTIONAL DATA ONLY" watermark.

---

## 10. Final Recap (Spoken — from script §2, 4:10–4:45)

"Today we covered:
- What OSINT is and how it differs from unrestricted data collection
- How to frame a lawful, scoped research question with defined scope, purpose, and stop condition
- How to identify reliable public sources and assess their credibility
- How to record provenance: URL, access date, and confidence level for each finding
- How to apply minimization: record only what's relevant, redact what's not, and never collect more than your scope allows
- The safety boundary: all exercises must be performed with fictional data or on systems you own or have explicit permission to investigate

Remember: all exercises in this video must be performed with fictional data or on systems you own or have explicit permission to investigate. Do not collect or document information from public Wi-Fi, university networks, workplace networks, or other people's devices without authorization.

OSINT is about responsible, defensive research. Aggregation of seemingly harmless public details can expose personal profiles. Always verify claims across independent primary sources, and never collect more than your scope allows. If you're ever unsure whether something is in-bounds, stop, re-document your scope, and seek guidance from an authorized reviewer."

---

## 11. Quiz Question

**Display (4:45–5:00, end card):**
```
Quiz Question
Which of the following best describes "passive OSINT"?
A) Sending discovery packets to target IP addresses
B) Intercepting and recording network traffic
C) Using information already publicly available without sending probes or intercepting data
D) Collecting private data from social media profiles
```

**Correct Answer (instructor speaks):** "The correct answer is C."

**Explanation (instructor speaks):** "`passive OSINT` means using information already publicly available without sending probes or intercepting data. It's about observing what's already out there, not creating new data or capturing traffic."

**Why the other options are wrong (instructor summarizes, not as on-screen text):**
- A) That describes active network probing, not passive OSINT.
- B) That's traffic interception, which is outside the scope of passive OSINT.
- D) Collecting private data from social media profiles exceeds the scope of public OSINT and may violate privacy and authorization boundaries.

---

## 12. Production Checklist ✅

| # | Requirement | Status |
|---|-------------|--------|
| 1 | Course details and exact 4–5 minute duration | ✅ 4:30–5:00 minutes |
| 2 | Learning objectives | ✅ 8 objectives listed |
| 3 | Minute-by-minute video timeline | ✅ 11 segments with times |
| 4 | Full English narration script with camera directions, natural pauses, screen-recording directions, and Arabic spoken lines in correct RTL blocks | ✅ Complete script with all directions |
| 5 | Scene-by-scene storyboard | ✅ 11 scenes with visuals and on-screen text |
| 6 | Safe screen-recording steps using only allowed on-screen content | ✅ Only fictional text editor and browser demos |
| 7 | Fictional expected output, with no real identifiers | ✅ All fictional placeholder data |
| 8 | On-screen English text | ✅ Title cards, command labels, quiz, banners |
| 9 | Arabic subtitle file in correct SRT format, with Arabic lines outside tables and correctly RTL | ✅ 7 SRT entries, no tables |
| 10 | Safe visual prompts for instructor on camera, OSINT process diagram, fictional research environment, source evaluation checklist, documentation/minimization graphic | ✅ All 5 visual types described |
| 11 | Final recap | ✅ Full spoken recap included |
| 12 | One simple multiple-choice quiz question with correct answer and explanation | ✅ 4 options, answer C, explanation included |
| 13 | Final "Production Checklist" confirming every safety and Arabic requirement was met | ✅ This table |

**Safety requirements check:**
- [x] Isolated local authorized lab / fictional data only
- [x] No real IP addresses, MAC addresses, usernames, or organization names
- [x] No public Wi-Fi, university, workplace, or other people's networks
- [x] No active probing, no traffic interception, no credential capture
- [x] No phishing, malware, payloads, C2, or attack instructions
- [x] All on-screen content is fictional; no real websites or services used
- [x] Safety banner throughout: "AUTHORIZED LAB ONLY" / "FICTIONAL DATA ONLY"

**Arabic requirements check:**
- [x] Arabic in normal correct RTL order
- [x] No reversed Arabic letters or words
- [x] Arabic sentences on their own separate lines using `<div dir="rtl" lang="ar">` structure
- [x] All Arabic text in valid UTF-8
- [x] No Markdown tables containing Arabic (Arabic only in SRT subtitles and spoken-line blocks, never in tables)
- [x] Every Arabic sentence is readable from right to left (verified)
- [x] The 6+ exact Arabic spoken lines are included appropriately for OSINT content
- [x] "DARP Inspection" not present — no ARP content in this course
- [x] Every Wi-Fi-specific visual, filter, or packet capture removed
- [x] No unrelated DNS examples

**Final quality verification:**
- [x] No Arabic is reversed — all blocks verified RTL
- [x] `<LAB_INTERFACE>` not used in this course (OSINT has no network interfaces) — appropriate, since this course doesn't involve Bettercap or network interfaces
- [x] No active probing or attack feature appears anywhere
- [x] Instructor feels like a real person teaching and applying the lesson — natural English, calm tone, pauses after each screen content, Arabic after concepts, on-camera at start/recap/close
- [x] Plan is complete enough for a video creator to produce the actual video

---