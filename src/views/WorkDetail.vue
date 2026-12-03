<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { works, img } from '../data/index.js'
import { courseMap } from '../data/courses.js'
import { store, toast, toggle } from '../store.js'
import Icon from '../components/Icon.vue'
import TopBar from '../components/TopBar.vue'

const route = useRoute()
const w = computed(() => works.find(x => x.id === route.params.id) || works[0])
const liked = computed(() => store.likedWorks.includes(w.value.id))
const likes = computed(() => w.value.likes + (liked.value ? 1 : 0))
const collected = ref(false)
const follow = ref(false)

const courseOf = { Scratch: 'c03', Python: 'c06', 机器人: 'c04', 'micro:bit': 'c05', 积木: 'c01', 无人机: 'c08' }
const course = computed(() => courseMap[courseOf[w.value.tag]] || courseMap.c03)
const descOf = {
  Scratch: '用 Scratch 做的互动小作品，角色会根据键盘和碰撞做出反应，还加入了得分与音效。作者反复调整速度，让手感更顺。',
  Python: '用 Python 写成的小程序，通过循环与函数把画面一点点“算”出来，运行时会有炫酷的动态效果。',
  机器人: '亲手搭建并编程的机器人作品，使用传感器感知环境，并在多次调试后顺利完成了任务挑战。',
  'micro:bit': '基于 micro:bit 的创客小发明，利用传感器采集数据并通过 LED 点阵给出反馈，日常就能用上。',
  积木: '用大颗粒积木和齿轮搭建的小作品，一拨动就能动起来，是孩子自己设计的图纸。',
  无人机: '用代码规划航线的无人机练习作品，飞行路径精确，全程在围网场地内安全完成。'
}
const knowOf = {
  Scratch: ['事件与广播', '变量与分数', '克隆', '碰撞检测'],
  Python: ['循环 for/while', '函数', '列表', '坐标与绘图'],
  机器人: ['电机与轮子', '超声波测距', '感知-判断-行动'],
  'micro:bit': ['LED 与按键', '加速度计', '温度光线传感'],
  积木: ['齿轮传动', '杠杆原理', '轮子与车轴'],
  无人机: ['三维坐标', '航线规划', '安全规范']
}
const desc = computed(() => descOf[w.value.tag] || descOf.Scratch)
const know = computed(() => knowOf[w.value.tag] || knowOf.Scratch)

const comments = ref([
  { id: 1, name: '糖糖妈妈', avatar: 'kid-5', text: '太厉害了！我家孩子看完也想学，请问是哪个课程做的？', time: '2 小时前', likes: 12 },
  { id: 2, name: '小航', avatar: 'kid-3', text: '第二关好难哈哈，我玩了十几次才过，求教程！', time: '3 小时前', likes: 8 },
  { id: 3, name: '林老师', avatar: 't2', text: '创意满分，细节也很用心。继续保持，期待你的下一个作品。', time: '昨天', likes: 24 },
  { id: 4, name: '阿杰', avatar: 'kid-5', text: '配色真好看，音效也很棒。', time: '昨天', likes: 5 },
  { id: 5, name: '安安', avatar: 'kid-8', text: '已收藏，周末照着做一个。', time: '2 天前', likes: 3 }
])
const text = ref('')
function send() {
  const t = text.value.trim()
  if (!t) return toast('写点什么再发送吧')
  comments.value.unshift({ id: Date.now(), name: '我', avatar: 'kid-1', text: t, time: '刚刚', likes: 0 })
  text.value = ''
  toast('评论发送成功')
}
const mine = computed(() => comments.value.filter(c => c.name === '我').length)
function share() { toast('链接已复制，快去分享给好友') }
</script>

