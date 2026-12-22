const $ = s => document.querySelector(s);
const view = () => $('#view');

const KEYS = {
  users: 'rm_v8_users',
  session: 'rm_v8_session',
  classes: 'rm_v8_classes',
  lessons: 'rm_v8_lessons',
  assessments: 'rm_v8_assessments',
  submissions: 'rm_v8_submissions',
  assignments: 'rm_v8_assignments',
  assignDone: 'rm_v8_assign_done',
  shop: 'rm_v8_shop'
};

const SHOP_ITEMS = [
  // Themes (8)
  { id: 'default', type: 'theme', name: 'السماء الكحلية', desc: 'السمة الأساسية الهادئة', cost: 0, accent: '#3b82f6', bg: '#0c1426', preview: 'linear-gradient(135deg,#1d4ed8,#0ea5e9)' },
  { id: 'emerald', type: 'theme', name: 'الزمرد العلمي', desc: 'أخضر هادئ يريح العين أثناء الحل', cost: 50, accent: '#10b981', bg: '#071b18', preview: 'linear-gradient(135deg,#059669,#34d399)' },
  { id: 'aurora', type: 'theme', name: 'شفق الليل', desc: 'بنفسجي عميق بطابع عصري', cost: 70, accent: '#8b5cf6', bg: '#130e26', preview: 'linear-gradient(135deg,#7c3aed,#ec4899)' },
  { id: 'amber', type: 'theme', name: 'وهج العنبر', desc: 'ذهبي دافئ لإنجازاتك', cost: 90, accent: '#f59e0b', bg: '#1c1507', preview: 'linear-gradient(135deg,#d97706,#fbbf24)' },
  { id: 'crimson', type: 'theme', name: 'ياقوتي قرمزي', desc: 'أحمر ياقوتي جريء', cost: 110, accent: '#f43f5e', bg: '#210b14', preview: 'linear-gradient(135deg,#e11d48,#fb7185)' },
  { id: 'cyan-neon', type: 'theme', name: 'فيروزي نيون', desc: 'إشراقة سيان واضحة', cost: 95, accent: '#06b6d4', bg: '#071b24', preview: 'linear-gradient(135deg,#0891b2,#22d3ee)' },
  { id: 'rose-gold', type: 'theme', name: 'وردي فلامنغو', desc: 'وردي ناعم مع لمسة بنفسجية', cost: 125, accent: '#ec4899', bg: '#210d1c', preview: 'linear-gradient(135deg,#db2777,#c084fc)' },
  { id: 'obsidian', type: 'theme', name: 'فحمي ملكي', desc: 'تباين عالٍ للتركيز الطويل', cost: 140, accent: '#94a3b8', bg: '#0a0d12', preview: 'linear-gradient(135deg,#475569,#cbd5e1)' },

  // Frames
  { id: 'frame-none', type: 'frame', name: 'إطار قياسي', desc: 'بدون إطار إضافي', cost: 0, border: '1px solid #334155' },
  { id: 'frame-cyan', type: 'frame', name: 'هالة سماوية', desc: 'إطار مضيء بلون سماوي', cost: 40, border: '2px solid #22d3ee', glow: '0 0 14px rgba(34,211,238,.45)' },
  { id: 'frame-gold', type: 'frame', name: 'إطار ذهبي', desc: 'للأبطال والمتصدرين', cost: 120, border: '2px solid #fbbf24', glow: '0 0 16px rgba(251,191,36,.45)' },

  // Titles
  { id: 'title-student', type: 'title', name: 'مستكشف الرياضيات', desc: 'اللقب الافتراضي', cost: 0 },
  { id: 'title-algebra', type: 'title', name: 'عبقري الجبر', desc: 'يظهر بجانب اسمك في المتصدرين', cost: 60 },
  { id: 'title-champ', type: 'title', name: 'بطل المنصة', desc: 'أعلى لقب في المتجر', cost: 150 },

  // Badges (colored)
  { id: 'badge-none', type: 'badge', name: 'بدون شارة', desc: 'إخفاء الشارة', cost: 0, color: '#94a3b8', bg: 'rgba(148,163,184,.12)' },
  { id: 'badge-spark', type: 'badge', name: 'شرارة البداية', desc: 'للمجتهدين في أول خطوة', cost: 35, color: '#38bdf8', bg: 'rgba(56,189,248,.16)' },
  { id: 'badge-emerald', type: 'badge', name: 'صياد الأرقام', desc: 'دقة عالية في الحساب', cost: 55, color: '#10b981', bg: 'rgba(16,185,129,.16)' },
  { id: 'badge-violet', type: 'badge', name: 'عقل الجبر', desc: 'إتقان المعادلات والرموز', cost: 75, color: '#a855f7', bg: 'rgba(168,85,247,.16)' },
  { id: 'badge-gold', type: 'badge', name: 'نجم الاختبارات', desc: 'درجات ثابتة ومرتفعة', cost: 100, color: '#f59e0b', bg: 'rgba(245,158,11,.18)' },
  { id: 'badge-crimson', type: 'badge', name: 'قاهر المعادلات', desc: 'لا يوقفه سؤال صعب', cost: 130, color: '#fb7185', bg: 'rgba(251,113,133,.18)' },
  { id: 'badge-legend', type: 'badge', name: 'أسطورة المنصة', desc: 'شارة نادرة بلون متوهج', cost: 180, color: '#f472b6', bg: 'linear-gradient(90deg,rgba(56,189,248,.22),rgba(244,114,182,.22))' }
];

const DEFAULT_LESSONS = [
  {
    id: 'demo-1',
    title: 'الأعداد النسبية والعمليات عليها',
    desc: 'جمع وطرح الأعداد النسبية مع أمثلة تفاعلية وتشخيص الأخطاء',
    level: 'أساسي',
    mins: 12,
    youtubeUrl: '',
    body: 'الأعداد النسبية تُكتب على صورة كسر أ/ب حيث ب ≠ 0. عند جمع عددين مختلفي الإشارة نطرح القيمتين المطلقتين ونأخذ إشارة العدد الأكبر.',
    examples: [
      {
        title: 'جمع أعداد مختلفة الإشارة',
        problem: 'احسب ناتج: -7 + 12',
        steps: [
          'الإشارتان مختلفتان (سالب وموجب)، لذا نطرح: 12 - 7 = 5.',
          'العدد الأكبر بالقيمة المطلقة هو 12 وإشارته موجبة.',
          'الناتج النهائي: +5.'
        ],
        checkQ: 'ما إشارة الناتج في -7 + 12؟',
        checkOpts: ['سالبة لأن الأول سالب', 'موجبة لأن 12 أكبر', 'صفر'],
        checkAns: 1,
        checkWhy: 'نحكم بالإشارة حسب القيمة المطلقة الأكبر وليس ترتيب العددين.'
      },
      {
        title: 'تحويل الطرح إلى جمع',
        problem: 'احسب ناتج: 5 - (-9)',
        steps: [
          'طرح عدد سالب يكافئ جمع نظيره الجمعي: 5 + 9.',
          'اجمع: 5 + 9 = 14.'
        ],
        checkQ: '5 - (-9) تساوي؟',
        checkOpts: ['-4', '4', '14'],
        checkAns: 2,
        checkWhy: 'سالب مع سالب في الطرح يصبح جمعًا: 5 + 9 = 14.'
      }
    ],
    quiz: [
      {
        q: 'ناتج -7 + 12 يساوي؟',
        a: ['-5', '5', '19', '-19'],
        c: 1,
        why: '12 - 7 = 5 والإشارة للأكبر (12).',
        wrongReasons: {
          0: 'أخذت إشارة العدد الأصغر (-7) بدل الأكبر (12).',
          2: 'جمعت القيمتين (7 + 12) بدل طرحهما عند اختلاف الإشارة.',
          3: 'جمعت القيمتين ووضعت إشارة سالبة بالخطأ.'
        }
      },
      {
        q: 'ناتج (-3/4) + (1/4) يساوي؟',
        a: ['-1/2', '1/2', '-1', '-2/4'],
        c: 0,
        why: 'المقام موحد (4): -3 + 1 = -2، ونبسط -2/4 = -1/2.',
        wrongReasons: {
          1: 'نسيت إشارة السالب لأن -3 أكبر من 1.',
          2: 'أخطأت في جمع البسوط مع المقام.',
          3: 'إجابتك قريبة لكن يجب تبسيط الكسر إلى أبسط صورة (-1/2).'
        }
      }
    ]
  },
  {
    id: 'demo-2',
    title: 'المعادلات الخطية بخطوة وخطوتين',
    desc: 'عزل المتغير باستخدام العمليات العكسية والحفاظ على التوازن',
    level: 'متوسط',
    mins: 15,
    youtubeUrl: '',
    body: 'لحل معادلة خطية نستخدم العمليات العكسية (الجمع عكس الطرح، والضرب عكس القسمة) لعزل المتغير في طرف واحد.',
    examples: [
      {
        title: 'معادلة بخطوتين',
        problem: 'حل المعادلة: 2س - 6 = 10',
        steps: [
          'أضف 6 للطرفين للتخلص من -6: 2س = 16.',
          'اقسم الطرفين على 2: س = 8.'
        ],
        checkQ: 'بعد إضافة 6 للطرفين تصبح المعادلة؟',
        checkOpts: ['2س = 4', '2س = 16', 'س = 16'],
        checkAns: 1,
        checkWhy: '10 + 6 = 16 وليس 4، ونبقي معامل س كما هو حتى الخطوة التالية.'
      }
    ],
    quiz: [
      {
        q: 'إذا كان س + 4 = 10 فإن س تساوي؟',
        a: ['14', '6', '4', '-6'],
        c: 1,
        why: 'س = 10 - 4 = 6.',
        wrongReasons: {
          0: 'جمعت 10 + 4 بدل طرح 4 من الطرفين.',
          2: 'أخذت العدد المضاف نفسه كقيمة للمتغير.',
          3: 'عكست إشارة الناتج بعد الطرح.'
        }
      },
      {
        q: 'حل المعادلة 3س = 15 هو؟',
        a: ['12', '18', '5', '45'],
        c: 2,
        why: 'نقسم الطرفين على 3: س = 15 ÷ 3 = 5.',
        wrongReasons: {
          0: 'طرحت 3 بدل القسمة على 3.',
          1: 'جمعت 3 بدل القسمة.',
          3: 'ضربت 15 × 3 بدل القسمة.'
        }
      }
    ]
  }
];

