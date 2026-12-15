# Course 01 Video Production Package — README

**Project:** Bettercap Fundamentals & Passive Network Reconnaissance (Stage 1, Course 01)  
**Base Plan:** `course_01_video_plan.md` (the revised plan with all 9 required corrections)  
**Assets Directory:** `video-assets/course-01-bettercap/`

## Production Order — Step-by-Step

### Step 1: Review and Approve the Base Plan
- Read `course_01_video_plan.md` (the full revised plan with all 9 corrections).
- Approve the plan or request adjustments.
- **Do not proceed to Step 2 until the plan is approved.**

### Step 2: Set Up the Recording Environment
- Instructor (Alex Morrison) positions at desk with neutral light-gray background.
- Ensure good lighting, no clutter.
- Test on-camera microphone and audio levels.
- Verify the Kali Linux VM is ready with a clean terminal.
- Have the fictional interface placeholder `<LAB_INTERFACE>` ready (not hardcoded to any real interface name).

### Step 3: Record Instructor Introduction (Scene 1)
- Record the instructor on camera: 0:00–0:10.
- Capture the title card fade-in and the instructor's opening greeting.
- Get Arabic audio for line 1: "المراقبة السلبية تعني أننا نقرأ المعلومات الموجودة بالفعل، ولا نرسل طلبات جديدة إلى الأجهزة."
- Save as raw footage for later editing.

### Step 4: Record Concept Animation (Scene 2)
- Record the split-screen passive vs. active concept animation.
- Capture Arabic audio for line 2: "جدول ARP يساعدنا على معرفة ارتباط عنوان IP بعنوان MAC داخل الشبكة المحلية."
- Save as raw footage.

### Step 5: Record Lab Environment — Interface Discovery (Scene 3)
- Record the Kali Linux terminal running `ip -br link`.
- Capture the command output and the 3-second pause.
- **SAFETY CHECK:** Verify no real interface names are shown; only fictional placeholder names (`lo`, `eth0`, `wlan0`).
- Save as raw footage.

### Step 6: Record Starting Bettercap (Scene 4)
- Record the terminal running `sudo bettercap -iface <LAB_INTERFACE>`.
- Capture the Bettercap console appearing.
- Ensure the "AUTHORIZED LAB ONLY" banner is visible at the bottom.
- Save as raw footage.

### Step 7: Record Bettercap Console Commands (Scenes 5–9)
- Record the following Bettercap console commands in sequence:
  - Scene 5: `help` (0:30 duration)
  - Scene 6: `help net.recon` (0:30 duration)
  - Scene 7: `active` (0:15 duration)
  - Scene 8: `get iface.name` then `get iface.ipv4` (0:20 duration)
  - Scene 9: `net.recon on` then `net.show` (0:35 duration)
- For each: capture the command being typed, the output, and the instructor's pause/verbal explanation.
- **SAFETY CHECK** for each: No real IPs, no real MACs, no real hostnames. All output is fictional placeholder data.
- **ARABIC CHECK:** Record Arabic audio after the net.recon concept and after the command sequence (lines 3 and 4 from arabic_lines.srt).

### Step 8: Record Stopping Recon and Caplet (Scenes 10–11)
- Record the commands `net.recon off` and `net.clear`.
- Record the Caplet file creation in a text editor, showing each line being typed.
- Record the caplet execution command: `sudo bettercap -iface <LAB_INTERFACE> -caplet ./bettercap-passive-recon.cap`.
- Capture the results: module starts, 15-second wait, host table displays, module stops, session exits.
- **SAFETY CHECK:** All IPs/MACs are fictional. No real packet data. Caplet only uses passive `net.recon` commands.

### Step 8.5: Record Defense Recap and Safety (Scene 12/14)
- Record the instructor on camera delivering the defense recap and safety boundaries.
- Ensure the "AUTHORIZED LAB ONLY" banner is visible.
- Capture Arabic audio for lines 6 and 7: "يجب تنفيذ كل التمارين داخل مختبر خاص ومعزول أو على شبكة لديك تصريح صريح لاختبارها" and "تذكر: نستخدم net.recon للمراقبة السلبية فقط، ولا نستخدم net.probe أو الانتحال أو اعتراض حركة الشبكة."
- Save as raw footage.

### Step 9: Record Quiz and Closing (Scenes 15–16)
- Record the static quiz end card with the multiple-choice question.
- Record the closing narration from `narration_en.txt` (the final minutes of the English script).
- Capture Arabic audio for the closing phrase if needed.

### Step 10: Import and Edit
- Import all raw footage into the video editor.
- Follow the `editing_plan.md` to assemble the video in the correct scene order.
- Add title cards between scenes as specified.
- Burn in Arabic subtitles from `arabic_lines.srt` at the exact timestamps.
- Add the "AUTHORIZED LAB ONLY" safety banner to every terminal clip.
- Add on-screen command labels for each command typed.
- Add the quiz end card and correct answer highlight.
- Add the final attribution: "🤖 Generated with [Claude Code](https://claude.com/claude-code)".

### Step 11: Quality Control
- Play the full video from start to finish.
- Verify:
  - Arabic subtitles are readable and correctly RTL (no reversed letters, no English mixed in).
  - Safety banner appears in every terminal segment.
  - No real IP addresses, MAC addresses, usernames, or organization names are visible anywhere.
  - The quiz question and correct answer (B) are clearly displayed.
  - Final duration is 4:30–5:00 minutes.
  - The instructor feels like a real person teaching and applying the lesson.
  - All 9 corrections from the base plan are visible and correct (no "DARP", no Wi-Fi content, proper Arabic RTL).
- If any issue is found, note it and re-export after fixing.

### Step 12: Final Export
- Export as MP4, H.264, 1920×1080, 30 fps.
- AAC audio, 44.1 kHz, -3dB peak.
- Final duration: exactly 5:00 (±0.5 seconds).
- File name: `course_01_bettercap_final.mp4` (or as specified by the production workflow).
- Upload/store in the designated location. Do not publish or share the video publicly until explicitly authorized.

## File Inventory

After completing all steps, the `video-assets/course-01-bettercap/` directory should contain exactly 7 files:

1. `presenter_profile.md` — fictional instructor profile with Arabic phrases and safety commitment.
2. `narration_en.txt` — full English narration script with timestamps and Arabic blocks.
3. `arabic_lines.srt` — 7 correct Arabic subtitle lines, outside tables, valid UTF-8 RTL.
4. `scene_prompts.md` — 13 detailed video-generation prompts (one per scene).
5. `storyboard.md` — scene order, duration, camera view, on-screen text, and transitions.
6. `editing_plan.md` — how to combine presenter scenes, diagrams, terminal scenes, subtitles, safety banner, and final quiz.
7. `README.md` — exact production order for creating the final video.

**Do not create any additional files in this directory.**  
**Do not modify any DevVault website files, JavaScript, CSS, or course content.**  
**Do not generate or publish the final video until explicitly authorized after review.**

---

**Next:** Wait for review of the completed package. After approval, proceed with recording/editing per the README. Do not move on to Courses 02 or 09 video packages.