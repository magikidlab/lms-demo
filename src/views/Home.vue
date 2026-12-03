<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import Icon from '../components/Icon.vue'
import CourseCard from '../components/CourseCard.vue'
import Sheet from '../components/Sheet.vue'
import { img, banners, teachers, works, reviews, notices } from '../data/index.js'
import { courses, stages, courseMap, stageOfAge, fitCourses } from '../data/courses.js'
import { teacherMap } from '../data/index.js'
import { store, child, childData, allChildren, stars } from '../store.js'

const router = useRouter()
const hour = new Date().getHours()
const hello = hour < 6 ? '夜深了' : hour < 12 ? '早上好' : hour < 18 ? '下午好' : '晚上好'
const unread = computed(() => notices.filter(n => n.unread && !store.readNotices.includes(n.id)).length)

const showSwitch = ref(false)
const pick = c => { store.childId = c.id; showSwitch.value = false; curStage.value = stageOfAge(c.age).id }

/* banner carousel */
const bn = ref(null)
const bi = ref(0)
let timer
const goBanner = i => {
  bi.value = (i + banners.length) % banners.length
  const el = bn.value
  if (el) el.scrollTo({ left: el.clientWidth * bi.value, behavior: 'smooth' })
}
const onScroll = () => { const el = bn.value; if (el) bi.value = Math.round(el.scrollLeft / el.clientWidth) }
const stopTimer = () => clearInterval(timer)
const startTimer = () => { clearInterval(timer); timer = setInterval(() => goBanner(bi.value + 1), 4500) }
onMounted(startTimer)
onBeforeUnmount(() => clearInterval(timer))

/* quick entries */
const trialId = computed(() => (fitCourses(child.value.age)[0] || courses[0]).id)
const quick = computed(() => [
  { t: '为我推荐', i: 'sparkle', to: '/recommend', c: '#5ee7ff' },
  { t: '成长路径', i: 'map', to: '/path', c: '#8b7bff' },
  { t: '试听预约', i: 'calendar', to: `/trial/${trialId.value}`, c: '#7dffb2' },
  { t: '赛事活动', i: 'trophy', to: '/events', c: '#ffc766' },
  { t: '星星商城', i: 'gift', to: '/mall', c: '#ff6bd6' },
  { t: '每日打卡', i: 'flame', to: '/checkin', c: '#ff7a8a' },
  { t: '优秀作品', i: 'video', to: '/community', c: '#5ee7ff' },
  { t: '校区&帮助', i: 'help', to: '/help', c: '#b5abff' }
])

/* next lesson */
const nextLesson = computed(() => childData.value.schedule[0])
const nl = computed(() => {
  const s = nextLesson.value
  if (!s) return null
  const days = Math.round((new Date(s.date) - new Date('2026-12-02')) / 86400000)
  return { ...s, c: courseMap[s.course], tc: teacherMap[s.teacher], when: days === 0 ? '今天' : days === 1 ? '明天' : `${days} 天后`, days }
})

/* stage tabs */
const curStage = ref(stageOfAge(child.value.age).id)
const stageCourses = computed(() => courses.filter(c => c.stage === curStage.value))

const top3 = [...courses].sort((a, b) => b.students - a.students).slice(0, 3)
const rankColor = ['#ffc766', '#cfd8ff', '#ff9a6b']
const colA = computed(() => works.slice(0, 4).filter((_, i) => i % 2 === 0))
const colB = computed(() => works.slice(0, 4).filter((_, i) => i % 2 === 1))
const heights = { w01: 150, w02: 120, w03: 120, w04: 150 }
</script>

