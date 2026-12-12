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
  const renderAll=()=>{
    document.title='مسارات التعلم | DevVault Academy';
    header('DEVVAULT / LEARNING','رحلتك التعليمية، مرتبة من الأساس','ابدأ بالأساسيات التي تحتاجها، ثم تقدّم في خمسة مجالات مرتبطة بهدفك المهني. المسار قابل للتعديل، ولا نعرض الدروس قيد الإعداد كأنها مكتملة.');
    const current=$('section','today-panel');
    current.append($('p','eyebrow','ابدأ من هنا'),$('h2','', 'كمّل أساسيات الحاسب والشبكات'),$('p','', 'ترتيب البداية يمر بالحاسب والشبكات وأنظمة التشغيل والطرفية، ثم يدخل إلى البرمجة والأمن السيبراني.'),(()=>{const a=$('a','next-step-action','افتح المسار الأساسي ←');a.href='index.html#learning-path';return a;})());
    app.append(current);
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