<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import Icon from '../components/Icon.vue'
import Sheet from '../components/Sheet.vue'
import ProgressRing from '../components/ProgressRing.vue'
import { img, teacherMap } from '../data/index.js'
import { courseMap } from '../data/courses.js'
import { packages } from '../data/extra.js'
import { store, child, childData, toast } from '../store.js'

const router = useRouter()
const TODAY = '2026-12-02'
const WD = ['日', '一', '二', '三', '四', '五', '六']
const addDays = (s, n) => {
  const [y, m, d] = s.split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10)
}
const days = Array.from({ length: 7 }, (_, i) => {
  const date = addDays(TODAY, i)
  const t = new Date(date + 'T00:00:00Z')
  return { date, wd: i === 0 ? '今天' : '周' + WD[t.getUTCDay()], d: t.getUTCDate() }
})
const fmtDate = s => {
  const t = new Date(s + 'T00:00:00Z')
  return `${t.getUTCMonth() + 1}月${t.getUTCDate()}日 周${WD[t.getUTCDay()]}`
}

const tabs = ['课表', '我的课程', '作业', '项目']
const tab = ref(0)
const sel = ref(TODAY)

const schedule = computed(() => [...childData.value.schedule].sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)))
const list = computed(() => (sel.value === 'all' ? schedule.value : schedule.value.filter(s => s.date === sel.value)))
const hasLesson = date => schedule.value.some(s => s.date === date)
const isToday = it => it.date === TODAY

const leaves = ref([])
const leaveOpen = ref(false)
const leaveItem = ref(null)
const reason = ref('生病/身体不适')
const reasons = ['生病/身体不适', '家里有事', '学校活动冲突', '外出旅行', '其他']
function openLeave(it) { leaveItem.value = it; leaveOpen.value = true }
function confirmLeave() {
  leaves.value.push(leaveItem.value.id)
  leaveOpen.value = false
  toast('请假已提交，可在 30 天内补课')
}
function enter() { toast('教室链接已打开（演示）') }

const hw = computed(() => childData.value.homework.map(h => ({ ...h, done: h.status === 'done' || store.doneHomework.includes(h.id) })))
const hwPreview = computed(() => [...hw.value].sort((a, b) => Number(a.done) - Number(b.done) || a.due.localeCompare(b.due)).slice(0, 3))
const hwTodo = computed(() => hw.value.filter(h => !h.done).length)

const orders = computed(() => {
  const base = childData.value.orders.map(o => ({ ...o }))
  const extra = store.enrolled.map((e, i) => {
    const obj = typeof e === 'string' ? { course: e } : e
    if (obj.child && obj.child !== store.childId) return null
    const c = courseMap[obj.course]
    if (!c) return null
    const pkg = typeof obj.pkg === 'string' ? packages.find(p => p.id === obj.pkg) : obj.pkg
    const total = pkg?.lessons ?? c.lessons
    return { id: 'new' + i, course: c.id, total, left: total, price: Math.round((c.price * total) / c.lessons * (1 - (pkg?.off || 0))), status: '新报名', expire: addDays(TODAY, 240), isNew: true }
  }).filter(Boolean)
  return [...base, ...extra]
})
function goOn(o) {
  const next = schedule.value.find(s => s.course === o.course)
  router.push(next ? `/lesson/${next.id}` : `/course/${o.course}`)
}

const projects = computed(() => childData.value.projects)
const recent = computed(() => childData.value.recentLessons)
const stat = computed(() => [
  { k: '待上课程', v: schedule.value.length, c: 'var(--cyan)', icon: 'calendar' },
  { k: '待交作业', v: hwTodo.value, c: 'var(--amber)', icon: 'edit' },
  { k: '进行中项目', v: projects.value.filter(p => p.status === 'doing').length, c: 'var(--magenta)', icon: 'rocket' }
])
</script>

