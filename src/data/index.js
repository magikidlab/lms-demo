const img = p => `./img/${p}.svg`
export { img }

export const teachers = [
  { id: 't1', name: '陈老师', title: '信息学竞赛金牌教练', avatar: 't1', exp: 9, students: 640, rating: 4.9, tags: ['NOI 银牌', '清华计算机', '竞赛'], bio: '前信息学竞赛国家集训队选手，带出 CSP-S 一等奖学员 40+，擅长把复杂算法讲成故事。' },
  { id: 't2', name: '林老师', title: 'Scratch 创意导师', avatar: 't2', exp: 6, students: 1120, rating: 4.9, tags: ['教育学硕士', '少儿心理', '创意编程'], bio: '专注 5–10 岁儿童启蒙教育，课堂永远充满笑声，是孩子们最想拥抱的老师。' },
  { id: 't3', name: '周老师', title: '机器人赛事教练', avatar: 't3', exp: 8, students: 780, rating: 4.8, tags: ['WRO 裁判', '机电工程', '创客'], bio: '多次带队获得全国青少年机器人竞赛一等奖，擅长把结构设计与控制算法一起讲透。' },
  { id: 't4', name: '苏老师', title: 'Python & AI 讲师', avatar: 't4', exp: 7, students: 930, rating: 4.9, tags: ['前互联网算法工程师', 'AI 科普', 'Python'], bio: '大厂算法工程师转型教育，让孩子在最短时间用 Python 做出能“拿出手”的作品。' },
  { id: 't5', name: '郭老师', title: '无人机 & 机械臂导师', avatar: 't5', exp: 10, students: 520, rating: 4.8, tags: ['民航飞行执照', '工业机器人', '安全'], bio: '十年工业机器人与无人机研发经验，对每一次飞行与每一个关节都严谨到毫米。' }
]
export const teacherMap = Object.fromEntries(teachers.map(t => [t.id, t]))

export const children = [
  {
    id: 'k1', name: '小宇', nickname: '宇宙飞行员', age: 8, gender: 'boy', avatar: 'kid-1', grade: '小学二年级',
    interests: ['游戏', '机器人', '太空'], level: 12, exp: 2480, expNext: 3000, stars: 862, streak: 12, joinedAt: '2025-09-03',
    totalHours: 126, totalLessons: 84, school: '实验小学'
  },
  {
    id: 'k2', name: '朵朵', nickname: '星球设计师', age: 5, gender: 'girl', avatar: 'kid-2', grade: '幼儿园大班',
    interests: ['画画', '故事', '动物'], level: 5, exp: 640, expNext: 1000, stars: 215, streak: 4, joinedAt: '2026-03-12',
    totalHours: 28, totalLessons: 24, school: '启明幼儿园'
  }
]

export const awards = [
  { id: 'aw1', icon: 'a01', title: '全国青少年机器人竞赛 · 区赛一等奖', date: '2026-10-18', level: '区级', color: '#ffc766', desc: '感应机器人避障赛道用时全组最快。', rank: '一等奖' },
  { id: 'aw2', icon: 'a02', title: 'Scratch 创意编程大赛 · 银奖', date: '2026-07-05', level: '市级', color: '#cfd8ff', desc: '作品《太空保卫战》获评委一致好评。', rank: '银奖' },
  { id: 'aw3', icon: 'a05', title: '连续学习 30 天勋章', date: '2026-06-21', level: '校内', color: '#ff7a8a', desc: '每天坚持学习，从不间断。', rank: '徽章' },
  { id: 'aw4', icon: 'a04', title: '最佳创意奖', date: '2026-05-12', level: '校内', color: '#8b7bff', desc: '“会唱歌的机器猫”创意展示。', rank: '徽章' },
  { id: 'aw5', icon: 'a06', title: 'Scratch 一级证书 · 满分', date: '2026-03-28', level: '全国', color: '#7dffb2', desc: '少儿编程等级考试一级 100 分。', rank: '满分' },
  { id: 'aw6', icon: 'a07', title: '小小发明家', date: '2026-01-10', level: '校内', color: '#5ee7ff', desc: '用 micro:bit 做出了智能小夜灯。', rank: '徽章' },
  { id: 'aw7', icon: 'a03', title: '学期之星', date: '2025-12-26', level: '校内', color: '#ffc766', desc: '2025 秋季学期全班唯一。', rank: '荣誉' },
  { id: 'aw8', icon: 'a08', title: '知识大师', date: '2025-11-18', level: '校内', color: '#ff6bd6', desc: '累计掌握 40 个知识点。', rank: '徽章' }
]