<template>
  <div class="page">
    <header class="hd">
      <button class="who glass flat" @click="showSwitch = true">
        <img :src="img('avatars/' + child.avatar)" alt="" />
        <div class="wt">
          <div class="muted">{{ hello }}</div>
          <div class="wn">{{ child.name }} · {{ child.age }}岁 <Icon name="down" :size="14" /></div>
        </div>
      </button>
      <div class="row gap8">
        <span class="stars glass flat"><Icon name="star" :size="14" fill style="color: var(--amber)" />{{ stars }}</span>
        <router-link to="/notices" class="bell glass flat">
          <Icon name="bell" :size="20" />
          <i v-if="unread" class="badge">{{ unread }}</i>
        </router-link>
      </div>
    </header>

    <router-link to="/search" class="search glass flat">
      <Icon name="search" :size="18" /><span>搜索课程、老师、知识点…</span>
    </router-link>

    <!-- banners -->
    <section class="bns" @pointerenter="stopTimer" @pointerleave="startTimer">
      <div ref="bn" class="bn-track" @scroll.passive="onScroll">
        <router-link v-for="b in banners" :key="b.id" :to="b.to" class="bn glass">
          <img :src="img('banners/' + b.img)" alt="" />
          <div class="bn-t">
            <span class="chip" :style="{ color: b.color, borderColor: b.color + '66', background: 'rgba(6,10,24,.55)' }">{{ b.tag }}</span>
            <div class="bn-h">{{ b.title }}</div>
            <div class="bn-s">{{ b.sub }}</div>
          </div>
        </router-link>
      </div>
      <div class="dots"><i v-for="(b, i) in banners" :key="b.id" :class="{ on: i === bi }" @click="goBanner(i)" /></div>
    </section>

    <!-- quick -->
    <section class="quick">
      <router-link v-for="q in quick" :key="q.t" :to="q.to" class="q">
        <span class="qi glass" :style="{ color: q.c, '--qc': q.c }"><Icon :name="q.i" :size="23" /></span>
        <span class="qt">{{ q.t }}</span>
      </router-link>
    </section>

    <!-- next lesson -->
    <section v-if="nl" class="sec">
      <div class="sec-head"><div class="h2">下一节课</div><router-link to="/learn" class="more">全部课表 ›</router-link></div>
      <div class="nl glass" :style="{ '--ac': nl.c.color }">
        <div class="nl-top">
          <div class="when"><b>{{ nl.when }}</b><span class="mono">{{ nl.time.split('-')[0] }}</span></div>
          <div class="grow">
            <div class="nl-t clamp2">{{ nl.title }}</div>
            <div class="muted">《{{ nl.c.title }}》第 {{ nl.no }} 课</div>
          </div>
        </div>
        <div class="nl-mid">
          <span class="row gap4 sub"><Icon name="pin" :size="14" />{{ nl.room }}</span>
          <span class="row gap4 sub"><img :src="img('avatars/' + nl.tc.avatar)" class="tav" alt="" />{{ nl.tc.name }}</span>
          <span class="chip" :class="nl.mode === '线上' ? 'violet' : 'cyan'">{{ nl.mode }}</span>
        </div>
        <router-link :to="`/lesson/${nl.id}`" class="btn primary block">{{ nl.days === 0 ? '进入教室' : '查看课程详情' }}<Icon name="chevron" :size="18" /></router-link>
      </div>
    </section>

    <!-- stage tabs -->
    <section class="sec">
      <div class="sec-head"><div class="h2">按年龄选课</div><router-link to="/courses" class="more">全部课程 ›</router-link></div>
      <div class="tabs">
        <button v-for="s in stages" :key="s.id" class="tab glass flat" :class="{ on: curStage === s.id }" :style="{ '--ac': s.color }" @click="curStage = s.id">
          <b>{{ s.name }}</b><small>{{ s.ages[0] }}–{{ s.ages[1] }}岁</small>
        </button>
      </div>
      <div class="hscroll">
        <CourseCard v-for="c in stageCourses" :key="c.id" :c="c" />
      </div>
    </section>

    <!-- hot -->
    <section class="sec">
      <div class="sec-head"><div class="h2">热门课程榜</div><span class="muted">按在读人数</span></div>
      <router-link v-for="(c, i) in top3" :key="c.id" :to="`/course/${c.id}`" class="hot glass press">
        <div class="rk" :style="{ color: rankColor[i], textShadow: `0 0 16px ${rankColor[i]}` }">{{ i + 1 }}</div>
        <img :src="img('courses/' + c.cover)" alt="" />
        <div class="grow">
          <div class="ht ellipsis">{{ c.title }}</div>
          <div class="muted">{{ c.ageMin }}–{{ c.ageMax }}岁 · {{ c.level }}</div>
          <div class="muted row gap4" style="margin-top: 3px"><Icon name="users" :size="12" />{{ c.students.toLocaleString() }} 人在读 · <Icon name="star" :size="11" fill style="color: var(--amber)" />{{ c.rating }}</div>
        </div>
      </router-link>
    </section>

    <!-- teachers -->
    <section class="sec">
      <div class="sec-head"><div class="h2">名师推荐</div></div>
      <div class="hscroll">
        <router-link v-for="t in teachers" :key="t.id" :to="`/teacher/${t.id}`" class="tc glass press">
          <img :src="img('avatars/' + t.avatar)" alt="" />
          <div class="tn">{{ t.name }}</div>
          <div class="muted ellipsis" style="max-width: 120px">{{ t.title }}</div>
          <div class="row gap4 muted" style="margin-top: 6px"><Icon name="star" :size="11" fill style="color: var(--amber)" />{{ t.rating }} · {{ t.exp }}年</div>
        </router-link>
      </div>
    </section>

    <!-- works -->
    <section class="sec">
      <div class="sec-head"><div class="h2">孩子们的作品</div><router-link to="/community" class="more">更多 ›</router-link></div>
      <div class="mas">
        <div v-for="(col, ci) in [colA, colB]" :key="ci" class="col">
          <router-link v-for="w in col" :key="w.id" :to="`/work/${w.id}`" class="wk glass press">
            <img :src="img('works/' + w.cover)" :style="{ height: (heights[w.id] || 130) + 'px' }" alt="" loading="lazy" />
            <div class="wb">
              <div class="wt2 ellipsis">{{ w.title }}</div>
              <div class="row between muted"><span class="row gap4"><img :src="img('avatars/' + w.avatar)" class="wa" alt="" />{{ w.author }}</span><span class="row gap4"><Icon name="heart" :size="11" />{{ w.likes }}</span></div>
            </div>
          </router-link>
        </div>
      </div>
    </section>

    <!-- reviews -->
    <section class="sec">
      <div class="sec-head"><div class="h2">家长口碑</div><span class="muted">满意度 98.6%</span></div>
      <div class="hscroll">
        <div v-for="r in reviews" :key="r.id" class="rv glass pad">
          <div class="row gap8">
            <img :src="img('avatars/' + r.avatar)" class="ra" alt="" />
            <div class="grow"><div style="font-size: 14px; font-weight: 600">{{ r.user }}</div><div class="muted">孩子 {{ r.child }}</div></div>
            <span class="row" style="color: var(--amber)"><Icon v-for="n in r.rating" :key="n" name="star" :size="12" fill /></span>
          </div>
          <p class="sub clamp2" style="margin: 10px 0 0; -webkit-line-clamp: 4">{{ r.text }}</p>
        </div>
      </div>
    </section>

    <footer class="ft">
      <img :src="'./logo.png'" alt="" />
      <div class="muted">Magikid · 少儿机器人编程<br />© 2026 Magikid · Demo</div>
    </footer>

    <Sheet v-model="showSwitch" title="切换孩子">
      <div class="sw">
        <button v-for="c in allChildren" :key="c.id" class="swi glass flat" :class="{ on: c.id === child.id }" @click="pick(c)">
          <img :src="img('avatars/' + c.avatar)" alt="" />
          <div class="grow" style="text-align: left"><div style="font-weight: 600">{{ c.name }}</div><div class="muted">{{ c.age }} 岁 · {{ stageOfAge(c.age).name }} · Lv.{{ c.level }}</div></div>
          <Icon v-if="c.id === child.id" name="check" :size="20" style="color: var(--cyan)" />
        </button>
        <router-link to="/children" class="btn ghost block" style="margin-top: 6px" @click="showSwitch = false"><Icon name="plus" :size="18" />管理孩子档案</router-link>
      </div>
    </Sheet>
  </div>
