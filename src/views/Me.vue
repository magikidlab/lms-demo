<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import Icon from '../components/Icon.vue'
import Sheet from '../components/Sheet.vue'
import ProgressRing from '../components/ProgressRing.vue'
import RadarChart from '../components/RadarChart.vue'
import { store, child as childRef, childData as dataRef, allChildren as childrenRef, stars as starsRef, toast, resetDemo } from '../store.js'
import { img, notices, teacherMap } from '../data/index.js'
import { courseMap, stageOfAge } from '../data/courses.js'

const router = useRouter()
const go = p => router.push(p)

const kid = computed(() => childRef.value)
const data = computed(() => dataRef.value)
const kids = computed(() => childrenRef.value)
const starCount = computed(() => starsRef.value)
const stage = computed(() => stageOfAge(kid.value.age))
const pct = computed(() => Math.min(100, Math.round((kid.value.exp / kid.value.expNext) * 100)))

const topAwards = computed(() => data.value.awards.slice(0, 5))
const skills = computed(() => data.value.mastery.skills)
const hasMastery = computed(() => skills.value.length > 0)
const topSkills = computed(() => [...skills.value].sort((a, b) => b.value - a.value).slice(0, 3))
const focusSkills = computed(() => skills.value.filter(s => s.focus || s.value < 50))
const lessons = computed(() => data.value.recentLessons.slice(0, 3))
const doing = computed(() => data.value.projects.filter(p => p.status === 'doing'))
const unread = computed(() => notices.filter(n => n.unread && !store.readNotices.includes(n.id)).length)
const todoCount = computed(() => data.value.homework.filter(h => h.status === 'todo' && !store.doneHomework.includes(h.id)).length)

const showSwitch = ref(false)
const showReset = ref(false)

const stats = computed(() => [
  { v: kid.value.totalHours, l: '累计课时', c: '#5ee7ff' },
  { v: kid.value.totalLessons, l: '已上课', c: '#8b7bff' },
  { v: data.value.projects.length, l: '作品', c: '#ff6bd6' },
  { v: data.value.awards.length, l: '勋章', c: '#ffc766' }
])

const menus = computed(() => [
  [
    { icon: 'wallet', label: '我的订单与课时', to: '/orders', c: '#5ee7ff', right: `${data.value.orders.length} 个课时包` },
    { icon: 'edit', label: '我的作业', to: '/homework', c: '#8b7bff', right: todoCount.value ? `${todoCount.value} 项待完成` : '' },
    { icon: 'heart', label: '我的收藏', to: '/favorites', c: '#ff6bd6', right: store.favs.length ? `${store.favs.length} 门` : '' },
    { icon: 'baby', label: '孩子管理', to: '/children', c: '#7dffb2', right: `${kids.value.length} 位` }
  ],
  [
    { icon: 'flag', label: '赛事活动', to: '/events', c: '#ffc766' },
    { icon: 'gift', label: '星星商城', to: '/mall', c: '#ff7a8a', right: `${starCount.value} 星` },
    { icon: 'bell', label: '消息通知', to: '/notices', c: '#5ee7ff', badge: unread.value }
  ],
  [
    { icon: 'help', label: '帮助与客服', to: '/help', c: '#8b7bff' },
    { icon: 'swap', label: '重置演示数据', act: () => (showReset.value = true), c: '#ff7a8a' }
  ]
])

const nextStep = p => p.steps.find(s => !s.done)?.t

function pick(c) {
  store.childId = c.id
  showSwitch.value = false
  toast(`已切换到 ${c.name}`)
}
function addKid() {
  showSwitch.value = false
  go('/children')
}
</script>