function readJSON(k, fb) {
  try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fb; } catch { return fb; }
}
function writeJSON(k, v) { localStorage.setItem(k, JSON.stringify(v)); }

function genCode(prefix = 'MTH') {
  return `${prefix}-${Math.floor(1000 + Math.random() * 9000)}`;
}

function seedData() {
  if (!localStorage.getItem(KEYS.users)) {
    const teacherId = 't-100';
    const classA = { id: 'cls-a', teacherId, name: 'ثالث متوسط (أ)', code: 'MTH-1042' };
    const classB = { id: 'cls-b', teacherId, name: 'ثالث متوسط (ب)', code: 'MTH-2088' };
    const users = [
      { id: teacherId, name: 'أ. خالد العتيبي', email: 'teacher@math.local', role: 'teacher', points: 0, done: [], theme: 'default', frame: 'frame-gold', titleId: 'title-champ', badgeId: 'badge-legend', owned: ['default', 'frame-gold', 'title-champ', 'badge-legend'] },
      { id: 's-1', name: 'سعود الشهري', email: 's1@math.local', role: 'student', teacherId, classId: 'cls-a', points: 140, done: ['demo-1'], theme: 'default', frame: 'frame-cyan', titleId: 'title-algebra', badgeId: 'badge-spark', owned: ['default', 'frame-none', 'frame-cyan', 'title-student', 'title-algebra', 'badge-none', 'badge-spark'] },
      { id: 's-2', name: 'فيصل الحربي', email: 's2@math.local', role: 'student', teacherId, classId: 'cls-a', points: 95, done: ['demo-1'], theme: 'default', frame: 'frame-none', titleId: 'title-student', badgeId: 'badge-none', owned: ['default', 'frame-none', 'title-student', 'badge-none'] },
      { id: 's-3', name: 'نواف الدوسري', email: 's3@math.local', role: 'student', teacherId, classId: 'cls-b', points: 185, done: ['demo-1', 'demo-2'], theme: 'emerald', frame: 'frame-gold', titleId: 'title-champ', badgeId: 'badge-gold', owned: ['default', 'emerald', 'frame-none', 'frame-gold', 'title-student', 'title-champ', 'badge-none', 'badge-gold'] }
    ];
    const assessments = [
      {
        id: 'quiz-demo-1',
        teacherId,
        classId: 'all',
        title: 'اختبار قصير: الأعداد النسبية',
        durationMins: 5,
        dueDate: '2026-12-30',
        questions: DEFAULT_LESSONS[0].quiz
      }
    ];
    const submissions = [
      { id: 'sub-1', assessmentId: 'quiz-demo-1', studentId: 's-1', score: 1, total: 2, percent: 50, submittedAt: '2026-12-18' },
      { id: 'sub-2', assessmentId: 'quiz-demo-1', studentId: 's-1', score: 2, total: 2, percent: 100, submittedAt: '2026-12-20' },
      { id: 'sub-3', assessmentId: 'quiz-demo-1', studentId: 's-2', score: 1, total: 2, percent: 50, submittedAt: '2026-12-19' },
      { id: 'sub-4', assessmentId: 'quiz-demo-1', studentId: 's-3', score: 2, total: 2, percent: 100, submittedAt: '2026-12-20' }
    ];
    const assignments = [
      { id: 'asg-1', teacherId, classId: 'cls-a', title: 'واجب 1: ورقة عمل الأعداد النسبية', desc: 'حل الأسئلة 1 إلى 5 مع كتابة الخطوات.', dueDate: '2026-12-28' },
      { id: 'asg-2', teacherId, classId: 'all', title: 'واجب 2: مراجعة المعادلات الخطية', desc: 'راجع المثال التفاعلي وحل المعادلات الثلاث.', dueDate: '2026-12-31' }
    ];
    const assignDone = { 'asg-1:s-1': true, 'asg-1:s-3': true, 'asg-2:s-3': true };

    writeJSON(KEYS.users, users);
    writeJSON(KEYS.classes, [classA, classB]);
    writeJSON(KEYS.lessons, DEFAULT_LESSONS);
    writeJSON(KEYS.assessments, assessments);
    writeJSON(KEYS.submissions, submissions);
    writeJSON(KEYS.assignments, assignments);
    writeJSON(KEYS.assignDone, assignDone);
    writeJSON(KEYS.session, 's-1');
  }
}
seedData();

const getUsers = () => readJSON(KEYS.users, []);
const saveUsers = u => writeJSON(KEYS.users, u);
const getClasses = () => readJSON(KEYS.classes, []);
const saveClasses = c => writeJSON(KEYS.classes, c);
const getLessons = () => readJSON(KEYS.lessons, DEFAULT_LESSONS);
const saveLessons = l => writeJSON(KEYS.lessons, l);
const getAssessments = () => readJSON(KEYS.assessments, []);
const saveAssessments = a => writeJSON(KEYS.assessments, a);
const getSubmissions = () => readJSON(KEYS.submissions, []);
const saveSubmissions = s => writeJSON(KEYS.submissions, s);
const getAssignments = () => readJSON(KEYS.assignments, []);
const saveAssignments = a => writeJSON(KEYS.assignments, a);
const getAssignDone = () => readJSON(KEYS.assignDone, {});
const saveAssignDone = d => writeJSON(KEYS.assignDone, d);

function currentUser() {
  const sid = readJSON(KEYS.session, null);
  const users = getUsers();
  return users.find(u => u.id === sid) || users[0];
}
function updateUser(patch) {
  const users = getUsers();
  const me = currentUser();
  const updated = users.map(u => (u.id === me.id ? { ...u, ...patch } : u));
  saveUsers(updated);
}