</template>

<style scoped>
.page { padding-top: calc(12px + env(safe-area-inset-top, 0px)); }
.hd { display: flex; justify-content: space-between; align-items: center; }
.who { display: flex; align-items: center; gap: 10px; padding: 5px 14px 5px 5px; border-radius: 99px; }
.who img { width: 42px; height: 42px; border-radius: 50%; object-fit: cover; border: 1.5px solid rgba(94,231,255,.6); box-shadow: 0 0 14px rgba(94,231,255,.4); }
.wn { display: flex; align-items: center; gap: 4px; font-size: 14.5px; font-weight: 600; }
.wt { text-align: left; }
.stars { display: flex; align-items: center; gap: 4px; padding: 0 12px; height: 38px; border-radius: 99px; font-size: 13px; font-weight: 600; }
.bell { position: relative; width: 38px; height: 38px; border-radius: 50%; display: grid; place-items: center; }
.badge { position: absolute; top: -2px; right: -2px; min-width: 17px; height: 17px; padding: 0 4px; border-radius: 9px; font-style: normal; font-size: 10px; display: grid; place-items: center; background: var(--coral); box-shadow: 0 0 10px var(--coral); }
.search { display: flex; align-items: center; gap: 10px; height: 44px; padding: 0 16px; margin-top: 14px; border-radius: 22px; color: var(--text3); font-size: 14px; }
.bns { margin-top: 16px; position: relative; }
.bn-track { display: flex; overflow-x: auto; scroll-snap-type: x mandatory; border-radius: 24px; }
.bn { position: relative; flex: none; width: 100%; aspect-ratio: 2 / 1; scroll-snap-align: start; overflow: hidden; border-radius: 24px; }
.bn img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.bn::before { content: ''; position: absolute; inset: 0; z-index: 1; background: linear-gradient(90deg, rgba(4,6,13,.78), rgba(4,6,13,.15) 65%); }
.bn-t { position: absolute; z-index: 2; left: 18px; top: 0; bottom: 0; width: 58%; display: flex; flex-direction: column; justify-content: center; gap: 7px; align-items: flex-start; }
.bn-h { font-size: 21px; font-weight: 750; line-height: 1.25; text-shadow: 0 2px 14px rgba(0,0,0,.6); }
.bn-s { font-size: 12px; color: var(--text2); }
.dots { position: absolute; bottom: 10px; right: 16px; z-index: 3; display: flex; gap: 5px; }
.dots i { width: 6px; height: 6px; border-radius: 3px; background: rgba(255,255,255,.4); transition: all .3s; cursor: pointer; }
.dots i.on { width: 18px; background: var(--cyan); box-shadow: 0 0 8px var(--cyan); }
.quick { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px 4px; margin-top: 22px; }
.q { display: flex; flex-direction: column; align-items: center; gap: 7px; }
.qi { width: 54px; height: 54px; border-radius: 18px; display: grid; place-items: center; transition: transform .2s; box-shadow: inset 0 1px 0 rgba(255,255,255,.3), 0 6px 20px color-mix(in srgb, var(--qc) 28%, transparent); }
.q:active .qi { transform: scale(.9); }
.qt { font-size: 12px; color: var(--text2); }
.nl { padding: 16px; background: linear-gradient(150deg, color-mix(in srgb, var(--ac) 22%, transparent), rgba(255,255,255,.04)); }
.nl-top { display: flex; gap: 14px; align-items: center; }
.when { flex: none; width: 70px; padding: 10px 0; border-radius: 16px; text-align: center; background: rgba(4,8,20,.45); border: 1px solid var(--stroke-soft); display: flex; flex-direction: column; gap: 2px; }
.when b { font-size: 18px; color: var(--ac); }
.when span { font-size: 12px; color: var(--text2); }
.nl-t { font-size: 16px; font-weight: 650; line-height: 1.35; }
.nl-mid { display: flex; gap: 12px; align-items: center; flex-wrap: wrap; margin: 12px 0 14px; }
.tav { width: 18px; height: 18px; border-radius: 50%; object-fit: cover; }
.tabs { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-bottom: 14px; }
.tab { display: flex; flex-direction: column; align-items: center; padding: 8px 0; border-radius: 14px; transition: all .25s; }
.tab b { font-size: 14px; }
.tab small { font-size: 10.5px; color: var(--text3); }
.tab.on { background: color-mix(in srgb, var(--ac) 18%, transparent); border-color: color-mix(in srgb, var(--ac) 60%, transparent); box-shadow: 0 0 20px color-mix(in srgb, var(--ac) 30%, transparent); }
.tab.on b { color: var(--ac); }
.hot { display: flex; align-items: center; gap: 12px; padding: 10px 14px 10px 10px; margin-bottom: 10px; border-radius: 18px; }
.rk { width: 24px; text-align: center; font-size: 26px; font-weight: 800; font-style: italic; }
.hot img { width: 84px; height: 56px; border-radius: 12px; object-fit: cover; flex: none; }
.ht { font-size: 14.5px; font-weight: 600; margin-bottom: 2px; }
.tc { width: 140px; padding: 16px 10px 14px; text-align: center; display: flex; flex-direction: column; align-items: center; }
.tc img { width: 68px; height: 68px; border-radius: 50%; object-fit: cover; margin-bottom: 8px; border: 2px solid rgba(139,123,255,.6); box-shadow: 0 0 18px rgba(139,123,255,.45); }
.tn { font-size: 15px; font-weight: 600; }
.mas { display: flex; gap: 10px; align-items: flex-start; }
.col { flex: 1; display: flex; flex-direction: column; gap: 10px; min-width: 0; }
.wk { display: block; overflow: hidden; border-radius: 18px; }
.wk > img { width: 100%; object-fit: cover; }
.wb { padding: 9px 10px 10px; }
.wt2 { font-size: 13.5px; font-weight: 600; margin-bottom: 5px; }
.wa { width: 16px; height: 16px; border-radius: 50%; object-fit: cover; }
.rv { width: 270px; }
.ra { width: 36px; height: 36px; border-radius: 50%; object-fit: cover; }
.ft { margin-top: 30px; text-align: center; opacity: .7; }
.ft img { width: 36px; margin: 0 auto 6px; }
.sw { display: flex; flex-direction: column; gap: 10px; }
.swi { display: flex; align-items: center; gap: 12px; padding: 10px 14px 10px 10px; border-radius: 18px; }
.swi img { width: 48px; height: 48px; border-radius: 50%; object-fit: cover; }
.swi.on { border-color: rgba(94,231,255,.55); background: rgba(94,231,255,.1); }
</style>