<template>
  <div class="page">
    <header class="lh">
      <div>
        <div class="h1">学习中心</div>
        <div class="sub">{{ child.name }} · {{ child.age }} 岁 · 今天 12月2日 周三</div>
      </div>
      <router-link to="/children" class="kid glass flat press">
        <img :src="img('avatars/' + child.avatar)" :alt="child.name" />
        <span>{{ child.name }}</span>
        <Icon name="swap" :size="14" />
      </router-link>
    </header>

    <div class="stats">
      <div v-for="s in stat" :key="s.k" class="st glass flat">
        <Icon :name="s.icon" :size="16" :style="{ color: s.c }" />
        <b :style="{ color: s.c }">{{ s.v }}</b>
        <span>{{ s.k }}</span>
      </div>
    </div>

    <div class="seg glass flat">
      <i class="ind" :style="{ transform: `translateX(${tab * 100}%)` }" />
      <button v-for="(t, i) in tabs" :key="t" :class="{ on: tab === i }" @click="tab = i">{{ t }}</button>
    </div>

    <!-- 课表 -->
    <template v-if="tab === 0">
      <div class="week">
        <button v-for="d in days" :key="d.date" class="day" :class="{ on: sel === d.date, today: d.date === TODAY }" @click="sel = d.date">
          <span class="wd">{{ d.wd }}</span>
          <b>{{ d.d }}</b>
          <i :class="{ dot: hasLesson(d.date) }" />
        </button>
      </div>
      <div class="row between all-row">
        <span class="muted">{{ sel === 'all' ? '全部待上课程' : fmtDate(sel) }}</span>
        <button class="chip cyan" @click="sel = sel === 'all' ? TODAY : 'all'">{{ sel === 'all' ? '按日查看' : '查看全部' }}</button>
      </div>

      <div v-if="list.length" class="timeline">
        <div v-for="it in list" :key="it.id" class="tl" :class="{ today: isToday(it) }">
          <div class="tl-time">
            <b>{{ it.time.split('-')[0] }}</b>
            <span>{{ it.time.split('-')[1] }}</span>
          </div>
          <div class="tl-node"><i /></div>
          <div class="tl-card glass" :class="{ glow: isToday(it) }">
            <router-link :to="`/lesson/${it.id}`" class="tl-main">
              <img :src="img('courses/' + courseMap[it.course].cover)" class="thumb" alt="" />
              <div class="grow">
                <div class="ttl clamp2">{{ it.title }}</div>
                <div class="muted ellipsis">{{ courseMap[it.course].title }} · 第 {{ it.no }} 课</div>
              </div>
            </router-link>
            <div class="tags">
              <span class="chip" :class="it.mode === '线上' ? 'violet' : 'cyan'">{{ it.mode }}</span>
              <span class="chip"><Icon name="pin" :size="11" />{{ it.room }}</span>
              <span class="chip"><Icon name="user" :size="11" />{{ teacherMap[it.teacher]?.name }}</span>
              <span v-if="sel === 'all'" class="chip amber">{{ fmtDate(it.date) }}</span>
              <span v-if="it.homework" class="chip coral">含作业</span>
            </div>
            <div class="acts">
              <template v-if="leaves.includes(it.id)">
                <span class="chip lime"><Icon name="check" :size="11" />已请假</span>
              </template>
              <template v-else>
                <button v-if="isToday(it)" class="btn primary sm" @click="enter"><Icon name="video" :size="15" />进入教室</button>
                <button class="btn ghost sm" @click="openLeave(it)">请假</button>
              </template>
              <router-link :to="`/lesson/${it.id}`" class="more">详情<Icon name="chevron" :size="13" /></router-link>
            </div>
          </div>
        </div>
      </div>
      <div v-else class="empty glass flat">
        <img :src="img('misc/empty')" alt="" />
        <p>{{ schedule.length ? '这天没有课，好好休息一下～' : child.name + ' 还没有排课，先去选一门课吧' }}</p>
        <router-link :to="schedule.length ? '#' : '/recommend'" class="btn ghost sm" @click="schedule.length && (sel = 'all')">{{ schedule.length ? '查看全部课程安排' : '获取推荐课程' }}</router-link>
      </div>

      <div class="sec">
        <div class="sec-head"><div class="h2">已上课程</div><span class="muted">{{ recent.length }} 节</span></div>
        <div v-if="recent.length" class="col">
          <router-link v-for="l in recent" :key="l.id" :to="`/lesson/${l.id}`" class="rl glass flat press">
            <img :src="img('courses/' + courseMap[l.course].cover)" class="thumb" alt="" />
            <div class="grow">
              <div class="ttl ellipsis">{{ l.title }}</div>
              <div class="muted ellipsis">第 {{ l.no }}/{{ l.total }} 课 · {{ l.date.slice(5) }} · {{ teacherMap[l.teacher]?.name }}</div>
              <div class="stars"><Icon v-for="n in 5" :key="n" name="star" :size="12" :fill="n <= l.stars" :style="{ color: n <= l.stars ? '#ffc766' : 'rgba(255,255,255,.25)' }" /></div>
            </div>
            <Icon name="chevron" :size="16" class="muted" />
          </router-link>
        </div>
        <div v-else class="muted center">还没有上过课，期待第一节课！</div>
      </div>
    </template>

    <!-- 我的课程 -->
    <template v-else-if="tab === 1">
      <div v-if="orders.length" class="col top">
        <div v-for="o in orders" :key="o.id" class="oc glass" :style="{ '--ac': courseMap[o.course].color }">
          <div class="oc-top">
            <img :src="img('courses/' + courseMap[o.course].cover)" class="oc-cover" alt="" />
            <div class="grow">
              <div class="ttl clamp2">{{ courseMap[o.course].title }}</div>
              <div class="tags">
                <span class="chip" :class="o.isNew ? 'lime' : 'cyan'">{{ o.status }}</span>
                <span class="chip">剩余 {{ o.left }} 课时</span>
              </div>
              <div class="muted">有效期至 {{ o.expire }}</div>
            </div>
            <ProgressRing :value="Math.round(((o.total - o.left) / o.total) * 100)" :size="58" :color="courseMap[o.course].color" />
          </div>
          <div class="acts">
            <button class="btn primary sm" @click="goOn(o)"><Icon name="play" :size="14" fill />继续学习</button>
            <router-link :to="`/course/${o.course}`" class="btn ghost sm">续费</router-link>
          </div>
        </div>
      </div>
      <div v-else class="empty glass flat">
        <img :src="img('misc/empty')" alt="" />
        <p>{{ child.name }} 还没有报名课程</p>
        <router-link to="/recommend" class="btn primary sm">看看推荐课程</router-link>
      </div>
    </template>

    <!-- 作业 -->
    <template v-else-if="tab === 2">
      <div v-if="hw.length" class="col top">
        <router-link v-for="h in hwPreview" :key="h.id" to="/homework" class="hw glass flat press">
          <span class="hw-ic" :class="h.done ? 'ok' : ''"><Icon :name="h.done ? 'check' : 'edit'" :size="18" /></span>
          <div class="grow">
            <div class="ttl ellipsis">{{ h.title }}</div>
            <div class="muted ellipsis">{{ courseMap[h.course].title }} · 截止 {{ h.due.slice(5) }}</div>
          </div>
          <span class="chip" :class="h.done ? 'lime' : 'amber'">{{ h.done ? '已完成' : '待完成' }}</span>
        </router-link>
        <router-link to="/homework" class="btn ghost block">查看全部作业（{{ hwTodo }} 项待完成）</router-link>
      </div>
      <div v-else class="empty glass flat">
        <img :src="img('misc/empty')" alt="" />
        <p>暂时没有作业，好好玩耍吧</p>
      </div>
    </template>

    <!-- 项目 -->
    <template v-else>
      <div v-if="projects.length" class="pgrid top">
        <router-link v-for="p in projects" :key="p.id" :to="`/project/${p.id}`" class="pj glass press">
          <div class="pj-cover">
            <img :src="img('projects/' + p.cover)" alt="" loading="lazy" />
            <span class="chip" :class="p.status === 'done' ? 'lime' : 'cyan'">{{ p.status === 'done' ? '已完成' : '进行中' }}</span>
          </div>
          <div class="pj-info">
            <div class="ttl ellipsis">{{ p.title }}</div>
            <div class="bar"><i :style="{ width: p.progress + '%' }" /></div>
            <div class="row between muted"><span>{{ p.progress }}%</span><span>{{ p.tools[0] }}</span></div>
          </div>
        </router-link>
      </div>
      <div v-else class="empty glass flat">
        <img :src="img('misc/empty')" alt="" />
        <p>{{ child.name }} 还没有项目，上课后就会出现啦</p>
      </div>
    </template>

    <Sheet v-model="leaveOpen" title="申请请假">
      <div v-if="leaveItem" class="lv">
        <div class="glass flat pad">
          <div class="ttl">{{ leaveItem.title }}</div>
          <div class="muted">{{ fmtDate(leaveItem.date) }} {{ leaveItem.time }}</div>
        </div>
        <div class="muted lbl">请假原因</div>
        <div class="tags">
          <button v-for="r in reasons" :key="r" class="chip rs" :class="{ cyan: reason === r }" @click="reason = r">{{ r }}</button>
        </div>
        <p class="sub">请提前 4 小时提交，请假后可在 30 天内选择同级别班级补课，或观看录播。</p>
        <button class="btn primary block" @click="confirmLeave">确认请假</button>
      </div>
    </Sheet>
  </div>