export const mastery = {
  radar: [
    { key: '逻辑思维', value: 86 }, { key: '创意设计', value: 92 }, { key: '动手搭建', value: 78 },
    { key: '编程能力', value: 81 }, { key: '问题解决', value: 74 }, { key: '表达协作', value: 69 }
  ],
  skills: [
    { name: '顺序 / 循环 / 条件', course: 'Scratch 游戏创作营', value: 95, color: '#7dffb2' },
    { name: '变量与随机数', course: 'Scratch 游戏创作营', value: 88, color: '#5ee7ff' },
    { name: '事件与广播', course: 'Scratch 游戏创作营', value: 72, color: '#8b7bff' },
    { name: '克隆与子弹', course: 'Scratch 游戏创作营', value: 46, color: '#ff6bd6', focus: true },
    { name: '电机与轮子', course: '感应机器人探险队', value: 90, color: '#ffc766' },
    { name: '超声波测距', course: '感应机器人探险队', value: 82, color: '#5ee7ff' },
    { name: '感知-判断-行动', course: '感应机器人探险队', value: 64, color: '#8b7bff' },
    { name: 'LED 与按键', course: 'micro:bit 创客工坊', value: 58, color: '#ff6bd6', focus: true },
    { name: '加速度计', course: 'micro:bit 创客工坊', value: 31, color: '#ff7a8a', focus: true }
  ],
  trend: [52, 58, 61, 66, 70, 73, 77, 81]
}

export const recentLessons = [
  { id: 'l1', course: 'c03', title: '克隆与子弹：做一个太空射击', no: 18, total: 24, date: '2026-11-30', time: '19:00-20:00', teacher: 't2', stars: 4, comment: '今天小宇学会了“当作为克隆体启动时”，射击的节奏感处理得很棒！下次尝试给子弹加碰撞音效。', status: 'done' },
  { id: 'l2', course: 'c04', title: '感知-判断-行动：巡线任务', no: 14, total: 20, date: '2026-11-28', time: '16:00-17:00', teacher: 't3', stars: 5, comment: '机器人第一次完整跑完巡线赛道，且没有一次出界。非常专注。', status: 'done' },
  { id: 'l3', course: 'c03', title: '变量：分数与生命值', no: 16, total: 24, date: '2026-11-23', time: '19:00-20:00', teacher: 't2', stars: 4, comment: '变量概念理解得很快，能自己举例“金币数量”。', status: 'done' },
  { id: 'l4', course: 'c05', title: 'LED 点阵：画出笑脸', no: 6, total: 20, date: '2026-11-21', time: '10:00-11:00', teacher: 't3', stars: 3, comment: '点阵坐标还有些混淆，建议回家复习一下“行与列”。', status: 'done' }
]

const d = n => { const t = new Date('2026-12-02'); t.setDate(t.getDate() + n); return t.toISOString().slice(0, 10) }
export const schedule = [
  { id: 's1', course: 'c03', title: '克隆与子弹 II：Boss 战', no: 19, date: d(0), time: '19:00-20:00', teacher: 't2', room: '星云教室 A3', mode: '线下', status: 'upcoming', homework: true },
  { id: 's2', course: 'c04', title: '路口识别与综合挑战', no: 15, date: d(2), time: '16:00-17:00', teacher: 't3', room: '机甲实验室', mode: '线下', status: 'upcoming' },
  { id: 's3', course: 'c05', title: '加速度计：做个计步器', no: 7, date: d(3), time: '10:00-11:00', teacher: 't3', room: '创客工坊', mode: '线下', status: 'upcoming' },
  { id: 's4', course: 'c03', title: '关卡切换与广播', no: 20, date: d(7), time: '19:00-20:00', teacher: 't2', room: '线上直播间', mode: '线上', status: 'upcoming' },
  { id: 's5', course: 'c04', title: '期末机器人挑战赛', no: 16, date: d(9), time: '16:00-17:00', teacher: 't3', room: '机甲实验室', mode: '线下', status: 'upcoming' }
]