function escapeHtml(v) {
  return String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function toast(msg) {
  const t = $('#toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(window.__tTimer);
  window.__tTimer = setTimeout(() => t.classList.remove('show'), 2400);
}

function applyTheme() {
  const me = currentUser();
  const theme = SHOP_ITEMS.find(x => x.type === 'theme' && x.id === me?.theme) || SHOP_ITEMS[0];
  document.documentElement.style.setProperty('--accent', theme.accent);
  document.documentElement.style.setProperty('--panel-bg', theme.bg);
}

function getUserTitle(u) {
  const item = SHOP_ITEMS.find(x => x.type === 'title' && x.id === u?.titleId);
  return item ? item.name : (u?.role === 'teacher' ? 'معلم' : 'طالب');
}
function getUserFrameStyle(u) {
  const f = SHOP_ITEMS.find(x => x.type === 'frame' && x.id === u?.frame);
  if (!f) return '';
  return `border:${f.border || '1px solid #334155'};${f.glow ? `box-shadow:${f.glow};` : ''}`;
}
function renderUserBadge(u) {
  const b = SHOP_ITEMS.find(x => x.type === 'badge' && x.id === u?.badgeId);
  if (!b || b.id === 'badge-none') return '';
  return `<span class="pill" style="color:${b.color};background:${b.bg};border-color:${b.color}55">🏅 ${escapeHtml(b.name)}</span>`;
}

function getYouTubeEmbedUrl(url) {
  if (!url) return '';
  try {
    const u = new URL(url.trim());
    let id = '';
    if (u.hostname.includes('youtu.be')) id = u.pathname.replace('/', '');
    else if (u.hostname.includes('youtube.com')) {
      if (u.pathname.startsWith('/embed/')) id = u.pathname.split('/embed/')[1];
      else if (u.pathname.startsWith('/shorts/')) id = u.pathname.split('/shorts/')[1];
      else id = u.searchParams.get('v') || '';
    }
    id = id.split(/[?&/]/)[0];
    return /^[a-zA-Z0-9_-]{6,20}$/.test(id) ? `https://www.youtube-nocookie.com/embed/${id}` : '';
  } catch { return ''; }
}

let page = 'home';
let timerInterval = null;
function stopTimer() { if (timerInterval) { clearInterval(timerInterval); timerInterval = null; } }

function ensureNav() {
  const nav = $('#nav');
  if (!nav) return;
  const me = currentUser();
  const items = [
    ['home', 'الرئيسية'],
    ['lessons', 'الدروس التفاعلية'],
    ['curriculum', 'مكتبة المنهج'],
    ['assessments', 'الاختبارات والواجبات'],
    ['graph', 'راسم الدوال'],
    ['shop', 'المتجر'],
    ['leaderboard', 'المتصدرون'],
    ['profile', 'حسابي']
  ];
  if (me.role === 'teacher') items.splice(1, 0, ['teacher', 'لوحة المعلم']);
  nav.innerHTML = items.map(([id, label]) =>
    `<button data-page="${id}" class="${page === id ? 'active' : ''}" type="button">${label}</button>`
  ).join('');
}

function header(title) {
  const me = currentUser();
  if ($('#pageTitle')) $('#pageTitle').textContent = title;
  if ($('#topName')) $('#topName').textContent = `${me.name} • ${me.role === 'teacher' ? 'معلم' : 'طالب'}`;
  applyTheme();
  ensureNav();
}

function go(p) {
  stopTimer();
  page = p;
  ensureNav();
  const routes = {
    home,
    teacher: teacherDashboard,
    lessons: showLessons,
    curriculum: curriculumLibraryPage,
    assessments: assessmentsPage,
    finalQuiz: finalQuizPage,
    graph,
    shop: shopPage,
    leaderboard: leaderboardPage,
    profile: profilePage
  };
  (routes[p] || home)();
}

document.addEventListener('click', e => {
  const btn = e.target.closest('#nav button[data-page]');
  if (btn) go(btn.dataset.page);
});

/* ---------------- HOME ---------------- */
function home() {
  header('الرئيسية');
  const me = currentUser();
  const lessons = getLessons();
  const cls = getClasses().find(c => c.id === me.classId);
  const subs = getSubmissions().filter(s => s.studentId === me.id);
  const avg = subs.length ? Math.round(subs.reduce((a, b) => a + b.percent, 0) / subs.length) : 0;

  view().innerHTML = `
    <div class="hero">
      <div>
        <div class="row" style="margin-bottom:10px">
          <span class="pill">${escapeHtml(getUserTitle(me))}</span>
          ${renderUserBadge(me)}
        </div>
        <h2>أهلًا بك، ${escapeHtml(me.name)}</h2>
        <p>${me.role === 'teacher'
          ? 'تابع طلابك، قسّمهم لفصول بأكواد انضمام، نزّل اختبارات بمدة زمنية وواجبات، وشاهد الإحصائيات والتمثيل البياني.'
          : (cls ? `أنت منضم إلى فصل: ${escapeHtml(cls.name)} (كود: ${escapeHtml(cls.code)})` : 'لم تنضم إلى فصل بعد — أدخل كود الأستاذ من صفحة حسابي.')}</p>
        <div class="row">
          ${me.role === 'teacher'
            ? `<button class="btn" id="hTeacher">لوحة المعلم ←</button>`
            : `<button class="btn" id="hLessons">ابدأ الدروس ←</button>`}
          <button class="btn secondary" id="hAssess">الاختبارات والواجبات</button>
          <button class="btn secondary" id="hShop">المتجر</button>
        </div>
      </div>
      <div class="hero-mark">∑</div>
    </div>

    <div class="grid">
      <div class="card stat"><small>النقاط</small><strong>${me.points || 0}</strong><em>رصيد المتجر</em></div>
      <div class="card stat"><small>الدروس المكتملة</small><strong>${(me.done || []).length}</strong><em>من ${lessons.length} دروس</em></div>
      <div class="card stat"><small>متوسط الاختبارات</small><strong>${avg}%</strong><em>${subs.length} محاولات</em></div>
      <div class="card stat"><small>نوع الحساب</small><strong>${me.role === 'teacher' ? 'معلم' : 'طالب'}</strong><em>تبديل من حسابي</em></div>
    </div>
  `;
  $('#hTeacher')?.addEventListener('click', () => go('teacher'));
  $('#hLessons')?.addEventListener('click', () => go('lessons'));
  $('#hAssess')?.addEventListener('click', () => go('assessments'));
  $('#hShop')?.addEventListener('click', () => go('shop'));
}

/* ---------------- TEACHER DASHBOARD ---------------- */
let tTab = 'overview';
let tClassFilter = 'all';
let selectedStudentId = null;

function teacherDashboard() {
  header('لوحة المعلم');
  const me = currentUser();
  if (me.role !== 'teacher') {
    view().innerHTML = `<div class="card">هذه الصفحة مخصصة لحسابات المعلمين. يمكنك التبديل إلى حساب معلم من صفحة <b>حسابي</b>.</div>`;
    return;
  }

  const classes = getClasses().filter(c => c.teacherId === me.id);
  const allStudents = getUsers().filter(u => u.role === 'student' && (u.teacherId === me.id || classes.some(c => c.id === u.classId)));
  const filtered = tClassFilter === 'all' ? allStudents : allStudents.filter(s => s.classId === tClassFilter);
  const subs = getSubmissions();
  const assessments = getAssessments().filter(a => a.teacherId === me.id);
  const assignments = getAssignments().filter(a => a.teacherId === me.id);
  const assignDone = getAssignDone();

  const stuAvgs = allStudents.map(s => {
    const ss = subs.filter(x => x.studentId === s.id);
    return ss.length ? ss.reduce((a, b) => a + b.percent, 0) / ss.length : 0;
  });
  const globalAvg = stuAvgs.length ? Math.round(stuAvgs.reduce((a, b) => a + b, 0) / stuAvgs.length) : 0;

  view().innerHTML = `
    <div class="row" style="justify-content:space-between;margin-bottom:16px">
      <div class="row">
        <button class="btn ${tTab === 'overview' ? '' : 'secondary'}" data-ttab="overview">الإحصائيات والطلاب</button>
        <button class="btn ${tTab === 'classes' ? '' : 'secondary'}" data-ttab="classes">الفصول والأكواد</button>
        <button class="btn ${tTab === 'exams' ? '' : 'secondary'}" data-ttab="exams">الاختبارات (بمدة)</button>
        <button class="btn ${tTab === 'assignments' ? '' : 'secondary'}" data-ttab="assignments">الواجبات</button>
      </div>
      <span class="pill">إجمالي طلابك: ${allStudents.length}</span>
    </div>

    ${tTab === 'overview' ? `
      <div class="grid">
        <div class="card stat"><small>عدد الطلاب</small><strong>${allStudents.length}</strong><em>موزعين على ${classes.length} فصول</em></div>
        <div class="card stat"><small>متوسط الدرجات</small><strong>${globalAvg}%</strong><em>لكافة الاختبارات</em></div>
        <div class="card stat"><small>الاختبارات المنشورة</small><strong>${assessments.length}</strong><em>بمؤقت زمني</em></div>
        <div class="card stat"><small>الواجبات النشطة</small><strong>${assignments.length}</strong><em>متابعة التسليم</em></div>
      </div>

      <div class="card">
        <div class="row" style="justify-content:space-between;margin-bottom:12px">
          <h3 style="margin:0">متابعة الطلاب والتمثيل البياني</h3>
          <div class="row">
            <button class="btn ${tClassFilter === 'all' ? '' : 'secondary'}" data-cf="all">كل الفصول</button>
            ${classes.map(c => `<button class="btn ${tClassFilter === c.id ? '' : 'secondary'}" data-cf="${c.id}">${escapeHtml(c.name)}</button>`).join('')}
          </div>
        </div>
        ${filtered.length ? `
          <div class="grid" style="grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);align-items:start">
            <div style="display:grid;gap:10px">
              ${filtered.map(s => {
                const sc = classes.find(c => c.id === s.classId);
                const ss = subs.filter(x => x.studentId === s.id);
                const avg = ss.length ? Math.round(ss.reduce((a, b) => a + b.percent, 0) / ss.length) : 0;
                return `
                  <div class="lesson" style="background:#0d172b;border:1px solid var(--line);border-radius:14px;padding:14px">
                    <div>
                      <div class="row"><b style="font-size:16px">${escapeHtml(s.name)}</b>${renderUserBadge(s)}</div>
                      <p class="muted-text" style="margin:4px 0 0">${sc ? escapeHtml(sc.name) : 'بدون فصل'} • نقاط: ${s.points || 0} • دروس: ${(s.done || []).length}</p>
                    </div>
                    <div class="row">
                      <span class="pill">${avg}%</span>
                      <button class="btn secondary" data-chart-stu="${s.id}">رسم بياني</button>
                      <select class="field" data-move-stu="${s.id}" style="width:auto;padding:8px 10px">
                        ${classes.map(c => `<option value="${c.id}" ${s.classId === c.id ? 'selected' : ''}>${escapeHtml(c.name)}</option>`).join('')}
                      </select>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
            <div class="card" style="margin:0;background:#09101f">
              <h4 id="stuChartTitle" style="margin:0 0 10px">اختر طالبًا لعرض منحنى درجاته</h4>
              <canvas id="stuChart" width="460" height="240" style="min-height:240px;width:100%"></canvas>
            </div>
          </div>
        ` : '<p class="muted-text">لا يوجد طلاب في هذا الفصل بعد. شارك كود الفصل معهم لينضموا.</p>'}
      </div>
    ` : ''}

    ${tTab === 'classes' ? `
      <div class="card">
        <h3>إنشاء فصل جديد (أ / ب / إلخ)</h3>
        <form id="newClassForm" class="row">
          <input id="newClassName" class="field" placeholder="مثال: ثالث متوسط (ج)" style="max-width:320px" required>
          <button class="btn" type="submit">+ إنشاء فصل وتوليد كود</button>
        </form>
      </div>
      <div class="grid">
        ${classes.map(c => {
          const cnt = allStudents.filter(s => s.classId === c.id).length;
          return `
            <div class="card">
              <h3>${escapeHtml(c.name)}</h3>
              <p class="muted-text">عدد الطلاب: <b>${cnt}</b></p>
              <div class="row" style="justify-content:space-between;background:#09101f;padding:12px;border-radius:12px;border:1px dashed var(--accent)">
                <strong style="font-size:20px;letter-spacing:1px">${escapeHtml(c.code)}</strong>
                <button class="btn secondary" data-copy-code="${escapeHtml(c.code)}">نسخ الكود</button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    ` : ''}

    ${tTab === 'exams' ? `
      <form class="card" id="newExamForm">
        <h3>تنزيل اختبار جديد بمدة زمنية</h3>
        <div class="grid">
          <input id="exTitle" class="field" placeholder="عنوان الاختبار" required>
          <select id="exClass" class="field">
            <option value="all">جميع الفصول</option>
            ${classes.map(c => `<option value="${c.id}">${escapeHtml(c.name)}</option>`).join('')}
          </select>
          <input id="exMins" class="field" type="number" min="1" max="180" value="10" placeholder="المدة بالدقائق">
          <input id="exDue" class="field" type="date" value="2026-12-30">
        </div>
        <label class="muted-text" style="display:block;margin-top:10px">الأسئلة (كل سطر: السؤال | خيار1;خيار2;خيار3;خيار4 | رقم الصحيح 0-3 | شرح الحل)</label>
        <textarea id="exQuestions" class="field" rows="4" placeholder="ناتج 3 + 4 ؟ | 5;6;7;8 | 2 | 3 + 4 = 7" required></textarea>
        <button class="btn" style="margin-top:12px" type="submit">نشر الاختبار للطلاب</button>
      </form>
      <div class="card">
        <h3>الاختبارات المنشورة</h3>
        ${assessments.map(a => {
          const cnt = subs.filter(s => s.assessmentId === a.id).length;
          return `<div class="lesson" style="padding:12px 0;border-bottom:1px solid var(--line)">
            <div><b>${escapeHtml(a.title)}</b><p class="muted-text">المدة: ${a.durationMins} دقيقة • الأسئلة: ${a.questions.length} • التسليمات: ${cnt}</p></div>
            <button class="btn secondary" data-del-ex="${a.id}">حذف</button>
          </div>`;
        }).join('')}
      </div>
    ` : ''}

    ${tTab === 'assignments' ? `
      <form class="card" id="newAsgForm">
        <h3>تنزيل واجب جديد</h3>
        <div class="grid">
          <input id="asgTitle" class="field" placeholder="عنوان الواجب" required>
          <select id="asgClass" class="field">
            <option value="all">جميع الفصول</option>
            ${classes.map(c => `<option value="${c.id}">${escapeHtml(c.name)}</option>`).join('')}
          </select>
          <input id="asgDue" class="field" type="date" value="2026-12-30">
        </div>
        <textarea id="asgDesc" class="field" rows="3" style="margin-top:10px" placeholder="تفاصيل الواجب والمطلوب من الطالب" required></textarea>
        <button class="btn" style="margin-top:12px" type="submit">نشر الواجب</button>
      </form>
      <div class="card">
        <h3>الواجبات وحالة التسليم</h3>
        ${assignments.map(a => {
          const target = allStudents.filter(s => a.classId === 'all' || s.classId === a.classId);
          const doneCnt = target.filter(s => assignDone[`${a.id}:${s.id}`]).length;
          return `<div class="lesson" style="padding:12px 0;border-bottom:1px solid var(--line)">
            <div><b>${escapeHtml(a.title)}</b><p class="muted-text">موعد التسليم: ${escapeHtml(a.dueDate)} • سلّموا: ${doneCnt} من ${target.length}</p></div>
            <button class="btn secondary" data-del-asg="${a.id}">حذف</button>
          </div>`;
        }).join('')}
      </div>
    ` : ''}
  `;

  view().querySelectorAll('[data-ttab]').forEach(b => b.addEventListener('click', () => { tTab = b.dataset.ttab; teacherDashboard(); }));
  view().querySelectorAll('[data-cf]').forEach(b => b.addEventListener('click', () => { tClassFilter = b.dataset.cf; teacherDashboard(); }));
  view().querySelectorAll('[data-copy-code]').forEach(b => b.addEventListener('click', () => {
    navigator.clipboard?.writeText(b.dataset.copyCode);
    toast(`تم نسخ الكود: ${b.dataset.copyCode}`);
  }));
  view().querySelectorAll('[data-move-stu]').forEach(sel => sel.addEventListener('change', () => {
    const users = getUsers().map(u => u.id === sel.dataset.moveStu ? { ...u, classId: sel.value } : u);
    saveUsers(users);
    toast('تم نقل الطالب إلى الفصل الجديد');
    teacherDashboard();
  }));
  view().querySelectorAll('[data-chart-stu]').forEach(b => b.addEventListener('click', () => {
    selectedStudentId = b.dataset.chartStu;
    drawStudentChart(selectedStudentId);
  }));

  if (tTab === 'overview' && filtered.length) {
    const targetId = filtered.some(s => s.id === selectedStudentId) ? selectedStudentId : filtered[0].id;
    drawStudentChart(targetId);
  }

  $('#newClassForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const name = $('#newClassName').value.trim();
    if (!name) return;
    const cls = getClasses();
    cls.push({ id: 'cls-' + Date.now(), teacherId: me.id, name, code: genCode('MTH') });
    saveClasses(cls);
    toast('تم إنشاء الفصل وتوليد كود الانضمام');
    teacherDashboard();
  });

  $('#newExamForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const qs = $('#exQuestions').value.split('\n').map(l => l.trim()).filter(Boolean).map(l => {
      const [q, opts, c, why] = l.split('|').map(x => (x || '').trim());
      return { q: q || 'سؤال', a: (opts || 'أ;ب').split(';').map(x => x.trim()), c: Number(c) || 0, why: why || '', wrongReasons: {} };
    });
    const list = getAssessments();
    list.push({
      id: 'ex-' + Date.now(),
      teacherId: me.id,
      classId: $('#exClass').value,
      title: $('#exTitle').value.trim(),
      durationMins: Math.max(1, Number($('#exMins').value) || 10),
      dueDate: $('#exDue').value,
      questions: qs
    });
    saveAssessments(list);
    toast('تم نشر الاختبار بنجاح');
    teacherDashboard();
  });

  view().querySelectorAll('[data-del-ex]').forEach(b => b.addEventListener('click', () => {
    saveAssessments(getAssessments().filter(x => x.id !== b.dataset.delEx));
    teacherDashboard();
  }));

  $('#newAsgForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const list = getAssignments();
    list.push({
      id: 'asg-' + Date.now(),
      teacherId: me.id,
      classId: $('#asgClass').value,
      title: $('#asgTitle').value.trim(),
      desc: $('#asgDesc').value.trim(),
      dueDate: $('#asgDue').value
    });
    saveAssignments(list);
    toast('تم نشر الواجب بنجاح');
    teacherDashboard();
  });

  view().querySelectorAll('[data-del-asg]').forEach(b => b.addEventListener('click', () => {
    saveAssignments(getAssignments().filter(x => x.id !== b.dataset.delAsg));
    teacherDashboard();
  }));
}