<template>
  <div class="page">
    <div class="head row between">
      <div class="h2">个人中心</div>
      <div class="row gap8">
        <button class="hb glass flat" @click="go('/notices')">
          <Icon name="bell" :size="19" /><i v-if="unread" class="dot" />
        </button>
        <button class="hb glass flat" @click="go('/help')"><Icon name="settings" :size="19" /></button>
      </div>
    </div>

    <!-- hero -->
    <section class="hero glass">
      <img class="hero-glow" :src="img('misc/hero-glow')" alt="" />
      <div class="row gap12 hero-top">
        <div class="av-wrap"><img :src="img('avatars/' + kid.avatar)" :alt="kid.name" /></div>
        <div class="grow">
          <div class="row gap8">
            <div class="h1 nm ellipsis">{{ kid.name }}</div>
            <span class="lv">LV.{{ kid.level }}</span>
          </div>
          <div class="sub ellipsis">{{ kid.nickname }} · {{ kid.age }} 岁<template v-if="kid.grade"> · {{ kid.grade }}</template></div>
          <div class="row gap4" style="margin-top:6px"><span class="chip" :style="{ color: stage.color, borderColor: stage.color + '55', background: stage.color + '18' }">{{ stage.name }} {{ stage.en }}</span></div>
        </div>
        <button class="sw glass flat" @click="showSwitch = true"><Icon name="swap" :size="14" />切换</button>
      </div>

      <div class="exp">
        <div class="row between"><span class="muted">经验值 EXP</span><span class="muted mono">{{ kid.exp }} / {{ kid.expNext }}</span></div>
        <div class="bar" style="margin-top:6px;height:8px"><i :style="{ width: pct + '%' }" /></div>
        <div class="muted" style="margin-top:6px">距离 LV.{{ kid.level + 1 }} 还差 {{ kid.expNext - kid.exp }} 点</div>
      </div>

      <div class="chips2">
        <button class="mini glass flat" @click="go('/mall')">
          <span class="mi" style="color:#ffc766"><Icon name="star" :size="18" fill /></span>
          <span><b class="mono">{{ starCount }}</b><small>星星 · 去兑换</small></span>
        </button>
        <button class="mini glass flat" @click="go('/checkin')">
          <span class="mi" style="color:#ff7a8a"><Icon name="flame" :size="18" /></span>
          <span><b class="mono">{{ kid.streak }}</b><small>连续学习 · 去打卡</small></span>
        </button>
      </div>
    </section>

    <!-- stats -->
    <section class="stats glass">
      <div v-for="s in stats" :key="s.l" class="st">
        <b class="mono" :style="{ color: s.c, textShadow: `0 0 14px ${s.c}88` }">{{ s.v }}</b>
        <span>{{ s.l }}</span>
      </div>
    </section>

    <!-- awards -->
    <section class="sec">
      <div class="sec-head"><div class="h2">获奖荣誉</div><router-link to="/awards" class="more">全部 →</router-link></div>
      <div v-if="topAwards.length" class="hscroll">
        <router-link v-for="a in topAwards" :key="a.id" to="/awards" class="aw glass press">
          <div class="aw-img" :style="{ '--g': a.color }"><img :src="img('awards/' + a.icon)" :alt="a.title" /></div>
          <div class="aw-t clamp2">{{ a.title }}</div>
          <div class="muted">{{ a.date }}</div>
        </router-link>
      </div>
      <div v-else class="empty glass">
        <img :src="img('misc/empty')" alt="" />
        <div class="sub">还没有获奖记录，参加比赛和活动来赢取第一枚勋章吧</div>
        <button class="btn primary sm" @click="go('/events')">看看赛事活动</button>
      </div>
    </section>

    <!-- mastery -->
    <section class="sec">
      <div class="sec-head"><div class="h2">知识点掌握度</div><router-link to="/mastery" class="more">详情 →</router-link></div>
      <div v-if="hasMastery" class="glass pad">
        <RadarChart :data="data.mastery.radar" :size="260" />
        <div class="sk-list">
          <div v-for="s in topSkills" :key="s.name" class="sk">
            <div class="row between"><span class="sk-n ellipsis">{{ s.name }}</span><b class="mono" :style="{ color: s.color }">{{ s.value }}%</b></div>
            <div class="bar"><i :style="{ width: s.value + '%', background: s.color, boxShadow: `0 0 10px ${s.color}` }" /></div>
          </div>
        </div>
        <div v-if="focusSkills.length" class="focus">
          <span class="muted">待加强</span>
          <span v-for="s in focusSkills" :key="s.name" class="chip coral">{{ s.name }}</span>
        </div>
      </div>
      <div v-else class="empty glass">
        <img :src="img('misc/empty')" alt="" />
        <div class="sub">上完第一节课后，这里会生成 {{ kid.name }} 的能力雷达图</div>
        <button class="btn primary sm" @click="go('/recommend')">获取课程推荐</button>
      </div>
    </section>

    <!-- recent lessons -->
    <section class="sec">
      <div class="sec-head"><div class="h2">最近上的课程</div><router-link to="/learn" class="more">全部 →</router-link></div>
      <div v-if="lessons.length" class="col">
        <router-link v-for="l in lessons" :key="l.id" :to="`/lesson/${l.id}`" class="ls glass press">
          <img class="ls-img" :src="img('courses/' + courseMap[l.course].cover)" alt="" />
          <div class="grow">
            <div class="ls-t ellipsis">{{ l.title }}</div>
            <div class="muted ellipsis">{{ courseMap[l.course].title }} · 第 {{ l.no }}/{{ l.total }} 课</div>
            <div class="row between" style="margin-top:5px">
              <span class="row"><Icon v-for="i in 5" :key="i" name="star" :size="12" fill :style="{ color: i <= l.stars ? '#ffc766' : 'rgba(255,255,255,.18)' }" /></span>
              <span class="muted">{{ l.date.slice(5) }} · {{ teacherMap[l.teacher].name }}</span>
            </div>
          </div>
        </router-link>
      </div>
      <div v-else class="empty glass">
        <img :src="img('misc/empty')" alt="" />
        <div class="sub">还没有上过课，先预约一节免费试听吧</div>
        <button class="btn primary sm" @click="go('/courses')">浏览课程</button>
      </div>
    </section>

    <!-- projects -->
    <section class="sec">
      <div class="sec-head"><div class="h2">正在做的项目</div><span class="muted">{{ doing.length }} 个进行中</span></div>
      <div v-if="doing.length" class="hscroll">
        <router-link v-for="p in doing" :key="p.id" :to="`/project/${p.id}`" class="pj glass press">
          <div class="pj-cv"><img :src="img('projects/' + p.cover)" alt="" /><span class="chip cyan pj-tag">{{ p.tools[0] }}</span></div>
          <div class="pj-body row gap12">
            <div class="grow">
              <div class="pj-t ellipsis">{{ p.title }}</div>
              <div class="muted ellipsis">下一步：{{ nextStep(p) || '提交作品' }}</div>
              <div class="muted" style="margin-top:2px">更新于 {{ p.updated }}</div>
            </div>
            <ProgressRing :value="p.progress" :size="46" :stroke="5" color="#7dffb2" />
          </div>
        </router-link>
      </div>
      <div v-else class="empty glass">
        <img :src="img('misc/empty')" alt="" />
        <div class="sub">暂时没有进行中的项目，课堂上会和老师一起开启</div>
      </div>
    </section>

    <!-- report -->
    <section class="sec">
      <router-link to="/report" class="rep glass press">
        <div class="rep-ic"><Icon name="chart" :size="26" /></div>
        <div class="grow">
          <div class="h2" style="font-size:16px">本月学习报告</div>
          <div class="sub">学习时长、出勤、能力成长一页看懂</div>
        </div>
        <Icon name="chevron" :size="18" />
      </router-link>
    </section>

    <!-- menus -->
    <section v-for="(g, gi) in menus" :key="gi" class="menu glass">
      <component :is="m.to ? 'router-link' : 'button'" v-for="m in g" :key="m.label" :to="m.to" class="mrow" @click="m.act && m.act()">
        <span class="mi2" :style="{ color: m.c, background: m.c + '1c' }"><Icon :name="m.icon" :size="19" /></span>
        <span class="grow ml">{{ m.label }}</span>
        <span v-if="m.right" class="muted">{{ m.right }}</span>
        <span v-if="m.badge" class="badge">{{ m.badge }}</span>
        <Icon name="chevron" :size="16" style="opacity:.4" />
      </component>
    </section>

    <div class="muted ver">Magikid LMS · Demo v0.1 · 数据均为演示</div>

    <Sheet v-model="showSwitch" title="切换孩子">
      <div class="col">
        <button v-for="c in kids" :key="c.id" class="kid-row glass flat" :class="{ on: c.id === kid.id }" @click="pick(c)">
          <img :src="img('avatars/' + c.avatar)" alt="" />
          <div class="grow" style="text-align:left"><b>{{ c.name }}</b><div class="muted">{{ c.age }} 岁 · {{ stageOfAge(c.age).name }}</div></div>
          <Icon v-if="c.id === kid.id" name="check" :size="20" style="color:var(--cyan)" />
        </button>
        <button class="btn ghost block" @click="addKid"><Icon name="plus" :size="18" />添加孩子</button>
      </div>
    </Sheet>

    <Sheet v-model="showReset" title="重置演示数据">
      <p class="sub" style="text-align:center;margin:0 0 18px">将清除收藏、打卡、报名等所有本地操作记录，并回到欢迎页。确定要重置吗？</p>
      <div class="row gap12">
        <button class="btn ghost grow" @click="showReset = false">取消</button>
        <button class="btn primary grow" @click="resetDemo()">确认重置</button>
      </div>
    </Sheet>
  </div>