export const projects = [
  { id: 'p01', title: '太空保卫战', cover: 'p01', course: 'c03', progress: 78, status: 'doing', tools: ['Scratch'], tags: ['游戏', '射击'], updated: '今天 10:20', due: '2026-12-12', likes: 36, steps: [
    { t: '玩法设计', done: true }, { t: '角色与背景', done: true }, { t: '飞船控制', done: true }, { t: '子弹与克隆', done: true }, { t: 'Boss 战', done: false }, { t: '音效与发布', done: false } ],
    desc: '控制飞船躲避陨石、击败外星 Boss 的闯关射击游戏。', teacherNote: '射击手感很棒！下次课把 Boss 的血条加上，会更有挑战。' },
  { id: 'p02', title: '避障小车', cover: 'p02', course: 'c04', progress: 55, status: 'doing', tools: ['感应机器人', '超声波'], tags: ['机器人'], updated: '昨天 18:40', due: '2026-12-14', likes: 18, steps: [
    { t: '底盘搭建', done: true }, { t: '安装超声波', done: true }, { t: '避障逻辑', done: false }, { t: '迷宫挑战', done: false } ],
    desc: '遇到墙壁会自动转弯的四轮小车，目标走出沙盘迷宫。', teacherNote: '转弯角度可以用变量，避免撞墙时不灵敏。' },
  { id: 'p03', title: '智能浇花器', cover: 'p03', course: 'c05', progress: 32, status: 'doing', tools: ['micro:bit', '湿度传感器'], tags: ['物联网', '创客'], updated: '11-27', due: '2026-12-26', likes: 9, steps: [
    { t: '需求调研', done: true }, { t: '接线测试', done: false }, { t: '浇水逻辑', done: false }, { t: '外壳设计', done: false } ],
    desc: '土壤太干就自动浇水，并用 LED 笑脸提示植物心情。', teacherNote: '' },
  { id: 'p04', title: '猜猜我是谁', cover: 'p04', course: 'c10', progress: 100, status: 'done', tools: ['Scratch', 'AI 扩展'], tags: ['AI'], updated: '10-30', due: '', likes: 52, steps: [], desc: '用摄像头识别家人，并说出名字的小游戏。', teacherNote: '作品已入选“优秀作品墙”。' },
  { id: 'p05', title: '会跳舞的机器人', cover: 'p05', course: 'c04', progress: 100, status: 'done', tools: ['感应机器人'], tags: ['表演'], updated: '10-12', due: '', likes: 47, steps: [], desc: '伴着音乐做出 6 个舞蹈动作。', teacherNote: '' },
  { id: 'p06', title: '迷宫寻宝', cover: 'p06', course: 'c03', progress: 100, status: 'done', tools: ['Scratch'], tags: ['游戏'], updated: '09-20', due: '', likes: 31, steps: [], desc: '三关迷宫，收集钥匙开启宝箱。', teacherNote: '' },
  { id: 'p07', title: '小小气象站', cover: 'p07', course: 'c05', progress: 100, status: 'done', tools: ['micro:bit'], tags: ['数据'], updated: '08-15', due: '', likes: 22, steps: [], desc: '实时显示温度与光线，并记录一周曲线。', teacherNote: '' }
]

