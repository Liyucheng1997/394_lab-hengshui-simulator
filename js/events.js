/* 衡水模拟器 · 事件、剧情线、画面旁白、日记、自由时间活动 */
window.HS = window.HS || {};
(function () {
  'use strict';
  const D = HS.D;
  const SN = k => D.SUBJ[k] ? D.SUBJ[k].name : k;
  const T = k => D.TEACHERS[k] || { call: '老师', name: '老师' };
  const idx = s => D.idxOf(s);
  const md = g => { const d = g.date(); return d.m * 100 + d.d; };
  const isDate = (g, str) => g.s.day === idx(str);
  const pk = (g, arr) => arr[Math.floor(g.rand() * arr.length)];

  // ═════════════════════════ 剧情事件（按日期/条件触发，一次性） ═════════════════════════
  const STORY = [
    {
      id: 'arrive', at: (g, s) => g.s.day === 0 && s.id === 'wake', loc: 'dorm',
      title: '报到',
      text: g => `八月末的衡水，热得像个蒸笼。\n\n你拖着行李箱穿过校门，红色的横幅一条接一条：「今天你以衡中为荣，明天衡中以你为荣」。\n\n宿舍是八人间，铁架上下铺。你的铺位在靠窗的下铺。上铺的男生探出头来，冲你咧嘴一笑："${g.nm('roommate')}，石家庄的。你哪儿的？"`.replace('男生', g.s.player.gender === 'f' ? '女生' : '男生'),
      choices: [
        { t: '"你好！我叫' + '{name}' + '。"主动伸出手', run: g => { g.rel('roommate', 10); g.rel('roommate2', 6); g.add('mood', 4); return `${g.nm('roommate')}一把握住你的手："以后咱就是一个战壕的了。"\n\n角落里一个皮肤黝黑的大个子也凑了过来，自我介绍叫${g.nm('roommate2')}，体育特长生。那天晚上，你们聊到了熄灯。`; } },
        { t: '点点头，先把床铺好', run: g => { g.add('stress', -2); g.rel('roommate', 3); return `你把床单铺平，被子按照门上贴的示意图叠成方块。\n\n门上还贴着一张纸：《宿舍内务标准》，下面是密密麻麻的扣分细则。你看了一会儿，心里有点发怵。`; } },
      ],
    },
    {
      id: 'military_end', at: (g, s) => g.s.day === 6 && s.id === 'dinner', loc: 'field',
      title: '军训结束',
      text: g => '一周的军训结束了。\n\n你黑了两个色号，学会了站军姿、走正步，也学会了——在两千人的方阵里，跟着一个节奏跑步。\n\n教官要走了。最后一晚，全年级在操场上拉歌。',
      choices: [
        { t: '扯着嗓子唱《团结就是力量》', run: g => { g.add('mood', 8); g.add('stress', -5); g.ach('military'); g.memory('拉歌', '军训最后一晚，全年级在操场上拉歌。那是你第一次觉得，自己是这里的一员。'); return '歌声一浪高过一浪。有女生哭了，教官别过脸去。\n\n明天，正式开课。'; } },
        { t: '看着星星发呆', run: g => { g.add('mood', 4); g.ach('military'); g.memory('衡水的星星', '军训最后一晚，你躺在操场上看星星。衡水的星星比家里少。'); return '你躺在草坪上，听着身边的歌声。\n\n衡水的星星比家里少。你开始有点想家了。'; } },
      ],
    },
    {
      id: 'first_class', at: (g, s) => g.s.day === 7 && s.id === 'c1', loc: 'classroom',
      title: '第一课',
      text: g => `第一节是数学课，也是班主任的课。\n\n${T('math').name}——大家后来都叫他"老韩"——没有翻课本。他在黑板上写下一行字：\n\n「时间 = 分数」\n\n"从今天起，你们的时间以分钟计算。五点半起床，十点熄灯，中间每一分钟都有安排。我知道你们会觉得累。"他顿了顿，"但三年以后，你们会感谢现在这个累的自己。"`,
      choices: [
        { t: '把作息表抄在笔记本扉页', run: g => { g.add('stress', 3); g.rel('teacher', 4); g.learn('math', 1); return '你一笔一画地把作息表抄下来。05:30、05:45、06:00……\n\n抄完一看，整整一页，没有一行是空的。'; } },
        { t: '偷偷看了一眼窗外', run: g => { g.add('mood', 2); return '窗外的天很蓝。操场上，高三的方阵正在跑操，口号声隐隐传过来。\n\n三年。你在心里默念了一遍这个数字。'; } },
      ],
    },
    {
      id: 'deskmate_meet', at: (g, s) => g.s.day === 8 && s.id === 'b1', loc: 'classroom',
      title: '同桌',
      text: g => `你的同桌叫${g.nm('deskmate')}。\n\n开学两天，${g.ta('deskmate')}说过的话加起来不超过十句。但你发现，${g.ta('deskmate')}的课本上没有一处涂改，错题本用三种颜色的笔分类，草稿纸都是对折好的。\n\n这会儿${g.ta('deskmate')}正盯着一道数学题，眉头紧锁。`,
      choices: [
        { t: '凑过去："这题我也不会，一起看看？"', run: g => { g.rel('deskmate', 8); g.learn('math', 0.8, 0.5); return `${g.nm('deskmate')}愣了一下，把草稿纸往你这边推了推。\n\n五分钟后，${g.ta('deskmate')}先想出来了。讲给你听的时候，${g.ta('deskmate')}的声音很小，但思路清楚得吓人。\n\n"你……讲得真好。""嗯。"${g.ta('deskmate')}的耳朵有点红。`; } },
        { t: '不打扰，自己看书', run: g => { g.rel('deskmate', 2); return `你们各自做题。整个课间，只有笔尖的沙沙声。\n\n挺好的，你想。安静。`; } },
      ],
    },
    {
      id: 'zh_phone', at: (g, s) => g.s.day === 19 && s.id === 'wash', loc: 'dorm',
      title: '上铺的秘密',
      text: g => `洗漱回来，${g.nm('roommate')}神秘兮兮地把你拉到床边，掀开枕头一角——\n\n一部手机。\n\n"大休带回来的，"${g.ta('roommate')}压低声音，"晚上借你玩会儿？王者，还是看小说？"\n\n衡中的规定你背过：私带手机，严重违纪。`,
      choices: [
        { t: '"真行……借我看十分钟。"', run: g => { g.add('mood', 7); g.add('stress', -4); g.rel('roommate', 10); g.flag('zhPhoneShared', 1); g.add('debt', 0.8); if (g.chance(0.12)) { g.deduct('熄灯后宿舍有光亮', 1); return '十分钟变成了四十分钟。\n\n宿管阿姨的手电光扫过门缝的时候，你们俩同时僵住。手机藏住了，但宿舍还是被记了一笔。'; } return '十分钟变成了四十分钟。你看了三章小说，心跳得厉害，像做贼一样。\n\n关掉屏幕，黑暗里，你听见上铺传来压抑的笑声。'; } },
        { t: '"你小心点，被抓到要请家长的。"', run: g => { g.rel('roommate', 2); g.add('stress', -1); return `${g.nm('roommate')}撇撇嘴："知道知道，你可真像我妈。"\n\n但${g.ta('roommate')}还是把手机往褥子底下又塞了塞。`; } },
        { t: '"这事我会当作没看见。"转身睡觉', run: g => { g.rel('roommate', -3); return '你转身躺下，盯着床板。\n\n上铺翻来覆去了很久，屏幕的微光在天花板上一闪一闪。'; } },
      ],
    },
    {
      id: 'crush_meet', at: (g, s) => g.s.day === 23 && s.kind === 'break' && s.id === 'b3', loc: 'classroom',
      title: g => g.s.player.gender === 'f' ? '物理课代表' : '英语课代表',
      text: g => g.s.player.gender === 'f'
        ? `收物理作业的时候，${g.nm('crush')}在你桌前停下来。\n\n"你第三题……"他把你的作业本翻开，指着一个地方，"受力分析漏了个摩擦力。"\n\n他说完，有点不好意思地挠了挠头："我就是顺嘴一说。"`
        : `收英语作业的时候，${g.nm('crush')}在你桌前停下来。\n\n"你的作文，"她小声说，"写得挺好的。郑老师在办公室念了。"\n\n马尾辫一晃，她已经去收下一桌了。你愣在原地，耳朵有点烫。`,
      choices: [
        { t: '"谢谢……"然后假装低头看书', run: g => { g.rel('crush', 8); g.add('mood', 6); g.flag('crushSeen', 1); return '你低头看书，一个字都没看进去。\n\n那天晚自习，你第一次走神，想的不是题。'; } },
        { t: '大大方方地问："那你那道题是怎么做的？"', run: g => { g.rel('crush', 12); g.add('mood', 5); g.learn(g.s.player.gender === 'f' ? 'phy' : 'eng', 0.8); g.flag('crushSeen', 1); return `${g.nm('crush')}笑了笑，蹲在你桌边给你讲了两分钟。\n\n上课铃响了。${g.ta('crush')}站起来，说："下次还有不会的，可以问我。"`; } },
      ],
    },
    {
      id: 'first_exam_pre', at: (g, s) => { const n = g.nextExam(); return n && g.s.exams.length === 0 && n.day - g.s.day === 1 && s.id === 'news'; }, loc: 'classroom',
      title: '第一次大考',
      text: g => `明天就是开学后第一次调研考试。\n\n老韩站在讲台上："这次考试，按年级排名。考完了，成绩当天就贴在走廊上。"\n\n他环视了一圈："一千六百人。你们每个人都要知道，自己站在哪儿。"\n\n教室里鸦雀无声。`,
      choices: [
        { t: '今晚多复习一会儿', run: g => { g.add('stress', 5); g.practice('weak', 30, 1); return '你把每科的错题本都翻了一遍。\n\n熄灯前，你听见对面床上有人在小声背公式。'; } },
        { t: '深呼吸。考成什么样都行', run: g => { g.add('stress', -4); g.add('mood', 2); return '你对自己说：这只是第一次。\n\n可是躺在床上的时候，心还是跳得有点快。'; } },
      ],
    },
    {
      id: 'mid_autumn', at: (g, s) => ['2026-09-25', '2027-09-15'].some(d => isDate(g, d)) && s.id === 'dinner', loc: 'canteen',
      title: '中秋',
      text: g => '今天是中秋节。\n\n晚饭时，食堂给每人发了一块月饼，五仁的。\n\n晚自习照上。透过教室的窗户，能看见一轮很圆很亮的月亮挂在教学楼顶上。',
      choices: [
        { t: '把月饼掰成两半，分给同桌', run: g => { g.rel('deskmate', 6); g.add('mood', 4); g.memory('五仁月饼', `中秋节，你把食堂发的月饼掰了一半给${g.nm('deskmate')}。${g.ta('deskmate')}说，这是${g.ta('deskmate')}第一次没在家过中秋。`); return `${g.nm('deskmate')}接过去，小声说了句谢谢。\n\n"这是我第一次不在家过中秋，"${g.ta('deskmate')}说，"我妈这会儿应该在院子里摆桌子。"`; } },
        { t: '晚自习的时候多看了几眼月亮', run: g => { g.add('mood', 3); g.add('stress', -2); return '月亮很圆。你想起家里的院子，想起爸妈。\n\n然后你低下头，继续写那道没写完的题。'; } },
      ],
    },
    {
      id: 'sports', at: (g, s) => ['2026-10-15', '2027-10-14'].some(d => isDate(g, d)) && s.id === 'c6', loc: 'field',
      title: '运动会',
      text: g => `一年一度的运动会。\n\n下午不上课——这是全年级最开心的半天。${g.nm('roommate2')}报了一百米和跳远，整个人兴奋得像要飞起来。\n\n体育委员拿着报名表，满教室找人："三千米！还差一个！谁来！"`,
      choices: [
        { t: '"我来！"', run: g => { g.add('energy', -20); g.add('mood', 10); g.add('stress', -8); g.add('health', 2); g.rel('roommate2', 6); g.rel('teacher', 3); const place = g.s.stats.energy > 40 && (g.has('iron') || g.chance(0.35)) ? '第三名' : '第九名'; g.memory('三千米', `运动会，你跑了三千米，拿了${place}。最后一圈，全班都在跑道边喊你的名字。`); return `七圈半。\n\n最后一圈，你的腿像灌了铅。跑道边全是你们班的人，在喊你的名字。\n\n你拿了${place}。冲过终点的时候，${g.nm('roommate2')}一把架住了你。`; } },
        { t: '坐在看台上加油，顺便背单词', run: g => { g.add('mood', 5); g.add('stress', -5); g.recite(['eng'], 1); return `你坐在看台上，喊得嗓子都哑了。\n\n${g.nm('roommate2')}拿了一百米第一。他冲你们比了个大拇指，然后去领了一张奖状和一个保温杯。`; } },
        { t: '回教室自习，运动会和我没关系', run: g => { g.practice('weak', 120, 1.1); g.add('mood', -2); g.add('stress', 2); return '教室里只剩下你和另外两个人。操场上的欢呼声一阵一阵飘进来。\n\n你做完了一整套卷子。效率很高，但不知道为什么，心里空落落的。'; } },
      ],
    },
    {
      id: 'parents_meeting', at: (g, s) => isDate(g, '2026-10-24') && s.id === 'c6', loc: 'classroom',
      title: '家长会',
      text: g => {
        const e = g.lastExam();
        const who = g.s.player.origin === 'rural' ? '妈妈请了一天假，坐了三个小时的大巴' : g.s.player.origin === 'county' ? '爸爸开着家里那辆旧车' : '爸妈两个人一起';
        return `期中考试后，第一次家长会。\n\n${who}来了。家长坐在你们的座位上，你们站在走廊里。\n\n透过窗户，你看见老韩在讲台上一张一张地放 PPT：年级排名、班级排名、各科均分。${e ? `\n\n你这次年级第 ${e.rank} 名。` : ''}`;
      },
      choices: [
        { t: '散会后，主动去跟爸妈说说话', run: g => { const e = g.lastExam(); const ok = e && e.rank <= g.s.expect * 1.3; g.rel('parents', ok ? 6 : 3); g.add('mood', ok ? 5 : -2); g.add('stress', ok ? -2 : 5); return ok ? '妈妈拉着你的手看了又看："瘦了。"\n\n她没提成绩，只是往你手里塞了一兜苹果。' : '爸爸看着你的成绩条，沉默了很久。\n\n最后他只说了一句："好好吃饭。"\n\n你宁愿他骂你一顿。'; } },
        { t: '躲在走廊尽头，不想面对', run: g => { g.add('stress', 3); g.rel('parents', -2); return '你在走廊尽头的窗户边站了很久。\n\n后来妈妈找到了你。她什么也没说，只是帮你理了理校服领子。'; } },
      ],
    },
    {
      id: 'first_snow', at: (g, s) => g.s.weather === 'snow' && !g.flag('snowSeen') && (s.kind === 'class' || s.kind === 'study'), loc: 'classroom',
      title: '初雪',
      text: g => `不知道是谁先小声说了一句："下雪了。"\n\n全班的头都转向了窗外。\n\n雪下得很大，操场一点一点变白。讲台上的${T(g.s.lastClass || 'math').call}停下了手里的粉笔，看了一会儿，然后——\n\n"看五分钟。就五分钟。"`,
      choices: [
        { t: '趴在窗边看雪', run: g => { g.flag('snowSeen', 1); g.add('mood', 12); g.add('stress', -8); g.ach('first_snow'); g.rel('crush', 3); g.memory('初雪', '衡中的第一场雪。老师说，就看五分钟。那五分钟里，全班没有一个人说话。'); return `五分钟里，全班没有一个人说话。\n\n雪落在操场上，落在旗杆上，落在光荣榜的玻璃罩上。\n\n你偷偷看了一眼${g.nm('crush')}。${g.ta('crush')}也在看雪，嘴角带着一点笑。`; } },
        { t: '看一眼，继续做题', run: g => { g.flag('snowSeen', 1); g.add('mood', 4); g.ach('first_snow'); g.practice('weak', 5, 1); return '你看了一眼，低下头继续算。\n\n可那道题，你算了三遍都没算对。'; } },
      ],
    },
    {
      id: 'new_year', at: (g, s) => md(g) === 1231 && s.id === 'news', loc: 'classroom',
      title: '元旦晚会',
      text: g => `12月31日。\n\n今晚的晚自习取消了——每个班在自己的教室里办元旦晚会。桌子推到四周，黑板上用彩色粉笔写着「${g.date().y + 1}，我们来了」。\n\n文艺委员拿着节目单走过来："还差一个节目，你来一个？"`,
      choices: [
        { t: '上去唱一首歌', run: g => { g.add('mood', 15); g.add('stress', -12); g.rel('crush', 6); g.rel('roommate', 4); g.rel('deskmate', 4); g.ach('newyear'); g.memory('跨年', `${g.date().y}年最后一天，你在教室里唱了一首歌。全班跟着打拍子。零点的时候，老韩说："新年快乐，明天五点半照常起床。"`); return '你唱得有点跑调，但全班都跟着打拍子。\n\n零点。走廊里不知道哪个班开始倒数，然后整栋楼都在喊。\n\n老韩站在门口，难得地笑了："新年快乐。明天五点半，照常起床。"'; } },
        { t: '坐在角落里嗑瓜子、看节目', run: g => { g.add('mood', 10); g.add('stress', -9); g.ach('newyear'); g.memory('跨年', `${g.date().y}年最后一天，你在教室的角落里看了一场晚会。${g.nm('roommate')}模仿老韩讲课，全班笑疯了。`); return `${g.nm('roommate')}上台模仿老韩讲课——"这不就出来了嘛"——全班笑得东倒西歪，连老韩自己都在后面捂着脸笑。\n\n零点，你许了一个愿。`; } },
        { t: '借着热闹在角落里做题', run: g => { g.add('mood', 1); g.practice('weak', 90, 0.8); g.ach('newyear'); return '音乐声很吵。你戴着耳塞，在角落里做完了一张卷子。\n\n零点的时候，有人往你头上撒了一把彩带。'; } },
      ],
    },
    {
      id: 'comp_invite', at: (g, s) => g.s.termId === 'g1b' && g.weekOfTerm() === 1 && s.id === 'c1' && D.dateOf(g.s.day).wd === 2 && Math.max(g.eff('math'), g.eff('phy')) >= 64, loc: 'office',
      title: '竞赛班',
      text: g => {
        const k = g.eff('math') >= g.eff('phy') ? 'math' : 'phy';
        g.flag('compOffer', k);
        return `老韩把你叫到了办公室。\n\n"学校要组${SN(k)}竞赛班，每天晚自习抽一半时间集训，周日下午也要上课。高二九月份全国联赛，拿了省一，强基计划可以破格。"\n\n他把一张报名表推到你面前："我觉得你可以试试。但我得说清楚——竞赛很耗时间，其他科会受影响。考不出来，这一年就白费了。"`;
      },
      choices: [
        { t: '"我想试试。"', run: g => { const k = g.flag('compOffer'); g.flag('comp', k); g.flag('compActive', 1); g.flag('compSkill', 0); g.add('stress', 6); g.rel('teacher', 5); g.memory('竞赛班', `高一下，你进了${SN(k)}竞赛班。`); return `你在报名表上签了字。\n\n那天晚上，竞赛班第一次上课。教室里坐着二十几个人——你看见了${g.nm('rival')}。${g.ta('rival')}冲你点了点头。`; } },
        { t: '"我还是想先把高考科目学好。"', run: g => { g.rel('teacher', 1); return '老韩点点头："也好。稳扎稳打，也是一条路。"\n\n走出办公室，你松了口气，又隐隐有点遗憾。'; } },
      ],
    },
    {
      id: 'comp_result', at: (g, s) => isDate(g, '2027-09-20') && g.flag('comp') && s.id === 'news', loc: 'office',
      title: '联赛成绩',
      text: g => `全国中学生${SN(g.flag('comp'))}联赛的成绩出来了。\n\n竞赛教练把名单贴在了办公室门口。一群人围在那里，你挤不进去。`,
      choices: [
        { t: '挤进去看', run: g => {
          const sk = (g.flag('compSkill') || 0) + g.eff(g.flag('comp')) / 4 + g.gauss() * 6;
          g.flag('compActive', 0);
          let r;
          if (sk > 52) { g.flag('compAward', 1); g.ach('comp'); g.add('mood', 20); g.add('stress', -10); g.memory('省一', `高二秋天，你拿到了${SN(g.flag('comp'))}竞赛省一。名单上你的名字下面，就是${g.nm('rival')}。`); r = '省一等奖。\n\n你盯着自己的名字看了很久，然后发现自己在笑。强基计划的破格资格，到手了。'; }
          else if (sk > 40) { g.flag('compAward', 2); g.add('mood', 5); r = '省二等奖。\n\n离省一差了十几分。教练拍了拍你的肩膀："不亏。思维练出来了，高考数理也用得上。"'; g.learn(g.flag('comp'), 4, 4); }
          else { g.add('mood', -10); g.add('stress', 6); r = '名单上没有你的名字。\n\n一年的晚自习，一年的周日下午。你站在走廊里，不知道该怎么跟老韩说。'; g.learn(g.flag('comp'), 3, 3); }
          return r + '\n\n竞赛结束了。从今天起，你回到普通的轨道上。';
        } },
      ],
    },
    {
      id: 'hike', at: (g, s) => isDate(g, '2027-04-17') && s.id === 'run1', loc: 'field',
      title: '远足',
      text: g => '今天，全年级远足。三十公里，一天走完。\n\n天还没亮，你们排着队从校门出发，沿着衡水湖走。班旗走在最前面。\n\n走到第二十公里，你的脚底板磨出了泡。',
      choices: [
        { t: '咬牙走完全程', run: g => { g.add('energy', -30); g.add('mood', 10); g.add('stress', -10); g.add('health', 2); g.memory('衡水湖', '高一春天的远足，三十公里。你在衡水湖边看到了日出，水面上全是光。'); return '下午五点，你们走回了校门。\n\n你的腿已经不是自己的了，但你记住了早上的衡水湖——太阳从水面上升起来，湖面上全是碎金子一样的光。'; } },
        { t: '扶着走不动的同学一起走', run: g => { g.add('energy', -32); g.add('mood', 12); g.rel('roommate', 8); g.rel('deskmate', 5); g.memory('衡水湖', `远足那天，${g.nm('roommate')}扭了脚，你扶着${g.ta('roommate')}走完了最后十公里。`); return `${g.nm('roommate')}扭了脚。你架着${g.ta('roommate')}，一瘸一拐地走完了最后十公里。\n\n"兄弟，"${g.ta('roommate')}说，"这辈子记你一回。"`; } },
      ],
    },
    {
      id: 'xuanke', at: (g, s) => g.s.day >= D.XUANKE_DAY && !g.s.track.first && s.id === 'news', loc: 'classroom', special: 'xuanke',
      title: '选科',
      text: g => '选科表发下来了。\n\n河北新高考，"3+1+2"：语数外必考；物理、历史二选一；化学、生物、政治、地理四选二。\n\n这张表决定了你高二分到哪个班，决定了高考考什么，甚至决定了将来能报哪些专业。\n\n老韩说："想清楚。表交上去，就不能改了。"',
      choices: [{ t: '拿起笔……', run: g => '' }],
    },
    {
      id: 'g2_start', at: (g, s) => g.s.termId === 'g2a' && g.weekOfTerm() === 1 && D.dateOf(g.s.day).wd === 1 && s.id === 'read', loc: 'classroom',
      title: '高二 · 分班',
      text: g => {
        const r = g.flag('lastReassign') || {};
        const name = { elite: '清北班', exp: '实验班', std: '普通班' };
        const moved = r.from !== r.to ? `按选科和期末排名重新分班，你从${name[r.from]}分到了${name[r.to]}——${r.no}班。` : `按选科和期末排名重新分班。你还在${name[r.to]}，${r.no}班。`;
        return `高二了。\n\n${moved}\n\n新教室，新同学。但你一进门就看见了熟悉的书山——${g.nm('deskmate')}已经坐在靠窗那排，冲你招了招手：\n\n"我跟老韩说了，我还想跟你同桌。"`;
      },
      choices: [{ t: '坐到' + '同桌' + '旁边', run: g => { g.rel('deskmate', 8); g.add('mood', 5); return '新的一年，开始了。\n\n你把课本一本一本码上书立。高二的书，比高一又厚了一圈。'; } }],
    },
    {
      id: 'g3_start', at: (g, s) => g.s.termId === 'g3a' && g.weekOfTerm() === 1 && D.dateOf(g.s.day).wd === 1 && s.id === 'run1', loc: 'field',
      title: '高三',
      text: g => `七月的最后一天，高三开学。\n\n别的学校还在放暑假。跑操的时候，高三的方阵换到了最内圈，口号也换了——\n\n「高三高三，奋战一年！」\n\n黑板右上角的数字，从今天起每天由值日生擦掉重写：\n\n距高考 ${g.daysToGaokao()} 天。`,
      choices: [
        { t: '喊得比谁都大声', run: g => { g.add('stress', 5); g.add('mood', 3); return '口号声震得操场边的杨树叶子哗哗响。\n\n你知道，最后一年，开始了。'; } },
        { t: '默默地跑', run: g => { g.add('stress', 3); return '你看着前面同学的后脑勺，一步一步地跑。\n\n三百多天。你在心里算了算，一千多次起床铃。'; } },
      ],
    },
    {
      id: 'peidu', at: (g, s) => g.s.termId === 'g3a' && g.weekOfTerm() === 2 && D.dateOf(g.s.day).wd === 0 && s.id === 'news', loc: 'classroom',
      title: '陪读',
      text: g => `妈妈打来电话。\n\n"你爸和我商量了，高三这一年，我去衡水陪你。学校旁边好多家长都在租房子陪读，我也去租一间，每天给你送饭。"\n\n电话那头顿了一下："你看行吗？"\n\n你知道，这意味着她要辞掉工作，一个人在陌生的城市住一年。`,
      choices: [
        { t: '"妈，你来吧。"', run: g => { g.flag('peidu', 1); g.rel('parents', 8); g.add('stress', 4); g.add('health', 5); return '第二周，妈妈就在学校后面的小区里租了一间房。十几平，一张床，一个电磁炉。\n\n每天中午，她在校门口的铁栅栏外面等你，手里拎着保温桶。\n\n你吃着饭，她就站在那儿看着你吃。'; } },
        { t: '"不用了，我自己能行。"', run: g => { g.rel('parents', 2); g.add('stress', -2); g.add('mood', 1); return '妈妈沉默了一会儿："那……你自己照顾好自己。钱不够了就说。"\n\n挂了电话，你在公用电话亭里站了好一会儿。'; } },
      ],
    },
    {
      id: 'hundred', at: (g, s) => g.daysToGaokao() === 100 && s.id === 'run1', loc: 'field',
      title: '百日誓师',
      text: g => '距高考，一百天。\n\n操场上搭起了主席台，红旗插满了跑道。全体高三学生，两千多人，举起右拳。\n\n校长念一句，你们跟一句：\n\n"我宣誓——"',
      choices: [
        { t: '把每一个字都喊出来', run: g => { g.add('stress', 6); g.add('mood', 6); g.ach('hundred'); g.memory('百日誓师', '距高考一百天。两千多人在操场上举起右拳。你喊得嗓子都哑了。'); g.flag('examBuff', 1); return '"……不负青春，不负韶华，不负父母，不负自己！"\n\n两千多个声音撞在一起，你觉得胸口在发烫。\n\n誓师结束，红色的气球被放上了天。你仰着头，看着它们越飞越远。'; } },
        { t: '看着身边的同学，想起这三年', run: g => { g.add('stress', 2); g.add('mood', 4); g.ach('hundred'); g.memory('百日誓师', `距高考一百天。你看着身边的${g.nm('deskmate')}、${g.nm('roommate')}，想起高一那个热得像蒸笼的报到日。`); return `你看了看左边的${g.nm('deskmate')}，右边的${g.nm('roommate')}。\n\n高一报到那天，你们还是陌生人。\n\n一百天以后，你们就要各奔东西了。`; } },
      ],
    },
    {
      id: 'adult', at: (g, s) => isDate(g, '2029-04-20') && s.id === 'c6', loc: 'field',
      title: '十八岁成人礼',
      text: g => '成人礼。\n\n你们穿过操场上搭起的"成人门"，每个人领到一个信封。\n\n是爸妈写给你的信。',
      choices: [{
        t: '拆开信', run: g => {
          g.ach('adult');
          const o = g.s.player.origin;
          const letter = o === 'rural'
            ? '娃：\n\n你爸不会写字，这封信是我写的。你爸让我告诉你，不管考成什么样，家里都供你。\n\n你走的那天，你爸在村口站了很久。他嘴上不说，其实比谁都想你。\n\n别太累了。吃饱饭。\n\n妈'
            : o === 'county'
              ? '孩子：\n\n这三年，爸妈给了你很多压力。县里的人都说你是状元，你肩上的担子比别人重。\n\n现在我们想告诉你：你已经很棒了。考上什么大学，你都是我们的骄傲。\n\n十八岁生日快乐。\n\n爸爸 妈妈'
              : '宝贝：\n\n当初送你来衡中，我们犹豫了很久。怕你吃不了这个苦。\n\n可你坚持下来了。每次大休回家，你都比上次更沉默一点，也更懂事一点。\n\n我们不要求你考第一。我们只希望你健康、快乐，成为你想成为的人。\n\n爸爸 妈妈';
          g.memory('一封信', letter);
          g.add('mood', 15); g.add('stress', -10); g.rel('parents', 12);
          return letter + '\n\n—\n\n你把信折好，放进了校服内侧的口袋里。';
        },
      }],
    },
    {
      id: 'gk_eve', at: (g, s) => g.s.day === D.GAOKAO.s - 1 && s.id === 'wash', loc: 'dorm',
      title: '高考前夜',
      text: g => `明天就是高考了。\n\n宿舍里异常安静。${g.nm('roommate')}在一遍一遍地检查准考证和身份证，${g.nm('roommate2')}躺在床上盯着天花板。\n\n熄灯了。黑暗里，不知道是谁先开口：\n\n"喂，考完了你们最想干什么？"`,
      choices: [
        { t: '"睡觉。睡到自然醒。"', run: g => { g.add('stress', -6); g.add('mood', 5); g.memory('最后一夜', '高考前一夜，宿舍里的人说考完最想干的事。有人说睡觉，有人说吃火锅，有人说想去看海。'); return `"我想吃火锅！" "我要打三天三夜游戏！" "我想去看海……"\n\n你们小声地笑着。笑着笑着，就都不说话了。\n\n过了很久，${g.nm('roommate')}说："兄弟们，明天加油。"`; } },
        { t: '默默在心里把公式过一遍', run: g => { g.add('stress', 2); g.flag('examBuff', 0.8); return '你闭上眼睛，在脑子里把三角函数公式一个一个默写出来。\n\n写到第十二个的时候，你睡着了。'; } },
      ],
    },
    {
      id: 'gk_go', at: (g, s) => g.s.day === D.GAOKAO.s && s.kind === 'gk_go', loc: 'gate',
      title: '六月七日',
      text: g => `六月七日，早上八点。\n\n校门口挤满了人。家长们站在警戒线外面，有人穿着旗袍——"旗开得胜"；有人举着向日葵。\n\n${g.flag('peidu') ? '妈妈站在最前排，穿着一件新买的红衬衫。' : '你在人群里找了一圈，没看见爸妈——他们说怕给你压力，不来了。'}\n\n老韩站在校门口，挨个拍你们的肩膀。轮到你的时候，他说：\n\n"正常发挥。你们已经准备好了。"`,
      choices: [{ t: '走进考场', run: g => { g.add('stress', 2); g.add('mood', 4); return '你把准考证攥在手心里，走了进去。'; } }],
    },
    {
      id: 'gk_last', at: (g, s) => g.s.day === D.GAOKAO.e && s.id === 'dinner', loc: 'gate',
      title: '最后一科',
      text: g => '终考铃响了。\n\n"请考生停止答题。"\n\n你放下笔。监考老师收走了试卷。你坐在座位上，有那么几秒钟，不知道自己该干什么。\n\n然后你站起来，走出考场。\n\n外面的阳光很刺眼。',
      choices: [{ t: '……', run: g => { g.ach('gaokao'); g.add('stress', -40); g.add('mood', 20); g.memory('走出考场', '最后一科结束的铃声响了。你走出考场，六月的阳光很刺眼。'); return `有人在尖叫，有人在哭，有人把书撕碎了扔向天空。白色的纸片像雪一样落下来。\n\n${g.nm('roommate')}从人群里冲过来，一把抱住你。\n\n三年。一千多个五点半。\n\n结束了。`; } }],
    },

    // ── 室友线 ──
    {
      id: 'zh_low', at: (g, s) => g.s.exams.length >= 2 && !g.flag('zh_low') && s.id === 'wash' && g.rel_ok('roommate', 25), loc: 'dorm',
      title: g => `${g.nm('roommate')}的成绩`,
      text: g => `成绩贴出来以后，${g.nm('roommate')}一整天都没怎么说话。\n\n熄灯前，${g.ta('roommate')}趴在床沿上，探下头来："我这次年级一千四了。我爸说再这样下去，就让我转回石家庄念职高。"\n\n${g.ta('roommate')}笑了一下，笑得很难看："其实我也觉得我不是这块料。"`,
      choices: [
        { t: '"你不笨。以后晚自习我给你讲题。"', run: g => { g.flag('zh_low', 'help'); g.flag('zhBoost', 0.25); g.rel('roommate', 12); g.add('stress', 2); return `${g.nm('roommate')}看了你好一会儿："你认真的？"\n\n"认真的。"\n\n${g.ta('roommate')}没说话，缩回了上铺。过了一会儿，上面传来一句闷闷的"谢了"。`; } },
        { t: '"把手机交了吧，你心思全在那上面。"', run: g => { g.flag('zh_low', 'blunt'); g.flag('zhBoost', 0.1); g.rel('roommate', -2); return `${g.nm('roommate')}没吭声。\n\n第二天早上，你发现${g.ta('roommate')}枕头底下的手机不见了。${g.ta('roommate')}说寄回家了。`; } },
        { t: '"别想那么多，睡吧。"', run: g => { g.flag('zh_low', 'skip'); g.flag('zhDrop', 0.2); return `"嗯。"\n\n上铺翻了个身。那天晚上，你听见${g.ta('roommate')}在被子里打了很久的手机。`; } },
      ],
    },
    {
      id: 'zh_quit', at: (g, s) => g.s.termId === 'g2a' && g.weekOfTerm() >= 6 && !g.flag('zh_quit') && s.id === 'wash', loc: 'dorm',
      title: '转学',
      text: g => g.flag('zh_low') === 'help'
        ? `这一年，${g.nm('roommate')}的排名从一千四爬到了九百多。\n\n今晚${g.ta('roommate')}从家里打完电话回来，眼睛是红的。\n\n"我爸生意赔了。家里说，衡中学费太贵，让我下学期回去。"`
        : `${g.nm('roommate')}最近总是心不在焉。\n\n今晚${g.ta('roommate')}从家里打完电话回来，眼睛是红的。\n\n"我爸说了，下学期转回石家庄。反正在这儿也是垫底。"`,
      choices: [
        { t: '陪' + '他/她' + '去找老韩想办法', run: g => { g.flag('zh_quit', 'stay'); g.rel('roommate', 15); g.rel('teacher', 4); g.flag('zhBoost', (g.flag('zhBoost') || 0) + 0.25); g.add('stress', 2); g.memory('留下来', `高二那年冬天，你陪${g.nm('roommate')}去找了老韩。老韩帮${g.ta('roommate')}申请了助学金。`); return `你陪${g.nm('roommate')}敲开了老韩办公室的门。\n\n老韩听完，沉默了一会儿，拿起电话打给了年级主任。\n\n一周后，${g.nm('roommate')}拿到了学校的助学金。${g.ta('roommate')}把通知书拍在你桌上："这下想走都走不了了。"`; } },
        { t: '"回去也好，至少不用这么累了。"', run: g => { g.flag('zh_quit', 'left'); g.flag('zhLeft', 1); g.rel('roommate', 3); g.add('mood', -6); g.memory('空铺', `高二寒假后，${g.nm('roommate')}没有回来。${g.ta('roommate')}的上铺空了。`); return `${g.nm('roommate')}点点头："是啊。"\n\n寒假过后，上铺空了。床板上还贴着一张${g.ta('roommate')}写的纸条："${g.name()}，考个好大学，替我。"`; } },
      ],
    },

    // ── 同桌线 ──
    {
      id: 'cm_winter', at: (g, s) => g.s.day > 90 && g.season() === 'winter' && !g.flag('cm_winter') && s.id === 'run1' && g.rel_ok('deskmate', 18), loc: 'field',
      title: '冬天',
      text: g => `零下八度。跑操集合的时候，你发现${g.nm('deskmate')}只穿着一件单薄的秋季校服外套，冻得嘴唇发紫。\n\n"不冷，"${g.ta('deskmate')}说，"跑起来就热了。"\n\n你知道${g.ta('deskmate')}家的情况。${g.ta('deskmate')}的生活费，一个月只有三百块。`,
      choices: [
        { t: '把自己的羽绒马甲塞给' + '同桌', run: g => { g.flag('cm_winter', 1); g.rel('deskmate', 15); g.add('health', -2); g.add('mood', 4); g.memory('马甲', `高一冬天，你把羽绒马甲给了${g.nm('deskmate')}。${g.ta('deskmate')}穿了整整两年。`); return `${g.nm('deskmate')}推了好几次，最后还是穿上了。\n\n那件马甲，${g.ta('deskmate')}穿了整整两个冬天。高三毕业那天，${g.ta('deskmate')}把洗得干干净净的马甲还给你，里面夹着一张纸条。`; } },
        { t: '大休回家，让妈妈多带一件', run: g => { g.flag('cm_winter', 1); g.rel('deskmate', 10); g.rel('parents', 2); return `下次大休回来，你书包里多了一件旧棉服。\n\n"我妈说我穿不下了，"你撒谎道，"扔了怪可惜的。"\n\n${g.nm('deskmate')}看着你，没拆穿。`; } },
      ],
    },
    {
      id: 'cm_mother', at: (g, s) => g.s.termId === 'g2b' && g.weekOfTerm() >= 5 && !g.flag('cm_mother') && s.id === 'b6', loc: 'corridor',
      title: g => `${g.nm('deskmate')}`,
      text: g => `这几天，${g.nm('deskmate')}上课总是走神。这在${g.ta('deskmate')}身上从来没发生过。\n\n课间，你在楼梯拐角找到了${g.ta('deskmate')}。${g.ta('deskmate')}背对着你，肩膀在抖。\n\n"我妈……住院了，"${g.ta('deskmate')}说，"家里在凑钱。我想……要不我不念了，出去打工。"`,
      choices: [
        { t: '陪' + '同桌' + '坐着，一句话也不说', run: g => { g.flag('cm_mother', 'stay'); g.rel('deskmate', 14); g.add('mood', -4); return `你在${g.ta('deskmate')}身边坐下。上课铃响了，你们谁都没动。\n\n过了很久，${g.ta('deskmate')}抹了把脸："我妈要是知道我这么想，非得打我。"\n\n"那就别让她知道。"`; } },
        { t: '"你考出去，才是对你妈最好的。"', run: g => { g.flag('cm_mother', 'push'); g.rel('deskmate', 6); g.flag('cmDrop', 0.15); return `${g.nm('deskmate')}点了点头，眼泪还挂在脸上。\n\n"我知道，"${g.ta('deskmate')}说，"我什么都知道。"\n\n从那以后，${g.ta('deskmate')}学得更狠了。狠得让你有点害怕。`; } },
      ],
    },
    {
      id: 'cm_panic', at: (g, s) => g.s.termId === 'g3b' && g.weekOfTerm() >= 6 && !g.flag('cm_panic') && s.kind === 'exam', loc: 'exam',
      title: '考场',
      text: g => `考试进行到一半，你听见旁边考场一阵骚动。\n\n透过门上的玻璃，你看见${g.nm('deskmate')}趴在桌上，大口大口地喘气。监考老师正弯腰跟${g.ta('deskmate')}说着什么。\n\n后来你才知道，那叫惊恐发作。`,
      choices: [
        { t: '考完立刻去医务室找' + '同桌', run: g => { g.flag('cm_panic', 'help'); g.flag('cmDrop', Math.max(0, (g.flag('cmDrop') || 0) - 0.15)); g.rel('deskmate', 12); g.add('stress', 3); g.memory('医务室', `二模那天，${g.nm('deskmate')}在考场上惊恐发作。你在医务室陪了${g.ta('deskmate')}一下午。${g.ta('deskmate')}说："谢谢你一直在。"`); return `医务室里，${g.nm('deskmate')}裹着毯子坐在床边，脸色煞白。\n\n"我怕，"${g.ta('deskmate')}说，"我怕考不好，我妈的病就白生了。"\n\n你没说大道理，只是陪${g.ta('deskmate')}坐着。后来心理老师来了，你们三个人聊了很久。走的时候，${g.ta('deskmate')}说："谢谢你一直在。"`; } },
        { t: '先考完自己的，晚上再说', run: g => { g.flag('cm_panic', 'later'); g.flag('cmDrop', (g.flag('cmDrop') || 0) + 0.1); g.rel('deskmate', 3); return `晚自习的时候，${g.nm('deskmate')}回来了，眼睛有点肿。\n\n你递过去一块巧克力。${g.ta('deskmate')}接了，没说话。`; } },
      ],
    },

    // ── 暗恋线 ──
    {
      id: 'cr_notes', at: (g, s) => g.flag('crushSeen') && g.s.termId === 'g1b' && g.weekOfTerm() >= 4 && !g.flag('cr_notes') && s.id === 'ss2' && g.rel_ok('crush', 15), loc: 'classroom',
      title: '纸条',
      text: g => `晚自习，后桌戳了戳你的背，递过来一张对折的纸条。\n\n"传给${g.nm('crush')}。"\n\n你低头一看，纸条外面写着："${g.nm('crush')}亲启"。字迹是隔壁班一个男生的——全年级都知道他在追${g.nm('crush')}。`.replace('一个男生', g.s.player.gender === 'f' ? '一个女生' : '一个男生').replace('他在追', g.s.player.gender === 'f' ? '她在追' : '他在追'),
      choices: [
        { t: '照常传过去', run: g => { g.flag('cr_notes', 'pass'); g.add('mood', -5); return `${g.nm('crush')}接过纸条，看都没看，直接夹进了英语书里。\n\n然后${g.ta('crush')}回过头，看了你一眼。\n\n你分不清那一眼是什么意思。`; } },
        { t: '"我不当信使。"把纸条退回去', run: g => { g.flag('cr_notes', 'refuse'); g.rel('crush', 4); return `后桌白了你一眼，自己伸长胳膊传了过去。\n\n下课的时候，${g.nm('crush')}走过你身边，小声说："刚才……谢谢你没传。"`; } },
      ],
    },
    {
      id: 'cr_rooftop', at: (g, s) => g.s.termId === 'g2b' && g.weekOfTerm() >= 7 && !g.flag('cr_rooftop') && g.rel_ok('crush', 28) && s.kind === 'free', loc: 'corridor',
      title: '周日下午',
      text: g => `周日下午，你在阅览室门口碰到了${g.nm('crush')}。\n\n"你也来借书？"${g.ta('crush')}晃了晃手里的《百年孤独》，"我每周就靠这个活着。"\n\n你们一起在操场边的台阶上坐了一会儿。${g.ta('crush')}说，${g.ta('crush')}想考北京的大学，学新闻。\n\n"你呢？你想去哪儿？"`,
      choices: [
        { t: '"我也想去北京。"', run: g => { g.flag('cr_rooftop', 'bj'); g.rel('crush', 15); g.add('mood', 12); g.add('stress', -6); g.memory('台阶', `高二春天的一个周日下午，你和${g.nm('crush')}在操场边的台阶上坐着。${g.ta('crush')}说想去北京学新闻。你说：我也想去北京。`); return `${g.ta('crush')}转过头看着你，笑了。\n\n"那说好了，北京见。"\n\n风吹过操场，跑道上一个人都没有。你觉得那是你在衡中最安静的一个下午。`; } },
        { t: '"我还没想好……先考出去再说吧。"', run: g => { g.flag('cr_rooftop', 'unsure'); g.rel('crush', 6); g.add('mood', 5); return `"也是。"${g.ta('crush')}抱着膝盖，"能考出去，去哪儿都好。"\n\n夕阳落下去的时候，你们一前一后地回了教室。`; } },
      ],
    },
    {
      id: 'cr_warned', at: (g, s) => g.flag('cr_rooftop') && g.s.termId === 'g3a' && g.weekOfTerm() >= 5 && !g.flag('cr_warned') && s.id === 'c9', loc: 'office',
      title: '谈话',
      text: g => `老韩把你叫到了办公室，关上了门。\n\n"有人跟我反映，你和${g.nm('crush')}走得挺近。"他没看你，在批卷子，"我不是要说你什么。你们这个年纪，有好感很正常。"\n\n红笔停了下来。"但现在是高三。你们俩都是好苗子。你明白我的意思吧？"`,
      choices: [
        { t: '"老师，我明白。我们只是同学。"', run: g => { g.flag('cr_warned', 'hide'); g.rel('teacher', 4); g.add('mood', -8); g.add('stress', 3); return `"嗯，回去吧。"\n\n那之后，你和${g.nm('crush')}说话少了很多。收作业的时候，${g.ta('crush')}在你桌前停一下，你们都不抬头。\n\n你在错题本最后一页写了一行字，又用修正带涂掉了。`; } },
        { t: '"我们在互相帮着学习。成绩说明一切。"', run: g => { g.flag('cr_warned', 'firm'); g.rel('teacher', -3); g.rel('crush', 6); g.add('stress', 5); return `老韩抬起头看了你很久。\n\n"行，"他说，"那就让我看看成绩。"\n\n走出办公室，你的手心全是汗。但你不后悔。`; } },
      ],
    },

    // ── 对手线 ──
    {
      id: 'rv_first', at: (g, s) => g.s.exams.length === 1 && !g.flag('rv_first') && s.id === 'b1', loc: 'corridor',
      title: '光荣榜',
      text: g => {
        const e = g.lastExam();
        return `走廊尽头的光荣榜换新了。年级前五十名，每人一张证件照。\n\n第一个，是${g.nm('rival')}。照片上的${g.ta('rival')}戴着黑框眼镜，表情平静得像在发呆。\n\n${e.rank <= 50 ? '你在第 ' + e.rank + ' 个位置找到了自己。照片是入学时拍的，傻乎乎的。' : '你从头找到尾，没有找到自己。你这次是第 ' + e.rank + ' 名。'}`;
      },
      choices: [
        { t: '把' + '那个名字' + '记在本子上', run: g => { g.flag('rv_first', 1); g.rel('rival', 2); g.add('stress', 3); return `你在笔记本的扉页上写下了"${g.nm('rival')}"三个字。\n\n然后又在后面加了一个箭头。`; } },
        { t: '看一眼就走', run: g => { g.flag('rv_first', 1); g.add('mood', 1); return '一千六百个人，前五十只是其中的一小撮。\n\n你转身回了教室。'; } },
      ],
    },
    {
      id: 'rv_talk', at: (g, s) => g.s.termId === 'g2a' && g.weekOfTerm() >= 9 && !g.flag('rv_talk') && s.kind === 'free', loc: 'field',
      title: g => g.nm('rival'),
      text: g => `周日下午，操场上人不多。你看见${g.nm('rival')}一个人在单杠下面坐着，手里没拿书。\n\n这很少见。在你的印象里，${g.ta('rival')}永远在学习。\n\n${g.ta('rival')}看见你，招了招手："坐会儿？"`,
      choices: [{
        t: '坐过去', run: g => {
          g.flag('rv_talk', 1); g.rel('rival', 15); g.add('stress', -5);
          g.memory('单杠', `高二的一个周日，${g.nm('rival')}对你说："我每天早上醒来，第一件事是想今天会不会掉下来。"`);
          return `你们坐了很久。${g.ta('rival')}说，${g.ta('rival')}爸妈都是石家庄的大学老师，从小到大，${g.ta('rival')}没考过第二。\n\n"你知道我最怕什么吗？"${g.ta('rival')}看着跑道，"我每天早上醒来，第一件事就是想：今天会不会掉下来。"\n\n${g.ta('rival')}笑了笑："跟你说这些干嘛。走了，回去刷题。"`;
        },
      }],
    },
  ];

  // ═════════════════════════ 随机事件（按时段） ═════════════════════════
  const RANDOM = [
    // ── 起床 ──
    {
      id: 'snooze', slots: ['wake'], w: g => g.s.stats.energy < 60 ? 3 : 1, cd: 6, loc: 'dorm', title: '五点半',
      text: g => '起床铃像电钻一样扎进耳朵。\n\n你的眼皮有千斤重。上铺已经在窸窸窣窣地叠被子了。\n\n再睡两分钟……就两分钟……',
      choices: [
        { t: '一骨碌爬起来', run: g => { g.add('energy', -2); g.add('mood', -1); return '你咬着牙坐起来，冷空气灌进被窝。\n\n叠被子、洗脸、刷牙、下楼。四分半钟。'; } },
        { t: '再眯两分钟', run: g => { g.add('energy', 5); if (g.chance(0.4)) { g.deduct('跑操迟到', 1); return '你再睁眼的时候，宿舍里已经空了。\n\n你一路狂奔到操场，正好撞上值周老师的小本子。'; } return '两分钟后，你弹射起床。\n\n衣服是边跑边穿的。你在方阵合拢前的最后一秒钻了进去。'; } },
      ],
    },
    {
      id: 'quilt', slots: ['wake'], w: 1.4, cd: 12, loc: 'dorm', title: '内务检查',
      text: g => `宿管阿姨在门口喊："今天年级查内务！被子叠不成方块的，扣分！"\n\n你看了一眼自己的被子——软塌塌的，像个馒头。\n\n离跑操集合还有八分钟。`,
      choices: [
        { t: '拆了重叠，用手掌压出棱角', run: g => { g.add('energy', -2); g.add('stress', 1); if (g.chance(0.25)) { g.deduct('跑操迟到', 1); return '被子叠得像块豆腐。但你跑到操场的时候，方阵已经开始动了。'; } return '你用手掌一遍一遍地压出棱角，最后那床被子方得能当尺子用。\n\n一路狂奔，赶上了。'; } },
        { t: '凑合一下，赶紧去跑操', run: g => { if (g.chance(0.55)) { g.deduct('宿舍内务不合格', 1); return '中午回宿舍，门上贴了一张通报。你的床号，赫然在列。'; } return '运气不错，检查的老师只看了一眼门口那几张床。'; } },
        { t: `请${'室友'}帮忙一起叠`, run: g => { g.rel('roommate2', 3); g.add('stress', -1); return `${g.nm('roommate2')}二话不说，三下五除二帮你叠好了。\n\n"军训时候练的，"${g.ta('roommate2')}得意地说，"我这手艺能去部队。"`; } },
      ],
    },
    {
      id: 'nowater', slots: ['wake'], w: g => g.season() === 'winter' ? 1.2 : 0.4, cd: 25, loc: 'dorm', title: '停水',
      text: g => '水龙头拧开，只发出一阵干咳一样的声音。\n\n停水了。整层楼的人端着脸盆面面相觑。',
      choices: [
        { t: '用暖壶里剩的水凑合刷个牙', run: g => { g.add('mood', -1); return '半杯温水，刷牙、漱口、抹了把脸。\n\n在衡中，你学会了用最少的资源办最多的事。'; } },
        { t: '不洗了，直接去跑操', run: g => { g.add('mood', -3); g.add('health', -0.5); return '你揉了揉眼睛，带着一嘴的味道去了操场。\n\n一上午都觉得自己不太干净。'; } },
      ],
    },

    // ── 跑操 ──
    {
      id: 'run_shout', slots: ['run'], w: 1.6, cd: 10, loc: 'field', title: '重喊',
      text: g => `"声音太小！"\n\n老韩站在跑道边，脸黑得像锅底。"整个年级就你们班声音最小！重喊！"\n\n全班停下来，原地踏步。`,
      choices: [
        { t: '扯着嗓子喊', run: g => { g.add('energy', -3); g.add('stress', -2); g.rel('teacher', 1); return '"高一七班！拼搏奋进！"\n\n你的嗓子劈了。但这一次，老韩点了点头。'; } },
        { t: '嘴型对上就行', run: g => { if (g.chance(0.3)) { g.deduct('跑操口号不出声', 1); return '老韩径直走到你面前，盯着你看了三秒钟。\n\n"你。出列。"'; } return '你张大嘴，声音却压在喉咙里。混在五十个人的声音里，没人听得出来。'; } },
      ],
    },
    {
      id: 'run_fall', slots: ['run'], w: g => g.s.stats.energy < 40 ? 1.5 : 0.6, cd: 30, loc: 'field', title: '摔倒',
      text: g => '方阵转弯的时候，你的鞋带松了。\n\n后面的人踩到了你的脚后跟，你整个人往前扑了出去——\n\n膝盖重重磕在塑胶跑道上。后面的队伍像多米诺骨牌一样停下来。',
      choices: [
        { t: '爬起来，继续跑', run: g => { g.add('health', -3); g.add('mood', -3); g.add('energy', -3); g.memory('膝盖', '高一的一次跑操，你摔了一跤，膝盖上留了一道疤。'); return '你一瘸一拐地跟上了队伍。膝盖火辣辣地疼。\n\n跑完操，你才发现校服裤子磨破了，膝盖上渗出了血。那道疤后来一直没消。'; } },
        { t: '去医务室处理一下', run: g => { g.add('health', -1); g.add('mood', -1); return '校医给你擦了碘伏，贴了块纱布。\n\n"跑操摔的吧？"校医头也不抬，"今天第三个了。"'; } },
      ],
    },
    {
      id: 'run_book', slots: ['run'], w: g => g.s.routine.run === 'recite' ? 1.4 : 0.2, cd: 20, loc: 'field', title: '小本',
      text: g => '一阵风刮过来，你手里的单词小本"啪"地飞了出去，在跑道上翻了几个跟头。\n\n方阵还在往前跑。',
      choices: [
        { t: '冲出队伍去捡', run: g => { if (g.chance(0.4)) { g.deduct('跑操擅自出列', 1); return '你捡回了小本，但值周老师已经在本子上记下了你们班的名字。'; } g.add('mood', 1); return '你一个箭步冲出去捡起小本，又在队伍合拢前钻了回去。\n\n心跳得像打鼓。'; } },
        { t: '算了，回头再写一本', run: g => { g.add('mood', -2); g.item('notebook', -1); return '你回头看了一眼。小本被后面的方阵踩了过去。\n\n那上面有你抄了两个星期的单词。'; } },
      ],
    },
    {
      id: 'run_sunrise', slots: ['run'], w: g => g.season() !== 'winter' && g.s.weather === 'clear' ? 0.8 : 0, cd: 60, loc: 'field', title: '日出',
      text: g => '跑到第二圈，太阳从教学楼的后面升起来了。\n\n整个操场一下子被染成了橘红色。两千个人的影子被拉得很长很长，整整齐齐地印在跑道上。',
      choices: [
        { t: '多看了两眼', run: g => { g.add('mood', 6); g.add('stress', -3); g.memory('日出', '有一次跑操，太阳从教学楼后面升起来。两千个人的影子被拉得很长很长。'); return '那一刻，你忘了自己在跑操，忘了一会儿的听写，忘了下周的考试。\n\n你只是觉得，很好看。'; } },
      ],
    },
    {
      id: 'run_lead', slots: ['run'], w: g => g.has('iron') || g.s.rel.teacher > 55 ? 0.8 : 0.3, cd: 90, once: true, loc: 'field', title: '领跑员',
      text: g => `体育委员病了。老韩看了一圈："${g.name()}，你今天领跑，喊口号。"\n\n全班五十个人跟在你身后，等着你的第一嗓子。`,
      choices: [
        { t: '"一——二——三——四！"', run: g => { g.add('mood', 6); g.add('stress', -3); g.rel('teacher', 4); g.memory('领跑', '有一天体育委员病了，老韩让你领跑。你喊出第一嗓子的时候，五十个人一起应和。'); return '五十个声音跟在你后面应和。\n\n你从来没觉得自己的声音这么大过。'; } },
        { t: '紧张得声音发抖', run: g => { g.add('stress', 3); g.add('mood', -2); return '第一嗓子喊劈了。后面传来几声憋不住的笑。\n\n跑完两圈，你才找回了节奏。'; } },
      ],
    },

    // ── 早读 ──
    {
      id: 'read_check', slots: ['read'], w: 1.4, cd: 8, loc: 'classroom', title: '抽查',
      text: g => {
        const k = g.s.routine.read === 'chi' ? 'chi' : g.s.routine.read === 'recall' ? g.pick(g.enrolled().filter(x => ['pol', 'his', 'geo', 'bio'].includes(x)).concat(['chi'])) : 'eng';
        g.flag('_chk', k);
        return `${T(k).call}背着手在过道里转悠，突然在你桌前停了下来。\n\n"${g.name()}，站起来。${k === 'eng' ? '把昨天那篇课文第三段背一下。' : k === 'chi' ? '《劝学》，从"君子曰"开始。' : '把昨天讲的那几个知识点背一遍。'}"`;
      },
      choices: [{
        t: '站起来，深吸一口气', run: g => {
          const k = g.flag('_chk'); const m = g.s.subj[k].m;
          if (m + g.gauss() * 10 > 62) { g.rel('teacher', 2); g.add('mood', 4); g.learn(k, 0.4); return `你一口气背了下来，一个磕巴都没打。\n\n${T(k).call}点点头："坐吧。"——在衡中，这就是最高的表扬。`; }
          g.add('stress', 4); g.add('mood', -4); g.learn(k, 0.6);
          return `背到一半，你卡住了。脑子里一片空白。\n\n"下课之前，背给我听。"\n\n那一整节早读，你一个字一个字地往脑子里砸。`;
        },
      }],
    },

    // ── 吃饭 ──
    {
      id: 'meal_auntie', slots: ['meal'], w: 1.2, cd: 10, loc: 'canteen', title: '打饭阿姨',
      text: g => '轮到你了。你指了指红烧肉。\n\n打饭阿姨舀了满满一勺，然后——手腕开始抖。抖，抖，抖。\n\n落到你餐盘里的，是三块肉和半勺汤。',
      choices: [
        { t: '"阿姨……再来一块呗？"', run: g => { if (g.chance(0.5)) { g.add('mood', 4); return '阿姨看了你一眼，叹口气，又给你补了两块。\n\n"长身体的时候，吃吧。"'; } g.add('mood', -2); return '"后面还排着队呢。下一个！"'; } },
        { t: '默默端走', run: g => { g.add('mood', -1); return '三块肉，你分成了六口吃。'; } },
      ],
    },
    {
      id: 'meal_card', slots: ['meal'], w: 0.5, cd: 120, loc: 'canteen', title: '饭卡',
      text: g => '排到窗口，你一摸口袋——空的。\n\n饭卡不见了。',
      choices: [
        { t: '回去找', run: g => { g.add('energy', -3); if (g.chance(0.6)) { g.add('mood', 2); return '饭卡在教室的桌洞里。你跑回食堂的时候，只剩下馒头和咸菜了。'; } g.add('money', -Math.min(g.s.money, 30)); g.add('mood', -6); return '哪儿都找不到。你去补办了一张，原来卡里的钱，冻结后要等一周才能转过来。\n\n这一周，你得省着吃了。'; } },
        { t: '找同学借着刷一顿', run: g => { const w = g.pick(['roommate', 'deskmate', 'roommate2']); g.rel(w, 3); return `${g.nm(w)}二话不说把卡递了过来："刷吧，回头请我喝瓶水就行。"`; } },
      ],
    },
    {
      id: 'meal_queue_crush', slots: ['meal'], w: g => g.flag('crushSeen') ? 0.7 : 0, cd: 25, loc: 'canteen', title: '排队',
      text: g => `你排在队伍里，一抬头，发现前面那个人是${g.nm('crush')}。\n\n${g.ta('crush')}好像也感觉到了什么，回过头来——\n\n"你也吃这个窗口啊？"`,
      choices: [
        { t: '"嗯，这个窗口的土豆丝好吃。"', run: g => { g.rel('crush', 5); g.add('mood', 5); return `"真的？那我也试试。"\n\n那天的土豆丝，你吃出了一点甜味。`; } },
        { t: '点点头，脑子一片空白', run: g => { g.rel('crush', 2); g.add('mood', 3); return `${g.ta('crush')}笑了笑，转回去了。\n\n你一直盯着${g.ta('crush')}的后脑勺，直到阿姨问了你三遍"吃什么"。`; } },
      ],
    },

    // ── 上课 ──
    {
      id: 'cls_ask', slots: ['class'], w: g => { const s = g.slot(); return s && s.subj && D.SUBJ[s.subj] ? 1.5 : 0; }, cd: 5, loc: 'classroom', title: '点名',
      text: g => { const k = g.slot().subj; return `${T(k).call}在黑板上写了一道题，转过身来扫了一圈。\n\n你下意识地低头。\n\n"${g.name()}，你来说说思路。"`; },
      choices: [
        { t: '站起来，硬着头皮讲', run: g => {
          const k = g.slot().subj; const v = g.eff(k) + g.gauss() * 12 + g.focus() * 10;
          if (v > 70) { g.rel('teacher', 2); g.add('mood', 5); g.learn(k, 0.5); return `你讲得磕磕绊绊，但思路是对的。\n\n${T(k).call}点点头，"思路很清楚。大家看，他这个切入点——"`.replace('他这个', g.s.player.gender === 'f' ? '她这个' : '他这个'); }
          g.add('stress', 4); g.add('mood', -3); g.learn(k, 0.6);
          return `你站起来，盯着黑板上的题，脑子里嗡的一声。\n\n"……不会。"\n\n"坐下。下课来办公室。"`;
        } },
        { t: '"老师，我没想出来。"', run: g => { const k = g.slot().subj; g.add('stress', 2); g.learn(k, 0.3); return `${T(k).call}看了你一眼，没说什么，叫了下一个人。\n\n你坐下，在本子上把那道题抄了下来。`; } },
      ],
    },
    {
      id: 'cls_pe_taken', slots: ['class'], w: g => { const s = g.slot(); return s && s.subj === 'pe' ? 2.5 + g.grade() : 0; }, cd: 7, loc: 'classroom', title: '体育课',
      text: g => '体育课的铃声响了。全班正准备往操场冲——\n\n老韩夹着一摞卷子走了进来。\n\n"体育老师今天有事。这节课，我们讲一下昨天的作业。"\n\n教室里一片哀嚎。',
      choices: [
        { t: '认命，掏出卷子', run: g => { g.slot().taken = 'math'; g.add('mood', -3); return '这是这个月第三次了。\n\n你开始怀疑，体育老师到底存不存在。'; } },
        { t: '和大家一起哀嚎', run: g => { g.slot().taken = 'math'; g.add('mood', -1); g.add('stress', -1); return '"老师——" 全班拖长了音。\n\n老韩面不改色："嚎完了？翻到第二题。"'; } },
      ],
    },
    {
      id: 'cls_drowsy', slots: ['class'], w: g => g.s.stats.energy < 35 ? 2.2 : 0, cd: 3, loc: 'classroom', title: '困',
      text: g => { const k = g.slot().subj || 'math'; return `${SN(k)}课。\n\n${T(k).call}的声音越来越远，黑板上的字开始重影。你的头一点，一点，又一点……\n\n下巴磕在了书立上。`; },
      choices: [
        { t: '掐自己大腿', run: g => { g.add('energy', -2); g.add('mood', -1); g.learn(g.slot().subj, 0.2); return '你狠狠地掐了自己一把。疼得眼泪都出来了，但脑子清醒了一点。\n\n后来你大腿上青了一片。'; } },
        { t: '抹风油精', if: g => g.s.items.oil > 0, run: g => { g.item('oil', -1); g.add('energy', 6); g.learn(g.slot().subj, 0.3); return '你往太阳穴上抹了一点风油精。一股凉气直冲脑门。\n\n前后左右的同学都皱了皱鼻子。'; } },
        { t: '主动站到教室后面去听', run: g => { g.add('energy', -3); g.rel('teacher', 1); g.learn(g.slot().subj, 0.5); return '你抱着书站到了教室后面。那里已经站着三个人了。\n\n你们互相看了一眼，心照不宣。'; } },
        { t: '算了，睡吧', run: g => { g.add('energy', 8); if (g.chance(g.caughtP(0.35))) { g.deduct(`${SN(g.slot().subj)}课睡觉`, 1); return '你是被粉笔头砸醒的。'; } return '你睡着了。醒来的时候，黑板已经擦过一遍了。'; } },
      ],
    },
    {
      id: 'cls_overtime', slots: ['class'], w: g => { const s = g.slot(); return s && (s.id === 'c5' || s.id === 'c9') ? 1.3 : 0; }, cd: 8, loc: 'classroom', title: '拖堂',
      text: g => { const k = g.slot().subj; return `下课铃响了。\n\n${T(k).call}头也没回："这道题讲完。"\n\n窗外，其他班的人已经潮水一样涌向食堂。`; },
      choices: [
        { t: '安心听完', run: g => { g.learn(g.slot().subj, 0.6); g.add('mood', -2); return '这道题讲完，又讲了一道"顺便"的。\n\n你赶到食堂的时候，只剩下了白菜和馒头。'; } },
        { t: '偷偷把书包收好，准备冲刺', run: g => { g.add('energy', -2); return '老师一说"下课"，你第一个冲出了门。\n\n楼梯上，你和隔壁班的人撞了个满怀。'; } },
      ],
    },
    {
      id: 'cls_story', slots: ['class'], w: 0.6, cd: 30, loc: 'classroom', title: '"我当年"',
      text: g => { const k = g.slot().subj; return `讲完一道题，${T(k).call}突然放下了粉笔。\n\n"我当年也是衡中毕业的，"${T(k).call}说，"那时候没有暖气，冬天写字，墨水都冻住。"\n\n教室里安静下来。`; },
      choices: [{ t: '听着', run: g => { g.add('mood', 2); g.add('stress', -2); return '那节课剩下的十分钟，老师讲了自己的高三，讲了那年的高考作文题，讲了走出考场时外面的雨。\n\n下课铃响了。没有人动。'; } }],
    },

    // ── 课间 ──
    {
      id: 'brk_toilet', slots: ['break'], w: 1.0, cd: 10, loc: 'corridor', title: '十分钟',
      text: g => '课间十分钟。厕所门口排了长长的一队。\n\n前面还有十二个人。',
      choices: [
        { t: '排着，顺便背两个单词', run: g => { g.recite(['eng'], 0.3); return '排到你的时候，预备铃响了。\n\n你从来没有这么快地上过厕所。'; } },
        { t: '跑去另一层楼', run: g => { g.add('energy', -1.5); return '楼上的厕所也排满了。\n\n你在上课铃响起的前一秒，滑进了座位。'; } },
      ],
    },
    {
      id: 'brk_deskmate_q', slots: ['break'], w: g => g.s.rel.deskmate > 10 ? 1.2 : 0.4, cd: 6, loc: 'classroom', title: '同桌的题',
      text: g => { const k = g.pick(['math', 'phy', 'chem'].filter(x => g.enrolled().includes(x))) || 'math'; g.flag('_q', k); return `${g.nm('deskmate')}把一道${SN(k)}题推了过来："这个……你会吗？"\n\n这是${g.ta('deskmate')}第一次主动问你问题。`; },
      choices: [
        { t: '一起研究', run: g => { const k = g.flag('_q'); g.rel('deskmate', 4); g.learn(k, 0.6, 0.6); g.add('energy', -1); return `你们俩脑袋凑在一起，在草稿纸上画了整整一页。\n\n上课铃响的时候，${g.ta('deskmate')}突然一拍桌子："我知道了！"`; } },
        { t: '"我也不会，问老师吧。"', run: g => { g.rel('deskmate', 1); return `${g.ta('deskmate')}"哦"了一声，把题收了回去。`; } },
      ],
    },
    {
      id: 'brk_board', slots: ['break'], w: g => g.s.exams.length ? 0.6 : 0, cd: 20, loc: 'corridor', title: '走廊',
      text: g => `走廊墙上贴着每个班的"量化积分榜"，红旗、黄旗、黑旗。\n\n你们班这周是一面黄旗。旁边用红笔写着扣分原因，其中一条是：「${g.s.disc.log.length ? g.s.disc.log[g.s.disc.log.length - 1].reason : '跑操口号声音小'}」。`,
      choices: [{ t: '看了一会儿', run: g => { g.add('stress', 1); return g.s.disc.log.length ? '那一条，是你的。\n\n你低着头走回了教室。' : '还好，这周的扣分里没有你。'; } }],
    },

    // ── 午休 ──
    {
      id: 'nap_check', slots: ['nap'], w: g => g.s.routine.nap === 'study' ? 2 : 0.6, cd: 8, loc: 'dorm', title: '查寝',
      text: g => '走廊里传来宿管阿姨的脚步声。\n\n一步，一步，停在了你们宿舍门口。\n\n门上的小窗户里，探进来一束手电光。',
      choices: [
        { t: '闭眼，屏住呼吸', run: g => { if (g.s.routine.nap === 'study' && g.chance(0.45)) { g.deduct('午休时间看书', 1); return '"三号床，书收起来。"\n\n你的心沉到了底。'; } return '手电光在你脸上停了两秒，移开了。\n\n脚步声远去。你长长地出了一口气。'; } },
      ],
    },
    {
      id: 'nap_insomnia', slots: ['nap'], w: g => g.s.stats.stress > 60 ? 1.5 : 0.2, cd: 6, loc: 'dorm', title: '睡不着',
      text: g => '你闭着眼睛，脑子里却像有个放映机。\n\n上午那道没做出来的题，下周的考试，妈妈电话里欲言又止的声音……\n\n上铺传来均匀的呼吸声。你翻了个身，又翻了个身。',
      choices: [
        { t: '数羊', run: g => { g.add('energy', -4); g.add('stress', 1); return '数到第三百二十七只的时候，起床铃响了。'; } },
        { t: '在心里把那道题再过一遍', run: g => { g.add('energy', -5); g.learn('weak', 0.3); return '你在黑暗里一步一步地推。\n\n起床铃响的时候，你想出来了。但下午的课，你一直在打哈欠。'; } },
        { t: '想想开心的事', run: g => { g.add('energy', 3); g.add('mood', 2); g.add('stress', -2); return '你想起了家里的狗，想起小时候夏天的西瓜，想起……\n\n你睡着了。'; } },
      ],
    },

    // ── 新闻 / 晚自习 ──
    {
      id: 'ss_window', slots: ['study'], w: 1.0, cd: 10, loc: 'classroom', title: '后门',
      text: g => '你做题做累了，伸了个懒腰，下意识地往后看了一眼——\n\n后门的小窗户上，贴着半张脸。\n\n是老韩。他不知道在那儿站了多久。',
      choices: [
        { t: '立刻低头，奋笔疾书', run: g => { g.add('stress', 2); return '你的心怦怦直跳。笔在纸上划拉着，写的什么自己都不知道。\n\n等你再回头，那张脸已经不见了。'; } },
        { t: '冲着窗户尴尬地笑了一下', run: g => { if (g.chance(0.5)) { g.rel('teacher', 1); g.add('mood', 2); return '那张脸愣了一下，然后——竟然也笑了。\n\n然后指了指你的卷子，示意你继续。'; } g.add('stress', 3); return '后门开了。老韩走到你身边，敲了敲你的桌子。\n\n"笑什么？卷子做完了？"'; } },
      ],
    },
    {
      id: 'ss_note', slots: ['study'], w: g => g.s.rel.roommate > 20 ? 1.0 : 0.4, cd: 10, loc: 'classroom', title: '纸条',
      text: g => `一张揉成团的纸条从斜后方飞过来，正好落在你的卷子上。\n\n展开一看，是${g.nm('roommate')}的字：「晚上卧谈会主题：如果明天世界末日，你最想干什么？」`,
      choices: [
        { t: '回一张："先把这张卷子写完"', run: g => { g.rel('roommate', 3); g.add('mood', 3); if (g.chance(g.caughtP(0.2))) { g.deduct('晚自习传纸条', 1); return '纸条在半空中被巡视的年级主任截住了。'; } return `纸条飞回去。几秒钟后，你听见${g.ta('roommate')}在后面憋笑憋得直咳嗽。`; } },
        { t: '把纸条压在书底下，不理', run: g => { g.rel('roommate', -1); return '你继续写卷子。那张纸条一直压在书底下，直到毕业那天你收拾东西才找到。'; } },
      ],
    },
    {
      id: 'ss_blackout', slots: ['study'], w: g => g.season() === 'summer' ? 0.7 : 0.3, cd: 60, loc: 'classroom', title: '停电',
      text: g => '"啪"的一声，整栋楼的灯全灭了。\n\n黑暗里安静了一秒，然后整栋教学楼爆发出一阵欢呼——\n\n"停电啦——！"',
      choices: [
        { t: '和大家一起欢呼', run: g => { g.add('mood', 8); g.add('stress', -6); g.memory('停电', '有一次晚自习停电了。整栋楼的人都在欢呼。有人开始唱歌，然后整层楼都在唱。'); return '有人在黑暗里唱起了歌，然后隔壁班也跟着唱，再然后，整层楼都在唱。\n\n二十分钟后，来电了。灯亮的一瞬间，所有人都低下了头。'; } },
        { t: '借着窗外的光继续背书', run: g => { g.recite(['eng', 'chi'], 0.6); g.add('mood', 1); return '窗外有月光。你把书凑到窗户边，借着那一点光，背完了一整页。'; } },
      ],
    },
    {
      id: 'ss_stuck', slots: ['study'], w: 1.3, cd: 5, loc: 'classroom', title: '一道题',
      text: g => { const k = g.weakest(); g.flag('_stuck', k); return `一道${SN(k)}题，你已经盯了二十分钟了。\n\n草稿纸写满了一张，又一张。答案就在那儿，可你就是够不着。`; },
      choices: [
        { t: '死磕到底', run: g => { const k = g.flag('_stuck'); g.add('energy', -4); if (g.focus() + g.gauss() * 0.2 > 0.75) { g.learn(k, 1.0, 1.2); g.add('mood', 6); return '第四张草稿纸写到一半的时候，你突然看见了那条辅助线。\n\n那一瞬间的感觉，比什么都爽。'; } g.add('stress', 3); g.learn(k, 0.3, 0.4); return '晚自习结束了，你还是没做出来。\n\n你把题抄在了错题本上，旁边画了一个大大的问号。'; } },
        { t: `问${'同桌'}`, run: g => { const k = g.flag('_stuck'); g.rel('deskmate', 3); g.learn(k, 0.8, 0.6); return `${g.nm('deskmate')}看了一眼，拿起笔在你的草稿纸上画了一条线。\n\n就一条线。你看着那条线，愣了五秒钟，然后想骂自己。`; } },
        { t: '先跳过，做下一道', run: g => { g.practice('weak', 15, 1); return '你在题号旁边画了个圈，翻到了下一页。\n\n有时候，放过一道题，也是一种能力。'; } },
      ],
    },
    {
      id: 'ss_snack', slots: ['study'], w: g => g.s.items.snack > 0 ? 0.8 : 0.3, cd: 8, loc: 'classroom', title: '饿',
      text: g => '晚自习第二节。你的肚子"咕"地叫了一声，在安静的教室里格外响亮。\n\n前桌的肩膀抖了一下。',
      choices: [
        { t: '偷偷撕开一包饼干', if: g => g.s.items.snack > 0, run: g => { g.item('snack', -1); g.add('energy', 6); g.add('mood', 3); return '你把饼干一块一块地塞进嘴里，不敢嚼出声。\n\n前桌回过头，你默默递过去一块。'; } },
        { t: '喝口水，忍着', run: g => { g.add('energy', -2); g.add('mood', -1); return '你灌了半瓶水。肚子又叫了一声。\n\n离下晚自习还有一个半小时。'; } },
      ],
    },
    {
      id: 'ss_patrol', slots: ['study'], w: g => g.s.routine.study === 'skiphw' ? 1.5 : 0.6, cd: 12, loc: 'classroom', title: '年级主任',
      text: g => '走廊里响起了熟悉的皮鞋声——年级主任在巡查。\n\n整个教室瞬间安静了三个分贝。连翻书声都小心翼翼的。',
      choices: [{ t: '屏住呼吸，埋头写', run: g => { if (g.s.routine.study === 'skiphw' && g.chance(0.4)) { g.add('stress', 4); g.rel('teacher', -2); return '主任在你身后站住了，拿起你桌上的作业本翻了翻。\n\n"今天的作业呢？"'; } g.add('stress', 1); return '皮鞋声在你们班门口停了一会儿，又远去了。\n\n教室里的空气重新流动起来。'; } }],
    },

    // ── 熄灯后 ──
    {
      id: 'night_talk', slots: ['sleep'], w: 1.2, cd: 7, loc: 'dorm', title: '卧谈会',
      text: g => {
        const topics = ['以后想考哪个大学', '如果高考取消了会怎样', '哪个老师最可怕', '十年以后的自己', '最想吃的东西'];
        const t = g.pick(topics); g.flag('_topic', t);
        return `熄灯十分钟后，黑暗里传来${g.nm('roommate')}的声音：\n\n"哎，你们说——${t}？"`;
      },
      choices: [
        { t: '加入讨论', run: g => { g.add('mood', 5); g.add('stress', -4); g.rel('roommate', 3); g.rel('roommate2', 2); g.add('debt', 0.5); if (g.chance(g.caughtP(0.18))) { g.deduct('熄灯后宿舍说话', 1); return '你们越聊越起劲，直到门外传来一声咳嗽。\n\n宿管阿姨的手电光扫过每个人的脸："几号宿舍？说话的，明天交检讨。"'; } return `你们聊到了很晚。${g.nm('roommate2')}说想去当兵，${g.nm('roommate')}说想去北京开个火锅店。\n\n轮到你的时候，你想了想，说了一个答案。黑暗里，没有人笑你。`; } },
        { t: '"睡吧，明天还要五点半。"', run: g => { g.add('energy', 2); return '"扫兴。"\n\n宿舍里安静下来。没过多久，就响起了此起彼伏的呼噜声。'; } },
      ],
    },
    {
      id: 'night_homesick', slots: ['sleep'], w: g => g.s.day < 120 ? 1.4 : 0.3, cd: 20, loc: 'dorm', title: '想家',
      text: g => `熄灯了。\n\n你躺在床上，盯着窗外的路灯。不知道为什么，突然很想家。想${g.s.player.origin === 'rural' ? '村口那棵老槐树' : g.s.player.origin === 'county' ? '县城里那家常去的拉面馆' : '自己房间里那张软软的床'}，想妈妈做的饭。`,
      choices: [
        { t: '把脸埋在被子里', run: g => { g.add('mood', -3); g.add('stress', -2); return '你没哭出声。\n\n第二天早上，枕巾湿了一小块。'; } },
        { t: '想想爸妈送你来时的样子', run: g => { g.add('mood', -1); g.rel('parents', 2); g.add('stress', -1); return '送你来的那天，爸爸帮你铺好床，转身就走了，一次都没回头。\n\n后来妈妈告诉你，他在校门外蹲着抽了半包烟。'; } },
      ],
    },
    {
      id: 'night_cry', slots: ['sleep'], w: g => g.s.day > 60 ? 0.5 : 0, cd: 45, loc: 'dorm', title: '有人在哭',
      text: g => '半夜，你被一阵很轻很轻的声音弄醒了。\n\n是对面床。有人在被子里哭，压着声音，一抽一抽的。',
      choices: [
        { t: '轻轻递过去一包纸巾', run: g => { g.add('mood', -1); g.rel('roommate2', 5); return `一只手从被子里伸出来，接过了纸巾。\n\n第二天，谁都没提这件事。但${g.nm('roommate2')}打饭的时候，往你盘子里多夹了一个鸡腿。`; } },
        { t: '假装没听见', run: g => { g.add('mood', -2); return '你把脸转向墙。\n\n那哭声持续了很久。你想，在这里，每个人都有撑不住的时候。'; } },
      ],
    },

    // ── 通用 ──
    {
      id: 'letter', slots: ['news', 'study'], w: g => g.s.day > 40 ? 0.5 : 0, cd: 80, loc: 'classroom', title: '一封信',
      text: g => `生活委员发信，喊到了你的名字。\n\n信封上是${g.s.player.origin === 'rural' ? '妈妈歪歪扭扭的字' : '爸爸的字'}。在这个没有手机的地方，信是最奢侈的东西。`,
      choices: [{ t: '拆开', run: g => { g.add('mood', 8); g.add('stress', -4); g.rel('parents', 4); return g.s.player.origin === 'rural' ? '"娃，家里都好。麦子收了，今年收成不错。你爸说下个月往你卡里多打一百。别省着，吃好点。天冷了加衣裳。"\n\n信纸上有一块油渍。你把它叠好，夹在了语文书里。' : '"最近怎么样？学习别太拼，身体最重要。你妈让我提醒你，上次说的那件毛衣在行李箱最底下。"\n\n就这么几行字，你看了好几遍。'; } }],
    },
    {
      id: 'nosebleed', slots: ['study', 'class'], w: g => g.s.stats.debt > 8 ? 1.4 : 0, cd: 20, loc: 'classroom', title: '流鼻血',
      text: g => '你正低头写着，一滴红色"啪"地落在了卷子上。\n\n然后是第二滴，第三滴。\n\n流鼻血了。',
      choices: [
        { t: '仰头，塞纸巾，继续写', run: g => { g.add('health', -2); g.add('stress', 2); return '你仰着头，鼻孔里塞着纸巾，眼睛往下瞟着卷子。\n\n那张卷子交上去的时候，上面还有一小块褐色的印子。'; } },
        { t: '去水房冲冲凉水', run: g => { g.add('health', -0.5); g.add('energy', 2); return '冷水拍在后脖子上，你打了个哆嗦。\n\n镜子里的人，眼圈黑得像熊猫。你都快认不出自己了。'; } },
      ],
    },
    {
      id: 'glasses', slots: ['class'], w: g => g.s.day > 150 && !g.flag('glasses') ? 0.5 : 0, cd: 400, once: true, loc: 'classroom', title: '黑板',
      text: g => '你眯着眼睛看黑板，发现最后一行的字已经糊成一片了。\n\n你揉了揉眼睛。还是糊的。',
      choices: [{ t: '大休回家配副眼镜', run: g => { g.flag('glasses', 1); g.add('mood', -2); g.memory('眼镜', '高一那年，你戴上了第一副眼镜。300度。'); return '验光师说，三百度。\n\n戴上眼镜的那一刻，世界突然清晰得有点陌生。原来教室后面墙上的标语，是这么写的。'; } }],
    },
    {
      id: 'stomach', slots: ['meal', 'study'], w: g => g.s.stats.stress > 70 ? 1.2 : 0, cd: 15, loc: 'canteen', title: '胃疼',
      text: g => '胃里一阵一阵地绞着疼。\n\n这已经是这周第三次了。校医说是"压力性胃炎"，"你们高中生，十个有六个都这样。"',
      choices: [
        { t: '吃片药，硬扛', run: g => { g.add('health', -2); g.add('energy', -3); return '你蜷在座位上，用拳头抵着胃，写完了那页卷子。'; } },
        { t: '去心理咨询室坐坐', run: g => { g.add('stress', -10); g.add('mood', 4); g.count('selfHelp'); return '心理老师是个说话很轻的阿姨。她没跟你讲道理，只是让你说。\n\n你说了很多。走出咨询室的时候，胃好像没那么疼了。'; } },
      ],
    },
    {
      id: 'praise', slots: ['news'], w: g => { const e = g.lastExam(); return e && e.prev && e.prev - e.rank > 80 ? 2 : 0; }, cd: 30, loc: 'classroom', title: '表扬',
      text: g => { const e = g.lastExam(); return `新闻结束后，老韩站上讲台："这次考试，进步最大的同学是——${g.name()}。前进了 ${e.prev - e.rank} 名。"\n\n全班转过头来看你。`; },
      choices: [{ t: '有点不好意思', run: g => { g.add('mood', 10); g.add('stress', -3); g.rel('teacher', 3); return '掌声稀稀拉拉的，但你觉得那是你在衡中听过最好听的声音。'; } }],
    },
  ];

  // ═════════════════════════ 特殊事件（由引擎直接调用） ═════════════════════════
  const SPECIAL = {
    sick: {
      id: 'sick', loc: 'clinic', title: '病了',
      text: g => { const n = g.pick(['发烧', '重感冒', '急性肠胃炎', '扁桃体发炎']); g.flag('_sick', n); return `早上起来，你头重脚轻，喉咙像吞了刀片。\n\n${n}。体温计上的数字是 38.6℃。\n\n在衡中，生病是一件很奢侈的事。`; },
      choices: [
        { t: '去医务室挂个水，接着上课', run: g => { const n = g.flag('_sick'); g.s.sick = 4; g.s.sickName = n; g.count('sick'); g.count('termSick'); if (g.s.counters.sick >= 5) g.ach('sick5'); g.add('energy', -10); g.add('health', 6); g.add('money', -20); return '你在医务室躺了一节课，手背上扎着针，另一只手拿着单词本。\n\n旁边的床上，也躺着一个拿着书的人。你们互相看了一眼。'; } },
        { t: '请假回家养两天', run: g => { const n = g.flag('_sick'); g.s.sick = 1; g.s.sickName = n; g.count('sick'); g.count('termSick'); if (g.s.counters.sick >= 5) g.ach('sick5'); g.add('health', 20); g.add('energy', 30); g.add('stress', 4); g.rel('parents', 3); g.skipDays(2); return '爸爸来接你。在家里睡了两天，喝了两天妈妈熬的粥。\n\n回到学校，课已经讲过去一大截了。'; } },
        { t: '硬撑，不去医务室', run: g => { const n = g.flag('_sick'); g.s.sick = 7; g.s.sickName = n; g.count('sick'); g.count('termSick'); if (g.s.counters.sick >= 5) g.ach('sick5'); g.add('health', -6); g.add('stress', 2); return '你把校服拉链拉到最高，捂着嘴咳嗽了一整天。\n\n晚上躺在床上，浑身发冷。这病，拖了一个星期才好。'; } },
      ],
    },
    breakdown: {
      id: 'breakdown', loc: 'clinic', title: '撑不住了',
      text: g => '那天早上，起床铃响了。\n\n你睁着眼睛，看着上铺的床板。你知道该起来了，可是身体一动也不动。\n\n你已经很久没有真正睡着过了，很久没有觉得开心过了。眼泪就那样流下来，止也止不住。\n\n室友叫来了老师。',
      choices: [{
        t: '……',
        run: g => {
          g.count('breakdowns'); g.ach('rest');
          g.s.stats.stress = 45; g.s.stats.mood = 45; g.s.stats.debt = 0; g.s.stats.energy = 80; g.s.stats.health = Math.max(g.s.stats.health, 70);
          g.rel('parents', 10);
          g.skipDays(10);
          g.memory('休息', '高中的某一天，你撑不住了。爸妈把你接回家，休息了十天。心理老师说：你不是不够努力，你是太累了。');
          if (g.s.counters.breakdowns >= 2) { g.s.over = 'rest'; }
          return '爸妈把你接回了家。\n\n心理老师给你打来电话，说了很多。你只记住了一句：\n\n"你不是不够努力。你是太累了。"\n\n你在家里待了十天。睡觉，吃饭，在小区里散步。妈妈什么都没问。\n\n——\n\n如果你在现实中也感到长期的失眠、低落和喘不过气，请告诉身边信任的人，或拨打心理援助热线（全国：12356）。你值得被好好照顾。';
        },
      }],
    },
    phone_caught: {
      id: 'phone_caught', loc: 'dorm', title: '手机',
      text: g => '被窝里的屏幕亮着。\n\n一束强光从门口打进来。宿管阿姨站在你床边，伸出手：\n\n"拿来。"',
      choices: [{
        t: '交出手机',
        run: g => {
          g.s.items.phone = 0; g.ach('phone_lost');
          g.deduct('私带手机（严重违纪）', 5);
          g.rel('parents', -12); g.add('stress', 12); g.add('mood', -10);
          g.s.disc.parents++;
          g.skipDays(3);
          g.s.routine.night = 'sleep';
          return '第二天，你被叫到了年级主任办公室。全年级通报批评，停课回家反省三天。\n\n爸爸来接你。回家的车上，他一句话也没说。\n\n三天后你回到学校，桌上堆着三天的卷子。';
        },
      }],
    },
    parents_called: {
      id: 'parents_called', loc: 'office', title: '请家长',
      text: g => `这学期，你的量化扣分已经到了 ${g.s.disc.term} 分。\n\n老韩给你家里打了电话。\n\n第二天下午，${g.s.player.origin === 'rural' ? '爸爸从天津的工地上请了假，坐了五个小时的车赶过来。他身上的工装还没换。' : '爸爸请了假赶过来。'}你们坐在办公室里，老韩一条一条地念你的扣分记录。`,
      choices: [
        { t: '低着头，一句话也说不出来', run: g => { g.s.disc.parents++; g.rel('parents', -8); g.rel('teacher', 3); g.add('stress', 8); g.add('mood', -8); return '爸爸一直在跟老韩说"给您添麻烦了"、"回去我好好说他"。\n\n送他到校门口的时候，他从口袋里掏出两百块钱塞给你："别跟你妈说我来过。"'.replace('说他', g.s.player.gender === 'f' ? '说她' : '说他'); } },
        { t: '"爸，对不起。我会改。"', run: g => { g.s.disc.parents++; g.rel('parents', -3); g.rel('teacher', 5); g.add('stress', 5); g.add('mood', -4); return '爸爸愣了一下，然后拍了拍你的肩膀。\n\n"知道错就行。"他说，"别让你妈担心。"'; } },
      ],
    },
  };

  // ═════════════════════════ 检讨书（小游戏素材） ═════════════════════════
  const CRITIQUE = {
    opening: ['尊敬的韩老师：', '敬爱的老师：', '韩老师您好：'],
    lines: [
      [
        { t: '我怀着十分愧疚的心情写下这份检讨。', sincere: 1 },
        { t: '本周我因违反校规被扣分，对此我深感抱歉。', sincere: 1 },
        { t: '我知道您很忙，但还是要占用您宝贵的时间看我的检讨。', sincere: 0 },
        { t: '首先，我要说明，那天的情况其实是有原因的……', sincere: -1 },
      ],
      [
        { t: '我的行为不仅影响了自己，也给班级量化抹了黑。', sincere: 1 },
        { t: '我辜负了父母送我来衡中的期望。', sincere: 1 },
        { t: '我深刻认识到，纪律是成绩的保证，细节决定成败。', sincere: 0 },
        { t: '虽然别人也这样做了，但我不该被抓到。', sincere: -2 },
      ],
      [
        { t: '今后我一定严格要求自己，绝不再犯。', sincere: 1 },
        { t: '我会把这份检讨贴在桌角，每天提醒自己。', sincere: 1 },
        { t: '恳请老师和同学们监督我。', sincere: 0 },
        { t: '希望老师这次能不告诉我家长。', sincere: -1 },
      ],
    ],
  };

  // ═════════════════════════ 自由时间 / 回家 / 假期 ═════════════════════════
  HS.ACTS = {
    free: [
      { id: 'sleep', name: '补觉', icon: '😴', desc: '拉上床帘，睡一下午。', run: g => { g.add('energy', 25); g.add('debt', -2.5); return '你睡了三个小时。醒来的时候，窗外已经是黄昏了。'; } },
      { id: 'laundry', name: '洗衣服', icon: '🧺', desc: g => `你已经 ${g.s.laundry} 天没洗衣服了。`, run: g => { const l = g.s.laundry; g.s.laundry = 0; g.add('mood', l > 10 ? 5 : 2); return l > 12 ? '一盆水换了三次才变清。\n\n晾在阳台上的校服滴着水。你觉得自己终于又是个人了。' : '你把校服泡进盆里，搓了二十分钟。'; } },
      { id: 'shop', name: '去校内超市', icon: '🛒', desc: '笔芯、饼干、风油精、速溶咖啡。（约 ¥40）', run: g => { if (g.s.money < 40) { g.add('mood', -2); return '你在货架前转了一圈，看了看饭卡余额，空着手出来了。'; } g.add('money', -40); g.item('snack', 3); g.item('oil', 1); g.item('coffee', 2); g.add('mood', 3); return '一盒笔芯、三包饼干、一瓶风油精、两包速溶咖啡。\n\n收银台前排着长队，每个人手里都攥着一盒黑色中性笔芯。'; } },
      { id: 'call', name: '打亲情电话', icon: '📞', desc: '在公用电话前排队，给家里打个电话。', run: g => {
        g.count('calls'); g.rel('parents', 4); g.add('mood', 5); g.add('stress', -3);
        let extra = '';
        if (g.s.money < 120) { g.add('money', 200); extra = '\n\n你小声说饭卡快没钱了。第二天，卡里多了两百块。'; }
        const e = g.lastExam();
        const talk = e && e.rank > g.s.expect * 1.6 ? '妈妈在电话那头问成绩。你说了排名，那头沉默了几秒，然后说："没事，下次努力。"' : '妈妈在电话那头絮絮叨叨地说了很多：家里的狗生了小狗，隔壁的谁谁考上了公务员，你爸的腰又疼了。';
        return `排了二十分钟的队。轮到你的时候，你插上卡，按下那串烂熟于心的号码。\n\n${talk}\n\n十分钟到了，电话自动断了。你握着听筒站了几秒。${extra}`;
      } },
      { id: 'walk', name: '和朋友操场散步', icon: '🚶', desc: '绕着操场走几圈，说点闲话。', run: g => { const w = g.pick(['roommate', 'deskmate', 'roommate2']); g.rel(w, 4); g.add('stress', -8); g.add('mood', 6); return `你和${g.nm(w)}绕着操场走了五圈。\n\n你们聊了很多和学习无关的事。在这里，这样的下午很少，所以格外珍贵。`; } },
      { id: 'library', name: '去阅览室看闲书', icon: '📚', desc: '读点不考试的东西。', run: g => { g.add('mood', 7); g.add('stress', -6); g.learn('chi', 0.6); const b = g.pick(['《平凡的世界》', '《活着》', '《百年孤独》', '《三体》', '《人间词话》', '《小王子》']); return `你借了一本${b}，在靠窗的位置坐了一下午。\n\n阳光照在书页上，你很久没有这样只为自己读一本书了。`; } },
      { id: 'drill', name: '刷一套卷子', icon: '📝', desc: '下午也不浪费。', run: g => { const k = g.weakest(); g.practice(k, 130, 1.05); g.add('stress', 2); g.count('papers', 1); return `你刷了一套${SN(k)}卷子。对完答案，错了七道。\n\n你把它们一道一道抄进了错题本。`; } },
      { id: 'mistake', name: '整理错题本', icon: '📒', desc: '把这一周的错题誊抄、归类、写反思。', run: g => { g.mistakeWork(130); return '你用了三种颜色的笔：黑色抄题，红色写正解，蓝色写"为什么错"。\n\n错题本又厚了一点。'; } },
      { id: 'ball', name: '打球 / 跳绳', icon: '🏀', desc: '出一身汗。', run: g => { g.add('energy', -8); g.add('health', 3); g.add('mood', 7); g.add('stress', -9); g.rel('roommate2', 3); return `你和${g.nm('roommate2')}在篮球场上打了一下午。\n\n汗水顺着下巴往下滴。很累，但是那种累，和学习的累不一样。`; } },
      { id: 'psych', name: '去心理咨询室', icon: '💬', cond: g => g.s.stats.stress > 50, desc: '心理老师每周日下午都在。', run: g => { g.add('stress', -15); g.add('mood', 5); g.count('selfHelp'); return '咨询室里有一盆绿萝，一张软沙发。心理老师给你倒了杯水。\n\n"想说什么都可以，"她说，"不想说也可以就坐一会儿。"\n\n你坐了很久，说了很多。'; } },
    ],
    home: [
      { id: 'sleepin', name: '睡到自然醒', icon: '🛏️', desc: '没有起床铃的早晨。', run: g => { g.add('debt', -5); g.add('energy', 30); g.add('mood', 4); return '你一觉睡到了上午十点。\n\n醒来的时候，阳光照在被子上，楼下传来卖豆腐的吆喝声。有那么几秒钟，你不知道自己在哪儿。'; } },
      { id: 'game', name: '刷手机、打游戏', icon: '🎮', desc: '把这一个月欠的全补回来。', run: g => { g.add('mood', 12); g.add('stress', -10); g.rel('parents', -2); return '你窝在沙发上刷了一下午手机。\n\n一个月没上网，世界好像变了很多。热搜上的东西，你一个都看不懂。'; } },
      { id: 'family', name: '陪爸妈吃饭聊天', icon: '🍲', desc: '一家人坐在一张桌子上。', run: g => {
        g.rel('parents', 7); g.add('mood', 7); g.add('stress', -4);
        const e = g.lastExam();
        const talk = !e ? '饭桌上，妈妈一直往你碗里夹菜。' : e.rank <= g.s.expect ? `饭桌上，爸爸难得地喝了两杯。"年级第 ${e.rank}，"他跟妈妈说，"咱孩子争气。"` : e.rank <= g.s.expect * 1.5 ? '妈妈问起成绩，你说了。她点点头，又往你碗里夹了块排骨："不错了，接着努力。"' : `爸爸看了你的成绩条，筷子停了一下。"年级第 ${e.rank}……"他没说下去。妈妈在桌子底下踢了他一脚。`;
        return talk + '\n\n妈妈做了一桌子菜，全是你爱吃的。';
      } },
      { id: 'tutor', name: '去补习班', icon: '🏫', desc: '爸妈报的一对一，补最差的那科。', run: g => { const k = g.weakest(); g.practice(k, 180, 1.0); g.add('stress', 3); g.add('mood', -2); return `补习班的老师讲得很快。三个小时，讲了一整章${SN(k)}。\n\n出门的时候，你看见街对面的初中同学们正勾肩搭背地往网吧走。`; } },
      { id: 'friends', name: '和初中同学聚会', icon: '🍢', desc: '他们在别的高中。', run: g => { g.add('mood', 10); g.add('stress', -8); return '你们在烧烤摊坐了一晚上。\n\n"你们一周休几天？""一个月一天半。""……啊？"\n\n他们的学校一周休两天，晚上九点就放学，还有社团活动。你听着，说不清心里是什么滋味。'; } },
      { id: 'feast', name: '大吃一顿', icon: '🍗', desc: '火锅、烧烤、炸鸡，不重样。', run: g => { g.add('health', 4); g.add('mood', 8); g.add('energy', 8); return '你吃到撑得走不动路。\n\n回学校的书包里，妈妈塞满了牛肉干、核桃和一大罐她自己做的辣椒酱。'; } },
      { id: 'books', name: '去书店买教辅', icon: '📖', desc: '五三、王后雄、必刷题。（¥80）', run: g => { g.add('money', -80); g.s.mistakeQ = Math.min(100, g.s.mistakeQ + 6); g.practice('weak', 60, 0.9); return '新华书店的教辅区，比小说区大三倍。\n\n你抱着一摞书去结账，收银员看了一眼你的校服："衡中的吧？"'; } },
      { id: 'buyphone', name: '偷偷买个手机带回学校', icon: '📱', cond: g => !g.s.items.phone && g.s.money >= 300, desc: '二手的，三百块。这是一个危险的决定。', run: g => { g.add('money', -300); g.item('phone', 1); g.add('mood', 4); g.add('stress', 2); return '你在手机店买了一个二手手机，揣在书包最里层的夹层里。\n\n回学校的路上，你一直觉得书包在发烫。\n\n（作息里的"熄灯后"现在可以选择"偷玩手机"了。）'; } },
    ],
    vac: [
      { id: 'rest', name: '在家休息', icon: '🏠', desc: '睡觉、吃饭、发呆。', run: (g, w) => { g.add('stress', -7 * w); g.add('mood', 5 * w); g.add('health', 3 * w); return `在家休息了 ${w} 周。你终于知道，原来一天可以有这么长。`; } },
      { id: 'tutor', name: '上补课班', icon: '🏫', desc: '每天六个小时。', run: (g, w) => { g.enrolled().forEach(k => g.practice(k, 120 * w, 0.85)); g.add('stress', 2 * w); g.add('mood', -1 * w); return `补了 ${w} 周的课。每天早上八点出门，晚上六点回家，和上学没什么两样。`; } },
      { id: 'preview', name: '自学预习', icon: '📚', desc: '把下学期的课本先啃一遍。', run: (g, w) => { g.enrolled().forEach(k => g.learn(k, 1.0 * w, 0.5 * w)); g.add('stress', 1 * w); return `你用了 ${w} 周，把下学期的课本翻了一遍。有些地方看不懂，你折了个角。`; } },
      { id: 'trip', name: '出去走走', icon: '🚞', desc: '和家人去一个没去过的地方。', max: 1, run: (g, w) => { const p = g.pick(['北京', '青岛', '秦皇岛', '承德', '西安']); g.add('mood', 15); g.add('stress', -15); g.memory('假期', `那年假期，你和家人去了${p}。`); return `你们去了${p}。你在那里拍了很多照片，没有一张里有试卷。`; } },
      { id: 'work', name: '帮家里干活', icon: '🌾', desc: '下地、看店、带弟弟妹妹。', run: (g, w) => { g.rel('parents', 4 * w); g.add('mood', 2 * w); g.add('money', 100 * w); return `你帮家里干了 ${w} 周的活。爸妈嘴上不说，但每顿饭都给你多盛半碗。`; } },
    ],
  };

  // ═════════════════════════ 画面旁白 ═════════════════════════
  const CAP = {
    wake: ['起床铃像一把电钻扎进耳朵。八个人同时坐了起来。', '五点半。窗外还是黑的。你摸黑叠被子——豆腐块，四个角要见棱见角。', '上铺的床板吱呀一响。新的一天，和昨天一模一样。', '洗漱池前排着队，每个人都只有九十秒。'],
    wake_winter: ['暖气片是凉的。你咬着牙从被窝里钻出来，冷气像刀子。', '窗玻璃上结了一层霜花。楼下的路灯还亮着。'],
    run_recite: ['方阵绕着跑道转。你攥着小本，嘴里默念：abandon，放弃……', '集合等待的两分钟里，整个操场都是背书的嗡嗡声。', '两千人的脚步踩成一个节奏。你在心里默写《出师表》。'],
    run_hard: ['"一！二！三！四！"口号声震得杨树叶子都在抖。', '你跟着节奏，一步不差。呼出的白气连成一片。', '跑完第二圈，身体终于醒了。'],
    run_slack: ['你缩在方阵中间，步子迈得小小的。', '嘴型对上了，声音留在了喉咙里。'],
    run_cancel: ['跑操取消。全班在教室里自习，窗外灰蒙蒙的。'],
    read_eng: ['全班一起扯着嗓子读英语，声音大到听不见自己。', '郑老师在过道里转悠，手里攥着今天的听写单。'],
    read_chi: ['"君子曰：学不可以已。"五十个人的声音混在一起。', '你把古诗文一句一句往脑子里砸。'],
    read_recall: ['政治、历史、地理……知识点在嘴里滚过一遍又一遍。'],
    read_doze: ['你把书立起来，嘴唇假装在动，眼睛已经闭上了。'],
    meal_sprint: ['下课铃还没响完，你已经冲出了教室。楼梯上全是狂奔的人。', '五分钟。打饭、坐下、扒完、走人。', '你端着餐盘边走边吃。这在衡中不算什么。'],
    meal_normal: ['食堂里人声嘈杂，蒸汽从打饭窗口里涌出来。', '馒头、稀饭、咸菜、一个鸡蛋。'],
    meal_friends: ['你们端着餐盘挤在一张桌子上，压着声音说笑。'],
    class: {
      math: ['老韩把一道导数题写满了半块黑板。"这不难吧？"', '数学课。草稿纸上全是函数图像。'],
      chi: ['孙老师在讲《赤壁赋》。"逝者如斯，而未尝往也。"', '语文课。作文题写在黑板上，下面画了三道横线。'],
      eng: ['郑老师语速飞快，英语从她嘴里出来像连珠炮。', '听写。二十个单词，你错了三个。'],
      phy: ['老高画了一个受力分析图，"这不就出来了嘛。"', '物理课。小球、斜面、弹簧，永远是它们。'],
      chem: ['马老师配平方程式的速度，比你读题还快。', '化学课。黑板上写满了离子方程式。'],
      bio: ['刘老师在讲细胞分裂，画了一黑板的染色体。', '生物课。遗传题的系谱图画得像族谱。'],
      pol: ['杜老师在念时政热点。你在书上画了三道线。', '政治课。"这个知识点，高考必考。"'],
      his: ['宋老师讲到兴头上，忘了看表。', '历史课。时间轴从黑板这头拉到那头。'],
      geo: ['何老师一笔画出了中国地图，全班"哇"了一声。', '地理课。等压线、洋流、季风。'],
      pe: ['体育课！全班冲向操场，像出笼的鸟。', '自由活动。篮球场上全是人。'],
      study: ['自习课。教室里只有翻书声。'],
    },
    class_doze: ['你把脸埋在书山后面，睡得很沉。', '老师的声音像催眠曲。'],
    class_own: ['你把习题册压在课本下面，偷偷刷题。'],
    break_nap: ['铃一响，全班趴倒一片。十分钟，也是觉。'],
    break_ask: ['你抱着练习册追到讲台边，"老师，这道题……"'],
    break_drill: ['课间十分钟，你又做了两道选择题。'],
    break_chat: ['走廊上，你和同学靠着栏杆说了几句闲话。'],
    nap_sleep: ['宿管阿姨的脚步声在走廊里来回。你闭上眼。', '窗帘拉着，宿舍里只有电扇的声音。'],
    nap_study: ['你把书藏在被子里，借着窗帘缝里的光看。'],
    nap_think: ['你看着上铺的床板发呆。床板上有人刻了一行字："坚持住"。'],
    news: ['电视里在播新闻。你一边看，一边往时政本上记。', '新闻里说今天是某某纪念日。你在本子上记下了日期。'],
    study: ['晚自习。教室里只剩下笔尖和翻页的声音。头顶的日光灯嗡嗡响。', '桌上的书山挡住了视线，你的世界只剩下眼前这张卷子。', '窗外漆黑一片，教学楼的每一扇窗户都亮着。', '你看了一眼黑板右上角的数字，又低下了头。'],
    study_morning: ['早自习。天刚蒙蒙亮，教室里已经坐满了人。'],
    wash: ['水房里挤满了人。十五分钟，洗脸、刷牙、打水、泡脚。', '回宿舍的路上，你抬头看了一眼天。今天有星星。'],
    sleep: ['熄灯。黑暗里有人翻身，有人小声叹气。', '宿舍楼的灯一层一层地灭了。'],
    sleep_flash: ['你把手电塞进被窝，咬着笔帽。被子里很闷，但很安静。'],
    sleep_talk: ['黑暗里，有人小声开口了。'],
    sleep_phone: ['屏幕的光被你压在被子里。你调成了最暗。'],
    exam: ['考场里安静得能听见钟走。', '试卷发下来了。你深吸一口气，写上了名字和考号。', '监考老师在过道里来回踱步。'],
    quiz: ['周测。每周日上午，雷打不动。'],
    free: ['周日下午。整个学校难得地松了一口气。'],
    drill: ['站军姿。汗顺着帽檐往下流，你一动也不敢动。', '"向右——看齐！"教官的嗓子已经哑了。', '烈日下，两千人的方阵整整齐齐。'],
    orient: ['入学教育。礼堂里在放往届学长的高考喜报。', '年级主任在台上念《一日常规》，念了整整一个小时。'],
    gohome: ['大休！校门口停满了接孩子的车。'],
    gk: ['考点外拉着警戒线，家长们站在烈日下。'],
  };
  function caption(g, s) {
    const R = g.s.routine;
    let arr;
    switch (s.kind) {
      case 'wake': arr = g.season() === 'winter' && g.chance(0.5) ? CAP.wake_winter : CAP.wake; break;
      case 'run': arr = s.cancel ? CAP.run_cancel : CAP['run_' + R.run]; break;
      case 'read': arr = CAP['read_' + R.read] || CAP.read_eng; break;
      case 'meal': arr = CAP['meal_' + R.meal]; break;
      case 'class': arr = R.cls === 'doze' && s.subj !== 'pe' ? CAP.class_doze : R.cls === 'own' && s.subj !== 'pe' ? CAP.class_own : (CAP.class[s.subj] || CAP.class.math); break;
      case 'break': arr = CAP['break_' + R.brk]; break;
      case 'nap': arr = CAP['nap_' + R.nap]; break;
      case 'news': arr = CAP.news; break;
      case 'study': arr = s.id === 'prep' ? CAP.study_morning : CAP.study; break;
      case 'wash': arr = CAP.wash; break;
      case 'sleep': arr = R.night.startsWith('flash') ? CAP.sleep_flash : CAP['sleep_' + R.night] || CAP.sleep; break;
      case 'exam': arr = CAP.exam; break;
      case 'quiz': arr = CAP.quiz; break;
      case 'free': arr = CAP.free; break;
      case 'drill': arr = CAP.drill; break;
      case 'orient': arr = CAP.orient; break;
      case 'gohome': arr = CAP.gohome; break;
      default: arr = CAP.gk;
    }
    return arr ? pk(g, arr) : '';
  }

  // ═════════════════════════ 日记 ═════════════════════════
  const TOPICS = {
    1: { math: ['集合', '函数的单调性', '指数函数', '三角函数', '平面向量', '数列'], phy: ['匀变速直线运动', '受力分析', '牛顿第二定律', '平抛运动', '机械能守恒'], chem: ['物质的量', '氧化还原反应', '元素周期律', '离子方程式'], chi: ['《沁园春·长沙》', '《劝学》', '《赤壁赋》', '议论文的论证结构'], eng: ['定语从句', '非谓语动词', '完形填空'], bio: ['细胞膜', '光合作用', '有丝分裂'], pol: ['货币的本质', '矛盾的普遍性'], his: ['分封制', '鸦片战争'], geo: ['大气环流', '洋流', '地球运动'] },
    2: { math: ['圆锥曲线', '导数', '概率分布', '空间向量'], phy: ['电场', '电磁感应', '动量守恒', '带电粒子在磁场中的运动'], chem: ['化学平衡', '电化学', '有机合成'], chi: ['《红楼梦》整本书阅读', '诗歌鉴赏', '文言断句'], eng: ['读后续写', '长难句'], bio: ['遗传规律', '基因工程', '神经调节'], pol: ['唯物辩证法', '经济与社会'], his: ['工业革命', '新文化运动'], geo: ['区域地理', '农业区位'] },
    3: { math: ['导数压轴题', '解析几何大题', '数列放缩'], phy: ['电磁感应综合题', '力学压轴题'], chem: ['工艺流程题', '有机推断'], chi: ['作文审题', '现代文阅读'], eng: ['完形填空', '书面表达'], bio: ['遗传大题', '实验设计'], pol: ['主观题答题思路'], his: ['材料解析题'], geo: ['综合题答题思路'] },
  };
  const LIFE = [
    g => `${g.nm('roommate')}半夜说梦话，喊了一声"选C"。`,
    g => '笔芯又用完一根。笔筒里攒了一小把了。',
    g => '晚饭的土豆丝咸了。还是吃完了。',
    g => `${g.nm('deskmate')}借了我一张草稿纸，还回来的时候折得整整齐齐。`,
    g => '今天的晚霞很好看。只看了一眼，就回去做题了。',
    g => `${g.nm('roommate2')}又多打了一份饭。体育生真能吃。`,
    g => '洗脚的时候热水突然没了。',
    g => '跑操时前面的人鞋跟被踩掉了，整个方阵乱了一下。',
    g => '听写错了两个，罚抄二十遍。',
    g => '草稿纸背面写满了公式，正面却是空的。',
    g => `${g.nm('rival')}的名字又在光荣榜最上面。`,
    g => '楼下的猫又来了，有人偷偷喂它火腿肠。',
    g => '窗户缝里漏风。把校服外套盖在腿上。',
    g => '今天老韩笑了一次。全班都愣住了。',
    g => '书立上又多了一本练习册。',
    g => '熄灯前五分钟，宿舍里安静得只剩翻书声。',
    g => `${g.nm('crush')}今天好像换了个发型。也可能是我看错了。`,
  ];
  // 有事件的日子，日记里写一句
  const DIARY_EV = {
    snooze: () => '又差点没起来。',
    quilt: () => '查内务。被子叠成了豆腐块，手都按酸了。',
    run_shout: () => '跑操口号喊劈了嗓子。',
    run_fall: () => '跑操摔了一跤。膝盖青了。',
    run_book: () => '单词小本被风吹跑了。',
    run_sunrise: () => '跑操的时候看到了日出。很好看。',
    read_check: () => '早读被抽查背书。',
    meal_auntie: () => '打饭阿姨的手又抖了。',
    meal_card: () => '饭卡找不到了。',
    meal_queue_crush: g => `打饭的时候排在${g.nm('crush')}后面。`,
    cls_ask: () => '上课被点名回答问题。',
    cls_pe_taken: () => '体育课又被占了。',
    cls_drowsy: () => '上课困得要命。',
    cls_overtime: () => '又拖堂了。去食堂只剩白菜。',
    cls_story: () => '老师讲了自己的高三。全班都没说话。',
    brk_deskmate_q: g => `和${g.nm('deskmate')}一起研究了一道题。`,
    ss_window: () => '晚自习回头，看见后门窗户上贴着老韩的脸。吓死。',
    ss_note: g => `${g.nm('roommate')}又传纸条。`,
    ss_blackout: () => '晚自习停电了！整层楼都在唱歌。',
    ss_stuck: () => '一道题想了一晚上。',
    nosebleed: () => '流鼻血了，滴在卷子上。',
    night_talk: () => '卧谈会。聊到很晚。',
    night_homesick: () => '想家了。',
    night_cry: () => '半夜有人在哭。',
    letter: () => '收到了家里的信。',
    stomach: () => '胃又疼了。',
    praise: () => '被老韩在全班面前表扬了！',
  };
  function diary(g) {
    const s = g.s, st = s.stats, n = s.notes;
    const dd = g.date();
    const recent = s.diary.slice(-10).map(x => x.text);
    const C = [];
    const add = (w, t) => { if (t && !recent.includes(t) && !C.some(c => c[1] === t)) C.push([w, t]); };
    const left = g.daysToGaokao();
    if ([1000, 500, 365, 300, 200, 100, 50, 30, 10, 1].includes(left)) add(100, `黑板上的数字变成了 ${left}。${left <= 100 ? '粉笔写得格外重。' : '值日生写得很工整。'}`);
    if (s.dayType === 'military') add(30, pk(g, ['军训。晒得脱了一层皮。', '站了一下午军姿，腿都不是自己的了。', '教官说我们是他带过最整齐的一届。他肯定对每一届都这么说。', '拉歌输给了隔壁班。不服。']));
    if (s.dayType === 'exam') add(40, pk(g, ['考试。脑子像被掏空了一样。', '考完了一场。不敢对答案。', '考场上看见窗外飞过一只鸟。', '最后一道大题没写完。', '交卷铃响的时候，手还在抖。']));
    n.filter(x => x.startsWith('ev:')).forEach(x => { const f = DIARY_EV[x.slice(3)]; if (f) add(30, f(g)); });
    const ded = s.disc.log.filter(x => x.d === s.day);
    if (ded.length) add(60, pk(g, [`今天被扣分了：${ded[0].reason}。`, `${ded[0].reason}，被记了一笔。班级量化又要被拖后腿了。`, `被扣分。${ded[0].reason}。烦。`]));
    if (n.includes('失眠')) add(40, pk(g, ['又失眠了。数羊数到三百多只。', '夜里醒了好几次。天花板上那道裂缝有几个分叉，我数清楚了。', '睡不着。听着上铺翻身。']));
    if (n.includes('上课睡着了')) add(40, '上课睡着了。醒来时黑板已经擦过一遍。');
    if (n.includes('饭卡没钱了')) add(50, '饭卡没钱了。中午啃了两个馒头。');
    if (s.sick > 0) add(35, pk(g, [`还在${s.sickName}。头昏沉沉的。`, `${s.sickName}。做题的时候老想打喷嚏。`]));
    if (s.weather === 'snow') add(18, pk(g, ['下雪了。跑道白了。', '雪下了一整天。窗台上积了一指厚。']));
    if (s.weather === 'smog') add(12, pk(g, ['雾霾。对面楼都看不清。', '空气是灰黄色的。戴了口罩还是咳嗽。']));
    if (s.weather === 'rain') add(10, pk(g, ['下雨。教室里潮乎乎的。', '雨下了一晚上。晚自习的时候，窗外全是雨声。']));
    if (st.stress > 80) add(25, pk(g, ['好累。不知道还能撑多久。', '心里像压了块石头。', '想回家。', '今天在厕所里站了很久。']));
    else if (st.stress > 65) add(12, pk(g, ['有点喘不过气。', '总觉得有做不完的题。', '考试越来越近了。']));
    if (st.mood > 78) add(10, pk(g, ['今天心情不错。', '好像，也没那么难。', '今天做对了一道以前一直不会的题。', '课间和同学笑了好一会儿。']));
    if (st.debt > 10) add(18, pk(g, ['困。困死了。', '眼皮在打架。', '早读的时候站着都能睡着。']));
    if (st.energy < 20) add(15, '累到连日记都不想写。');
    if (s.lastClass && D.SUBJ[s.lastClass]) {
      const tp = (TOPICS[g.grade()] || TOPICS[1])[s.lastClass];
      if (tp) add(6, pk(g, [`${T(s.lastClass).call}讲了${pk(g, tp)}。${pk(g, ['听懂了大半。', '有一步没跟上。', '回去要再看一遍。', '原来是这样。'])}`, `${D.SUBJ[s.lastClass].name}作业里有一道${pk(g, tp)}的题，做了二十分钟。`]));
    }
    if (dd.wd === 1) add(4, pk(g, ['又是周一。', '新的一周。和上一周一样。']));
    if (dd.wd === 0) add(5, pk(g, ['周日下午，难得的半天。', '周日。洗了衣服，打了电话。']));
    add(5, pk(g, LIFE)(g));
    if (!C.length) return null;
    const top = C.reduce((a, b) => (b[0] > a ? b[0] : a), 0);
    if (top < 10 && g.chance(0.5)) return null; // 平淡的日子不一定写
    let tot = C.reduce((a, b) => a + b[0], 0), r = g.rand() * tot;
    for (const [w, t] of C) { r -= w; if (r <= 0) return t; }
    return C[0][1];
  }

  // ═════════════════════════ 选择器 ═════════════════════════
  const ALL = STORY.concat(RANDOM);
  const byIdMap = {};
  ALL.forEach(e => byIdMap[e.id] = e);
  Object.values(SPECIAL).forEach(e => byIdMap[e.id] = e);

  function prep(g) {
    // 给事件额外的工具函数
    if (!g.rel_ok) g.rel_ok = (who, v) => (g.s.rel[who] || 0) >= v;
    return g;
  }

  HS.EVX = {
    STORY, RANDOM, SPECIAL, CRITIQUE,
    byId: id => byIdMap[id],
    story(g, slot) {
      prep(g);
      for (const e of STORY) {
        if (g.s.done[e.id]) continue;
        try { if (e.at(g, slot)) { g.s.done[e.id] = 1; return e; } } catch (err) { /* 条件里的数据可能还没就绪 */ }
      }
      return null;
    },
    random(g, slot) {
      prep(g);
      const pool = RANDOM.filter(e => {
        if (!e.slots.includes(slot.kind)) return false;
        if (e.once && g.s.done[e.id]) return false;
        const cd = g.s.cool[e.id];
        if (cd != null && g.s.day - cd < (e.cd || 5)) return false;
        return true;
      });
      const ev = (function () {
        let tot = 0; const ws = pool.map(e => { let w = 0; try { w = typeof e.w === 'function' ? e.w(g) : (e.w || 1); } catch (x) { w = 0; } tot += Math.max(0, w); return Math.max(0, w); });
        if (tot <= 0) return null;
        let r = g.rand() * tot;
        for (let i = 0; i < pool.length; i++) { r -= ws[i]; if (r <= 0) return pool[i]; }
        return null;
      })();
      if (ev) { g.s.cool[ev.id] = g.s.day; if (ev.once) g.s.done[ev.id] = 1; g.count('events'); g.note('ev:' + ev.id); }
      return ev;
    },
    caption,
    diary,
  };
})();
