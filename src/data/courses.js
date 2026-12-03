export const stages = [
  {
    id: 's1', name: '探索者', en: 'EXPLORER', ages: [4, 6], color: '#ffc766', img: 's1',
    slogan: '用手搭世界，用眼看规律',
    desc: '这个阶段的孩子靠“动手”认识世界。我们用大颗粒积木和会动的机关，让孩子在玩中建立空间感、因果关系和专注力，不接触复杂屏幕操作。',
    abilities: ['精细动作与手眼协调', '空间想象与形状配对', '因果思维：我做了什么 → 发生了什么', '敢表达：能讲出自己搭的作品'],
    goals: ['认识 30+ 种基础积木与机械结构', '独立完成 8 个以上主题搭建', '能用完整的话讲述作品', '养成 20 分钟专注习惯'],
    path: ['c01', 'c02']
  },
  {
    id: 's2', name: '创造者', en: 'CREATOR', ages: [7, 9], color: '#8b7bff', img: 's2',
    slogan: '把想法拖成程序，让作品动起来',
    desc: '孩子开始能理解“顺序、循环、条件”。通过图形化编程和传感器机器人，把脑海里的故事、游戏和小发明真正跑起来。',
    abilities: ['顺序 / 循环 / 条件等核心逻辑', '拆解问题与流程图思维', '传感器与输入输出的概念', '作品创意与自信表达'],
    goals: ['独立完成 3 个以上完整 Scratch 作品', '理解变量、事件、广播', '会用传感器让机器人感知世界', '通过 Scratch 等级考试一级'],
    path: ['c02', 'c03', 'c04', 'c05']
  },
  {
    id: 's3', name: '工程师', en: 'ENGINEER', ages: [10, 12], color: '#5ee7ff', img: 's3',
    slogan: '从拖拽走向代码，从玩具走向工程',
    desc: '逻辑与数学能力快速成长，是从图形化过渡到代码的黄金期。学习 Python，并把代码落到小车、无人机和机械结构上，体验完整工程流程。',
    abilities: ['文本代码与调试能力', '函数、列表、坐标与数学建模', '电机 / 传感器 / 控制闭环', '团队分工与项目管理'],
    goals: ['掌握 Python 基础语法并写出 200 行以内小程序', '完成一套“搭建 + 编程 + 调试”的机器人项目', '能参加青少年机器人 / 编程赛事', '通过 Python 等级考试一级~二级'],
    path: ['c05', 'c06', 'c07', 'c08']
  },
  {
    id: 's4', name: '极客', en: 'GEEK', ages: [13, 16], color: '#ff6bd6', img: 's4',
    slogan: '算法、AI 与竞赛，通往未来的快车道',
    desc: '面向升学规划与兴趣深挖：系统学习算法、数据结构，接触计算机视觉与机器学习，并有机会冲刺 NOC、信息学奥赛、青少年机器人竞赛等高含金量赛事。',
    abilities: ['算法与数据结构思维', '数据处理与简单机器学习', '复杂机械结构与运动控制', '竞赛级的严谨与抗压'],
    goals: ['掌握 C++ 与常用算法（排序 / 搜索 / DP 入门）', '完成 1 个 AI 视觉应用并部署到设备', '具备参加 CSP-J/S、NOC 的能力', '形成可用于升学的项目作品集'],
    path: ['c09', 'c10', 'c11', 'c12']
  }
]

const K = (title, ...points) => ({ title, points })