export const works = [
  { id: 'w01', title: '像素勇者大冒险', author: '悠悠', avatar: 'kid-4', age: 9, likes: 328, tag: 'Scratch', cover: 'w01', comments: 24 },
  { id: 'w02', title: '积木机器小伙伴', author: '朵朵', avatar: 'kid-2', age: 5, likes: 286, tag: '积木', cover: 'w02', comments: 18 },
  { id: 'w03', title: '代码生成花环', author: '安安', avatar: 'kid-8', age: 10, likes: 251, tag: 'Python', cover: 'w03', comments: 31 },
  { id: 'w04', title: '音乐可视化', author: '阿杰', avatar: 'kid-5', age: 13, likes: 214, tag: 'Python', cover: 'w04', comments: 12 },
  { id: 'w05', title: '太阳系模拟器', author: '小航', avatar: 'kid-3', age: 11, likes: 198, tag: 'Python', cover: 'w05', comments: 9 },
  { id: 'w06', title: '像素小怪兽', author: '小鱼', avatar: 'kid-5', age: 7, likes: 176, tag: 'Scratch', cover: 'w06', comments: 15 },
  { id: 'w07', title: '机械手分拣', author: '诺诺', avatar: 'kid-6', age: 12, likes: 162, tag: '机器人', cover: 'w07', comments: 11 },
  { id: 'w08', title: '无人机穿圈', author: '小墨', avatar: 'kid-7', age: 12, likes: 149, tag: '无人机', cover: 'w08', comments: 22 },
  { id: 'w09', title: '避障小车', author: '阿凯', avatar: 'kid-3', age: 10, likes: 133, tag: '机器人', cover: 'w09', comments: 7 },
  { id: 'w10', title: '猜猜我是谁 AI 版', author: '澄澄', avatar: 'kid-4', age: 13, likes: 121, tag: 'Python', cover: 'w10', comments: 13 },
  { id: 'w11', title: '机器人擂台赛', author: '小宇', avatar: 'kid-1', age: 8, likes: 108, tag: '机器人', cover: 'w11', comments: 5 },
  { id: 'w12', title: '分形生命树', author: '博文', avatar: 'kid-6', age: 14, likes: 96, tag: 'Python', cover: 'w12', comments: 8 }
]

export const banners = [
  { id: 'b1', img: 'b1', tag: '新学期', title: '春季班火热招生', sub: '免费试听 · 赠送机器人套件', to: '/courses', color: '#5ee7ff' },
  { id: 'b2', img: 'b2', tag: '成长路径', title: '从 Scratch 到 Python', sub: '一张图看懂孩子的编程进阶之路', to: '/path', color: '#ff6bd6' },
  { id: 'b3', img: 'b3', tag: 'AI 新课', title: '让机器看懂世界', sub: '12 岁以上 · AI 视觉入门', to: '/course/c10', color: '#7dffb2' },
  { id: 'b4', img: 'b4', tag: '赛事', title: '2026 机器人挑战赛报名', sub: '组队冲击全国总决赛', to: '/events', color: '#ffc766' }
]

export const events = [
  { id: 'e1', title: 'Magikid 机器人挑战赛', date: '2026-12-20', place: '线下 · 滨江体育馆', tag: '机器人', ageMin: 7, ageMax: 14, signed: 168, limit: 200, color: '#ffc766', status: 'open', desc: '分为避障、巡线、搬运三大赛项，设一二三等奖及团体奖，优胜者晋级全国总决赛。' },
  { id: 'e2', title: '寒假 Scratch 创意嘉年华', date: '2027-01-16', place: '线上直播', tag: '编程', ageMin: 6, ageMax: 12, signed: 92, limit: 300, color: '#7dffb2', status: 'open', desc: '一天的创意编程嘉年华：主题挑战、作品路演、小伙伴投票评选。' },
  { id: 'e3', title: 'CSP-J 模拟考试', date: '2026-12-28', place: '线上 · 机考', tag: '竞赛', ageMin: 12, ageMax: 16, signed: 54, limit: 80, color: '#8b7bff', status: 'open', desc: '对标 CSP-J 初赛，赛后即时出分析报告。' },
  { id: 'e4', title: '亲子开放日：来逛逛机器人实验室', date: '2026-12-08', place: '线下 · 星云校区', tag: '活动', ageMin: 4, ageMax: 16, signed: 40, limit: 40, color: '#ff6bd6', status: 'full', desc: '带孩子来看看课堂是什么样，和老师聊聊成长规划。' }
]