function drawStudentChart(studentId) {
  const cv = $('#stuChart');
  const title = $('#stuChartTitle');
  const stu = getUsers().find(u => u.id === studentId);
  if (!cv || !stu) return;
  const subs = getSubmissions().filter(s => s.studentId === studentId);
  if (title) title.textContent = `منحنى درجات: ${stu.name} (${subs.length} محاولات)`;
  const ctx = cv.getContext('2d');
  const w = cv.width, h = cv.height, pad = 34;
  ctx.clearRect(0, 0, w, h);
  ctx.strokeStyle = '#24324e';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 4; i++) {
    const y = pad + ((h - pad * 2) * i) / 4;
    ctx.beginPath(); ctx.moveTo(pad, y); ctx.lineTo(w - 16, y); ctx.stroke();
    ctx.fillStyle = '#94a3b8'; ctx.font = '12px sans-serif';
    ctx.fillText(`${100 - i * 25}%`, 2, y + 4);
  }
  if (!subs.length) {
    ctx.fillStyle = '#94a3b8'; ctx.font = '14px sans-serif';
    ctx.fillText('لا توجد درجات مسجلة لهذا الطالب بعد', w / 2 - 105, h / 2);
    return;
  }
  const stepX = subs.length > 1 ? (w - pad - 30) / (subs.length - 1) : 0;
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 3;
  ctx.beginPath();
  subs.forEach((s, i) => {
    const x = pad + (subs.length > 1 ? i * stepX : (w - pad - 30) / 2);
    const y = h - pad - ((h - pad * 2) * s.percent) / 100;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  });
  ctx.stroke();
  subs.forEach((s, i) => {
    const x = pad + (subs.length > 1 ? i * stepX : (w - pad - 30) / 2);
    const y = h - pad - ((h - pad * 2) * s.percent) / 100;
    ctx.fillStyle = '#22d3ee';
    ctx.beginPath(); ctx.arc(x, y, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e2e8f0'; ctx.font = '11px sans-serif';
    ctx.fillText(`${s.percent}%`, x - 12, y - 10);
  });
}