</template>

<style scoped>
.lh { display: flex; justify-content: space-between; align-items: center; padding-top: 22px; }
.kid { display: flex; align-items: center; gap: 6px; padding: 4px 10px 4px 4px; border-radius: 99px; font-size: 13px; }
.kid img { width: 28px; height: 28px; border-radius: 50%; object-fit: cover; }
.stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-top: 16px; }
.st { display: flex; flex-direction: column; align-items: center; gap: 2px; padding: 12px 6px; border-radius: 18px; }
.st b { font-size: 24px; line-height: 1.1; }
.st span { font-size: 11px; color: var(--text2); }

.seg { position: relative; display: grid; grid-template-columns: repeat(4, 1fr); margin-top: 18px; padding: 4px; border-radius: 99px; }
.seg .ind { position: absolute; left: 4px; top: 4px; bottom: 4px; width: calc((100% - 8px) / 4); border-radius: 99px; background: linear-gradient(120deg, rgba(94,231,255,.28), rgba(139,123,255,.28)); box-shadow: 0 0 16px rgba(94,231,255,.3), inset 0 1px 0 rgba(255,255,255,.35); transition: transform .35s cubic-bezier(.2,.9,.3,1.1); }
.seg button { position: relative; z-index: 1; height: 34px; font-size: 13.5px; color: var(--text2); transition: color .2s; }
.seg button.on { color: #fff; font-weight: 600; }

.week { display: grid; grid-template-columns: repeat(7, 1fr); gap: 6px; margin-top: 16px; }
.day { display: flex; flex-direction: column; align-items: center; gap: 3px; padding: 8px 0 6px; border-radius: 16px; border: 1px solid transparent; background: rgba(255,255,255,.04); transition: all .25s; }
.day .wd { font-size: 10px; color: var(--text3); }
.day b { font-size: 16px; }
.day i { width: 5px; height: 5px; border-radius: 50%; }
.day i.dot { background: var(--cyan); box-shadow: 0 0 8px var(--cyan); }
.day.today .wd { color: var(--cyan); }
.day.on { background: linear-gradient(170deg, rgba(94,231,255,.25), rgba(139,123,255,.18)); border-color: rgba(94,231,255,.5); box-shadow: 0 0 18px rgba(94,231,255,.25), inset 0 1px 0 rgba(255,255,255,.3); }
.all-row { margin: 14px 2px 10px; }
.all-row .chip { cursor: pointer; }

.timeline { position: relative; display: flex; flex-direction: column; gap: 14px; }
.tl { display: grid; grid-template-columns: 44px 14px 1fr; gap: 8px; align-items: start; }
.tl-time { text-align: right; padding-top: 14px; line-height: 1.3; }
.tl-time b { display: block; font-size: 14px; }
.tl-time span { font-size: 11px; color: var(--text3); }
.tl-node { position: relative; align-self: stretch; display: flex; justify-content: center; }
.tl-node::before { content: ''; position: absolute; top: 20px; bottom: -22px; width: 1px; background: linear-gradient(rgba(94,231,255,.5), rgba(94,231,255,.05)); }
.tl:last-child .tl-node::before { display: none; }
.tl-node i { position: relative; margin-top: 18px; width: 10px; height: 10px; border-radius: 50%; background: #0b1022; border: 2px solid var(--violet); }
.tl.today .tl-node i { border-color: var(--cyan); background: var(--cyan); box-shadow: 0 0 12px var(--cyan); animation: glow-pulse 2s infinite; }
.tl-card { padding: 12px; border-radius: 20px; }
.tl-card.glow { border-color: rgba(94,231,255,.7); box-shadow: 0 0 0 1px rgba(94,231,255,.35), 0 0 30px rgba(94,231,255,.3), inset 0 1px 0 rgba(255,255,255,.35); background: linear-gradient(160deg, rgba(94,231,255,.2), rgba(139,123,255,.08)); }
.tl-main { display: flex; gap: 10px; align-items: center; }
.thumb { width: 64px; height: 44px; border-radius: 10px; object-fit: cover; flex: none; border: 1px solid var(--stroke-soft); }
.ttl { font-size: 14.5px; font-weight: 600; line-height: 1.35; }
.tags { display: flex; flex-wrap: wrap; gap: 6px; margin: 9px 0 2px; }
.acts { display: flex; align-items: center; gap: 8px; margin-top: 10px; }
.acts .more { margin-left: auto; display: inline-flex; align-items: center; color: var(--cyan); font-size: 12px; }

.col { display: flex; flex-direction: column; gap: 10px; }
.top { margin-top: 16px; }
.rl { display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 18px; }
.stars { display: flex; gap: 2px; margin-top: 4px; }
.center { text-align: center; padding: 10px; }

.oc { padding: 14px; border-radius: 22px; }
.oc::before { content: ''; position: absolute; left: 14px; right: 14px; top: 0; height: 2px; border-radius: 2px; background: linear-gradient(90deg, transparent, var(--ac), transparent); opacity: .8; }
.oc-top { display: flex; gap: 12px; align-items: center; }
.oc-cover { width: 84px; height: 62px; border-radius: 12px; object-fit: cover; flex: none; }
.oc .tags { margin: 6px 0 4px; }

.hw { display: flex; align-items: center; gap: 12px; padding: 12px; border-radius: 18px; }
.hw-ic { width: 38px; height: 38px; border-radius: 12px; display: grid; place-items: center; flex: none; color: var(--amber); background: rgba(255,199,102,.12); border: 1px solid rgba(255,199,102,.3); }
.hw-ic.ok { color: var(--lime); background: rgba(125,255,178,.1); border-color: rgba(125,255,178,.3); }

.pgrid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.pj { display: block; overflow: hidden; border-radius: 20px; }
.pj-cover { position: relative; aspect-ratio: 16/10; }
.pj-cover img { width: 100%; height: 100%; object-fit: cover; }
.pj-cover .chip { position: absolute; left: 8px; top: 8px; backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); }
.pj-info { padding: 10px 12px 12px; display: flex; flex-direction: column; gap: 8px; }
.pj-info .ttl { font-size: 14px; }

.empty { margin-top: 16px; padding: 22px 16px 20px; text-align: center; display: flex; flex-direction: column; align-items: center; gap: 12px; border-radius: 24px; }
.empty img { width: 70%; max-width: 240px; opacity: .95; }
.empty p { margin: 0; color: var(--text2); font-size: 13.5px; }

.lv { display: flex; flex-direction: column; gap: 12px; }
.lv .lbl { margin-top: 2px; }
.rs { cursor: pointer; padding: 6px 12px; font-size: 12.5px; }
</style>
