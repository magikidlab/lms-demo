export const k2 = {
  awards: [
    { id: 'aw1', icon: 'a04', title: '最佳创意奖 · 我的机器小狗', date: '2026-11-15', level: '校内', color: '#8b7bff', desc: '用积木搭出会摇尾巴的小狗。', rank: '徽章' },
    { id: 'aw2', icon: 'a05', title: '连续学习 7 天', date: '2026-10-30', level: '校内', color: '#ff7a8a', desc: '每周都来上课，一次不落。', rank: '徽章' },
    { id: 'aw3', icon: 'a03', title: '勇敢表达小明星', date: '2026-09-20', level: '校内', color: '#ffc766', desc: '第一次在全班面前讲述作品。', rank: '荣誉' }
  ],
  mastery: {
    radar: [
      { key: '逻辑思维', value: 55 }, { key: '创意设计', value: 88 }, { key: '动手搭建', value: 82 },
      { key: '编程能力', value: 38 }, { key: '问题解决', value: 60 }, { key: '表达协作', value: 76 }
    ],
    skills: [
      { name: '认识积木颗粒', course: '积木宠物工程师', value: 96, color: '#ffc766' },
      { name: '形状 · 颜色配对', course: '积木宠物工程师', value: 90, color: '#5ee7ff' },
      { name: '轮子与车轴', course: '积木宠物工程师', value: 74, color: '#8b7bff' },
      { name: '齿轮传动', course: '积木宠物工程师', value: 48, color: '#ff6bd6', focus: true },
      { name: '杠杆与跷跷板', course: '积木宠物工程师', value: 35, color: '#ff7a8a', focus: true }
    ],
    trend: [30, 36, 42, 48, 55, 58, 63, 66]
  },
  recentLessons: [
    { id: 'l5', course: 'c01', title: '齿轮传动：让小狗摇尾巴', no: 8, total: 16, date: '2026-11-29', time: '10:00-10:45', teacher: 't1', stars: 5, comment: '朵朵今天自己发现了“大齿轮转一圈，小齿轮转两圈”，太棒了！', status: 'done' },
    { id: 'l6', course: 'c01', title: '轮子与车轴', no: 7, total: 16, date: '2026-11-22', time: '10:00-10:45', teacher: 't1', stars: 4, comment: '搭建很专注，下次试着自己讲讲车是怎么跑起来的。', status: 'done' }
  ],
  schedule: [
    { id: 'ks1', course: 'c01', title: '杠杆与跷跷板', no: 9, date: '2026-12-06', time: '10:00-10:45', teacher: 't1', room: '积木乐园', mode: '线下', status: 'upcoming' },
    { id: 'ks2', course: 'c01', title: '给宠物装上电机', no: 10, date: '2026-12-13', time: '10:00-10:45', teacher: 't1', room: '积木乐园', mode: '线下', status: 'upcoming' }
  ],
  projects: [
    { id: 'kp1', title: '我的机器小狗', cover: 'p05', course: 'c01', progress: 70, status: 'doing', tools: ['积木', '齿轮'], tags: ['搭建'], updated: '11-29', due: '2026-12-20', likes: 24,
      steps: [{ t: '画设计图', done: true }, { t: '搭小狗身体', done: true }, { t: '装齿轮摇尾巴', done: false }, { t: '装电机会走路', done: false }],
      desc: '一只会摇尾巴、会走路的积木机器小狗。', teacherNote: '尾巴的齿轮比例再试一试，朵朵可以的！' }
  ],
  orders: [
    { id: 'o4', course: 'c01', child: 'k2', total: 16, left: 9, price: 2880, status: '学习中', expire: '2027-03-31', date: '2026-10-15' }
  ]
}

export const homework = [
  { id: 'h1', course: 'c03', title: '给《太空保卫战》加上 3 种音效', due: '2026-12-05', status: 'todo', tip: '在“声音”分类里找“播放声音直到结束”，射击、爆炸、胜利各一种。', type: '作品' },
  { id: 'h2', course: 'c04', title: '画出机器人巡线的流程图', due: '2026-12-04', status: 'todo', tip: '用“如果…那么…否则”的格式画出来，拍照上传。', type: '拍照' },
  { id: 'h3', course: 'c05', title: '观察一天里教室的光线变化', due: '2026-12-08', status: 'todo', tip: '记录早 / 中 / 晚 3 次光线数值，下次课一起分析。', type: '记录' },
  { id: 'h4', course: 'c03', title: '变量小测验（10 题）', due: '2026-11-25', status: 'done', score: 95, tip: '', type: '测验' },
  { id: 'h5', course: 'c04', title: '拍一段机器人避障小视频', due: '2026-11-20', status: 'done', score: 100, tip: '', type: '视频' }
]

export const kidHomework = [
  { id: 'kh1', course: 'c01', title: '和爸爸妈妈一起找 3 个家里的“杠杆”', due: '2026-12-05', status: 'todo', tip: '剪刀、开瓶器、跷跷板都可以，拍照给老师看。', type: '亲子' }
]

export const interestOptions = [
  { id: 'robot', label: '机器人', icon: 'robot', cats: ['机器人'] },
  { id: 'code', label: '编程', icon: 'code', cats: ['编程'] },
  { id: 'game', label: '做游戏', icon: 'game', cats: ['编程'], tags: ['游戏', 'Pygame'] },
  { id: 'maker', label: '创客发明', icon: 'bulb', cats: ['创客'] },
  { id: 'ai', label: '人工智能', icon: 'eye', cats: ['AI'] },
  { id: 'contest', label: '竞赛升学', icon: 'trophy', tags: ['赛事', '信奥', 'CSP-J', '等级考试'] }
]

export const checkinRewards = [10, 10, 15, 15, 20, 20, 50]

export const faqs = [
  { q: '孩子没有任何基础，可以报名吗？', a: '可以。我们每个年龄段都有“零基础启蒙班”，并提供 1 节免费试听，由老师评估后给出分班建议。' },
  { q: '课程是线下还是线上？', a: '提供线下小班（≤8 人）和线上直播两种形式，部分课程（机器人、无人机）需要线下使用器材。' },
  { q: '课时包可以退款或转让吗？', a: '未使用课时可在有效期内申请退款（扣除已用课时与优惠）；同一家庭的兄弟姐妹之间可以转让。' },
  { q: '请假后的课怎么补？', a: '提前 4 小时在“学习 - 课表”申请请假，可在 30 天内选择同级别其它班级补课，或观看录播。' },
  { q: '设备需要自己购买吗？', a: '线下教室提供全部设备；回家练习可以选购同款套装，或使用我们的在线模拟器（免费）。' }
]

export const packages = [
  { id: 'pk1', name: '体验包', lessons: 8, off: 0, tip: '先学一个单元' },
  { id: 'pk2', name: '标准包', lessons: 24, off: 0.08, tip: '一学期，推荐' },
  { id: 'pk3', name: '成长包', lessons: 48, off: 0.15, tip: '一学年，更划算' }
]
