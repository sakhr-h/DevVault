# Editing Plan — Course 01: Bettercap Fundamentals

**Goal:** Combine all filmed/recorded scenes into a coherent 5-minute educational video with consistent pacing, safety banners, Arabic subtitles, and quiz end card.

## 1. Import All Raw Assets
- Video footage of instructor on camera (scenes 1, 3, 5, 9, 13, 14)
- Screen recordings for demo scenes (scenes 3–12)
- Static title cards and end cards (scenes 1, 15, 16)
- Arabic subtitle file (arabic_lines.srt)
- Voice-only audio recordings for each Arabic phrase
- Safety banner graphics (transparent PNG with "AUTHORIZED LAB ONLY")
- Quiz question graphics (end cards)

## 2. Audio Assembly
- Import the full English narration from `narration_en.txt` into the timeline.
- Mark timestamps for each Arabic spoken line. Insert the Arabic audio clips at:
  - 0:12–0:16: "المراقبة السلبية تعني أننا نقرأ المعلومات الموجودة بالفعل، ولا نرسل طلبات جديدة إلى الأجهزة."
  - 0:22–0:26: "جدول ARP يساعدنا على معرفة ارتباط عنوان IP بعنوان MAC داخل الشبكة المحلية."
  - 0:38–0:42: "الـ Capلت ملف بسيط ينفّذ أوامر محددة بالترتيب داخل المختبر."
  - 2:55–3:00: "تذكر: نستخدم net.recon للمراقبة السلبية فقط، ولا نستخدم net.probe أو الانتحال أو اعتراض حركة الشبكة."
  - 3:58–4:03: "من الجانب الدفاعي، نراقب التغيرات غير الطبيعية في جدول ARP ونستخدم التشفير وتقسيم الشبكة لتقليل المخاطر."
  - 4:42–4:47: "يجب تنفيذ كل التمارين داخل مختبر خاص ومعزول أو على شبكة لديك تصريح صريح لاختبارها."
  - 4:58–5:00: "تذكر: نستخدم net.recon للمراقبة السلبية فقط، ولا نستخدم net.probe أو الانتحال أو اعتراض حركة الشبكة."
- Lower the volume of the English narration by -6dB during Arabic segments, or use a brief pause before each Arabic phrase.

## 3. Video Layering
- **Base layer:** All screen recordings (scenes 3–12), placed in chronological order per the storyboard.
- **Instructor overlay:** Instructor on-camera footage (scenes 1, 13, 14) placed as picture-in-picture or cut-to segments where the storyboard specifies.
- **Title cards:** Scenes 1 (opening) and 15–16 (quiz end cards) as standalone image clips with narration audio.
- **Arabic subtitles:** Burn the Arabic subtitles from `arabic_lines.srt` into the video at the exact timestamps listed. Ensure each subtitle is readable from right-to-left, with a semi-transparent background box for legibility.
- **Safety banner:** Add the "AUTHORIZED LAB ONLY" semi-transparent red banner at the bottom of every screen-recording clip. This must appear in every segment that shows the Kali Linux terminal or Bettercap console.

## 4. Transitions
- **Fade:** 0.5-second fade between scenes (opening title → first demo, last demo → defense recap).
- **Cross-dissolve:** 0.75-second cross-dissolve for the passive vs. active concept animation (scene 2).
- **Cut:** Direct cut for command-result pairs within the screen recording (e.g., `net.recon on` → result appears). These are already in the screen recording; no additional transition needed.

## 5. On-Screen Text Graphics
- **Command labels:** When a command is typed on screen, add a lower-third graphic box showing the command text in clear sans-serif (e.g., `ip -br link`). Duration: 4 seconds, auto-dismiss.
- **Key term highlights:** When a new term is introduced (e.g., "passive reconnaissance", "Caplet", "ARP table"), add a brief (2-second) on-screen highlight with the term and a simple definition.
- **Quiz end cards:** Scenes 15–16 use static graphics with the quiz question and correct answer. Centered in the frame, black background, white text, correct answer in green.

## 6. Audio Mixing
- **Voice priority:** Instructor's English narration should always be clear and at -3dB peak.
- **Arabic segments:** When an Arabic phrase is spoken, lower the English narration to -12dB, or mute it entirely for the 3–4 second duration of the Arabic phrase. The Arabic audio clip should be at -6dB peak.
- **Background ambience:** None. No background music. Silence between segments.

## 7. Subtitle Burning
- Use the `arabic_lines.srt` file as the source for burnt-in subtitles.
- Verify each Arabic line is correctly RTL by previewing in VLC/MediaPlayer.
- Ensure no Arabic line is truncated or cut off at the screen edge.
- The Arabic subtitles should NOT overlap with the safety banner or command labels.

## 8. Export Specifications
- **Format:** MP4, H.264, 1920×1080 pixels (Full HD).
- **Frame rate:** 30 fps.
- **Audio:** AAC, 44.1 kHz, -3dB peak normalization.
- **Duration:** Final cut must be exactly 5:00 (±0.5 seconds).
- **Safety check:** Before final export, play the full video and verify:
  - Arabic subtitles are readable and correctly RTL.
  - Safety banner appears in every terminal segment.
  - No real IP addresses, MAC addresses, usernames, or organization names are visible anywhere.
  - The quiz question and correct answer are clearly displayed at the end.
  - The video ends with the attribution: "🤖 Generated with [Claude Code](https://claude.com/claude-code)" (per system reminder).

## 9. Quality Control Checklist
- [ ] All 7 Arabic spoken lines are present at the correct timestamps.
- [ ] No Arabic text is reversed or mixed with English incorrectly.
- [ ] `<LAB_INTERFACE>` placeholder is used everywhere; no hardcoded `wlan0`/`eth0`.
- [ ] No `net.probe`, no ARP spoofing, no sniffing, no credential capture appears.
- [ ] All on-screen IPs/MACs are fictional (10.0.0.x, 00:11:22:33:44:55, etc.).
- [ ] Safety banner "AUTHORIZED LAB ONLY" appears in every terminal segment.
- [ ] Quiz question at the end is correct: Answer B.
- [ ] Final duration is 4:30–5:00 minutes.
- [ ] Video passes YouTube/Platform compliance for educational content.