(() => {
  'use strict';

  const C = window.AcademyCurriculum;
  const S = window.AcademyState;
  const A = window.AcademyAssessments;

  const $ = (q, r = document) => r.querySelector(q);
  const $$ = (q, r = document) => [...r.querySelectorAll(q)];
  const el = (tag, cls, ...content) => {
    const x = document.createElement(tag);
    if (cls) x.className = cls;
    const append = value => {
      if (value == null) return;
      if (Array.isArray(value)) { value.forEach(append); return; }
      if (value instanceof Node) x.append(value);
      else x.append(document.createTextNode(String(value)));
    };
    content.forEach(append);
    return x;
  };
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const rich = s => esc(s)
    .replace(/`([^`]+)`/g, '<code class="font-mono text-[.85em] bg-slate-800 text-emerald-300 px-1.5 py-.5 rounded" dir="ltr">$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong class="text-slate-100">$1</strong>')
    .replace(/\[\[([^\]]+)\]\]/g, '<span class="ar text-emerald-300" dir="rtl" lang="ar">($1)</span>');
  const para = (text, cls = 'text-slate-300 leading-7') => { const p = el('p', cls); p.innerHTML = rich(text); return p; };
  const ar = text => { const d = el('div', 'ar arbox'); d.dir = 'rtl'; d.lang = 'ar'; d.textContent = text; return d; };
  const list = (tag, items) => { const x = el(tag, 'space-y-1.5 text-slate-300 leading-7 ps-6 ' + (tag === 'ol' ? 'list-decimal' : 'list-disc')); items.forEach(v => { const li = el('li'); li.innerHTML = rich(v); x.append(li); }); return x; };
  const pill = (text, kind = 'slate') => {
    const tone = { slate: 'badge-neutral', emerald: 'badge-olive', rose: 'badge-rust', sky: 'badge-sky' }[kind] || 'badge-neutral';
    return el('span', `course-tag ${tone}`, text);
  };
  const bar = p => { const o = el('div', 'progress-track'), i = el('div', 'progress-fill'); i.style.width = Math.max(0, Math.min(100, p)) + '%'; o.append(i); return o; };
  const link = (href, text, cls = 'text-slate-300 hover:text-emerald-400') => { const a = el('a', cls, text); a.href = href; return a; };

  let toastTimer, toastEl;
  function toast(msg) {
    if (!toastEl) {
      toastEl = el('div', 'toast');
      document.body.append(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2500);
  }

  function applyArabic() {
    const on = S.preference('arabicHints') !== false;
    document.documentElement.classList.toggle('noar', !on);
    const b = $('#arBtn');
    if (b) { b.textContent = 'Arabic hints: ' + (on ? 'ON' : 'OFF'); b.setAttribute('aria-pressed', String(on)); }
  }

  function statusPill(status) {
    const map = {
      Locked: 'locked',
      'In Progress': 'in-progress',
      'Gate Ready': 'gate-ready',
      'Retry Required': 'retry',
      Mastered: 'mastered'
    };
    return el('span', `status-pill ${map[status] || 'locked'}`, status);
  }

  function stageColor(number) {
    const colors = { 0: 'slate', 1: 'sky', 2: 'green', 3: 'amber', 4: 'red', 5: 'purple' };
    return colors[number] || 'slate';
  }

  function header() {
    const h = el('header', 'site-header');
    const groups = C.stages.map(st => {
      const coursesHtml = st.courses.map(id => {
        const c = C.byId[id];
        return `<a class="nav-link" href="course.html?c=${encodeURIComponent(id)}">${c.num} · ${esc(c.title)}</a>`;
      }).join('');
      return `<div class="px-3 pt-2 text-[10px] uppercase tracking-wider text-slate-500">Stage ${st.number} · ${esc(st.title)}</div>${coursesHtml}`;
    }).join('');

    h.innerHTML = `
      <div class="header-inner">
        <a href="index.html" class="brand" aria-label="DevVault Academy Home">
          <span class="brand-mark" aria-hidden="true"></span>
          <span>
            <span class="brand-text">DevVault</span>
            <span class="brand-sub">DevVault Academy</span>
          </span>
        </a>
        <nav class="nav" aria-label="Main navigation">
          <a href="learning.html" class="nav-link">Learning paths</a>
          <a href="mistakes.html" class="nav-link" ${document.body.dataset.page === 'mistakes' ? 'aria-current="page"' : ''}>My Mistakes</a>
          <details class="nav-menu">
            <summary>Courses ▾</summary>
            <div class="nav-menu-panel" role="menu">${groups}</div>
          </details>
          <button id="arBtn" class="nav-btn" aria-pressed="true"></button>
          <a href="../index.html" class="nav-link">← DevVault</a>
        </nav>
      </div>
    `;
    return h;
  }

  function installHeader() {
    const old = $('#hdr');
    if (old) old.replaceWith(header());
    $('#arBtn')?.addEventListener('click', () => {
      S.preference('arabicHints', !(S.preference('arabicHints') !== false));
      applyArabic();
    });
    applyArabic();
  }

  function stageStatus(st) {
    if (st.number === 5) {
      if (!S.stageUnlocked(5)) return 'Locked';
      if (S.isMastered('track-a') && S.isMastered('track-b')) return 'Mastered';
      if (S.targetReady('track-a') || S.targetReady('track-b')) return 'Gate Ready';
      return 'In Progress';
    }
    return S.targetStatus(st.id);
  }

  function assessmentSummary(target) {
    const latest = S.latestAttempt(target), best = S.bestAttempt(target);
    if (!latest) return 'No gate attempts yet.';
    return `Latest ${latest.overall.toFixed(0)}% · Best ${best.overall.toFixed(0)}% · ${S.attempts(target).length} attempt${S.attempts(target).length === 1 ? '' : 's'}`;
  }

  function findCurrentPosition() {
    for (const st of C.stages) {
      if (st.number === 5) continue;
      const status = stageStatus(st);
      if (status !== 'Mastered' && status !== 'Locked') {
        return { stage: st, status };
      }
      if (status === 'Locked') {
        return { stage: st, status };
      }
    }
    const st5 = C.stages.find(s => s.number === 5);
    return { stage: st5, status: stageStatus(st5) };
  }

  function findNextAction() {
    const pos = findCurrentPosition();
    const st = pos.stage;

    if (st.number === 5) {
      const trackAReady = S.targetReady('track-a');
      const trackBReady = S.targetReady('track-b');
      const trackAMastered = S.isMastered('track-a');
      const trackBMastered = S.isMastered('track-b');

      if (!trackAMastered && trackAReady) {
        return { type: 'gate', target: 'track-a', label: 'Track A: Authorized Penetration Testing mastery gate', href: 'gate.html?target=track-a' };
      }
      if (!trackBMastered && trackBReady) {
        return { type: 'gate', target: 'track-b', label: 'Track B: Security Engineering & Detection mastery gate', href: 'gate.html?target=track-b' };
      }
      if (!trackAMastered && !trackAReady) {
        const missing = C.trackById['track-a'].courses.find(id => !S.courseProgress(id).complete);
        if (missing) return { type: 'course', target: missing, label: C.byId[missing].title, href: `course.html?c=${missing}` };
      }
      if (!trackBMastered && !trackBReady) {
        const missing = C.trackById['track-b'].courses.find(id => !S.courseProgress(id).complete);
        if (missing) return { type: 'course', target: missing, label: C.byId[missing].title, href: `course.html?c=${missing}` };
      }
      if (trackAMastered && trackBMastered) {
        return { type: 'complete', label: 'All specializations mastered', href: 'index.html' };
      }
    }

    if (pos.status === 'Locked') {
      return { type: 'locked', label: `Complete Stage ${st.number - 1} to unlock`, href: 'index.html' };
    }

    if (pos.status === 'Gate Ready') {
      return { type: 'gate', target: st.id, label: `${st.title} mastery gate`, href: `gate.html?target=${st.id}` };
    }

    if (pos.status === 'Retry Required') {
      return { type: 'gate', target: st.id, label: `Retry ${st.title} mastery gate`, href: `gate.html?target=${st.id}` };
    }

    if (pos.status === 'In Progress') {
      const incomplete = st.courses.find(id => !S.courseProgress(id).complete);
      if (incomplete) {
        return { type: 'course', target: incomplete, label: C.byId[incomplete].title, href: `course.html?c=${incomplete}` };
      }
      return { type: 'gate', target: st.id, label: `${st.title} mastery gate`, href: `gate.html?target=${st.id}` };
    }

    return { type: 'complete', label: 'Learning path complete', href: 'index.html' };
  }

  function overallProgress() {
    const allCourses = C.courses.filter(c => c.stage < 5);
    let completed = 0, total = 0;
    for (const c of allCourses) {
      const p = S.courseProgress(c.id);
      total += p.total;
      completed += p.completed;
    }
    return total ? Math.round(completed * 100 / total) : 0;
  }

  function hub() {
    const roadmap = $('#roadmap');
    const cards = $('#cards');
    const search = $('#courseSearch');
    const stageFilter = $('#stageFilter');
    const trackFilter = $('#trackFilter');
    const catFilter = $('#categoryFilter');
    const modeFilter = $('#modeFilter');
    const modeHelp = $('#modeHelp');
    let mode = 'all';

    const courseCount = $('#courseCount');
    if (courseCount) courseCount.textContent = C.courses.length;

    // Update the static, accessible dashboard elements without rebuilding the page.
    const pos = findCurrentPosition();
    const next = findNextAction();
    const progress = overallProgress();
    const heroStatus = $('#heroStatus');
    const nextTitle = $('#nextActionTitle');
    const nextDesc = $('#nextActionDesc');
    const nextLink = $('#nextActionLink');
    const progressValue = $('#progressValue');
    const progressTrack = $('#overallProgress');
    const progressFill = $('#progressFill');
    if (heroStatus) heroStatus.textContent = `STAGE ${pos.stage.number} · ${pos.stage.title}`;
    if (nextTitle) nextTitle.textContent = next.label;
    if (nextDesc) nextDesc.textContent = next.type === 'locked' ? 'Finish the stage before this one to open the next lesson.' : next.type === 'gate' ? 'Review what you learned in this stage. You need 90% to pass.' : next.type === 'course' ? 'Pick up where you left off, then complete the lesson activities.' : 'You have completed the full learning path.';
    if (nextLink) {
      nextLink.href = next.type === 'locked' ? '#learning-path' : next.href;
      nextLink.innerHTML = `${next.type === 'gate' ? 'Open stage review' : next.type === 'complete' ? 'Back to the path' : next.type === 'locked' ? 'See the stages' : 'Continue learning'} <span aria-hidden="true">→</span>`;
    }
    if (progressValue) progressValue.textContent = `${progress}%`;
    if (progressTrack) progressTrack.setAttribute('aria-valuenow', String(progress));
    if (progressFill) progressFill.style.width = `${progress}%`;

    // Stages roadmap
    C.stages.forEach(st => {
      const status = stageStatus(st);
      const box = el('article', 'stage-card' + (status === 'Locked' ? ' locked' : ''));
      const top = el('div', 'stage-header');
      const heading = el('div', 'stage-meta');
      heading.append(
        el('p', 'stage-number', `0${st.number}`),
        el('h2', 'stage-title', st.title)
      );
      top.append(heading, statusPill(status));
      box.append(top);
      box.append(ar(st.ar));
      const description = st.number === 0
        ? 'Start here. This foundation is open to everyone.'
        : st.number === 5
          ? status === 'Locked' ? 'Complete Stage 4 and pass its review to choose a specialization.' : 'Choose a specialization and complete its mastery review.'
          : status === 'Locked'
            ? `Complete Stage ${st.number - 1} and pass its review to unlock this stage.`
            : assessmentSummary(st.id);
      box.append(el('p', 'stage-desc', description));

      const actions = el('div', 'stage-actions');
      if (st.number === 5) {
        C.tracks.forEach(t => {
          const trackStatus = S.targetStatus(t.id);
          const a = link(`gate.html?target=${t.id}`, `${t.title} · ${trackStatus}`, 'stage-btn' + (trackStatus === 'Gate Ready' ? ' primary' : ''));
          a.style.borderLeftColor = `var(--track-${t.code.toLowerCase()})`;
          a.style.borderLeftWidth = '3px';
          actions.append(a);
        });
      } else {
        const label = status === 'Gate Ready' ? 'Open Gate' : status === 'Retry Required' ? 'Retry Gate' : status === 'Locked' ? 'Locked' : 'Continue';
        const a = link(`gate.html?target=${st.id}`, label, 'stage-btn' + (status === 'Gate Ready' || status === 'Retry Required' ? ' primary' : ''));
        if (status === 'Locked') a.style.pointerEvents = 'none';
        a.style.borderLeftColor = `var(--stage-${st.number})`;
        a.style.borderLeftWidth = '3px';
        actions.append(a);
      }
      box.append(actions);
      roadmap.append(box);
    });

    // Catalog filters
    [...new Set(C.courses.map(c => c.category))].sort().forEach(v => catFilter.append(new Option(v, v)));

    const draw = () => {
      const q = search.value.trim().toLowerCase();
      const sf = stageFilter.value;
      const tf = trackFilter.value;
      const cf = catFilter.value;
      cards.replaceChildren();
      const matches = C.orderedCourses
        .filter(c => mode === 'all' || c.classification === mode || c.classification === 'shared')
        .filter(c => `${c.title} ${c.description} ${c.category} ${c.keywords}`.toLowerCase().includes(q))
        .filter(c => !sf || String(c.stage) === sf)
        .filter(c => !tf || c.track === tf)
        .filter(c => !cf || c.category === cf);

      matches.forEach(c => {
        const access = S.courseAccess(c.id);
        const p = S.courseProgress(c.id);
        const a = link(`course.html?c=${encodeURIComponent(c.id)}`, '', 'course-card' + (access.unlocked ? '' : ' locked'));
        const top = el('div', 'course-card-header');
        top.append(
          el('span', 'course-path', `PATH ${String(c.pathOrder + 1).padStart(2, '0')} · COURSE ${c.num}`),
          el('span', `course-stage ${access.unlocked ? '' : 'locked'}`, `Stage ${c.stage}`)
        );
        a.append(top);
        a.append(el('h3', 'course-card-title', c.title));
        a.append(para(c.description, 'course-card-desc'));

        const tags = el('div', 'course-tags');
        const focus = c.classification === 'shared' ? 'Shared foundation' : c.classification === 'offensive' ? 'Offensive' : 'Defensive';
        tags.append(pill(focus, c.classification === 'shared' ? 'emerald' : c.classification === 'offensive' ? 'rose' : 'sky'));
        [c.level, c.category, c.duration].forEach(v => tags.append(pill(v)));
        a.append(tags);

        const prog = el('div', 'course-progress');
        const fill = el('div', 'course-progress-fill');
        fill.style.width = `${p.percent}%`;
        prog.append(
          el('div', 'course-progress-bar', fill),
          el('div', 'course-progress-text', el('span', '', `${p.percent}%`), el('span', '', p.total ? `${p.completed}/${p.total} activities · quiz best ${Math.round(p.quizBest)}%` : 'Not started'))
        );
        a.append(prog);

        if (!access.unlocked) a.append(el('p', 'course-locked-reason', access.reason));
        cards.append(a);
      });

      const filtered = Boolean(q || sf || tf || cf || mode !== 'all');
      const focusLabel = mode === 'all' ? '' : `${mode === 'offensive' ? 'Offensive' : 'Defensive'} focus · `;
      modeHelp.textContent = filtered
        ? `${focusLabel}${matches.length} ${matches.length === 1 ? 'course' : 'courses'} found${q ? ` for “${q}”` : ''}.`
        : `All ${C.courses.length} courses, in recommended learning-path order.`;

      if (!matches.length) cards.append(el('p', 'state-message', '', el('span', 'state-icon', '🔍'), el('h3', 'state-title', 'No courses match'), el('p', 'state-desc', 'Try adjusting your filters or search terms.')));
    };

    modeFilter.addEventListener('click', event => {
      const button = event.target.closest('button[data-mode]');
      if (!button) return;
      mode = button.dataset.mode;
      $$('button[data-mode]', modeFilter).forEach(b => {
        const active = b === button;
        b.setAttribute('aria-pressed', String(active));
      });
      draw();
    });

    [search, stageFilter, trackFilter, catFilter].forEach(x => x.addEventListener(x === search ? 'input' : 'change', draw));
    draw();
  }

  function command(o) {
    const d = el('div', 'cmd-block');
    const header = el('div', 'cmd-header');
    header.append(el('span', 'cmd-name', o.name || 'Lab reference'), el('span', 'cmd-lang', o.lang || 'bash'));
    const copyBtn = el('button', 'cmd-copy', 'Copy');
    copyBtn.type = 'button';
    copyBtn.onclick = async () => {
      if (o.lab && !confirm('LAB ONLY: copy this reference only for an isolated environment or systems you are explicitly authorized to test.')) return;
      try { await navigator.clipboard.writeText(o.code); toast('Copied'); } catch (_) { toast('Clipboard unavailable'); }
    };
    header.append(copyBtn);
    d.append(header);
    const pre = el('pre', '', el('code', '', o.code));
    pre.dir = 'ltr';
    d.append(pre);
    if (o.why) d.append(el('p', 'cmd-why', '', el('strong', '', 'Why: '), o.why));
    if (o.ar) d.append(ar(o.ar));
    return d;
  }

  const visualGuides = {
    'computer-fundamentals': { title: 'Where application work happens', steps: [['Storage', 'Keeps files between sessions.'], ['Memory', 'Holds active work temporarily.'], ['Processor', 'Runs instructions while the OS coordinates resources.']], remember: 'A busy resource is a clue to investigate, not a diagnosis.', ar: 'التخزين يحفظ، والذاكرة تحفظ العمل مؤقتًا، والمعالج ينفذ التعليمات.' },
    'networking-fundamentals': { title: 'How a web request reaches a site', steps: [['DNS', 'Finds a network address for the name.'], ['Router', 'Forwards packets toward another network.'], ['HTTPS', 'Protects the web connection and checks the host certificate.']], remember: 'DNS and HTTPS solve different problems; neither proves a site is honest.', ar: 'DNS يعثر على العنوان، والموجّه يمرر البيانات، وHTTPS يحمي الاتصال.' },
    'operating-systems': { title: 'How an app gets controlled access', steps: [['User', 'Signs in with an identity.'], ['Process', 'Runs the application.'], ['Permission', 'Limits files and resources the process can use.']], remember: 'Use the least privilege needed for the task.', ar: 'الهوية تشغّل العملية، والصلاحيات تحدد ما تستطيع الوصول إليه.' },
    'command-line': { title: 'What happens when you type a command', steps: [['Terminal', 'Receives your text input.'], ['Shell', 'Interprets the command and parameters.'], ['System', 'Runs it with your account permissions and returns output.']], remember: 'Read the command before you run it, especially if it changes files.', ar: 'الطرفية تستقبل الأمر، والصدفة تفسره، والنظام ينفذه بصلاحيات حسابك.' },
    'html-fundamentals': { title: 'Build a page that people and browsers can understand', steps: [['Structure', 'Place content in meaningful page regions.'], ['Label', 'Give each form field a clear, connected label.'], ['Check', 'The server validates submitted data too.']], remember: 'Good structure helps assistive tools; a label is not a security check.', ar: 'الصفحة لها هيكل واضح، وكل حقل له اسم، والخادم يتحقق من البيانات.' },
    'javascript-fundamentals': { title: 'Follow what happens after a user action', steps: [['Action', 'A person clicks or submits a form.'], ['Handler', 'A function receives the event and checks the value.'], ['Display', 'Show plain text safely with textContent.']], remember: 'Treat user input as data, not as page markup.', ar: 'تعامل مع إدخال المستخدم كبيانات، وليس ككود للصفحة.' },
    'python-fundamentals': { title: 'Turn a file into a useful, checked result', steps: [['Read', 'Open an approved local sample.'], ['Check', 'Parse it and handle missing or invalid values.'], ['Report', 'Show a clear result and any errors.']], remember: 'Reading a file does not make its contents trustworthy.', ar: 'اقرأ الملف، افحص بياناته، ثم اعرض النتيجة بوضوح.' },
    'kali': { title: 'Keep the learning environment separate', steps: [['Isolate', 'Use a virtual machine for the lab.'], ['Update', 'Use the official repositories.'], ['Record', 'Take notes and restore a known snapshot.']], remember: 'Kali is a toolkit; isolation and authorization still matter.', ar: 'استخدم كالي داخل جهاز افتراضي معزول، وبمصادر رسمية.' },
    'http-web-security': { title: 'A browser request travels to a server and back', steps: [['Request', 'The browser asks for a page or action.'], ['Response', 'The server returns content, headers, and cookies.'], ['Policy', 'The browser applies rules; the app still checks access.']], remember: 'Browser policies such as CORS do not replace sign-in or authorization.', ar: 'المتصفح يرسل طلبًا، والخادم يرد؛ وسياسات المتصفح لا تغني عن التحقق من الصلاحية.' },
    'network-logs': { title: 'Use context before deciding an event is suspicious', steps: [['Baseline', 'Learn what normal activity looks like.'], ['Notice', 'Record the unusual event and its source.'], ['Verify', 'Compare with another log or asset owner.']], remember: 'An unusual event is a lead to verify, not proof of compromise.', ar: 'الحدث الغريب بداية للتحقق، وليس دليلًا وحده على الاختراق.' },
    'osint': { title: 'Research carefully and keep evidence traceable', steps: [['Question', 'Write the lawful question and scope.'], ['Source', 'Use public sources and record where they came from.'], ['Verify', 'Compare independent sources and minimize personal data.']], remember: 'Publicly visible information can still be sensitive.', ar: 'ظهور المعلومة للعامة لا يعني جمعها بلا حدود.' },
    'bettercap': { title: 'Keep network learning inside an approved scope', steps: [['Scope', 'Use only a lab or written authorization.'], ['Observe', 'Record what the approved environment shows.'], ['Defend', 'Compare with inventory and monitoring records.']], remember: 'A tool name never grants permission to use it.', ar: 'اسم الأداة لا يعني وجود تصريح لاستخدامها.' },
    'wireshark': { title: 'Read a capture without changing the evidence', steps: [['Capture', 'Use an approved, limited time window.'], ['Filter', 'Narrow the packets shown on screen.'], ['Corroborate', 'Compare with endpoint or server logs.']], remember: 'A display filter hides packets from view; it does not remove them from the capture.', ar: 'مرشح العرض يخفي بعض الحزم عن الشاشة فقط، ولا يحذفها من ملف الالتقاط.' },
    'network-defenses': { title: 'Name resolution and web identity are separate checks', steps: [['Resolve', 'DNS finds an address for a name.'], ['Validate', 'DNSSEC can authenticate DNS data.'], ['Connect', 'HTTPS validates the web certificate and protects the connection.']], remember: 'DNSSEC does not encrypt DNS queries or prove a website is safe.', ar: 'DNSSEC لا يشفر الاستعلام ولا يثبت أن الموقع آمن.' },
    'scanning': { title: 'A safe assessment starts before any scan', steps: [['Authorize', 'Write targets, timing, exclusions, and stop rules.'], ['Inventory', 'Review approved, low-impact observations.'], ['Verify', 'Confirm findings with the system owner.']], remember: 'A scan result is an observation, not proof of a vulnerability.', ar: 'نتيجة الفحص ملاحظة تحتاج إلى تحقق، وليست إثباتًا وحدها.' },
    'web-scanning': { title: 'Turn a finding into a safe, verifiable fix', steps: [['Review', 'Use a staging app and a fictional finding.'], ['Fix', 'Change the code or configuration that caused it.'], ['Retest', 'Check the fix with a safe regression test.']], remember: 'A scanner report needs review before it becomes a confirmed finding.', ar: 'راجع نتيجة الفحص، أصلح السبب، ثم أعد الاختبار بأمان.' },
    'beef': { title: 'Browser security depends on several boundaries', steps: [['Page', 'A page runs within its browser origin.'], ['Boundary', 'The browser limits access across origins.'], ['Defend', 'Use safe output, CSP, updates, and session controls.']], remember: 'CSP helps, but does not replace safe code or session protection.', ar: 'سياسة CSP مفيدة، لكنها لا تعوض الكود الآمن وحماية الجلسات.' },
    'file-threats': { title: 'Treat an unexpected file as unknown until checked', steps: [['Context', 'Check who sent it and why.'], ['Inspect', 'Review type, provenance, and metadata safely.'], ['Contain', 'Use an approved isolated process if it remains suspicious.']], remember: 'A file name or image preview cannot prove a file is safe.', ar: 'اسم الملف أو معاينته لا يثبتان أنه آمن.' },
    'wireless': { title: 'A wireless connection has a client, access point, and policy', steps: [['Client', 'A device looks for an approved network.'], ['Access point', 'Authentication and encryption protect the link.'], ['Network', 'Segmentation limits what a connected device can reach.']], remember: 'A familiar network name alone does not prove the access point is trusted.', ar: 'اسم الشبكة وحده لا يثبت أن نقطة الوصول موثوقة.' },
    'endpoint-linux-hardening': { title: 'Reduce what an account or service can do', steps: [['Identity', 'Identify the user or service account.'], ['Permission', 'Grant only access needed for its role.'], ['Baseline', 'Review changes against an approved configuration.']], remember: 'Least privilege reduces impact while keeping required work available.', ar: 'امنح كل حساب الصلاحيات التي يحتاجها فقط.' },
    'incident-response-hunting': { title: 'Move from an alert to a careful response', steps: [['Prepare', 'Know the contact and response plan.'], ['Investigate', 'Build a timeline from preserved evidence.'], ['Respond', 'Contain, recover, and record what changed.']], remember: 'Separate observed facts from hypotheses before acting.', ar: 'افصل ما رأيته فعلًا عن تفسيرك له قبل اتخاذ إجراء.' },
    'pentest-methodology': { title: 'An assessment is bounded by written rules', steps: [['Rules', 'Confirm written scope and stop conditions.'], ['Observe', 'Use the least disruptive approved method.'], ['Evidence', 'Record time, method, finding, and limits.']], remember: 'Stop when a target or impact falls outside the written scope.', ar: 'توقف إذا خرج الهدف أو الأثر عن النطاق المكتوب.' },
    'owasp-safe-labs': { title: 'Application controls work together', steps: [['Input', 'Treat browser input as untrusted.'], ['Server', 'Check identity and authorization on each request.'], ['Data', 'Use safe queries and encode output for its context.']], remember: 'Client-side checks improve usability; the server enforces security.', ar: 'فحص المتصفح يحسن الاستخدام، والخادم يفرض الحماية.' },
    'privilege-defenses': { title: 'A permission path can increase an account’s impact', steps: [['Account', 'Identify the user or service.'], ['Access', 'Review groups, files, services, and assigned roles.'], ['Reduce', 'Remove unnecessary rights and verify the result.']], remember: 'Review effective permissions; a checklist alone cannot prove safety.', ar: 'راجع الصلاحيات الفعلية، ولا تعتمد على قائمة عامة فقط.' },
    'pentest-reporting': { title: 'Make a finding easy for another person to verify', steps: [['Finding', 'State what was observed and where.'], ['Impact', 'Explain the evidence-based consequence.'], ['Fix', 'Recommend a change and a safe retest.']], remember: 'Separate evidence, assumptions, severity, and uncertainty.', ar: 'افصل بين الدليل والافتراض والأثر ودرجة اليقين.' },
    'threat-modeling': { title: 'Start a threat model with what the system contains', steps: [['Assets', 'Name important data and services.'], ['Boundaries', 'Show where identity or data crosses trust zones.'], ['Controls', 'Choose defenses and decide how to verify them.']], remember: 'Update the model when the system or its trust boundaries change.', ar: 'حدّث النموذج عند تغير النظام أو حدود الثقة.' },
    'identity-access': { title: 'Access links a person to a resource through policy', steps: [['Identity', 'Establish who or what is requesting access.'], ['Policy', 'Check authentication and authorization rules.'], ['Resource', 'Grant only the intended action.']], remember: 'Authentication answers who; authorization answers what they may do.', ar: 'المصادقة تحدد من أنت، والتفويض يحدد ما يمكنك فعله.' },
    'tls-pki': { title: 'A secure connection depends on certificate checks', steps: [['Name', 'Does the certificate match the requested host?'], ['Chain', 'Does it chain to a trusted issuer?'], ['Time', 'Is it currently valid and not expired?']], remember: 'Do not bypass certificate warnings to make a connection work.', ar: 'لا تتجاوز تحذير الشهادة لمجرد تشغيل الاتصال.' },
    'secure-cicd': { title: 'Verify how a released artifact was built', steps: [['Source', 'Review and protect the approved change.'], ['Build', 'Use an isolated, permission-limited builder.'], ['Release', 'Verify signed provenance before deployment.']], remember: 'Know which source and build process produced the artifact.', ar: 'تحقق من المصدر وعملية البناء التي أنتجت الملف.' },
    'detection-engineering': { title: 'A detection starts with a testable question', steps: [['Hypothesis', 'Describe behavior that would matter.'], ['Telemetry', 'Name the fields needed to observe it.'], ['Analytic', 'Test the alert and review false positives.']], remember: 'A rule cannot detect what its telemetry does not collect.', ar: 'لا تستطيع القاعدة كشف معلومة لا تجمعها السجلات.' },
    'container-kubernetes': { title: 'A workload needs limits on identity and runtime access', steps: [['Image', 'Track the approved image and its source.'], ['Identity', 'Limit the service account and permissions.'], ['Runtime', 'Constrain the pod and network policy.']], remember: 'Apply least privilege at the image, workload, identity, and network layers.', ar: 'طبّق أقل صلاحية على الصورة والهوية والشبكة.' }
  };

  function visualExplainer(courseId) {
    const guide = visualGuides[courseId] || { title: 'A safe way to learn this topic', steps: [['Scope', 'Know what is allowed.'], ['Observe', 'Write down what you can verify.'], ['Improve', 'Choose a safe control and check it.']], remember: 'If the scope is unclear, pause and ask the system owner.' };
    const figure = el('figure', 'visual-explainer');
    figure.append(el('figcaption', 'visual-heading', el('span', 'visual-kicker', 'THE IDEA, IN THREE STEPS'), el('strong', '', guide.title)));
    const flow = el('ol', 'visual-flow');
    guide.steps.forEach((step, index) => {
      const copy = el('div', 'visual-step-copy', el('h3', '', step[0]), el('p', '', step[1]));
      flow.append(el('li', 'visual-step', el('span', 'visual-step-number', `0${index + 1}`), copy));
    });
    figure.append(flow, el('p', 'visual-takeaway', el('strong', '', 'Remember: '), guide.remember));
    if (guide.ar) {
      const arabic = el('p', 'ar visual-ar', guide.ar);
      arabic.dir = 'rtl'; arabic.lang = 'ar';
      figure.append(arabic);
    }
    return figure;
  }

  function stepGuidance(sectionId) {
    const guide = {
      overview: ['Start with the main idea and what you should understand by the end.', 'ابدأ بالفكرة الأساسية، ثم اعرف ما الذي ستتعلمه في هذا الدرس.'],
      concepts: ['Use the three-step diagram as a simple mental model.', 'اتبع الرسم من الخطوة الأولى إلى الثالثة؛ كل خطوة تبني على التي قبلها.'],
      practice: ['Follow the example in order. Keep it inside the approved lab.', 'طبّق الخطوات بالترتيب داخل مختبرك المصرح به فقط.'],
      'threat-model': ['Notice how each risk could affect the system or its users.', 'اسأل نفسك: ما الشيء الذي قد يتضرر؟ ومن قد يتأثر؟'],
      detection: ['Separate what you observed from what you think it means.', 'اكتب ما شاهدته أولًا، ثم افصل عنه تفسيرك، وابحث عن دليل يؤكده.'],
      mitigation: ['Choose a control, then decide how you will verify it worked.', 'حدد وسيلة حماية، ثم اذكر كيف ستتأكد أنها نجحت.'],
      quiz: ['Try to answer from memory, then read the explanation.', 'أجب من ذاكرتك أولًا، وبعدها اقرأ سبب صحة الإجابة أو خطئها.'],
      guide: ['Check what you need before starting and what you should be able to explain.', 'راجع المتطلبات، وحدد ما يجب أن تستطيع شرحه بعد الدرس.'],
      architecture: ['Follow the system boundaries before looking at individual risks.', 'افهم مكونات النظام وحدودها أولًا، ثم انتقل إلى المخاطر.'],
      risks: ['Read each failure mode as a warning sign to recognize and prevent.', 'اقرأ كل خطر كعلامة تحذير: كيف يظهر؟ وكيف نمنعه؟'],
      exercise: ['Work through the fictional scenario; no live system is involved.', 'حل المثال الافتراضي خطوة خطوة؛ لا يوجد اتصال بنظام حقيقي.'],
      review: ['Use this list to see whether you can explain the important ideas.', 'استخدم القائمة لتتأكد أنك قادر تشرح الأفكار بأسلوبك.']
    };
    return guide[sectionId] || ['Read the short explanation, then continue to the next step.', 'اقرأ الشرح المختصر، ثم انتقل للخطوة التالية.'];
  }

  function item(node, course, id, refresh) {
    const type = node[0], v = node[1];
    if (type === 'p') return para(v);
    if (type === 'h') return el('h3', 'text-lg font-semibold text-slate-100 mt-7 mb-2', v);
    if (type === 'ul' || type === 'ol') return list(type, v);
    if (type === 'ar') return ar(v);
    if (type === 'warn') {
      const d = el('div', 'warning-box');
      d.append(el('h4', 'font-semibold mb-2', '⚠ ' + v));
      (node[2] || []).forEach(t => d.append(para(t, 'text-amber-100/90 leading-7')));
      if (node[3]) d.append(ar(node[3]));
      return d;
    }
    if (type === 'refs') {
      const list = el('div', 'refs resource-list');
      v.forEach(([t, u, why, language, access, verified]) => {
        const card = el('article', 'resource-card');
        const a = link(u, t, 'resource-link');
        a.target = '_blank'; a.rel = 'noopener noreferrer';
        card.append(el('h4', 'font-semibold mb-2', t), el('p', 'leading-7', why || 'مرجع مرتبط بموضوع هذه الدورة؛ افتح الجزء المطابق للدرس.'), a);
        if (language || access || verified) {
          const notes = [language && 'اللغة: ' + language, access && 'الوصول: ' + access, verified && 'تاريخ التحقق: ' + verified].filter(Boolean);
          card.append(el('p', 'resource-meta', notes.join(' · ')));
        }
        list.append(card);
      });
      return list;
    }
    if (type === 'prob') {
      const d = el('div', 'rounded-xl border border-slate-800 bg-slate-900 p-4 my-4');
      d.append(el('h3', 'font-semibold mb-2', v.t), para(`Possible cause: ${v.cause}`), para(`Solution: ${v.fix}`));
      if (v.cmd) d.append(command(v.cmd));
      return d;
    }
    if (type === 'cmd') return command(v);
    if (type === 'quiz') return courseQuiz(course, id, refresh);
    return null;
  }

  function courseQuiz(course, id, refresh) {
    const box = el('div', 'quiz-container');
    let index = 0, correct = 0;
    const answers = [];

    const draw = () => {
      box.replaceChildren();
      if (index >= course.quiz.length) {
        const percent = correct * 100 / course.quiz.length;
        S.recordQuiz(id, { score: correct, total: course.quiz.length, percent, answers });
        if (percent >= (C.passMark || 90)) S.setActivity(id, 'quiz', true);
        refresh();
        box.append(
          el('h3', 'text-xl font-semibold text-center', `Score: ${correct}/${course.quiz.length} (${percent.toFixed(0)}%)`),
          para(percent >= (C.passMark || 90) ? 'Course quiz passed. Complete the remaining activities to make the gate available.' : 'Review the explanations and retry. Incorrect answers were added to My Mistakes.', 'text-slate-300 my-3 text-center')
        );
        const r = el('button', 'next-step-action', 'Retake');
        r.onclick = () => { index = 0; correct = 0; answers.length = 0; draw(); };
        box.append(r);
        return;
      }
      const q = course.quiz[index];
      box.append(
        el('div', 'quiz-progress', '', el('span', '', `Question ${index + 1} of ${course.quiz.length}`), el('span', '', `${Math.round((index / course.quiz.length) * 100)}%`)),
        el('p', 'quiz-question-text', '', q.q)
      );
      const conf = el('div', 'quiz-confidence');
      const sel = el('select');
      ['low', 'medium', 'high'].forEach(v => sel.append(new Option(`Confidence: ${v}`, v)));
      conf.append(sel);
      box.append(conf);

      const opts = el('div', 'quiz-options');
      q.o.forEach((option, k) => {
        const label = el('label', 'quiz-option');
        const input = el('input');
        input.type = 'radio'; input.name = `q-${id}-${index}`; input.value = String(k);
        input.onchange = () => {
          $$('input[name="' + input.name + '"]', opts).forEach(x => x.disabled = true);
          const ok = k === q.a;
          if (ok) correct++;
          const btns = $$('.quiz-option', opts);
          btns[q.a].classList.add('correct');
          if (!ok) { label.classList.add('incorrect'); S.addWeakness({ questionId: `course-${id}-${index}`, courseId: id, targetId: id, topic: C.byId[id].category, question: q.q, selected: option, correctAnswer: q.o[q.a], explanation: q.e, confidence: sel.value }); }
          answers.push({ index, selected: k, correct: ok, confidence: sel.value });
          box.append(para((ok ? 'Correct. ' : 'Not quite. ') + q.e, 'quiz-explanation'));
          const next = el('button', 'next-step-action', index + 1 < course.quiz.length ? 'Next' : 'See Score');
          next.onclick = () => { index++; draw(); };
          box.append(el('div', 'quiz-next', next));
        };
        label.append(input, el('span', '', option));
        opts.append(label);
      });
      box.append(opts);
    };
    draw();
    return box;
  }

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      if (document.querySelector(`script[data-course-module="${src}"]`)) return resolve();
      const s = el('script'); s.src = src; s.dataset.courseModule = src; s.onload = resolve; s.onerror = reject; document.head.append(s);
    });
  }

  function coursePage() {
    const id = new URLSearchParams(location.search).get('c');
    const meta = C.byId[id];
    const app = $('#app');
    if (!meta) { app.append(para('Course not found.', 'text-center text-slate-400 py-20')); return; }
    const access = S.courseAccess(id);
    if (!access.unlocked) {
      const d = el('section', 'container-narrow section text-center');
      d.append(statusPill('Locked'), el('h1', 'text-3xl font-bold mt-4', meta.title), para(access.reason, 'my-3 text-slate-300'), link('index.html', 'Return to learning path', 'next-step-action'));
      app.append(d);
      return;
    }
    loadScript(meta.module).then(() => buildCourse(window.COURSES[id], meta)).catch(() => app.append(para('Could not load this course.', 'text-rose-300')));
  }

  function buildCourse(rawCourse, meta) {
    const course = C.prepareCourse(rawCourse);
    const app = $('#app');
    const sections = course.sections;
    document.title = `${course.title} | DevVault Academy`;
    S.registerActivities(meta.id, sections.map(s => s.id));

    const hero = el('section', 'course-hero');
    const chips = el('div', 'course-meta');
    [meta.level, meta.category, meta.duration, `Stage ${meta.stage}`, meta.classification === 'shared' ? 'Shared foundation' : meta.classification].forEach(v => chips.append(pill(v)));
    hero.append(
      el('p', 'font-mono text-xs text-emerald-400', `PATH ${String(meta.pathOrder + 1).padStart(2, '0')} · COURSE ${meta.num}`),
      el('h1', 'text-3xl font-bold mt-1', course.title),
      chips,
      para(course.desc || meta.description),
      ar(course.ar || 'تلميحات عربية مفعلة افتراضيًا.')
    );

    const layout = el('div', 'course-layout');
    const side = el('aside', 'course-sidebar');
    const main = el('main', 'course-main');

    const progressText = el('p', 'sidebar-progress-text');
    const progressBar = bar(0);
    const sideProg = el('div', 'sidebar-progress');
    sideProg.append(progressText, progressBar);

    const nav = el('nav', 'sidebar-nav');
    const buttons = {};
    sections.forEach(s => {
      const a = el('a', 'sidebar-nav-link', '');
      a.href = '#' + s.id;
      const mark = el('span', 'sidebar-nav-mark', String(nav.childElementCount + 1).padStart(2, '0'));
      a.append(mark, el('span', '', s.short));
      a._mark = mark;
      buttons[s.id] = a;
      nav.append(a);
    });

    const sideNext = el('div', 'sidebar-next');
    side.append(sideProg, nav, sideNext);

    let current, inlineNext = null;

    const paintNext = box => {
      box.replaceChildren();
      const p = S.courseProgress(meta.id);
      if (!p.complete) return;
      const step = C.nextStep(meta.id);
      if (!step) return;
      const href = step.type === 'course' ? `course.html?c=${step.id}` : `gate.html?target=${step.id}`;
      const title = step.type === 'course' ? 'Next Course' : 'Continue to mastery gate';
      box.className = 'next-step';
      box.innerHTML = `
        <div class="next-step-info">
          <div class="next-step-label">Course complete</div>
          <h3 class="next-step-title">${esc(step.label)}</h3>
          <p class="next-step-desc">${step.type === 'course' ? 'Continue directly without returning to the catalog.' : 'Complete the gate to unlock the next stage.'}</p>
        </div>
        <a href="${esc(href)}" class="next-step-action">${title} →</a>
      `;
    };

    const refresh = () => {
      const p = S.courseProgress(meta.id);
      const state = S.course(meta.id);
      progressText.textContent = `${p.percent}% complete · quiz best ${Math.round(p.quizBest)}% (pass: ${C.passMark || 90}%)`;
      progressBar.firstChild.style.width = p.percent + '%';
      sections.forEach(sec => {
        buttons[sec.id]._mark.textContent = state.completedActivities?.[sec.id] ? '✓' : String(sections.indexOf(sec) + 1).padStart(2, '0');
        buttons[sec.id].classList.toggle('current', current === sec.id);
        buttons[sec.id].classList.toggle('completed', !!state.completedActivities?.[sec.id]);
      });
      paintNext(sideNext);
      if (inlineNext) paintNext(inlineNext);
    };

    const show = id => {
      const index = Math.max(0, sections.findIndex(s => s.id === id));
      const sec = sections[index];
      current = sec.id;
      const sectionIndex = index + 1;
      const stepIntro = el('div', 'lesson-step-heading',
        el('p', 'lesson-step-label', `STEP ${String(sectionIndex).padStart(2, '0')} / ${String(sections.length).padStart(2, '0')}`),
        el('p', 'step-guidance', stepGuidance(sec.id)[0]),
        el('p', 'step-guidance-ar ar', stepGuidance(sec.id)[1])
      );
      const contentItems = sec.items.map(n => item(n, course, meta.id, refresh));
      if (index === 1) contentItems.unshift(visualExplainer(meta.id));
      main.replaceChildren(
        stepIntro,
        el('header', '', el('h2', 'course-section-title', sec.title)),
        el('div', 'course-content', '', ...contentItems),
        el('label', 'activity-complete', '', (() => {
          const cb = el('input'); cb.type = 'checkbox'; cb.checked = !!S.course(meta.id).completedActivities?.[sec.id];
          cb.onchange = () => {
            if (sec.id === 'quiz' && cb.checked && S.courseProgress(meta.id).quizBest < (C.passMark || 90)) { cb.checked = false; return toast('Score at least 90% on the course quiz before completing this activity.'); }
            S.setActivity(meta.id, sec.id, cb.checked); refresh();
          };
          return cb;
        })(), el('span', '', 'I have finished this step')),
        (() => { inlineNext = el('div'); return inlineNext; })(),
        el('nav', 'lesson-nav', '', index ? link('#' + sections[index - 1].id, '← ' + sections[index - 1].short) : el('span'), index < sections.length - 1 ? link('#' + sections[index + 1].id, sections[index + 1].short + ' →') : el('span'))
      );
      refresh();
      window.scrollTo({ top: 0 });
    };

    layout.append(side, main);
    app.replaceChildren(hero, layout);
    addEventListener('hashchange', () => show(location.hash.slice(1)));
    show(location.hash.slice(1) || sections[0].id);
  }

  function gatePage() {
    const targetId = new URLSearchParams(location.search).get('target');
    const target = C.stageById[targetId] || C.trackById[targetId];
    const app = $('#app');
    if (!target) { app.append(para('Assessment not found.', 'text-center py-20')); return; }
    const stage = C.stageById[targetId] || C.stageById['stage-5'];
    const status = S.targetStatus(targetId);

    const hero = el('section', 'gate-hero');
    hero.append(
      el('p', 'font-mono text-xs text-emerald-400', 'MASTERY GATE'),
      el('h1', 'gate-title', target.title),
      ar(target.ar),
      para('Pass mark: 90%. For Stage 3 and above, current and retention sections must each reach 90%, and the overall score must reach 90%. Exactly 90% passes; anything below 90% fails.', 'gate-desc')
    );
    app.append(hero);

    const summary = el('section', 'gate-summary');
    summary.append(statusPill(status), para(assessmentSummary(targetId), 'mt-3 text-slate-300'));

    const history = S.attempts(targetId).slice(-5).reverse();
    if (history.length) {
      const table = el('div', 'gate-history');
      table.innerHTML = '<h2 class="text-lg font-semibold mb-3">Recent Attempts</h2><div class="overflow-x-auto"><table class="gate-history-table"><thead class="text-slate-400"><tr><th class="py-2">Attempt</th><th>Overall</th><th>Current</th><th>Retention</th><th>Result</th></tr></thead><tbody>' +
        history.map((a, i) => `<tr class="border-t border-slate-800"><td class="py-2 pe-3">#${S.attempts(targetId).length - i}</td><td class="py-2 pe-3">${a.overall.toFixed(0)}%</td><td class="py-2 pe-3">${a.current.toFixed(0)}%</td><td class="py-2 pe-3">${a.retention.toFixed(0)}%</td><td class="py-2 pe-3 ${a.passed ? 'pass' : 'fail'}">${a.passed ? 'Passed' : 'Retry'}</td></tr>`).join('') +
        '</tbody></table></div>';
      summary.append(table);
    }
    app.append(summary);

    if (status === 'Locked') return app.append(para(`Master Stage ${stage.number - 1} first.`, 'text-amber-300 text-center py-4'));
    if (!S.targetReady(targetId)) {
      const missing = target.courses.filter(id => !S.courseProgress(id).complete);
      app.append(el('h2', 'text-xl font-semibold mb-3 text-center', 'Complete required courses first'));
      const ul = el('ul', 'space-y-2 max-w-xl mx-auto');
      missing.forEach(id => {
        const p = S.courseProgress(id);
        const li = el('li');
        li.append(link(`course.html?c=${id}`, `${C.byId[id].title} — ${p.percent}% activities, quiz ${Math.round(p.quizBest)}%`, 'block rounded-lg border border-slate-800 bg-slate-900 px-4 py-3 hover:border-emerald-500'));
        ul.append(li);
      });
      app.append(ul);
      return;
    }
    const start = el('button', 'next-step-action gate-start', 'Start randomized assessment');
    start.onclick = () => renderAssessment(app, targetId);
    app.append(start);
  }

  function renderAssessment(app, targetId) {
    const attempt = A.createAttempt(targetId);
    const form = el('form', 'assessment-form space-y-5');
    const answers = {}, conf = {};

    app.replaceChildren();
    app.append(
      el('p', 'font-mono text-xs text-emerald-400', 'MASTERY ASSESSMENT'),
      el('h1', 'text-3xl font-bold mb-2', C.stageById[targetId]?.title || C.trackById[targetId].title),
      para(`${attempt.questions.length} questions · no duplicates · answers are randomized where safe.`)
    );

    attempt.questions.forEach((q, i) => {
      const field = el('fieldset', 'assessment-question');
      const head = el('div', 'assessment-question-header');
      head.append(el('span', 'assessment-question-number', `${i + 1}.`), el('span', 'assessment-question-section ' + q.section, q.section === 'retention' ? 'Retention' : 'Current'));
      field.append(head, el('p', 'assessment-question-text', q.q));

      const opts = el('div', 'assessment-options');
      const multi = q.type === 'multiple';
      q.options.forEach((opt, k) => {
        const label = el('label', 'assessment-option');
        const input = el('input');
        input.type = multi ? 'checkbox' : 'radio';
        input.name = q.id; input.value = String(k);
        input.onchange = () => { answers[q.id] = multi ? $$(`input[name="${CSS.escape(q.id)}"]:checked`, field).map(x => Number(x.value)) : [k]; };
        label.append(input, el('span', '', opt));
        opts.append(label);
      });
      field.append(opts);

      const confDiv = el('div', 'assessment-confidence');
      const sel = el('select');
      ['low', 'medium', 'high'].forEach(v => sel.append(new Option(`Confidence: ${v}`, v)));
      sel.onchange = () => conf[q.id] = sel.value;
      conf[q.id] = 'low';
      confDiv.append(sel);
      field.append(confDiv);

      form.append(field);
    });

    const submit = el('button', 'next-step-action assessment-submit', 'Submit assessment');
    submit.type = 'submit';
    form.append(submit);

    form.onsubmit = e => {
      e.preventDefault();
      if (attempt.questions.some(q => !(answers[q.id] || []).length)) return toast('Answer every question before submitting.');
      const result = A.grade(attempt, answers);
      S.recordAssessment(targetId, { overall: result.overall, current: result.current, retention: result.retention, right: result.right, total: result.total, passed: result.passed, questionIds: attempt.questions.map(q => q.sourceId || q.id) });
      result.rows.filter(r => !r.correct).forEach(r => {
        const q = attempt.questions.find(x => x.id === r.questionId);
        S.addWeakness({ questionId: r.sourceId, targetId, topic: r.topic, question: r.question, selected: r.selected.map(i => q.options[i]).join('; '), correctAnswer: r.expected.map(i => q.options[i]).join('; '), explanation: r.explanation, confidence: conf[q.id] });
      });
      renderResult(app, result);
    };
    app.append(form);
  }

  function renderResult(app, r) {
    app.replaceChildren();
    const d = el('section', 'result-card ' + (r.passed ? 'passed' : 'failed'));
    d.append(
      el('span', 'result-icon', r.passed ? '✓' : '✕'),
      el('h1', 'result-title', r.passed ? 'Gate passed' : 'Gate not passed'),
      el('p', '', `Overall ${r.overall.toFixed(0)}% · Current ${r.current.toFixed(0)}% · Retention ${r.retention.toFixed(0)}% · ${r.right}/${r.total} correct`, { class: 'result-scores' }),
      el('p', 'result-message', r.passed ? 'You have mastered this stage. Continue to the next course or specialization.' : 'Review My Mistakes, revisit the related course sections, then take a new randomized attempt.'),
      el('div', 'result-actions', '',
        link('index.html', 'Return to learning path', 'result-btn primary'),
        link('mistakes.html', 'Review mistakes', 'result-btn')
      )
    );
    app.append(d);
  }

  function mistakesPage() {
    const app = $('#app');
    const top = el('section', 'mistakes-header');
    top.append(el('h1', 'mistakes-title', 'My Mistakes & Weaknesses'), para('Incorrect answers are grouped by stable question ID. Repeated mistakes increase the count instead of creating duplicates.'), ar('يمكنك مراجعة الأخطاء وتغيير حالتها أو تصديرها دون إرسال بياناتك إلى أي خادم.'));
    app.append(top);

    const controls = el('div', 'mistakes-filters');
    const search = el('input'); search.placeholder = 'Search mistakes…'; search.className = 'w-full rounded-lg bg-slate-900 border border-slate-800 px-3 py-2';
    const status = el('select'); ['', 'unreviewed', 'reviewing', 'resolved'].forEach(v => status.append(new Option(v || 'All review states', v))); status.className = 'rounded-lg bg-slate-900 border border-slate-800 px-3 py-2';
    const topic = el('select'); topic.className = 'rounded-lg bg-slate-900 border border-slate-800 px-3 py-2';
    const exportBtn = el('button', 'rounded-lg border border-slate-700 px-3 py-2', 'Export');
    controls.append(el('div', 'mistakes-filter', search), el('div', 'mistakes-filter', status), el('div', 'mistakes-filter', topic), exportBtn);
    app.append(controls);

    const listBox = el('div', 'mistakes-list');
    app.append(listBox);

    const weaknesses = () => Object.values(S.load().weaknesses);
    [...new Set(weaknesses().map(x => x.topic).filter(Boolean))].sort().forEach(v => topic.append(new Option(v, v)));
    topic.prepend(new Option('All topics', ''));

    const draw = () => {
      const q = search.value.toLowerCase(), st = status.value, tp = topic.value;
      listBox.replaceChildren();
      const rows = weaknesses().filter(x => !st || x.status === st).filter(x => !tp || x.topic === tp).filter(x => JSON.stringify(x).toLowerCase().includes(q));
      rows.forEach(w => {
        const card = el('article', 'mistake-card');
        const head = el('div', 'mistake-header');
        head.append(el('span', 'mistake-topic', w.topic || 'General'), el('span', 'mistake-count', `Seen ${w.count}×`));
        card.append(head, el('h2', 'mistake-question', w.question));
        const detail = el('div', 'mistake-detail');
        detail.append(
          el('div', 'mistake-detail-row', '', el('span', 'mistake-label', 'Your answer'), el('span', 'mistake-value incorrect', w.selected || 'No answer')),
          el('div', 'mistake-detail-row', '', el('span', 'mistake-label', 'Correct answer'), el('span', 'mistake-value correct', w.correctAnswer)),
          el('div', 'mistake-explanation', w.explanation),
          el('div', 'mistake-detail-row', '', el('span', 'mistake-label', 'Confidence'), el('span', 'mistake-value', w.confidence || 'not recorded')),
          el('div', 'mistake-detail-row', '', el('span', 'mistake-label', 'Last seen'), el('span', 'mistake-value', new Date(w.lastSeenAt).toLocaleString()))
        );
        card.append(detail);
        const sel = el('select', 'mistake-status');
        ['unreviewed', 'reviewing', 'resolved'].forEach(v => sel.append(new Option(v, v)));
        sel.value = w.status;
        sel.onchange = () => { S.setWeaknessStatus(w.key, sel.value); draw(); };
        card.append(sel);
        listBox.append(card);
      });
      if (!rows.length) listBox.append(el('p', 'state-message', '', el('span', 'state-icon', '✓'), el('h3', 'state-title', 'No matching mistakes'), el('p', 'state-desc', 'Great job — no weaknesses match your current filters.')));
    };

    [search, status, topic].forEach(x => x.addEventListener(x === search ? 'input' : 'change', draw));
    exportBtn.onclick = () => {
      const format = confirm('Choose OK for JSON or Cancel for CSV.') ? 'json' : 'csv';
      const rows = weaknesses();
      let body, type, name;
      if (format === 'json') { body = JSON.stringify(rows, null, 2); type = 'application/json'; name = 'devvault-weaknesses.json'; }
      else {
        const cols = ['questionId', 'targetId', 'topic', 'question', 'selected', 'correctAnswer', 'confidence', 'count', 'status', 'lastSeenAt'];
        const quote = v => '"' + String(v ?? '').replace(/"/g, '""') + '"';
        body = [cols.join(','), ...rows.map(r => cols.map(c => quote(r[c])).join(','))].join('\n');
        type = 'text/csv'; name = 'devvault-weaknesses.csv';
      }
      const a = el('a'); a.href = URL.createObjectURL(new Blob([body], { type })); a.download = name; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 0);
    };

    const reset = el('div', 'mistakes-reset');
    reset.innerHTML = '<p class="text-sm text-rose-300 mb-3">This will clear all v2 course progress, assessment history, and mistakes. Legacy v1 keys remain untouched.</p><button class="mistakes-reset-btn">Reset all Academy progress</button>';
    reset.querySelector('button').onclick = () => { if (confirm('Reset all v2 course progress, assessment history, and mistakes?')) { S.resetProgress(); location.href = 'index.html'; } };
    app.append(reset);
    draw();
  }

  S.migrate();
  installHeader();
  const page = document.body.dataset.page;
  if (page === 'hub') hub();
  else if (page === 'course') coursePage();
  else if (page === 'gate') gatePage();
  else if (page === 'mistakes') mistakesPage();
})();

