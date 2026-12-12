(() => {
  const D=window.DevVaultLearning,S=window.AcademyState;
  const app=document.getElementById('learningApp');
  const $= (tag,cls,text) => {const x=document.createElement(tag);if(cls)x.className=cls;if(text!==undefined)x.textContent=text;return x;};
  const getProgress=()=>{try{return JSON.parse(localStorage.getItem('devvault_learning_progress_v1')||'{}')}catch(_){return {}}};
  const saved=getProgress();
  const deptId=new URLSearchParams(location.search).get('d');
  const dept=D.departments.find(x=>x.id===deptId);
  const statusName=state=>({active:'محتوى جاهز',existing:'دورة موجودة',ready:'مسار موجود',planned:'قيد الإعداد'})[state]||'قيد الإعداد';
  const progressFor=course=>{
    if(course[1]==='existing')return S.courseProgress(course[2].split('=c=')[1]);
    if(course[1]==='active')return saved[course[2].split('=c=')[1]]||{};
    return {};
  };
  const header=(eyebrow,title,desc)=>{
    app.append($('p','eyebrow',eyebrow),$('h1','learning-title',title),$('p','learning-intro',desc));
  };
  const buildPlanner=()=>{
    const box=$('section','weekly-planner');
    box.append($('p','eyebrow','خطة أسبوعية بسيطة'),$('h2','learning-section-title','قسّم التعلم على أيام تناسبك'),$('p','learning-intro','اختر أيامًا ومدة جلسة. تحفظ الخطة على هذا الجهاز فقط؛ لا تُرسل بيانات إلى خدمة خارجية.'));
    const days=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
    let prefs={days:[0,2,4],minutes:30};
    try{prefs=JSON.parse(localStorage.getItem('devvault_weekly_plan_v1')||'null')||prefs}catch(_){}
    const form=$('form','weekly-plan-form');
    const choices=$('div','weekly-plan-days');
    days.forEach((day,i)=>{const label=$('label','weekly-day');const input=document.createElement('input');input.type='checkbox';input.value=String(i);input.checked=(prefs.days||[]).includes(i);label.append(input,$('span','',day));choices.append(label);});
    const duration=$('label','weekly-duration');duration.append($('span','','مدة الجلسة'),(()=>{const s=document.createElement('select');s.className='filter-select';[20,30,45,60].forEach(n=>{const o=document.createElement('option');o.value=String(n);o.textContent=n+' دقيقة';s.append(o);});s.value=String(prefs.minutes||30);return s;})());
    const submit=$('button','primary-button','حفظ الخطة');submit.type='submit';form.append(choices,duration,submit);form.addEventListener('submit',e=>{e.preventDefault();prefs={days:[...choices.querySelectorAll('input:checked')].map(x=>Number(x.value)),minutes:Number(duration.querySelector('select').value)};localStorage.setItem('devvault_weekly_plan_v1',JSON.stringify(prefs));status.textContent=prefs.days.length?'انحفظت خطتك على هذا الجهاز.':'اختر يومًا واحدًا على الأقل حتى تظهر جلسة مقترحة.';});
    box.append(form);const status=$('p','planner-status','');box.append(status);
    const today=new Date().getDay(), todayLabel=days[today];
    const session=$('p','planner-today',prefs.days.includes(today)?'جلسة اليوم ('+todayLabel+') · '+prefs.minutes+' دقيقة. خذ الدرس التالي بالترتيب.':'اليوم ('+todayLabel+') يوم راحة حسب خطتك. تستطيع تعديل الأيام متى شئت.');
    box.append(session);return box;
  };
  const buildToday=()=>{
    const ids=['computer-fundamentals','networking-fundamentals','operating-systems','command-line','python-fundamentals','html-fundamentals','javascript-fundamentals','http-web-security','kali','osint'];
    const names=['كيف يعمل الحاسب','أساسيات الشبكات','أنظمة التشغيل والملفات','سطر الأوامر بأمان','Python للمبتدئين','بناء صفحة HTML','أساسيات JavaScript','كيف يعمل الويب','أساسيات Kali Linux','البحث المفتوح المصدر'];
    const section=$('section','today-panel'), id=ids.find(x=>!S.courseProgress(x).complete), index=Math.max(0,ids.indexOf(id));
    section.append($('p','eyebrow','خطوتك التالية'),$('h2','learning-section-title',id?names[index]:'أكملت أساسيات البداية'),$('p','',id?'ابدأ بالدرس التالي في ترتيب المتطلبات. معيار الإتقان 90٪؛ خذ وقتك وارجع للمثال عند الحاجة.':'اختر مسارًا تخصصيًا من الأقسام الخمسة وتابع وحداته المتاحة.'));
    const a=$('a','next-step-action',id?'افتح الدرس التالي ←':'استكشف الأقسام ←');a.href=id?'course.html?c='+encodeURIComponent(id):'learning.html';section.append(a);
    return section;
  };
  const renderAll=()=>{
    document.title='مسارات التعلم | DevVault Academy';
    header('DEVVAULT / LEARNING','رحلتك التعليمية، مرتبة من الأساس','ابدأ بالأساسيات التي تحتاجها، ثم تقدّم في خمسة مجالات مرتبطة بهدفك المهني. المسار قابل للتعديل، ولا نعرض الدروس قيد الإعداد كأنها مكتملة.');
    app.append(buildToday(),buildPlanner());
    const grid=$('section','department-grid learning-departments');
    D.departments.forEach((d,i)=>{
      const a=$('a','department-card');
      a.href=d.href||('learning.html?d='+encodeURIComponent(d.id));
      a.append($('span','department-number',String(i+1).padStart(2,'0')));
      const copy=$('span','department-copy');copy.append($('strong','',d.ar),$('small','',d.summary));a.append(copy,$('span','department-arrow','←'));
      grid.append(a);
    });
    app.append($('h2','learning-section-title','الأقسام الخمسة'),grid);
    const plan=$('section','roadmap-block');
    plan.append($('p','eyebrow','مسار إرشادي قابل للتعديل'),$('h2','learning-section-title','كيف يتدرج التعلم خلال 24 شهرًا؟'),$('p','learning-intro','المدد تقديرية؛ تقدمك الفعلي وفهمك أهم من التقويم. ابدأ بالأساس ولا تنتقل لموضوع متقدم قبل متطلباته.'));
    const list=$('ol','roadmap-list');
    D.roadmap.forEach((p,i)=>{const li=$('li','roadmap-row');li.append($('span','department-number',String(i+1).padStart(2,'0')),$('strong','',p.period),$('span','',p.focus));list.append(li);});
    plan.append(list);app.append(plan);
    app.append($('p','learning-footnote','المحتوى المتاح يفتح كدرس فعلي. المواضيع الأخرى موضحة كقيد الإعداد حتى لا تظن أنها جاهزة.'));
  };
  const renderDept=()=>{
    document.title=dept.ar+' | DevVault Academy';
    header('LEARNING DEPARTMENT',dept.ar,dept.summary);
    const top=$('div','department-topbar');const back=$('a','text-link','← كل المسارات');back.href='learning.html';top.append(back,$('span','resource-meta',dept.courses.length+' موضوعًا في هذا المسار'));app.append(top);
    if(dept.id==='cybersecurity'){
      const callout=$('section','today-panel');callout.append($('p','eyebrow','FOUNDATION FIRST'),$('h2','', 'ابدأ من أساسيات الحاسب والشبكة'),$('p','', 'وضعت أساسيات الحاسب والشبكات وأنظمة التشغيل والطرفية قبل البرمجة والأمن. بعدها تتابع الدروس الحالية وبوابات الإتقان.'),(()=>{const a=$('a','next-step-action','افتح مسار الأمن السيبراني ←');a.href='index.html#learning-path';return a;})());app.append(callout);
    }
    const list=$('div','learn-course-list');
    dept.courses.forEach((c,i)=>{
      const card=$('article','learn-course-card');
      const line=$('div','learn-course-heading');line.append($('span','department-number',String(i+1).padStart(2,'0')),$('h2','',c[0]),$('span','status-pill '+(c[1]==='planned'?'locked':'in-progress'),statusName(c[1])));card.append(line);
      if(c[1]==='planned')card.append($('p','', 'هذا الموضوع موجود في خارطة التعلم، ومحتواه لم يكتمل بعد.'));
      else {
        const p=progressFor(c);
        if(c[1]==='existing')card.append($('p','course-progress-text',p.percent+'% من الأنشطة · أفضل اختبار '+Math.round(p.quizBest)+'%'));
        if(c[1]==='active'){
          const id=c[2].split('=c=')[1], n=(D.courses[id]||{lessons:[]}).lessons.length;
          card.append($('p','course-progress-text',(p.completedLessons||[]).length+'/'+n+' دروس مكتملة · أفضل اختبار '+Math.round(p.quizBest||0)+'%'));
        }
        const a=$('a','text-link',c[1]==='existing'?'افتح الدرس الحالي ←':'ابدأ الدرس ←');a.href=c[2];card.append(a);
      }
      list.append(card);
    });
    app.append(list);
    if(dept.id==='finance'||dept.id==='business')app.append($('p','learning-footnote','المعلومات النظامية والضريبية تتغير حسب الحالة والتاريخ. الروابط التعليمية هنا ليست استشارة قانونية أو ضريبية؛ ارجع إلى المصدر الرسمي الحالي قبل أي قرار تجاري.'));
  };
  if(!dept)renderAll();else renderDept();
})();