(() => {
  'use strict';
  const D=window.DevVaultLearning, app=document.getElementById('studyApp');
  const $=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;};
  const courseId=new URLSearchParams(location.search).get('c'), course=D.courses[courseId];
  const key='devvault_learning_progress_v1';
  const read=()=>{try{return JSON.parse(localStorage.getItem(key)||'{}')}catch(_){return {}}};
  const all=read(), progress=all[courseId]||{completedLessons:[],quizBest:0};
  const save=()=>{all[courseId]=progress;localStorage.setItem(key,JSON.stringify(all));};
  const link=(href,label,cls='text-link')=>{const a=$('a',cls,label);a.href=href;return a;};
  const resourceCard=r=>{
    const box=$('aside','resource-card');
    box.append($('p','eyebrow','مصدر إثرائي · '+r.language),$('h3','',r.title),$('p','',r.why));
    box.append($('p','resource-meta','الوصول: '+r.cost+' · تحققنا من الرابط: '+r.verified),link(r.url,'افتح المصدر الأصلي في تبويب جديد ↗','resource-link'));
    box.querySelector('a').target='_blank';box.querySelector('a').rel='noopener noreferrer';return box;
  };
  if(!course){app.append($('p','eyebrow','DEVVAULT / LEARNING'),$('h1','learning-title','الدرس غير موجود'),$('p','learning-intro','اختر دورة متاحة من صفحة المسارات.'),link('learning.html','عودة إلى المسارات'));return;}
  document.title=course.title+' | DevVault Academy';
  app.append($('p','eyebrow','DEVVAULT / '+course.department.toUpperCase()),$('h1','learning-title',course.title),$('p','learning-intro',course.outcome));
  const intro=$('section','today-panel'), done=progress.completedLessons||[];
  intro.append($('p','','المستوى: '+course.level+' · الوقت التقريبي: '+course.duration),$('p','','قبل أن تبدأ: '+course.prerequisite),$('p','','هدفك: '+course.outcome));
  const progressLabel=$('p','course-progress-text','');intro.append(progressLabel);app.append(intro);
  const lessonNav=$('nav','study-lesson-nav');lessonNav.setAttribute('aria-label','دروس الدورة');
  const lessonArea=$('section','study-lesson');lessonArea.setAttribute('aria-live','polite');
  const quizArea=$('section','study-quiz');app.append(lessonNav,lessonArea,quizArea);
  let active=0,quizIndex=0,answers=[],locked=false;
  const updateProgress=()=>{progressLabel.textContent=(progress.completedLessons||[]).length+' من '+course.lessons.length+' دروس مكتملة · أفضل نتيجة اختبار '+(progress.quizBest||0)+'%';};
  const renderLesson=()=>{
    lessonNav.replaceChildren();
    course.lessons.forEach((l,i)=>{const b=$('button','study-lesson-tab'+(i===active?' active':''),String(i+1).padStart(2,'0')+' · '+l.title+((progress.completedLessons||[]).includes(i)?' ✓':''));b.type='button';b.setAttribute('aria-current',i===active?'step':'false');b.addEventListener('click',()=>{active=i;renderLesson();});lessonNav.append(b);});
    const l=course.lessons[active];lessonArea.replaceChildren($('p','eyebrow','الدرس '+(active+1)+' من '+course.lessons.length+' · '+l.title),$('h2','learning-section-title','لماذا نتعلم هذا؟'),$('p','',l.why),$('h2','learning-section-title','الفكرة ببساطة'),$('p','lesson-teach',l.teach));
    const flow=$('ol','visual-flow');l.flow.forEach(([head,body],i)=>{const step=$('li','visual-step');step.append($('span','visual-step-index',String(i+1).padStart(2,'0')),$('h3','',head),$('p','',body));flow.append(step);});lessonArea.append(flow);
    const example=$('aside','learning-example');example.append($('h3','','مثال عملي'),$('p','',l.example));lessonArea.append(example);
    const practice=$('section','learning-practice');practice.append($('h3','','جرّب بنفسك'));const list=$('ol','');l.practice.forEach(x=>list.append($('li','',x)));practice.append(list);lessonArea.append(practice);
    const common=$('aside','learning-caution');common.append($('h3','','انتبه لهذا'),$('p','',l.common));lessonArea.append(common,resourceCard(l.resource));
    const actions=$('div','study-actions'), isDone=(progress.completedLessons||[]).includes(active);
    const mark=$('button','primary-button',isDone?'أُنجز هذا الدرس ✓':'علّم الدرس كمكتمل');mark.type='button';mark.disabled=isDone;mark.addEventListener('click',()=>{progress.completedLessons=[...new Set([...(progress.completedLessons||[]),active])].sort((a,b)=>a-b);save();renderLesson();updateProgress();renderQuiz();});actions.append(mark);
    if(active>0){const prev=$('button','secondary-button','الدرس السابق');prev.type='button';prev.addEventListener('click',()=>{active--;renderLesson();});actions.append(prev);}
    if(active<course.lessons.length-1){const next=$('button','secondary-button','الدرس التالي');next.type='button';next.addEventListener('click',()=>{active++;renderLesson();});actions.append(next);}lessonArea.append(actions);
  };
  const showResult=()=>{
    const score=Math.round(answers.reduce((n,a,i)=>n+(a===course.questions[i].answer),0)/course.questions.length*100);
    progress.quizBest=Math.max(progress.quizBest||0,score);progress.lastQuiz=score;save();quizArea.replaceChildren($('p','eyebrow','نتيجة المحاولة'),$('h2','learning-section-title',score+'%'),$('p','',score>=90?'أتقنت الدورة. يمكنك متابعة المسار التالي.':'تحتاج إلى 90% للإتقان. راجع التفسيرات ثم أعد الاختبار.'));
    if(score>=90)quizArea.append($('p','mastery-note','اكتملت الدروس الخمسة وبلغت حد الإتقان لهذه الدورة.'));
    const retry=$('button','primary-button','أعد الاختبار');retry.type='button';retry.addEventListener('click',()=>{quizIndex=0;answers=[];renderQuiz();});quizArea.append(retry);
  };
  const renderQuiz=()=>{
    quizArea.replaceChildren($('p','eyebrow','اختبر فهمك · '+course.questions.length+' أسئلة · الإتقان من 90%'),$('h2','learning-section-title','اختبار ختامي'));
    if((progress.completedLessons||[]).length<course.lessons.length){quizArea.append($('p','','أكمل الدروس الخمسة أولًا؛ اكتملت '+(progress.completedLessons||[]).length+' من '+course.lessons.length+'.'));return;}
    const q=course.questions[quizIndex];locked=false;quizArea.append($('p','','السؤال '+(quizIndex+1)+' من '+course.questions.length),$('h3','',q.text));
    const choices=$('div','quiz-choice-list'),feedback=$('p','quiz-feedback','');feedback.setAttribute('aria-live','polite');
    q.options.forEach((option,i)=>{const b=$('button','quiz-option',option);b.type='button';b.addEventListener('click',()=>{if(locked)return;locked=true;answers[quizIndex]=i;const ok=i===q.answer;b.classList.add(ok?'correct':'incorrect');if(!ok)choices.children[q.answer].classList.add('correct');feedback.textContent=(ok?'صحيح. ':'راجع الفكرة. ')+q.why;feedback.className='quiz-feedback '+(ok?'good':'review');actions.hidden=false;});choices.append(b);});
    quizArea.append(choices,feedback);const actions=$('div','study-actions');actions.hidden=true;const next=$('button','primary-button',quizIndex===course.questions.length-1?'عرض النتيجة':'السؤال التالي');next.type='button';next.addEventListener('click',()=>{if(quizIndex<course.questions.length-1){quizIndex++;renderQuiz();}else showResult();});actions.append(next);quizArea.append(actions);
  };
  updateProgress();renderLesson();renderQuiz();
})();