<template>
  <div class="wd">
    <div class="page no-tab">
      <TopBar title="作品详情">
        <template #right><button class="glass flat ibtn" @click="share"><Icon name="share" :size="19" /></button></template>
      </TopBar>

      <div class="cover glass">
        <img :src="img('works/' + w.cover)" :alt="w.title" />
        <span class="chip cyan tgc">{{ w.tag }}</span>
        <button class="run" @click="toast('正在启动沙盒运行…（Demo 暂不支持）')"><Icon name="play" :size="26" fill /></button>
      </div>

      <h1 class="h1 ttl">{{ w.title }}</h1>
      <div class="row gap12 muted st">
        <span class="row gap4"><Icon name="heart" :size="14" />{{ likes }}</span>
        <span class="row gap4"><Icon name="chat" :size="14" />{{ w.comments + mine }}</span>
        <span class="row gap4"><Icon name="eye" :size="14" />{{ w.likes * 6 }}</span>
      </div>

      <div class="glass pad row gap12 author">
        <img :src="img('avatars/' + w.avatar)" class="aav" />
        <div class="grow">
          <div style="font-weight:600">{{ w.author }}</div>
          <div class="muted">{{ w.age }} 岁 · Magikid 学员</div>
        </div>
        <button class="btn sm" :class="follow ? 'ghost' : 'primary'" @click="follow = !follow; toast(follow ? '已关注 ' + w.author : '已取消关注')">{{ follow ? '已关注' : '+ 关注' }}</button>
      </div>

      <div class="acts">
        <button class="act glass" :class="{ on: liked }" @click="toast(toggle('likedWorks', w.id) ? '已点赞' : '已取消点赞')"><Icon name="heart" :size="22" :fill="liked" /><span>点赞</span></button>
        <button class="act glass" :class="{ on2: collected }" @click="collected = !collected; toast(collected ? '已收藏' : '已取消收藏')"><Icon name="star" :size="22" :fill="collected" /><span>收藏</span></button>
        <button class="act glass" @click="share"><Icon name="share" :size="22" /><span>分享</span></button>
        <button class="act glass play" @click="toast('正在启动沙盒运行…（Demo 暂不支持）')"><Icon name="play" :size="22" fill /><span>试玩</span></button>
      </div>

      <div class="sec">
        <div class="sec-head"><div class="h2">作品介绍</div></div>
        <p class="sub" style="margin:0">{{ desc }}</p>
      </div>

      <div class="sec">
        <div class="sec-head"><div class="h2">用到的知识点</div></div>
        <div class="row gap8" style="flex-wrap:wrap"><span v-for="k in know" :key="k" class="chip violet">{{ k }}</span></div>
      </div>

      <div class="sec">
        <div class="sec-head"><div class="h2">想做同款？学这门课</div></div>
        <router-link :to="`/course/${course.id}`" class="glass row gap12 rc press">
          <img :src="img('courses/' + course.cover)" class="rci" />
          <div class="grow">
            <div class="clamp2" style="font-weight:600">{{ course.title }}</div>
            <div class="muted" style="margin-top:4px">{{ course.ageMin }}–{{ course.ageMax }} 岁 · {{ course.lessons }} 课时</div>
          </div>
          <Icon name="chevron" :size="18" />
        </router-link>
      </div>

      <div class="sec">
        <div class="sec-head"><div class="h2">评论 {{ comments.length }}</div></div>
        <div class="glass cmts">
          <div v-for="c in comments" :key="c.id" class="cm">
            <img :src="img('avatars/' + c.avatar)" class="cav" />
            <div class="grow">
              <div class="row between"><b class="cn">{{ c.name }}</b><span class="muted">{{ c.time }}</span></div>
              <div class="ct">{{ c.text }}</div>
              <button class="muted row gap4 cl" @click="c.likes++"><Icon name="thumb" :size="13" />{{ c.likes }}</button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="bar glass">
      <input v-model="text" placeholder="说点什么吧，鼓励一下小作者…" @keyup.enter="send" />
      <button class="send" @click="send"><Icon name="chevron" :size="20" :sw="2.4" /></button>
    </div>
  </div>
</template>

<style scoped>
.wd { position: absolute; inset: 0; }
.ibtn { width: 38px; height: 38px; border-radius: 50%; display: grid; place-items: center; }
.cover { position: relative; margin-top: 4px; overflow: hidden; aspect-ratio: 4/3; padding: 0; }
.cover img { width: 100%; height: 100%; object-fit: cover; }
.tgc { position: absolute; left: 12px; top: 12px; backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); }
.run { position: absolute; right: 14px; bottom: 14px; width: 54px; height: 54px; border-radius: 50%; display: grid; place-items: center; color: #04101e; background: linear-gradient(120deg, #5ee7ff, #8b7bff); box-shadow: 0 0 0 6px rgba(94,231,255,.18), 0 10px 30px rgba(94,231,255,.45); animation: glow-pulse 2s infinite; padding-left: 3px; }
.ttl { margin: 16px 0 6px; }
.st { margin-bottom: 14px; }
.author { }
.aav { width: 46px; height: 46px; border-radius: 50%; border: 2px solid rgba(255,255,255,.25); }
.acts { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin-top: 12px; }
.act { height: 64px; border-radius: 18px; display: flex; flex-direction: column; justify-content: center; align-items: center; gap: 4px; font-size: 12px; color: var(--text2); }
.act.on { color: #ff6b8b; }
.act.on2 { color: #ffc766; }
.act.play { color: #04101e; background: linear-gradient(120deg, #5ee7ff, #8b7bff); border: 0; font-weight: 600; }
.rc { padding: 10px; border-radius: 18px; }
.rci { width: 88px; height: 56px; object-fit: cover; border-radius: 12px; flex: none; }
.cmts { padding: 6px 14px; }
.cm { display: flex; gap: 10px; padding: 12px 0; }
.cm + .cm { border-top: 1px solid var(--stroke-soft); }
.cav { width: 34px; height: 34px; border-radius: 50%; flex: none; }
.cn { font-size: 13px; }
.ct { font-size: 13.5px; line-height: 1.5; margin: 3px 0 6px; color: var(--text); }
.cl { font-size: 12px; }
.bar { position: absolute; left: 14px; right: 14px; bottom: calc(14px + var(--safe-b)); z-index: 40; display: flex; align-items: center; gap: 8px; padding: 7px 7px 7px 18px; border-radius: 99px; background: linear-gradient(160deg, rgba(40,48,86,.7), rgba(14,18,38,.7)); }
.bar input { flex: 1; min-width: 0; background: none; border: 0; outline: 0; font-size: 14px; }
.bar input::placeholder { color: var(--text3); }
.send { width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; color: #04101e; background: linear-gradient(120deg, #5ee7ff, #8b7bff); box-shadow: 0 4px 16px rgba(94,231,255,.4); }
</style>