export const mallItems = [
  { id: 'm1', title: '星际贴纸套装', img: 'm1', cost: 120, tag: '热门' },
  { id: 'm2', title: '迷你机器人积木盒', img: 'm2', cost: 680, tag: '限量' },
  { id: 'm3', title: '创意笔记本', img: 'm3', cost: 180, tag: '' },
  { id: 'm4', title: '宇航员保温杯', img: 'm4', cost: 360, tag: '' },
  { id: 'm5', title: '降噪学习耳机', img: 'm5', cost: 1280, tag: '新品' },
  { id: 'm6', title: 'Magikid 联名卫衣', img: 'm6', cost: 980, tag: '' }
]

export const notices = [
  { id: 'n1', type: 'class', title: '今晚 19:00 的课程即将开始', body: '《Scratch 游戏创作营》第 19 课「克隆与子弹 II：Boss 战」，请提前 10 分钟到达星云教室 A3。', time: '10 分钟前', unread: true },
  { id: 'n2', type: 'report', title: '小宇的本月学习报告已生成', body: '本月累计学习 14 小时，知识点掌握度提升 6%，查看详情。', time: '2 小时前', unread: true },
  { id: 'n3', type: 'homework', title: '作业提醒：太空保卫战 · 音效部分', body: '林老师布置了新作业，截止 12 月 5 日。', time: '昨天', unread: true },
  { id: 'n4', type: 'award', title: '恭喜！获得「区赛一等奖」', body: '小宇在机器人竞赛中获奖，勋章已发放到个人中心。', time: '3 天前', unread: false },
  { id: 'n5', type: 'system', title: '课时包即将到期', body: '《感应机器人探险队》剩余课时 6 节，有效期至 2027-01-31。', time: '5 天前', unread: false }
]

export const reviews = [
  { id: 'r1', user: '宇宇妈妈', avatar: 'kid-3', rating: 5, text: '孩子从完全不会用电脑到现在能自己做游戏，每次下课都兴奋地讲给我听。', time: '2026-11-10', child: '8 岁' },
  { id: 'r2', user: '糖糖爸爸', avatar: 'kid-5', rating: 5, text: '老师非常耐心，课后还有详细的点评和作业，能看到孩子每次的进步。', time: '2026-10-22', child: '9 岁' },
  { id: 'r3', user: '小墨妈妈', avatar: 'kid-7', rating: 4, text: '教学内容循序渐进，机器人设备很棒，希望能多一些亲子活动。', time: '2026-10-02', child: '7 岁' }
]

export const orders = [
  { id: 'o1', course: 'c03', child: 'k1', total: 24, left: 5, price: 4280, status: '学习中', expire: '2027-02-28', date: '2026-09-01' },
  { id: 'o2', course: 'c04', child: 'k1', total: 20, left: 6, price: 4680, status: '学习中', expire: '2027-01-31', date: '2026-08-20' },
  { id: 'o3', course: 'c05', child: 'k1', total: 20, left: 14, price: 4880, status: '学习中', expire: '2027-04-30', date: '2026-11-02' },
  { id: 'o4', course: 'c01', child: 'k2', total: 16, left: 9, price: 2880, status: '学习中', expire: '2027-03-31', date: '2026-10-15' }
]

export const campuses = [
  { id: 'cp1', name: '星云校区（滨江）', addr: '滨江区江南大道 988 号星云中心 3F', dist: '1.2km', open: '09:00–21:00' },
  { id: 'cp2', name: '极光校区（西湖）', addr: '西湖区文三路 66 号极光广场 5F', dist: '5.8km', open: '09:00–21:00' }
]