/* ---------------- LESSONS + INTERACTIVE EXAMPLES ---------------- */
let activeExIdx = 0;
let exStepsShown = 1;
let exChecks = {};
let lQuiz = { id: null, idx: 0, score: 0, answered: false, finished: false };

function showLessons() {
  header('الدروس التفاعلية');
  const me = currentUser();
  const list = getLessons();
  view().innerHTML = `
    <div class="row" style="justify-content:space-between;margin-bottom:14px">
      <p class="muted-text" style="margin:0">اختر درسًا لمشاهدة الشرح، الأمثلة التفاعلية خطوة بخطوة، وتشخيص الأخطاء.</p>
      <button class="btn secondary" id="openFinalQuizTop">الأسئلة النهائية الشاملة</button>
    </div>
    ${list.map(l => `
      <div class="card lesson">
        <div>
          <h3>${escapeHtml(l.title)}</h3>
          <p>${escapeHtml(l.desc)} • ${l.mins} دقيقة • ${(l.examples || []).length} أمثلة • ${(l.quiz || []).length} أسئلة</p>
        </div>
        <div class="row">
          ${(me.done || []).includes(l.id) ? '<span class="pill">مكتمل</span>' : ''}
          <button class="btn" data-open-lesson="${l.id}">ابدأ</button>
        </div>
      </div>
    `).join('')}
  `;
  $('#openFinalQuizTop')?.addEventListener('click', () => go('finalQuiz'));
  view().querySelectorAll('[data-open-lesson]').forEach(b => b.addEventListener('click', () => openLesson(b.dataset.openLesson)));
}