</template>

<style scoped>
.page { padding-top: 14px; }
.col { display: flex; flex-direction: column; gap: 10px; }
.head { margin-bottom: 14px; }
.hb { position: relative; width: 38px; height: 38px; border-radius: 50%; display: grid; place-items: center; }
.dot { position: absolute; top: 8px; right: 9px; width: 8px; height: 8px; border-radius: 50%; background: var(--coral); box-shadow: 0 0 8px var(--coral); }

.hero { padding: 18px 16px 16px; overflow: hidden; border-radius: 28px; background: linear-gradient(150deg, rgba(139,123,255,.28), rgba(94,231,255,.1) 55%, rgba(255,255,255,.04)); }
.hero-glow { position: absolute; right: -140px; top: -170px; width: 420px; opacity: .55; pointer-events: none; }
.hero-top { position: relative; }
.av-wrap { flex: none; width: 80px; height: 80px; padding: 3px; border-radius: 50%; background: conic-gradient(from 0deg, #5ee7ff, #8b7bff, #ff6bd6, #5ee7ff); box-shadow: 0 0 26px rgba(139,123,255,.6), 0 0 60px rgba(94,231,255,.25); animation: ring 8s linear infinite; }
.av-wrap img { width: 100%; height: 100%; border-radius: 50%; object-fit: cover; border: 3px solid #0b1022; animation: ring 8s linear infinite reverse; }
@keyframes ring { to { transform: rotate(360deg); } }
.nm { font-size: 24px; }
.lv { flex: none; font-size: 11px; font-weight: 800; padding: 2px 9px; border-radius: 99px; color: #04101e; background: linear-gradient(120deg, #ffc766, #ff9a6b); box-shadow: 0 0 12px rgba(255,199,102,.5); }
.sw { flex: none; align-self: flex-start; display: flex; align-items: center; gap: 4px; padding: 6px 11px; border-radius: 99px; font-size: 12px; }
.exp { position: relative; margin-top: 18px; }
.chips2 { position: relative; display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 16px; }
.mini { display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 16px; text-align: left; }
.mini .mi { width: 34px; height: 34px; border-radius: 50%; display: grid; place-items: center; background: rgba(255,255,255,.08); flex: none; }
.mini b { display: block; font-size: 18px; line-height: 1.1; }
.mini small { font-size: 11px; color: var(--text2); }

.stats { display: grid; grid-template-columns: repeat(4, 1fr); margin-top: 12px; padding: 14px 4px; }
.st { text-align: center; position: relative; }
.st + .st::before { content: ''; position: absolute; left: 0; top: 18%; bottom: 18%; width: 1px; background: var(--stroke-soft); }
.st b { display: block; font-size: 22px; }
.st span { font-size: 11.5px; color: var(--text2); }

.aw { width: 128px; padding: 12px 10px; text-align: center; border-radius: 20px; }
.aw-img { width: 78px; height: 78px; margin: 0 auto 8px; display: grid; place-items: center; border-radius: 50%; background: radial-gradient(circle, color-mix(in srgb, var(--g) 35%, transparent), transparent 70%); }
.aw-img img { width: 66px; height: 66px; filter: drop-shadow(0 0 10px var(--g)); }
.aw-t { font-size: 12px; line-height: 1.35; min-height: 32px; margin-bottom: 4px; }

.sk-list { display: flex; flex-direction: column; gap: 11px; margin-top: 14px; }
.sk-n { font-size: 13px; color: var(--text2); }
.sk .bar { margin-top: 5px; }
.focus { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-top: 14px; padding-top: 12px; border-top: 1px solid var(--stroke-soft); }

.ls { display: flex; gap: 12px; padding: 10px; border-radius: 18px; align-items: center; }
.ls-img { width: 76px; height: 60px; border-radius: 12px; object-fit: cover; flex: none; }
.ls-t { font-size: 14px; font-weight: 600; }

.pj { width: 268px; border-radius: 22px; overflow: hidden; }
.pj-cv { position: relative; aspect-ratio: 16/9; }
.pj-cv img { width: 100%; height: 100%; object-fit: cover; }
.pj-tag { position: absolute; left: 10px; top: 10px; backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); }
.pj-body { padding: 12px 14px 14px; }
.pj-t { font-size: 15px; font-weight: 650; margin-bottom: 2px; }

.rep { display: flex; align-items: center; gap: 14px; padding: 16px; border-radius: 22px; background: linear-gradient(120deg, rgba(94,231,255,.16), rgba(255,107,214,.1)); }
.rep-ic { width: 48px; height: 48px; border-radius: 16px; display: grid; place-items: center; color: #04101e; background: var(--grad-main); box-shadow: 0 6px 20px rgba(94,231,255,.4); flex: none; }

.menu { margin-top: 14px; padding: 4px 0; overflow: hidden; }
.mrow { display: flex; align-items: center; gap: 10px; width: 100%; padding: 13px 16px; font-size: 14.5px; text-align: left; position: relative; }
.mrow + .mrow::before { content: ''; position: absolute; left: 62px; right: 0; top: 0; height: 1px; background: var(--stroke-soft); }
.mrow:active { background: rgba(255,255,255,.06); }
.mi2 { width: 34px; height: 34px; border-radius: 11px; display: grid; place-items: center; flex: none; }
.ml { margin-left: 2px; }
.badge { min-width: 18px; height: 18px; padding: 0 5px; border-radius: 9px; background: var(--coral); font-size: 11px; display: grid; place-items: center; font-weight: 700; }

.empty { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 18px 16px 20px; text-align: center; }
.empty img { width: 150px; opacity: .9; }

.kid-row { display: flex; align-items: center; gap: 12px; padding: 10px 14px; border-radius: 18px; width: 100%; }
.kid-row img { width: 48px; height: 48px; border-radius: 50%; object-fit: cover; }
.kid-row.on { border-color: rgba(94,231,255,.6); box-shadow: 0 0 20px rgba(94,231,255,.2), inset 0 1px 0 rgba(255,255,255,.28); }
.ver { text-align: center; margin: 22px 0 6px; }
</style>
