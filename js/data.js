/* 衡水模拟器 · 静态数据：学科、作息、校历、人物、天赋、成就、院校 */
window.HS = window.HS || {};
HS.D = (function () {
  'use strict';

  // ───────────────────────── 学科 ─────────────────────────
  // recall: 背诵类内容占比（早读/背诵对它更有效）
  const SUBJ = {
    chi:  { name: '语文', short: '语', full: 150, recall: 0.6, color: '#d9775b' },
    math: { name: '数学', short: '数', full: 150, recall: 0.1, color: '#5b8fd9' },
    eng:  { name: '英语', short: '英', full: 150, recall: 0.55, color: '#9b7bd4' },
    phy:  { name: '物理', short: '物', full: 100, recall: 0.1, color: '#4fb3bf' },
    chem: { name: '化学', short: '化', full: 100, recall: 0.3, color: '#6cbf6a' },
    bio:  { name: '生物', short: '生', full: 100, recall: 0.5, color: '#a3c25a' },
    pol:  { name: '政治', short: '政', full: 100, recall: 0.75, color: '#d4a64a' },
    his:  { name: '历史', short: '史', full: 100, recall: 0.75, color: '#b8875a' },
    geo:  { name: '地理', short: '地', full: 100, recall: 0.5, color: '#5ab89a' },
  };
  const SUBJ_KEYS = Object.keys(SUBJ);
  const CORE = ['chi', 'math', 'eng'];
  const FIRST = ['phy', 'his'];
  const SECOND = ['chem', 'bio', 'pol', 'geo'];

  // 任课老师（quality 影响听课收益）
  const TEACHERS = {
    math: { name: '韩立军', call: '老韩', q: 1.1, note: '班主任。四十出头，嗓门大，手里永远攥着一沓卷子。' },
    chi:  { name: '孙慧', call: '孙老师', q: 1.0, note: '说话慢条斯理，作文批语能写满半页。' },
    eng:  { name: '郑雪', call: '郑老师', q: 1.05, note: '年轻，雷厉风行。每天早读后雷打不动的单词听写。' },
    phy:  { name: '高建平', call: '老高', q: 1.05, note: '讲题时喜欢说"这不就出来了嘛"。' },
    chem: { name: '马晓燕', call: '马老师', q: 1.0, note: '方程式配平的速度比你读题还快。' },
    bio:  { name: '刘洋', call: '刘老师', q: 0.95, note: '刚毕业两年，偶尔会跟你们聊大学。' },
    pol:  { name: '杜鹏', call: '杜老师', q: 0.95, note: '要求时政新闻一条不落地记在本上。' },
    his:  { name: '宋文博', call: '宋老师', q: 1.0, note: '讲到兴头上会忘了下课铃。' },
    geo:  { name: '何静', call: '何老师', q: 1.0, note: '画中国地图不用看，一笔下来。' },
  };

  // ───────────────────────── 校历 ─────────────────────────
  const DAY0 = Date.UTC(2026, 7, 24); // 2026-08-24 周一 报到
  const DAYMS = 86400000;
  function dateOf(idx) {
    const d = new Date(DAY0 + idx * DAYMS);
    return { y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate(), wd: d.getUTCDay() };
  }
  function idxOf(str) {
    const [y, m, d] = str.split('-').map(Number);
    return Math.round((Date.UTC(y, m - 1, d) - DAY0) / DAYMS);
  }
  const WEEKDAY = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];

  const TERMS = [
    { id: 'g1a', name: '高一上学期', grade: 1, start: '2026-08-24', end: '2027-01-29', bigRestEvery: 4 },
    { id: 'g1b', name: '高一下学期', grade: 1, start: '2027-02-15', end: '2027-07-09', bigRestEvery: 4 },
    { id: 'g2a', name: '高二上学期', grade: 2, start: '2027-08-09', end: '2028-01-21', bigRestEvery: 4 },
    { id: 'g2b', name: '高二下学期', grade: 2, start: '2028-02-07', end: '2028-07-14', bigRestEvery: 4 },
    { id: 'g3a', name: '高三上学期', grade: 3, start: '2028-07-31', end: '2029-02-07', bigRestEvery: 5 },
    { id: 'g3b', name: '高三下学期', grade: 3, start: '2029-02-19', end: '2029-06-09', bigRestEvery: 5 },
  ];
  TERMS.forEach(t => { t.s = idxOf(t.start); t.e = idxOf(t.end); });

  const VACATIONS = [
    { after: 'g1a', name: '高一寒假', weeks: 2, note: '春节在假期中间。年夜饭桌上，亲戚们第一句话是"在衡中排第几？"' },
    { after: 'g1b', name: '高一暑假', weeks: 4, note: '一个月。听说别的学校放两个月。' },
    { after: 'g2a', name: '高二寒假', weeks: 2, note: '假期作业发下来，摞起来比书包还厚。' },
    { after: 'g2b', name: '高二暑假', weeks: 2, note: '只有两周。高三，提前开始了。' },
    { after: 'g3a', name: '高三寒假', weeks: 1, note: '十天。除夕在家，初五返校。' },
  ];

  const MILITARY = { s: 0, e: 6 }; // 军训一周
  const HOLIDAYS = [ // 国庆短假（回家）
    { s: idxOf('2026-10-01'), e: idxOf('2026-10-03'), name: '国庆假期' },
    { s: idxOf('2027-10-01'), e: idxOf('2027-10-03'), name: '国庆假期' },
    { s: idxOf('2028-10-01'), e: idxOf('2028-10-01'), name: '国庆假期（一天）' },
  ];
  const GAOKAO = { s: idxOf('2029-06-07'), e: idxOf('2029-06-09') };
  const XUANKE_DAY = idxOf('2027-06-21');

  // 大考：在指定周的周四、周五
  const EXAM_PLAN = {
    g1a: [[5, '高一一调考试'], [9, '期中考试'], [13, '高一三调考试'], ['last', '期末考试']],
    g1b: [[4, '高一四调考试'], [8, '期中考试'], [12, '高一六调考试'], ['last', '期末考试']],
    g2a: [[4, '高二一调考试'], [8, '期中考试'], [13, '高二三调考试'], ['last', '期末考试']],
    g2b: [[4, '高二四调考试'], [8, '期中考试'], [12, '高二六调考试'], ['last', '期末考试']],
    g3a: [[3, '高三一调考试'], [6, '高三二调考试'], [10, '高三三调考试'], [13, '高三四调考试'], [17, '高三五调考试'], ['last', '期末考试']],
    g3b: [[3, '高三六调考试'], [5, '一模考试'], [9, '二模考试'], [12, '三模考试']],
  };

  // ───────────────────────── 作息（分钟） ─────────────────────────
  // kind 决定结算逻辑；loc/act 给场景用
  function S(id, a, b, kind, label, loc, act, extra) {
    return Object.assign({ id, start: a, end: b, kind, label, loc, act }, extra || {});
  }
  const NORMAL_DAY = [
    S('wake', 330, 345, 'wake', '起床', 'dorm', 'wake'),
    S('run1', 345, 360, 'run', '跑操', 'field', 'run'),
    S('read', 360, 390, 'read', '早读', 'classroom', 'read'),
    S('bf', 390, 410, 'meal', '早饭', 'canteen', 'eat', { meal: 'bf' }),
    S('prep', 410, 465, 'study', '早自习', 'classroom', 'selfstudy', { mins: 50 }),
    S('c1', 465, 505, 'class', '第一节', 'classroom', 'class', { p: 0 }),
    S('b1', 505, 515, 'break', '课间', 'corridor', 'break'),
    S('c2', 515, 555, 'class', '第二节', 'classroom', 'class', { p: 1 }),
    S('run2', 555, 585, 'run', '大课间跑操', 'field', 'run'),
    S('c3', 585, 625, 'class', '第三节', 'classroom', 'class', { p: 2 }),
    S('b3', 625, 635, 'break', '课间', 'corridor', 'break'),
    S('c4', 635, 675, 'class', '第四节', 'classroom', 'class', { p: 3 }),
    S('b4', 675, 685, 'break', '课间', 'corridor', 'break'),
    S('c5', 685, 725, 'class', '第五节', 'classroom', 'class', { p: 4 }),
    S('lunch', 725, 750, 'meal', '午饭', 'canteen', 'eat', { meal: 'lunch' }),
    S('nap', 750, 830, 'nap', '午休', 'dorm', 'nap'),
    S('prep2', 830, 860, 'study', '午自习', 'classroom', 'selfstudy', { mins: 25 }),
    S('c6', 860, 900, 'class', '第六节', 'classroom', 'class', { p: 5 }),
    S('b6', 900, 910, 'break', '课间', 'corridor', 'break'),
    S('c7', 910, 950, 'class', '第七节', 'classroom', 'class', { p: 6 }),
    S('b7', 950, 960, 'break', '课间', 'corridor', 'break'),
    S('c8', 960, 1000, 'class', '第八节', 'classroom', 'class', { p: 7 }),
    S('b8', 1000, 1010, 'break', '课间', 'corridor', 'break'),
    S('c9', 1010, 1050, 'class', '第九节', 'classroom', 'class', { p: 8 }),
    S('dinner', 1050, 1080, 'meal', '晚饭', 'canteen', 'eat', { meal: 'dinner' }),
    S('news', 1080, 1110, 'news', '时事新闻', 'classroom', 'news'),
    S('ss1', 1110, 1180, 'study', '晚自习一', 'classroom', 'selfstudy', { mins: 60, evening: 1 }),
    S('ss2', 1180, 1250, 'study', '晚自习二', 'classroom', 'selfstudy', { mins: 60, evening: 2 }),
    S('ss3', 1250, 1300, 'study', '晚自习三', 'classroom', 'selfstudy', { mins: 50, evening: 3 }),
    S('wash', 1300, 1320, 'wash', '洗漱就寝', 'dorm', 'free'),
    S('sleep', 1320, 1770, 'sleep', '熄灯', 'dorm', 'sleep'),
  ];

  function cloneSlots(arr) { return arr.map(s => Object.assign({}, s)); }

  const SUNDAY_DAY = (function () {
    const a = cloneSlots(NORMAL_DAY.slice(0, 5));
    a.push(S('quiz', 465, 585, 'quiz', '周测', 'exam', 'exam'));
    a.push(...cloneSlots(NORMAL_DAY.filter(s => ['c3', 'b3', 'c4', 'b4', 'c5', 'lunch'].includes(s.id))));
    a.push(S('free', 750, 1050, 'free', '周日下午 · 自由时间', 'corridor', 'free'));
    a.push(...cloneSlots(NORMAL_DAY.filter(s => ['dinner', 'news', 'ss1', 'ss2', 'ss3', 'wash', 'sleep'].includes(s.id))));
    return a;
  })();

  const BIGREST_SAT = (function () {
    const a = cloneSlots(NORMAL_DAY.filter(s => s.start < 750));
    a.push(S('gohome', 750, 760, 'gohome', '大休 · 回家', 'gate', 'home'));
    return a;
  })();

  const RETURN_SUN = cloneSlots(NORMAL_DAY.filter(s => ['dinner', 'news', 'ss1', 'ss2', 'ss3', 'wash', 'sleep'].includes(s.id)));

  const MILITARY_DAY = [
    S('wake', 330, 345, 'wake', '起床', 'dorm', 'wake'),
    S('run1', 345, 390, 'drill', '晨训', 'field', 'run'),
    S('bf', 390, 420, 'meal', '早饭', 'canteen', 'eat', { meal: 'bf' }),
    S('drill1', 420, 690, 'drill', '军训 · 站军姿、队列', 'field', 'run'),
    S('lunch', 690, 750, 'meal', '午饭', 'canteen', 'eat', { meal: 'lunch' }),
    S('nap', 750, 870, 'nap', '午休', 'dorm', 'nap'),
    S('drill2', 870, 1050, 'drill', '军训 · 跑操队形', 'field', 'run'),
    S('dinner', 1050, 1110, 'meal', '晚饭', 'canteen', 'eat', { meal: 'dinner' }),
    S('ss1', 1110, 1260, 'orient', '晚间 · 入学教育', 'classroom', 'news'),
    S('wash', 1260, 1320, 'wash', '洗漱就寝', 'dorm', 'free'),
    S('sleep', 1320, 1770, 'sleep', '熄灯', 'dorm', 'sleep'),
  ];

  function examDay(sessions) {
    // sessions: [[subjKeys...], [..], [..]]
    const a = [
      S('wake', 330, 345, 'wake', '起床', 'dorm', 'wake'),
      S('read', 345, 420, 'read', '考前早读', 'classroom', 'read'),
      S('bf', 420, 450, 'meal', '早饭', 'canteen', 'eat', { meal: 'bf' }),
      S('prep', 450, 480, 'study', '进考场', 'corridor', 'break', { mins: 20 }),
      S('ex1', 480, 630, 'exam', '考试', 'exam', 'exam', { subjs: sessions[0] }),
      S('rest1', 630, 720, 'study', '自习 · 对答案', 'classroom', 'selfstudy', { mins: 70 }),
      S('lunch', 720, 750, 'meal', '午饭', 'canteen', 'eat', { meal: 'lunch' }),
      S('nap', 750, 830, 'nap', '午休', 'dorm', 'nap'),
      S('prep2', 830, 870, 'study', '午自习', 'classroom', 'selfstudy', { mins: 30 }),
      S('ex2', 870, 990, 'exam', '考试', 'exam', 'exam', { subjs: sessions[1] }),
      S('rest2', 990, 1050, 'study', '自习', 'classroom', 'selfstudy', { mins: 50 }),
      S('dinner', 1050, 1090, 'meal', '晚饭', 'canteen', 'eat', { meal: 'dinner' }),
    ];
    if (sessions[2] && sessions[2].length) {
      a.push(S('ex3', 1090, 1230, 'exam', '考试', 'exam', 'exam', { subjs: sessions[2] }));
      a.push(S('ss3', 1230, 1300, 'study', '晚自习', 'classroom', 'selfstudy', { mins: 60 }));
    } else {
      a.push(S('ss2', 1090, 1300, 'study', '晚自习', 'classroom', 'selfstudy', { mins: 180 }));
    }
    a.push(S('wash', 1300, 1320, 'wash', '洗漱就寝', 'dorm', 'free'));
    a.push(S('sleep', 1320, 1770, 'sleep', '熄灯', 'dorm', 'sleep'));
    return a;
  }

  // ───────────────────────── 作息策略 ─────────────────────────
  const ROUTINE = {
    run: {
      label: '跑操', when: '05:45 · 09:15',
      opts: [
        { id: 'hard', name: '全力跑 · 喊口号', desc: '口号喊得震天响。累，但脑子会清醒，压力也会小一点。' },
        { id: 'recite', name: '攥着小本背书', desc: '集合等待时背小本，跑起来默念。衡中人的标准姿势。' },
        { id: 'slack', name: '划水', desc: '省点力气。步子小一点，嘴型对上就行——可能会被扣分。' },
      ],
    },
    read: {
      label: '早读', when: '06:00',
      opts: [
        { id: 'eng', name: '英语单词 · 课文', desc: '大声读。郑老师早读后要听写。' },
        { id: 'chi', name: '语文古诗文', desc: '必背篇目、文言实词、作文素材。' },
        { id: 'recall', name: '背文综/生物', desc: '政史地生的知识点，靠嘴皮子磨熟。' },
        { id: 'doze', name: '捧着书打盹', desc: '书立挡着，嘴唇假装在动。被巡查抓到要扣分。' },
      ],
    },
    cls: {
      label: '上课', when: '每节 40 分钟',
      opts: [
        { id: 'listen', name: '认真听讲', desc: '跟着老师走，记笔记。精力差时会走神。' },
        { id: 'stand', name: '困了就站到后面听', desc: '衡中允许犯困的学生站着听课。多耗体力，但不会睡过去。' },
        { id: 'own', name: '自己刷题', desc: '觉得老师讲的你都会了。新课会漏，可能被发现。' },
        { id: 'doze', name: '能睡就睡', desc: '在书山后面补觉。恢复精力，落下的课要自己补。' },
      ],
    },
    brk: {
      label: '课间十分钟', when: '每个课间',
      opts: [
        { id: 'nap', name: '趴桌补觉', desc: '铃一响就趴下，十分钟也是觉。' },
        { id: 'ask', name: '追着老师问问题', desc: '把没听懂的当场问清楚。老师会记住你。' },
        { id: 'drill', name: '接着刷题', desc: '课间也不浪费。累。' },
        { id: 'chat', name: '和同学聊两句', desc: '走廊上透口气，说点闲话。' },
      ],
    },
    meal: {
      label: '吃饭', when: '三餐',
      opts: [
        { id: 'sprint', name: '冲刺食堂 · 速战速决', desc: '下课铃一响就跑，五分钟吃完回教室，多出十分钟自习。' },
        { id: 'normal', name: '正常吃饭', desc: '排队、打饭、吃完。' },
        { id: 'friends', name: '和朋友一起吃', desc: '慢一点，说说话。吃饭讲话被看到可能扣分。' },
      ],
    },
    nap: {
      label: '午休', when: '12:30',
      opts: [
        { id: 'sleep', name: '老老实实睡觉', desc: '宿管会查寝。睡好了下午才扛得住。' },
        { id: 'study', name: '蒙在被子里看书', desc: '多学五十分钟。被查到扣分，下午会困。' },
        { id: 'think', name: '躺着发呆', desc: '睡不着，就看着上铺的床板。' },
      ],
    },
    news: {
      label: '时事新闻', when: '18:00',
      opts: [
        { id: 'watch', name: '认真看新闻、记时政', desc: '政治老师要查时政本。顺便歇一歇眼睛。' },
        { id: 'work', name: '低头写作业', desc: '抢出半小时。被发现会挨说。' },
      ],
    },
    study: {
      label: '自习安排', when: '早自习 · 午自习 · 晚自习',
      opts: [
        { id: 'weak', name: '作业 → 攻弱科', desc: '先写完作业，剩下的时间留给最差的那科。' },
        { id: 'mistake', name: '作业 → 整理错题', desc: '错题本是衡中的命根子。整理能显著减少遗忘。' },
        { id: 'balance', name: '作业 → 各科轮换复习', desc: '雨露均沾，哪科都不落下。' },
        { id: 'target', name: '作业 → 专攻一科', desc: '剩余时间全给你指定的科目。' },
        { id: 'skiphw', name: '不写作业，全按自己计划', desc: '效率高，但交不上作业会被点名。' },
      ],
    },
    night: {
      label: '熄灯后', when: '22:00',
      opts: [
        { id: 'sleep', name: '按时睡觉', desc: '七个半小时。在这里已经算奢侈。' },
        { id: 'flash30', name: '打手电学半小时', desc: '蒙在被子里。宿管阿姨的手电比你的亮。' },
        { id: 'flash60', name: '打手电学一小时', desc: '明天会很难熬。' },
        { id: 'talk', name: '宿舍卧谈', desc: '小声聊天，聊梦想、聊八卦。被听到要扣分。' },
        { id: 'phone', name: '偷玩手机', desc: '需要手机。这是你在这里唯一的出口。被抓到后果很严重。', needs: 'phone' },
      ],
    },
  };
  const DEFAULT_ROUTINE = { run: 'recite', read: 'eng', cls: 'listen', brk: 'nap', meal: 'normal', nap: 'sleep', news: 'watch', study: 'weak', night: 'sleep', target: 'math' };

  // ───────────────────────── 出身与天赋 ─────────────────────────
  const ORIGINS = [
    {
      id: 'county', name: '县城尖子生', tag: '期望 · 压力',
      desc: '你是县里的中考状元，被衡中提前招了过来。县一中门口的红榜上写着你的名字。',
      detail: '起点高，班级：实验班。家里期望年级前100。',
      base: { m: 66, p: 60 }, mood: 62, stress: 32, money: 560, allowance: 560, expect: 100, classType: 'exp', z: 1.0,
      home: '县城', parents: '爸妈都是县里的普通职工。',
    },
    {
      id: 'rural', name: '农村孩子', tag: '吃苦 · 拮据',
      desc: '你家在冀南平原上的一个村子。爸爸在外地工地打工，妈妈在家种地。你是村里头一个考上衡中的。',
      detail: '起点中等，班级：普通班。精力消耗-8%，生活费紧张。家里期望"考个好大学"。',
      base: { m: 59, p: 55 }, mood: 58, stress: 25, money: 460, allowance: 460, expect: 400, classType: 'std', z: 0.2,
      home: '村里', parents: '爸爸在天津的工地上，一年回来两次。',
      perk: 'grit',
    },
    {
      id: 'city', name: '城里择校生', tag: '宽裕 · 诱惑',
      desc: '你家在市里，中考差了几分。爸妈托了关系、交了一笔钱，才把你送进来。',
      detail: '起点偏低，班级：普通班。生活费宽裕，更难抗拒手机和懈怠。',
      base: { m: 52, p: 48 }, mood: 64, stress: 18, money: 750, allowance: 620, expect: 700, classType: 'std', z: -0.5,
      home: '市里', parents: '爸爸做点小生意，妈妈在银行上班。',
      perk: 'soft',
    },
  ];

  const TRAITS = [
    { id: 'memory', name: '过目不忘', desc: '背诵类科目学得快、忘得慢。' },
    { id: 'mathbrain', name: '数理直觉', desc: '数学、物理学习效率 +20%。' },
    { id: 'shortsleep', name: '觉少', desc: '每天少睡一小时也不太欠觉。' },
    { id: 'chill', name: '心大', desc: '压力增长 -30%。考砸了也能吃得下饭。' },
    { id: 'sensitive', name: '敏感', desc: '压力增长 +25%，但语文、英语学习效率 +20%。' },
    { id: 'iron', name: '铁打的身体', desc: '很少生病，跑操耗体力更少。' },
    { id: 'social', name: '自来熟', desc: '关系增长更快，聊天更解压。' },
    { id: 'nightowl', name: '夜猫子', desc: '夜里学习效率高，早上效率低。' },
    { id: 'fasthand', name: '手速快', desc: '写作业快 25%，考试时间更从容。' },
    { id: 'clutch', name: '大考型选手', desc: '考场发挥更稳，越是大考越兴奋。' },
  ];

  // ───────────────────────── 人物 ─────────────────────────
  // 根据玩家性别生成
  function cast(gender) {
    const m = gender === 'm';
    return {
      deskmate: m
        ? { name: '陈默', g: 'm', z: 1.5, role: '同桌', note: '从邢台山区来的，话少，数学好得吓人。书桌永远整整齐齐。' }
        : { name: '陈静', g: 'f', z: 1.5, role: '同桌', note: '从邢台山区来的，话少，数学好得吓人。书桌永远整整齐齐。' },
      roommate: m
        ? { name: '张浩', g: 'm', z: -0.2, role: '室友 · 上铺', note: '石家庄人，嘴贫，心思不全在学习上。宿舍里最会讲笑话的人。' }
        : { name: '张悦', g: 'f', z: -0.2, role: '室友 · 上铺', note: '石家庄人，嘴贫，心思不全在学习上。宿舍里最会讲笑话的人。' },
      roommate2: m
        ? { name: '李卫东', g: 'm', z: -0.6, role: '室友', note: '体育特长生，跑操永远第一排。饭量是你的两倍。' }
        : { name: '李薇', g: 'f', z: -0.6, role: '室友', note: '体育特长生，跑操永远第一排。饭量是你的两倍。' },
      rival: { name: '林知远', g: 'm', z: 2.7, role: '年级第一梯队', note: '光荣榜上常年挂着的名字。据说他每天只睡六个小时。' },
      crush: m
        ? { name: '苏晴', g: 'f', z: 1.2, role: '英语课代表', note: '扎着马尾，收作业的时候会小声说"谢谢"。' }
        : { name: '江屿', g: 'm', z: 1.3, role: '物理课代表', note: '高高瘦瘦，讲题的时候会把草稿纸转过来给你看。' },
    };
  }

  // ───────────────────────── 成就 ─────────────────────────
  const ACH = [
    ['first_bell', '五点半', '第一次被起床铃叫醒。还有一千多次。', '🔔'],
    ['first_run', '方阵', '完成第一次跑操。', '🏃'],
    ['military', '站如松', '熬过了军训。', '🎖️'],
    ['deducted', '量化', '第一次被扣分。', '📋'],
    ['selfcrit5', '检讨书作家', '累计写了 5 份检讨书。', '✍️'],
    ['clean_term', '零扣分', '一整个学期没有被扣过分。', '🧹'],
    ['flash30', '被窝里的光', '熄灯后打手电学习 30 次。', '🔦'],
    ['phone_lost', '没收', '手机被没收了。', '📵'],
    ['top500', '前五百', '年级排名进入前 500。', '📈'],
    ['top100', '光荣榜', '年级排名进入前 100。', '🏅'],
    ['top10', '前十', '年级排名进入前 10。', '🥇'],
    ['top1', '年级第一', '你的名字排在了林知远前面。', '👑'],
    ['class_up', '升班', '调进了更好的班。', '⬆️'],
    ['sick5', '医务室常客', '累计生病 5 次。', '🤒'],
    ['pen100', '一百根笔芯', '用完了 100 根笔芯。', '🖊️'],
    ['run500', '五百次跑操', '跑操 500 次。', '👟'],
    ['first_snow', '初雪', '在衡中看到了第一场雪。', '❄️'],
    ['newyear', '元旦晚会', '在教室里过了一个跨年。', '🎆'],
    ['hundred', '百日誓师', '距离高考一百天。', '🚩'],
    ['adult', '十八岁', '在成人礼上读到了爸妈的信。', '✉️'],
    ['comp', '省一', '在学科竞赛中获得省一等奖。', '🏆'],
    ['gaokao', '走出考场', '考完了最后一科。', '🎓'],
    ['qingbei', '清北', '被清华或北大录取。', '🏛️'],
    ['c985', '985', '被一所 985 高校录取。', '🎯'],
    ['c211', '211', '被一所 211 高校录取。', '📘'],
    ['benke', '本科', '考上了本科。', '📗'],
    ['repeat', '再来一年', '选择了复读。', '🔁'],
    ['rest', '你需要休息', '身心撑到了极限，被送回家休养。照顾好自己比什么都重要。', '🌙'],
    ['no_one_left', '一个都不能少', '陪张浩/张悦走到了高考。', '🤝'],
    ['confess', '毕业那天', '在毕业那天说出了那句话。', '🌸'],
    ['sprint100', '百米冲刺', '冲刺食堂 100 次。', '🍚'],
    ['early_bird', '早睡早起', '一个学期从不熬夜。', '🌅'],
    ['allnighter', '燃烧', '睡眠债超过 15 小时。', '🔥'],
  ].map(([id, name, desc, icon]) => ({ id, name, desc, icon }));

  // ───────────────────────── 院校（河北 · 新高考 · 近似线） ─────────────────────────
  const UNIS = [
    { min: 695, tier: 'qingbei', label: '清北', list: ['清华大学', '北京大学'] },
    { min: 672, tier: 'c985', label: '顶尖985', list: ['复旦大学', '上海交通大学', '浙江大学', '中国科学技术大学', '南京大学'] },
    { min: 645, tier: 'c985', label: '985', list: ['武汉大学', '南开大学', '天津大学', '北京航空航天大学', '同济大学', '中山大学', '哈尔滨工业大学'] },
    { min: 618, tier: 'c985', label: '985', list: ['山东大学', '吉林大学', '大连理工大学', '东北大学', '兰州大学', '中国海洋大学'] },
    { min: 588, tier: 'c211', label: '211', list: ['北京交通大学', '华北电力大学', '河北工业大学', '西南交通大学', '中国地质大学', '郑州大学'] },
    { min: 545, tier: 'benke', label: '一本', list: ['燕山大学', '河北大学', '河北医科大学', '首都师范大学', '天津师范大学'] },
    { min: 452, tier: 'benke', label: '本科', list: ['河北科技大学', '石家庄铁道大学', '河北经贸大学', '华北理工大学', '河北师范大学'] },
    { min: 0, tier: 'zhuanke', label: '专科', list: ['河北工业职业技术大学', '石家庄职业技术学院', '衡水职业技术学院'] },
  ];

  // 学期总周数等
  function termOf(idx) { return TERMS.find(t => idx >= t.s && idx <= t.e) || null; }

  return {
    SUBJ, SUBJ_KEYS, CORE, FIRST, SECOND, TEACHERS,
    DAY0, dateOf, idxOf, WEEKDAY, TERMS, VACATIONS, MILITARY, HOLIDAYS, GAOKAO, XUANKE_DAY, EXAM_PLAN,
    NORMAL_DAY, SUNDAY_DAY, BIGREST_SAT, RETURN_SUN, MILITARY_DAY, examDay, cloneSlots,
    ROUTINE, DEFAULT_ROUTINE, ORIGINS, TRAITS, cast, ACH, UNIS, termOf,
  };
})();