function openLesson(id) {
  const l = getLessons().find(x => x.id === id);
  if (!l) return showLessons();
  header(l.title);
  if (lQuiz.id !== id) { lQuiz = { id, idx: 0, score: 0, answered: false, finished: false }; activeExIdx = 0; exStepsShown = 1; exChecks = {}; }
  const embed = getYouTubeEmbedUrl(l.youtubeUrl);
  const ex = (l.examples || [])[activeExIdx];
  const exPick = exChecks[activeExIdx];

  view().innerHTML = `
    <div class="card">
      <h2 style="margin:0 0 6px">${escapeHtml(l.title)}</h2>
      <p class="muted-text">${escapeHtml(l.desc)}</p>
      ${embed ? `<div class="video-box"><iframe src="${embed}?rel=0" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>` : ''}
      <div class="card" style="background:#0f192d">
        <h3>شرح الدرس</h3>
        <p style="line-height:1.9;margin:0">${escapeHtml(l.body)}</p>
      </div>
      ${ex ? `
        <div class="card" style="background:#0c1426;border-color:color-mix(in srgb,var(--accent) 45%,#28395c)">
          <div class="row" style="justify-content:space-between;margin-bottom:10px">
            <h3 style="margin:0">أمثلة تفاعلية</h3>
            <div class="row">
              ${l.examples.map((_, i) => `<button class="btn ${i === activeExIdx ? '' : 'secondary'}" data-ex-tab="${i}">مثال ${i + 1}</button>`).join('')}
            </div>
          </div>
          <p style="font-size:17px;font-weight:700">${escapeHtml(ex.problem)}</p>
          <div style="display:grid;gap:8px;margin:10px 0">
            ${ex.steps.slice(0, exStepsShown).map((st, i) => `<div class="ai-msg is-ai"><b>خطوة ${i + 1}:</b> ${escapeHtml(st)}</div>`).join('')}
          </div>
          ${exStepsShown < ex.steps.length ? `<button class="btn secondary" id="showNextStepBtn">إظهار الخطوة التالية</button>` : '<span class="pill">تم عرض جميع الخطوات</span>'}
          <div style="border-top:1px solid var(--line);margin-top:14px;padding-top:12px">
            <p style="font-weight:700">تحقق سريع: ${escapeHtml(ex.checkQ)}</p>
            ${ex.checkOpts.map((o, oi) => `<button class="answer ${exPick !== undefined ? (oi === ex.checkAns ? 'is-correct' : exPick === oi ? 'is-wrong' : '') : ''}" data-ex-opt="${oi}">${escapeHtml(o)}</button>`).join('')}
            ${exPick !== undefined ? `<div class="quiz-feedback ${exPick === ex.checkAns ? 'ok' : 'bad'}">${exPick === ex.checkAns ? '✓ صحيح! ' : '✕ خطأ: '} ${escapeHtml(ex.checkWhy)}</div>` : ''}
          </div>
        </div>
      ` : ''}
      <div class="row" style="justify-content:space-between">
        <div class="row">
          <button class="btn" id="markDoneBtn">إكمال الدرس +20 نقطة</button>
          <button class="btn secondary" id="backLessonsBtn">رجوع</button>
        </div>
        <button class="btn" id="goFinalBtn">الأسئلة النهائية ←</button>
      </div>
    </div>
    <div class="card" id="lessonQuizCard">${renderLessonQuizHtml(l)}</div>
  `;

  view().querySelectorAll('[data-ex-tab]').forEach(b => b.addEventListener('click', () => { activeExIdx = Number(b.dataset.exTab); exStepsShown = 1; openLesson(id); }));
  $('#showNextStepBtn')?.addEventListener('click', () => { exStepsShown++; openLesson(id); });
  view().querySelectorAll('[data-ex-opt]').forEach(b => b.addEventListener('click', () => { exChecks[activeExIdx] = Number(b.dataset.exOpt); openLesson(id); }));
  $('#markDoneBtn')?.addEventListener('click', () => {
    const me = currentUser();
    if (!(me.done || []).includes(id)) {
      updateUser({ done: [...(me.done || []), id], points: (me.points || 0) + 20 });
      toast('تم إكمال الدرس (+20 نقطة)');
    }
    openLesson(id);
  });
  $('#backLessonsBtn')?.addEventListener('click', () => go('lessons'));
  $('#goFinalBtn')?.addEventListener('click', () => go('finalQuiz'));
  view().querySelectorAll('[data-q-opt]').forEach(b => b.addEventListener('click', () => answerLessonQ(l, Number(b.dataset.qOpt))));
  $('#qNextBtn')?.addEventListener('click', () => {
    if (lQuiz.idx + 1 < l.quiz.length) { lQuiz.idx++; lQuiz.answered = false; } else lQuiz.finished = true;
    openLesson(id);
  });
}

function renderLessonQuizHtml(l) {
  if (lQuiz.finished) {
    return `<div class="quiz-result"><strong>${lQuiz.score} / ${l.quiz.length}</strong><p class="muted-text">أنهيت أسئلة الدرس بنجاح</p><button class="btn" onclick="go('finalQuiz')">الانتقال للأسئلة النهائية ←</button></div>`;
  }
  const q = l.quiz[lQuiz.idx];
  return `
    <h3>أسئلة الدرس (${lQuiz.idx + 1} من ${l.quiz.length})</h3>
    <p class="quiz-q">${escapeHtml(q.q)}</p>
    ${q.a.map((o, i) => `<button class="answer" data-q-opt="${i}">${escapeHtml(o)}</button>`).join('')}
    <div id="qFb" class="quiz-feedback" style="display:none"></div>
    <button id="qNextBtn" class="btn" style="display:none;margin-top:12px">${lQuiz.idx + 1 < l.quiz.length ? 'السؤال التالي' : 'إنهاء'}</button>
  `;
}

function answerLessonQ(l, i) {
  if (lQuiz.answered) return;
  lQuiz.answered = true;
  const q = l.quiz[lQuiz.idx];
  const fb = $('#qFb'); fb.style.display = 'block';
  if (i === q.c) {
    lQuiz.score++;
    const me = currentUser();
    updateUser({ points: (me.points || 0) + 15 });
    fb.className = 'quiz-feedback ok';
    fb.textContent = `✓ صحيح (+15 نقطة). ${q.why}`;
  } else {
    fb.className = 'quiz-feedback bad';
    fb.innerHTML = `✕ خطأ — <b>ايش غلطك وليه غلطت:</b> ${escapeHtml(q.wrongReasons?.[i] || 'راجع القاعدة الأساسية للدرس.')}<br><b>الصحيح:</b> ${escapeHtml(q.a[q.c])} — ${escapeHtml(q.why)}`;
  }
  view().querySelectorAll('[data-q-opt]').forEach((btn, idx) => {
    if (idx === q.c) btn.classList.add('is-correct');
    else if (idx === i) btn.classList.add('is-wrong');
  });
  $('#qNextBtn').style.display = 'inline-block';
}

/* ---------------- TIMED ASSESSMENTS & ASSIGNMENTS ---------------- */
function assessmentsPage() {
  header('الاختبارات والواجبات');
  const me = currentUser();
  const assessments = getAssessments().filter(a => me.role === 'teacher' || a.classId === 'all' || a.classId === me.classId);
  const assignments = getAssignments().filter(a => me.role === 'teacher' || a.classId === 'all' || a.classId === me.classId);
  const doneMap = getAssignDone();

  view().innerHTML = `
    <div class="card">
      <h3>الاختبارات بمدة زمنية</h3>
      ${assessments.length ? assessments.map(a => `
        <div class="lesson" style="padding:12px 0;border-bottom:1px solid var(--line)">
          <div><b>${escapeHtml(a.title)}</b><p class="muted-text">المدة: ${a.durationMins} دقيقة • الأسئلة: ${a.questions.length} • حتى: ${escapeHtml(a.dueDate)}</p></div>
          <button class="btn" data-start-exam="${a.id}">ابدأ الاختبار</button>
        </div>
      `).join('') : '<p class="muted-text">لا توجد اختبارات مخصصة لفصلك حاليًا.</p>'}
    </div>
    <div class="card">
      <h3>الواجبات</h3>
      ${assignments.length ? assignments.map(a => {
        const done = Boolean(doneMap[`${a.id}:${me.id}`]);
        return `<div class="lesson" style="padding:12px 0;border-bottom:1px solid var(--line)">
          <div><b>${escapeHtml(a.title)}</b><p class="muted-text">${escapeHtml(a.desc)} • التسليم: ${escapeHtml(a.dueDate)}</p></div>
          ${me.role === 'student'
            ? `<button class="btn ${done ? 'secondary' : ''}" data-done-asg="${a.id}">${done ? 'تم التسليم ✓' : 'تسليم الواجب'}</button>`
            : '<span class="pill">للمتابعة في لوحة المعلم</span>'}
        </div>`;
      }).join('') : '<p class="muted-text">لا توجد واجبات حاليًا.</p>'}
    </div>
  `;

  view().querySelectorAll('[data-start-exam]').forEach(b => b.addEventListener('click', () => startTimedExam(b.dataset.startExam)));
  view().querySelectorAll('[data-done-asg]').forEach(b => b.addEventListener('click', () => {
    const map = getAssignDone();
    const k = `${b.dataset.doneAsg}:${me.id}`;
    if (!map[k]) {
      map[k] = true;
      saveAssignDone(map);
      updateUser({ points: (me.points || 0) + 25 });
      toast('تم تسليم الواجب (+25 نقطة)');
    }
    assessmentsPage();
  }));
}

