/* مكتبة المنهج — واجهة استكشاف للمحتوى المحلي المتاح */
function curriculumLibraryPage() {
  header('مكتبة المنهج السعودي');
  const data = Array.isArray(window.RIYADHIYATI_CURRICULUM) ? window.RIYADHIYATI_CURRICULUM : [];
  const grades = ['أول ابتدائي','ثاني ابتدائي','ثالث ابتدائي','رابع ابتدائي','خامس ابتدائي','سادس ابتدائي','أول متوسط','ثاني متوسط','ثالث متوسط','أول ثانوي','ثاني ثانوي','ثالث ثانوي'];
  const available = [...new Set(data.map(x => x.grade))];
  view().innerHTML = `
    <section class="curriculum-hero">
      <div><span class="curriculum-kicker">تعلم • تدرب • أتقن</span><h2>مكتبة الرياضيات</h2><p>استكشف الدروس الموجودة في نسخة التطبيق، وابحث حسب الصف أو عنوان الدرس. المحتوى المعروض هنا هو المحتوى المحلي المرفق بالمشروع.</p></div>
      <div class="curriculum-symbol">∑</div>
    </section>
    <div class="curriculum-stats">
      <div class="curriculum-stat"><b>${grades.length}</b><span>صفوف ضمن المسار</span></div>
      <div class="curriculum-stat"><b>${available.length}</b><span>صفوف لها محتوى مرفق</span></div>
      <div class="curriculum-stat"><b>${data.length}</b><span>درس محلي</span></div>
      <div class="curriculum-stat"><b>2</b><span>فصلان دراسيان</span></div>
    </div>
    <div class="card curriculum-controls">
      <label>الصف الدراسي<select id="currGrade" class="field"><option value="all">جميع الصفوف</option>${grades.map(g=>`<option value="${g}">${g}</option>`).join('')}</select></label>
      <label class="curr-search">ابحث عن درس<input id="currSearch" class="field" placeholder="مثال: المعادلات، الميل، فيثاغورس..."></label>
    </div>
    <div class="curriculum-section-head"><div><h3>الصفوف الدراسية</h3><p class="muted-text">اختر صفًا لعرض الدروس المتوفرة فيه.</p></div><span class="pill" id="currCount"></span></div>
    <div class="grade-grid">${grades.map((g,i)=>`<button type="button" class="grade-tile ${available.includes(g)?'has-content':'coming-soon'}" data-grade="${g}"><span class="grade-number">${String(i+1).padStart(2,'0')}</span><b>${g}</b><small>${available.includes(g)?`${data.filter(x=>x.grade===g).length} درس متاح`:'المحتوى قيد الإضافة'}</small></button>`).join('')}</div>
    <div class="curriculum-section-head"><div><h3>الدروس المتاحة</h3><p class="muted-text">اضغط على أي درس لعرض الشرح والمثال والخطوات وأسئلة التحقق.</p></div></div>
    <div id="currLessonList" class="curriculum-lessons"></div>
    <div id="currLessonDetail"></div>`;
  const gradeEl = document.getElementById('currGrade'), searchEl = document.getElementById('currSearch');
  const render = () => {
    let rows = data.filter(x => (gradeEl.value==='all'||x.grade===gradeEl.value) && (searchEl.value.trim()==='' || `${x.title} ${x.unit} ${x.summary}`.includes(searchEl.value.trim())));
    document.getElementById('currCount').textContent = `${rows.length} درس`;
    document.getElementById('currLessonList').innerHTML = rows.length ? rows.map(x=>`<article class="curriculum-lesson"><div class="lesson-index">${x.lessonNo}</div><div class="lesson-copy"><b>${escapeHtml(x.title)}</b><p>${escapeHtml(x.grade)} • ${escapeHtml(x.unit)} • ${x.mins} دقيقة</p><small>${escapeHtml(x.summary)}</small></div><button class="btn" data-curr-open="${x.id}">استكشف الدرس</button></article>`).join('') : '<div class="card empty-curriculum"><b>لا توجد دروس مطابقة حاليًا</b><p>جرّب صفًا آخر أو امسح عبارة البحث. بعض الصفوف ما زال محتواها قيد الإعداد.</p></div>';
    document.querySelectorAll('[data-curr-open]').forEach(b=>b.onclick=()=>showCurriculumLesson(data.find(x=>x.id===b.dataset.currOpen)));
  };
  gradeEl.onchange=render; searchEl.oninput=render;
  document.querySelectorAll('[data-grade]').forEach(b=>b.onclick=()=>{gradeEl.value=b.dataset.grade;render();document.getElementById('currLessonList').scrollIntoView({behavior:'smooth',block:'start'});});
  render();
}
function showCurriculumLesson(l) {
  if (!l) return;
  const host=document.getElementById('currLessonDetail');
  host.innerHTML=`<section class="card curriculum-detail"><div class="row" style="justify-content:space-between"><div><span class="pill">${escapeHtml(l.grade)}</span><h2>${escapeHtml(l.title)}</h2></div><button class="btn secondary" id="closeCurrDetail">إغلاق</button></div><p>${escapeHtml(l.explain)}</p><div class="curr-example"><b>مثال محلول</b><p>${escapeHtml(l.example)}</p></div><h3>خطوات الحل</h3><ol>${(l.steps||[]).map(s=>`<li>${escapeHtml(s)}</li>`).join('')}</ol><div class="curr-tip"><b>انتبه:</b> ${escapeHtml(l.mistake||'راجع خطوات الحل قبل اعتماد الإجابة.')}</div><h3>تحقق من فهمك</h3>${(l.quiz||[]).map((q,i)=>`<div class="curr-question"><b>${i+1}. ${escapeHtml(q.q)}</b>${q.opts.map((o,j)=>`<button class="answer" data-curr-answer="${i}-${j}">${escapeHtml(o)}</button>`).join('')}<div class="muted-text" id="curr-feedback-${i}"></div></div>`).join('')}</section>`;
  document.getElementById('closeCurrDetail').onclick=()=>host.innerHTML='';
  host.querySelectorAll('[data-curr-answer]').forEach(b=>b.onclick=()=>{const [qi,oi]=b.dataset.currAnswer.split('-').map(Number),q=l.quiz[qi],f=document.getElementById(`curr-feedback-${qi}`);f.textContent=oi===q.ans?`✓ إجابة صحيحة! ${q.hint||''}`:`ليست الإجابة الصحيحة. تلميح: ${q.hint||'راجع الشرح ثم حاول مرة أخرى.'}`;f.style.color=oi===q.ans?'#087f63':'#b45309';});
  host.scrollIntoView({behavior:'smooth',block:'start'});
}