export const courses = [
  {
    id: 'c01', title: '积木宠物工程师', subtitle: '大颗粒积木 × 会动的机关', stage: 's1', ageMin: 4, ageMax: 6,
    level: '启蒙', category: '机器人', tags: ['搭建', '空间力', '零基础'], lessons: 16, minutes: 45, price: 2880, rating: 4.9, students: 3260,
    teacher: 't1', color: '#ffc766', cover: 'c01', equipment: '大颗粒积木套装 + 简易电机包（教室提供）', mode: '线下小班 6 人',
    intro: '从认识一块积木开始，一步步搭出会摇尾巴、会走路的机器宠物。每节课都是一个“小任务”，孩子在笑声中学会齿轮、杠杆和轮轴。',
    goals: ['认识基础积木、齿轮、轮轴、杠杆', '看图纸分步骤搭建，培养专注与耐心', '敢于展示和讲述自己的作品'],
    outcomes: [
      { icon: 'robot', title: '亲手搭出一只会动的机器宠物', desc: '摇尾巴、点头、会走路，带回家向家人展示' },
      { icon: 'bulb', title: '能用“杠杆、轮子”解释生活现象', desc: '看到跷跷板、自行车会问“为什么”' },
      { icon: 'target', title: '幼小衔接更专注', desc: '连续 20 分钟完成一件事的能力明显提升' }
    ],
    knowledge: [
      K('积木大家族', '认识积木颗粒与连接', '形状·颜色·对称配对', '按图纸分步搭建'),
      K('会动的机关', '轮子与车轴', '齿轮传动', '杠杆与跷跷板'),
      K('机器宠物', '给宠物装上电机', '我的宠物会表演', '作品分享与讲述')
    ],
    next: ['c02', 'c03']
  },
  {
    id: 'c02', title: 'ScratchJr 故事剧场', subtitle: '拖一拖积木，让角色讲故事', stage: 's1', ageMin: 5, ageMax: 7,
    level: '启蒙', category: '编程', tags: ['图形化', '创意', '故事'], lessons: 20, minutes: 50, price: 3180, rating: 4.8, students: 2840,
    teacher: 't2', color: '#ff6bd6', cover: 'c02', equipment: 'iPad / 平板（教室提供）', mode: '线下小班 8 人 / 线上直播',
    intro: '把绘本变成动画：孩子设计角色、搭舞台、拖动彩色指令块，让小猫跳舞、让飞船起飞，第一次体会“我写的程序会动”的成就感。',
    goals: ['理解“指令 = 顺序执行”', '认识动作、外观、声音、结束等基础积木', '用自己的故事完成 5 个小动画'],
    outcomes: [
      { icon: 'play', title: '制作 5 个属于自己的互动动画', desc: '主角、背景、对话、音效全由孩子设计' },
      { icon: 'chat', title: '更会讲故事、更会表达', desc: '编剧 + 编程，语言和逻辑一起练' },
      { icon: 'code', title: '无压力进入 Scratch', desc: '积木指令与 Scratch 高度相通，衔接顺滑' }
    ],
    knowledge: [
      K('认识舞台', '角色与背景', '绿旗与开始积木', '移动与转向'),
      K('让角色活起来', '外观变化', '声音与说话', '重复积木'),
      K('我的故事剧场', '多角色互动', '发送消息', '故事分享会')
    ],
    next: ['c03']
  },
  {
    id: 'c03', title: 'Scratch 游戏创作营', subtitle: '做出你自己的闯关小游戏', stage: 's2', ageMin: 7, ageMax: 10,
    level: '初级', category: '编程', tags: ['Scratch', '游戏', '逻辑'], lessons: 24, minutes: 60, price: 4280, rating: 4.9, students: 4120,
    teacher: 't2', color: '#7dffb2', cover: 'c03', equipment: '电脑（自带或教室提供）', mode: '线下小班 8 人 / 线上直播',
    intro: '从“接苹果”到“太空闯关”，24 节课做出 6 个完整小游戏。孩子会学到变量、条件、事件、克隆等核心概念，并能发布到社区被同学试玩。',
    goals: ['掌握顺序 / 循环 / 条件三大结构', '理解变量、事件与广播', '能独立设计并完成一个 3 关以上游戏'],
    outcomes: [
      { icon: 'game', title: '独立完成并发布 6 个小游戏', desc: '得分、生命、关卡、Boss 一应俱全' },
      { icon: 'cert', title: '具备 Scratch 一级考试能力', desc: '可报考 Scratch 少儿编程等级考试' },
      { icon: 'math', title: '把数学用起来', desc: '坐标、速度、角度、随机数在游戏中真实应用' },
      { icon: 'users', title: '和同学互相试玩、评价', desc: '练习表达与接受反馈' }
    ],
    knowledge: [
      K('游戏的骨架', '坐标与移动', '键盘控制角色', '循环让角色一直动'),
      K('规则与判断', '碰到就加分（条件）', '变量：分数与生命', '随机数与掉落'),
      K('关卡与角色', '广播切换关卡', '克隆与子弹', '计时器与结束'),
      K('发布与分享', 'Bug 查找', '游戏美化', '作品发布会')
    ],
    next: ['c05', 'c06']
  },
  {
    id: 'c04', title: '感应机器人探险队', subtitle: '让机器人看见、听见、避障', stage: 's2', ageMin: 7, ageMax: 10,
    level: '初级', category: '机器人', tags: ['传感器', '搭建+编程', 'STEAM'], lessons: 20, minutes: 60, price: 4680, rating: 4.8, students: 2310,
    teacher: 't3', color: '#5ee7ff', cover: 'c04', equipment: '感应机器人套装（教室提供，可选购回家）', mode: '线下小班 6 人',
    intro: '超声波、光感、触碰、颜色传感器，机器人第一次“感知”世界。孩子搭出四轮机器人，并用图形化编程让它躲障碍、走迷宫、巡线。',
    goals: ['认识常见传感器与输入输出', '理解“感知 → 判断 → 行动”', '完成 4 个机器人任务挑战'],
    outcomes: [
      { icon: 'robot', title: '造出会躲障碍的机器人', desc: '遇到墙自动转弯，沙盘迷宫任务通关' },
      { icon: 'bolt', title: '看懂身边的“自动”设备', desc: '感应灯、自动门、扫地机原理一听就懂' },
      { icon: 'trophy', title: '可报名青少年机器人入门赛事', desc: '具备区赛基础任务完成能力' }
    ],
    knowledge: [
      K('机器人的身体', '电机与轮子', '主控与电源', '稳固搭建技巧'),
      K('机器人的感官', '超声波测距', '光感与颜色识别', '触碰传感器'),
      K('机器人的大脑', '感知-判断-行动', '条件分支', '巡线与避障综合')
    ],
    next: ['c07']
  },
  {
    id: 'c05', title: 'micro:bit 创客工坊', subtitle: '一块小板，造 10 个小发明', stage: 's2', ageMin: 8, ageMax: 11,
    level: '进阶', category: '创客', tags: ['硬件', '物联网', '发明'], lessons: 20, minutes: 60, price: 4880, rating: 4.9, students: 1980,
    teacher: 't3', color: '#ff6bd6', cover: 'c05', equipment: 'micro:bit V2 + 扩展板（教室提供）', mode: '线下小班 6 人',
    intro: '5×5 LED、加速度计、温度计、蓝牙……孩子用图形化 + MicroPython 做出计步器、电子骰子、智能花盆、无线对讲，真正体会“创客”。',
    goals: ['认识硬件输入输出与引脚', '用传感器采集真实数据', '完成 3 个可带回家的小发明'],
    outcomes: [
      { icon: 'chip', title: '做出 10 个能带回家的小发明', desc: '电子骰子、计步器、智能花盆…' },
      { icon: 'chart', title: '会采集数据并读懂数据', desc: '温度、光线、运动数据的记录与分析' },
      { icon: 'code', title: '平滑过渡到 Python', desc: '积木 → MicroPython 双模式切换' }
    ],
    knowledge: [
      K('认识小板', 'LED 与按键', '加速度计与指南针', '温度与光线传感'),
      K('小发明 1', '电子骰子', '计步器', '反应力小游戏'),
      K('物联网初体验', '无线广播', '外接传感器', '智能花盆项目')
    ],
    next: ['c06', 'c07']
  },
  {
    id: 'c06', title: 'Python 启蒙：和蟒蛇做朋友', subtitle: '第一次写真正的代码', stage: 's3', ageMin: 9, ageMax: 12,
    level: '进阶', category: '编程', tags: ['Python', '文本代码', '等级考试'], lessons: 28, minutes: 70, price: 5280, rating: 4.9, students: 3560,
    teacher: 't4', color: '#7dffb2', cover: 'c06', equipment: '电脑（自带或教室提供）', mode: '线下小班 8 人 / 线上直播',
    intro: '从 print("Hello") 开始，用“海龟画图”和小游戏学会变量、判断、循环、列表与函数。每个知识点都配“闯关任务”，写完即可运行。',
    goals: ['掌握 Python 基础语法', '具备阅读和调试代码的能力', '完成 3 个综合小项目'],
    outcomes: [
      { icon: 'code', title: '写出 200 行以内的完整小程序', desc: '猜数字、计算器、文字冒险游戏' },
      { icon: 'cert', title: '具备 Python 一级考试能力', desc: '可报考全国青少年软件编程等级考试' },
      { icon: 'math', title: '数学成绩间接受益', desc: '用代码做因数分解、找规律、画几何图形' },
      { icon: 'rocket', title: '直通 AI 与数据分析', desc: 'Python 是通往人工智能的第一门语言' }
    ],
    knowledge: [
      K('Hello Python', '输出与输入', '变量与数据类型', '四则运算'),
      K('让程序会思考', 'if 条件判断', 'for / while 循环', '随机数与猜数字'),
      K('数据的盒子', '列表', '字典', '字符串处理'),
      K('函数与项目', '自定义函数', '海龟画图', '文字冒险游戏')
    ],
    next: ['c11', 'c10']
  },
  {
    id: 'c07', title: '智能小车 · 巡线与自动驾驶', subtitle: '让代码跑在真实的车上', stage: 's3', ageMin: 10, ageMax: 13,
    level: '进阶', category: '机器人', tags: ['PID', '赛事', '自动驾驶'], lessons: 24, minutes: 70, price: 5680, rating: 4.8, students: 1760,
    teacher: 't3', color: '#ff7a8a', cover: 'c07', equipment: '智能小车套件（教室提供）', mode: '线下小班 6 人',
    intro: '搭一辆属于自己的智能小车，用 Python 实现巡线、避障、路口识别与自动泊车，并用 PID 让它跑得又快又稳。适合备战机器人竞赛。',
    goals: ['理解闭环控制与 PID 思想', '用 Python 控制电机与传感器', '完成一场小车挑战赛'],
    outcomes: [
      { icon: 'car', title: '让小车自己跑完赛道', desc: '巡线、识别路口、自动泊车' },
      { icon: 'trophy', title: '具备参加机器人赛事的实力', desc: '往届学员获区赛 / 市赛奖项 120+' },
      { icon: 'gear', title: '理解自动驾驶的底层逻辑', desc: '看懂新能源车“辅助驾驶”在做什么' }
    ],
    knowledge: [
      K('小车硬件', '电机驱动', '传感器阵列', '底盘调校'),
      K('控制算法', '开环与闭环', 'P / PD / PID 入门', '参数整定'),
      K('任务挑战', '路口识别', '自动泊车', '小车挑战赛')
    ],
    next: ['c08', 'c09']
  },
  {
    id: 'c08', title: '无人机飞行编程', subtitle: '编程控制的编队飞行', stage: 's3', ageMin: 10, ageMax: 14,
    level: '进阶', category: '机器人', tags: ['无人机', '航拍', '编队'], lessons: 16, minutes: 70, price: 5980, rating: 4.9, students: 1240,
    teacher: 't5', color: '#5ee7ff', cover: 'c08', equipment: '编程无人机（教室提供，安全围网场地）', mode: '线下小班 6 人',
    intro: '在安全围网里，孩子用 Python 让无人机起飞、画正方形、穿越圈圈，最后完成多机编队灯光秀。学习空间坐标、速度与安全规范。',
    goals: ['理解三维坐标与飞行姿态', '用代码规划并执行飞行路径', '建立飞行安全规范意识'],
    outcomes: [
      { icon: 'drone', title: '完成多机编队灯光秀', desc: '自己编排的路径在校园汇演' },
      { icon: 'map', title: '用三维坐标描述世界', desc: '把数学里的坐标系真正“飞”起来' },
      { icon: 'shield', title: '懂得安全与规则', desc: '飞行前检查、禁飞区、应急处理' }
    ],
    knowledge: [
      K('飞行基础', '无人机结构', '起飞降落与悬停', '安全规范'),
      K('路径规划', '三维坐标', '正方形 / 圆形航线', '穿越任务'),
      K('编队表演', '多机同步', '灯光控制', '编队汇演')
    ],
    next: ['c10']
  },
  {
    id: 'c09', title: '机械臂工程师', subtitle: '抓、放、分拣：工业机器人入门', stage: 's4', ageMin: 11, ageMax: 15,
    level: '高级', category: '机器人', tags: ['机械结构', '运动学', '工业'], lessons: 24, minutes: 80, price: 6380, rating: 4.8, students: 980,
    teacher: 't5', color: '#ffc766', cover: 'c09', equipment: '桌面六轴机械臂（教室提供）', mode: '线下小班 6 人',
    intro: '从关节和自由度讲起，用 Python 控制机械臂完成抓取、搬运、分拣与码垛，并结合视觉识别做“智能分拣站”。',
    goals: ['理解自由度与正逆运动学基础', '完成抓取—搬运—放置完整流程', '做出一个可展示的工业场景项目'],
    outcomes: [
      { icon: 'arm', title: '搭建“智能分拣站”', desc: '识别颜色，自动分拣到对应盒子' },
      { icon: 'math', title: '三角函数真正派上用场', desc: '用角度与长度求出机械臂末端坐标' },
      { icon: 'factory', title: '看懂智能制造生产线', desc: '参观工厂时，能说出每一步原理' }
    ],
    knowledge: [
      K('关节与自由度', '舵机与关节', '自由度', '坐标系与零位'),
      K('运动学入门', '正运动学', '逆运动学（二连杆）', '轨迹平滑'),
      K('完整项目', '抓取与放置', '颜色分拣', '智能分拣站')
    ],
    next: ['c10', 'c12']
  },
  {
    id: 'c10', title: 'AI 视觉入门：让机器看懂世界', subtitle: '人脸、手势、物体识别', stage: 's4', ageMin: 12, ageMax: 16,
    level: '高级', category: 'AI', tags: ['AI', '机器学习', '视觉'], lessons: 24, minutes: 80, price: 6880, rating: 4.9, students: 1460,
    teacher: 't4', color: '#8b7bff', cover: 'c10', equipment: '电脑 + 摄像头（教室提供）', mode: '线上直播 / 线下小班',
    intro: '用“可视化训练平台 + Python”训练自己的图像分类模型，做出手势控制、垃圾分类、人脸打卡等应用，理解数据、模型、评估的完整流程。',
    goals: ['理解数据 → 训练 → 评估 → 部署流程', '用 Python 调用视觉库完成识别', '完成 1 个可演示的 AI 应用'],
    outcomes: [
      { icon: 'eye', title: '训练出属于自己的识别模型', desc: '手势、垃圾分类、宠物识别任选' },
      { icon: 'rocket', title: '作品可用于升学作品集', desc: '参加 NOC / 青少年科创大赛的好选题' },
      { icon: 'shield', title: '理解 AI 的能力与边界', desc: '数据偏见、隐私、伦理讨论' },
      { icon: 'chip', title: '把 AI 装进机器人', desc: '让机械臂 / 小车根据识别结果行动' }
    ],
    knowledge: [
      K('AI 是什么', '数据与特征', '分类与回归', 'AI 的能力与边界'),
      K('训练一个模型', '采集与标注数据', '训练与评估', '过拟合是什么'),
      K('视觉应用', 'OpenCV 基础', '手势 / 人脸识别', '部署到设备'),
      K('毕业项目', '选题与方案', '开发与测试', '路演答辩')
    ],
    next: ['c12']
  },
  {
    id: 'c11', title: 'Python 进阶：数据与游戏', subtitle: '面向对象 × Pygame × 数据可视化', stage: 's4', ageMin: 12, ageMax: 16,
    level: '高级', category: '编程', tags: ['Python 进阶', 'Pygame', '数据'], lessons: 28, minutes: 80, price: 6280, rating: 4.8, students: 1120,
    teacher: 't4', color: '#7dffb2', cover: 'c11', equipment: '电脑（自带）', mode: '线上直播 / 线下小班',
    intro: '学习类与对象、文件、模块，用 Pygame 做完整的贪吃蛇 / 飞机大战，用 Matplotlib 画出自己的数据图表，写出“像样的代码”。',
    goals: ['掌握面向对象与模块化编程', '完成 1 款可发布的小游戏', '能做基础数据分析与可视化'],
    outcomes: [
      { icon: 'game', title: '发布自己的 Python 游戏', desc: '贪吃蛇、飞机大战，含音效与关卡' },
      { icon: 'chart', title: '用数据讲故事', desc: '分析班级成绩 / 天气 / 运动数据并出图' },
      { icon: 'cert', title: '具备 Python 二~三级考试能力', desc: '对标全国青少年软件编程等级考试' }
    ],
    knowledge: [
      K('代码更优雅', '函数进阶', '模块与包', '异常处理'),
      K('面向对象', '类与对象', '继承与多态', '游戏角色设计'),
      K('Pygame 游戏', '窗口与事件', '碰撞检测', '完整小游戏'),
      K('数据可视化', '文件读写', 'Matplotlib', '数据小报告')
    ],
    next: ['c12']
  },
  {
    id: 'c12', title: 'C++ 与信息学奥赛入门', subtitle: '算法思维 · CSP-J 备考', stage: 's4', ageMin: 13, ageMax: 16,
    level: '竞赛', category: '编程', tags: ['C++', '算法', 'CSP-J', '信奥'], lessons: 36, minutes: 90, price: 7980, rating: 4.9, students: 860,
    teacher: 't1', color: '#ffc766', cover: 'c12', equipment: '电脑（自带）', mode: '线上直播 / 线下小班',
    intro: '系统学习 C++ 语法与基础算法：枚举、模拟、排序、二分、递推、DFS/BFS 入门。配套历年真题与周测，备战 CSP-J/S 认证。',
    goals: ['熟练使用 C++ 完成基础算法题', '掌握常见数据结构（数组 / 栈 / 队列 / 树）', '稳定通过 CSP-J 初赛与复赛'],
    outcomes: [
      { icon: 'trophy', title: '冲刺 CSP-J / S 认证', desc: '历年学员入围率 78%' },
      { icon: 'brain', title: '训练顶级的逻辑与抽象思维', desc: '受益数学、物理等学科' },
      { icon: 'rocket', title: '为升学增加有分量的竞赛背书', desc: '多地名校对信息学竞赛成绩有认可' }
    ],
    knowledge: [
      K('C++ 基础', '输入输出与变量', '分支与循环', '数组与字符串'),
      K('基础算法', '枚举与模拟', '排序与二分', '递推与前缀和'),
      K('数据结构', '栈与队列', '二叉树', '图的基本表示'),
      K('搜索与真题', 'DFS / BFS', '动态规划入门', '真题模考')
    ],
    next: []
  }
]

export const courseMap = Object.fromEntries(courses.map(c => [c.id, c]))
export const stageMap = Object.fromEntries(stages.map(s => [s.id, s]))
export const categories = ['全部', '机器人', '编程', '创客', 'AI']

export const stageOfAge = age => stages.find(s => age >= s.ages[0] && age <= s.ages[1]) || (age < 4 ? stages[0] : stages[3])
export const fitCourses = age => courses.filter(c => age >= c.ageMin && age <= c.ageMax)