function startTimedExam(examId) {
  const ex = getAssessments().find(x => x.id === examId);
  if (!ex) return;
  let secs = (Number(ex.durationMins) || 5) * 60;
  let answers = {};
  header(ex.title);

  const renderExam = () => {
    const m = Math.floor(secs / 60), s = String(secs % 60).padStart(2, '0');
    view().innerHTML = `
      <div class="card row" style="justify-content:space-between">
        <h3 style="margin:0">${escapeHtml(ex.title)}</h3>
        <span class="pill" id="examTimer" style="font-size:18px;background:#2a1721;border-color:#f43f5e;color:#fda4af">الوقت المتبقي: ${m}:${s}</span>
      </div>
      ${ex.questions.map((q, qi) => `
        <div class="card">
          <p class="quiz-q">${qi + 1}. ${escapeHtml(q.q)}</p>
          ${q.a.map((o, oi) => `<button class="answer ${answers[qi] === oi ? 'is-correct' : ''}" data-eq="${qi}" data-eo="${oi}">${escapeHtml(o)}</button>`).join('')}
        </div>
      `).join('')}
      <button class="btn" id="submitExamBtn">تسليم الاختبار</button>
    `;
    view().querySelectorAll('[data-eq]').forEach(b => b.addEventListener('click', () => {
      answers[Number(b.dataset.eq)] = Number(b.dataset.eo);
      renderExam();
    }));
    $('#submitExamBtn')?.addEventListener('click', finishExam);
  };

  const finishExam = () => {
    stopTimer();
    const score = ex.questions.reduce((acc, q, i) => acc + (answers[i] === q.c ? 1 : 0), 0);
    const total = ex.questions.length || 1;
    const percent = Math.round((score / total) * 100);
    const me = currentUser();
    const subs = getSubmissions();
    subs.push({ id: 'sub-' + Date.now(), assessmentId: ex.id, studentId: me.id, score, total, percent, submittedAt: new Date().toISOString().slice(0, 10) });
    saveSubmissions(subs);
    updateUser({ points: (me.points || 0) + score * 20 });
    view().innerHTML = `<div class="card quiz-result"><strong>${score} / ${total} (${percent}%)</strong><p class="muted-text">تم تسجيل درجتك تلقائيًا لدى معلمك (+${score * 20} نقطة).</p><button class="btn" onclick="go('assessments')">العودة للاختبارات</button></div>`;
  };

  renderExam();
  timerInterval = setInterval(() => {
    secs--;
    const tEl = $('#examTimer');
    if (tEl) tEl.textContent = `الوقت المتبقي: ${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`;
    if (secs <= 0) finishExam();
  }, 1000);
}

/* ---------------- FINAL QUIZ ---------------- */
function finalQuizPage() {
  header('الأسئلة النهائية');
  const pool = getLessons().flatMap(l => l.quiz || []);
  let answers = {};
  let submitted = false;
  const render = () => {
    const score = pool.reduce((a, q, i) => a + (answers[i] === q.c ? 1 : 0), 0);
    view().innerHTML = `
      <div class="card"><h2>الأسئلة النهائية الشاملة (${pool.length} سؤال)</h2></div>
      ${pool.map((q, i) => `
        <div class="card">
          <p class="quiz-q">${i + 1}. ${escapeHtml(q.q)}</p>
          ${q.a.map((o, oi) => `<button class="answer ${submitted ? (oi === q.c ? 'is-correct' : answers[i] === oi ? 'is-wrong' : '') : (answers[i] === oi ? 'is-correct' : '')}" data-fq="${i}" data-fo="${oi}">${escapeHtml(o)}</button>`).join('')}
          ${submitted && answers[i] !== q.c ? `<div class="quiz-feedback bad"><b>ايش غلطك وليه غلطت:</b> ${escapeHtml(q.wrongReasons?.[answers[i]] || 'راجع الدرس المرتبط.')} | <b>الصحيح:</b> ${escapeHtml(q.a[q.c])}</div>` : ''}
        </div>
      `).join('')}
      <div class="card row" style="justify-content:space-between">
        <button class="btn" id="fqSubmit">اعتماد النتيجة</button>
        ${submitted ? `<span class="pill">النتيجة: ${score} / ${pool.length}</span>` : ''}
      </div>
    `;
    view().querySelectorAll('[data-fq]').forEach(b => b.addEventListener('click', () => { answers[Number(b.dataset.fq)] = Number(b.dataset.fo); render(); }));
    $('#fqSubmit')?.addEventListener('click', () => { submitted = true; toast(`النتيجة: ${score}/${pool.length}`); render(); });
  };
  render();
}

/* ---------------- ENHANCED SHOP ---------------- */
let shopTab = 'theme';
function shopPage() {
  header('المتجر');
  const me = currentUser();
  const owned = me.owned || ['default', 'frame-none', 'title-student', 'badge-none'];
  const items = SHOP_ITEMS.filter(x => x.type === shopTab);

  view().innerHTML = `
    <div class="card row" style="justify-content:space-between">
      <div class="row">
        <div class="avatar" style="${getUserFrameStyle(me)}">${escapeHtml((me.name || 'ط')[0])}</div>
        <div>
          <div class="row"><b style="font-size:18px">${escapeHtml(me.name)}</b>${renderUserBadge(me)}</div>
          <p class="muted-text" style="margin:2px 0 0">${escapeHtml(getUserTitle(me))}</p>
        </div>
      </div>
      <span class="pill" style="font-size:16px">رصيدك: ${me.points || 0} نقطة</span>
    </div>

    <div class="row" style="margin-bottom:14px">
      <button class="btn ${shopTab === 'theme' ? '' : 'secondary'}" data-stab="theme">السمات والألوان</button>
      <button class="btn ${shopTab === 'badge' ? '' : 'secondary'}" data-stab="badge">الشارات وألوانها</button>
      <button class="btn ${shopTab === 'frame' ? '' : 'secondary'}" data-stab="frame">إطارات الصورة</button>
      <button class="btn ${shopTab === 'title' ? '' : 'secondary'}" data-stab="title">الألقاب</button>
    </div>

    <div class="grid">
      ${items.map(it => {
        const has = owned.includes(it.id);
        const active = (it.type === 'theme' && me.theme === it.id)
          || (it.type === 'frame' && me.frame === it.id)
          || (it.type === 'title' && me.titleId === it.id)
          || (it.type === 'badge' && me.badgeId === it.id);
        return `
          <div class="card" style="display:flex;flex-direction:column;gap:10px;border-color:${active ? 'var(--accent)' : 'var(--line)'}">
            ${it.preview ? `<div style="height:64px;border-radius:12px;background:${it.preview}"></div>` : ''}
            ${it.type === 'badge' ? `<div><span class="pill" style="color:${it.color};background:${it.bg};border-color:${it.color}55">🏅 ${escapeHtml(it.name)}</span></div>` : ''}
            <div class="row" style="justify-content:space-between">
              <h3 style="margin:0">${escapeHtml(it.name)}</h3>
              <span class="pill">${it.cost === 0 ? 'مجاني' : `${it.cost} ن`}</span>
            </div>
            <p class="muted-text" style="margin:0">${escapeHtml(it.desc)}</p>
            <button class="btn ${active ? 'secondary' : ''}" data-buy="${it.id}">${active ? 'مفعّل حاليًا' : has ? 'تفعيل' : 'شراء وتفعيل'}</button>
          </div>
        `;
      }).join('')}
    </div>
  `;

  view().querySelectorAll('[data-stab]').forEach(b => b.addEventListener('click', () => { shopTab = b.dataset.stab; shopPage(); }));
  view().querySelectorAll('[data-buy]').forEach(b => b.addEventListener('click', () => {
    const it = SHOP_ITEMS.find(x => x.id === b.dataset.buy);
    if (!it) return;
    let pts = me.points || 0;
    let newOwned = [...owned];
    if (!newOwned.includes(it.id)) {
      if (pts < it.cost) return toast('نقاطك غير كافية');
      pts -= it.cost;
      newOwned.push(it.id);
    }
    const patch = { points: pts, owned: newOwned };
    if (it.type === 'theme') patch.theme = it.id;
    if (it.type === 'frame') patch.frame = it.id;
    if (it.type === 'title') patch.titleId = it.id;
    if (it.type === 'badge') patch.badgeId = it.id;
    updateUser(patch);
    applyTheme();
    toast(`تم تفعيل: ${it.name}`);
    shopPage();
  }));
}

/* ---------------- LEADERBOARD ---------------- */
function leaderboardPage() {
  header('المتصدرون');
  const students = getUsers().filter(u => u.role === 'student').sort((a, b) => (b.points || 0) - (a.points || 0));
  view().innerHTML = `
    <div class="card">
      <h2>ترتيب الطلاب بالنقاط</h2>
      ${students.map((s, i) => `
        <div class="lesson" style="padding:12px 0;border-bottom:1px solid var(--line)">
          <div class="row">
            <div class="avatar" style="width:38px;height:38px;${getUserFrameStyle(s)}">${i + 1}</div>
            <div>
              <div class="row"><b>${escapeHtml(s.name)}</b>${renderUserBadge(s)}</div>
              <p class="muted-text" style="margin:2px 0 0">${escapeHtml(getUserTitle(s))}</p>
            </div>
          </div>
          <span class="pill">${s.points || 0} نقطة</span>
        </div>
      `).join('')}
    </div>
  `;
}

/* ---------------- GRAPH ---------------- */
function graph() {
  header('راسم الدوال');
  view().innerHTML = `
    <div class="card">
      <div class="grid" style="margin-bottom:12px">
        <label>أ <input class="field" id="ga" type="number" value="1" step="0.5"></label>
        <label>ب <input class="field" id="gb" type="number" value="0" step="0.5"></label>
        <label>جـ <input class="field" id="gc" type="number" value="0" step="0.5"></label>
      </div>
      <canvas id="plot" width="900" height="380"></canvas>
      <p id="gForm" class="muted-text"></p>
    </div>
  `;
  const draw = () => {
    const a = parseFloat($('#ga').value) || 0, b = parseFloat($('#gb').value) || 0, c = parseFloat($('#gc').value) || 0;
    const cv = $('#plot'), ctx = cv.getContext('2d'), w = cv.width, h = cv.height, s = 26, cx = w / 2, cy = h / 2;
    ctx.clearRect(0, 0, w, h); ctx.strokeStyle = '#1e293b';
    for (let x = cx % s; x < w; x += s) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
    for (let y = cy % s; y < h; y += s) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
    ctx.strokeStyle = '#64748b'; ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(w, cy); ctx.moveTo(cx, 0); ctx.lineTo(cx, h); ctx.stroke();
    ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3; ctx.beginPath();
    for (let px = 0; px <= w; px += 2) { const x = (px - cx) / s, py = cy - (a * x * x + b * x + c) * s; if (px === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); }
    ctx.stroke();
    $('#gForm').textContent = `ص = ${a}س² + ${b}س + ${c}`;
  };
  ['ga', 'gb', 'gc'].forEach(id => $('#' + id)?.addEventListener('input', draw));
  draw();
}

/* ---------------- PROFILE / JOIN CLASS / ACCOUNT SWITCH ---------------- */
function profilePage() {
  header('حسابي');
  const me = currentUser();
  const users = getUsers();
  const cls = getClasses().find(c => c.id === me.classId);

  view().innerHTML = `
    <div class="card">
      <h3>بيانات حسابك</h3>
      <form id="profileForm" class="row">
        <input id="pName" class="field" value="${escapeHtml(me.name)}" style="max-width:300px">
        <button class="btn" type="submit">حفظ الاسم</button>
      </form>
    </div>

    ${me.role === 'student' ? `
      <div class="card">
        <h3>الانضمام إلى فصل بكود الأستاذ</h3>
        <p class="muted-text">${cls ? `أنت حاليًا في فصل: <b>${escapeHtml(cls.name)}</b>` : 'أدخل الكود الذي أعطاك إياه معلمك (مثال للتجربة: MTH-1042 أو MTH-2088)'}</p>
        <form id="joinClassForm" class="row">
          <input id="joinCode" class="field" placeholder="مثال: MTH-1042" style="max-width:240px" required>
          <button class="btn" type="submit">انضمام للفصل</button>
        </form>
      </div>
    ` : ''}

    <div class="card">
      <h3>إنشاء حساب جديد (طالب أو معلم)</h3>
      <form id="newAccForm" class="grid">
        <input id="naName" class="field" placeholder="الاسم الكامل" required>
        <select id="naRole" class="field">
          <option value="student">طالب</option>
          <option value="teacher">معلم</option>
        </select>
        <input id="naCode" class="field" placeholder="كود الأستاذ (اختياري للطالب)">
        <button class="btn" type="submit">إنشاء وتسجيل الدخول</button>
      </form>
    </div>

    <div class="card">
      <h3>تبديل سريع بين الحسابات التجريبية</h3>
      <div class="row">
        ${users.map(u => `<button class="btn ${u.id === me.id ? '' : 'secondary'}" data-switch="${u.id}">${escapeHtml(u.name)} (${u.role === 'teacher' ? 'معلم' : 'طالب'})</button>`).join('')}
      </div>
    </div>
  `;

  $('#profileForm')?.addEventListener('submit', e => {
    e.preventDefault();
    updateUser({ name: $('#pName').value.trim() || me.name });
    toast('تم تحديث الاسم');
    profilePage();
  });

  $('#joinClassForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const code = $('#joinCode').value.trim().toUpperCase();
    const target = getClasses().find(c => c.code.toUpperCase() === code);
    if (!target) return toast('كود الفصل غير صحيح');
    updateUser({ teacherId: target.teacherId, classId: target.id });
    toast(`تم انضمامك إلى ${target.name}`);
    profilePage();
  });

  $('#newAccForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const role = $('#naRole').value;
    const code = $('#naCode').value.trim().toUpperCase();
    let teacherId = null, classId = null;
    if (role === 'student' && code) {
      const target = getClasses().find(c => c.code.toUpperCase() === code);
      if (target) { teacherId = target.teacherId; classId = target.id; }
      else return toast('كود الأستاذ غير موجود');
    }
    const id = 'u-' + Date.now();
    const list = getUsers();
    list.push({ id, name: $('#naName').value.trim(), role, teacherId, classId, points: 50, done: [], theme: 'default', frame: 'frame-none', titleId: 'title-student', badgeId: 'badge-none', owned: ['default', 'frame-none', 'title-student', 'badge-none'] });
    saveUsers(list);
    if (role === 'teacher') {
      const cls = getClasses();
      cls.push({ id: 'cls-' + Date.now(), teacherId: id, name: 'الفصل (أ)', code: genCode('MTH') });
      cls.push({ id: 'cls-' + (Date.now() + 1), teacherId: id, name: 'الفصل (ب)', code: genCode('MTH') });
      saveClasses(cls);
    }
    writeJSON(KEYS.session, id);
    toast('تم إنشاء الحساب');
    go(role === 'teacher' ? 'teacher' : 'home');
  });

  view().querySelectorAll('[data-switch]').forEach(b => b.addEventListener('click', () => {
    writeJSON(KEYS.session, b.dataset.switch);
    toast('تم تبديل الحساب');
    go('home');
  }));
}

applyTheme();
go('home');