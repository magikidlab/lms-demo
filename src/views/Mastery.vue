<script setup>
import { ref, computed } from 'vue'
import TopBar from '../components/TopBar.vue'
import Icon from '../components/Icon.vue'
import RadarChart from '../components/RadarChart.vue'
import CourseCard from '../components/CourseCard.vue'
import { child as childRef, childData as dataRef, toast } from '../store.js'
import { img } from '../data/index.js'
import { courses } from '../data/courses.js'

const kid = computed(() => childRef.value)
const m = computed(() => dataRef.value.mastery)
const hasData = computed(() => m.value.skills.length > 0)

const lv = v => (v >= 80 ? { t: '已掌握', c: '#7dffb2', k: 'lime' } : v >= 50 ? { t: '熟练中', c: '#ffc766', k: 'amber' } : { t: '待加强', c: '#ff7a8a', k: 'coral' })

const avg = computed(() => (hasData.value ? Math.round(m.value.skills.reduce((s, x) => s + x.value, 0) / m.value.skills.length) : 0))
const counts = computed(() => ({
  a: m.value.skills.filter(s => s.value >= 80).length,
  b: m.value.skills.filter(s => s.value >= 50 && s.value < 80).length,
  c: m.value.skills.filter(s => s.value < 50).length
}))

const cur = ref('全部')
const courseNames = computed(() => ['全部', ...new Set(m.value.skills.map(s => s.course))])
const groups = computed(() => {
  const map = new Map()
  m.value.skills.filter(s => cur.value === '全部' || s.course === cur.value).forEach(s => {
    if (!map.has(s.course)) map.set(s.course, [])
    map.get(s.course).push(s)
  })
  return [...map].map(([name, items]) => ({ name, items, course: courses.find(c => c.title === name) }))
})
const reco = computed(() => {
  const names = [...new Set(m.value.skills.filter(s => s.value < 50).map(s => s.course))]
  return names.map(n => courses.find(c => c.title === n)).filter(Boolean)
})

// sparkline
const W = 320, H = 110, PX = 14, PY = 14
const tr = computed(() => m.value.trend)
const pts = computed(() => {
  const t = tr.value, lo = Math.min(...t) - 8, hi = Math.max(...t) + 4
  return t.map((v, i) => [PX + (i * (W - PX * 2)) / (t.length - 1), PY + (1 - (v - lo) / (hi - lo)) * (H - PY * 2)])
})
const line = computed(() => pts.value.map(p => p.join(',')).join(' '))
const area = computed(() => `${PX},${H} ${line.value} ${W - PX},${H}`)
const gain = computed(() => tr.value[tr.value.length - 1] - tr.value[0])
</script>

<template>
  <div class="page no-tab">
    <TopBar title="知识点掌握度" />

    <div v-if="!hasData" class="empty glass">
      <img :src="img('misc/empty')" alt="" />
      <div class="h2">暂无掌握度数据</div>
      <div class="sub">{{ kid.name }} 上完课后，系统会根据课堂表现、作业和测验自动生成知识点掌握度。</div>
    </div>

    <template v-else>
      <section class="glass pad top">
        <div class="row between">
          <div>
            <div class="sub">{{ kid.name }} 的综合掌握度</div>
            <div class="big"><b class="grad-text mono">{{ avg }}</b><span>%</span></div>
          </div>
          <div class="cnt">
            <span class="chip lime">已掌握 {{ counts.a }}</span>
            <span class="chip amber">熟练中 {{ counts.b }}</span>
            <span class="chip coral">待加强 {{ counts.c }}</span>
          </div>
        </div>
        <RadarChart :data="m.radar" :size="300" />
      </section>

      <section class="sec">
        <div class="sec-head"><div class="h2">近 8 周趋势</div><span class="chip lime">+{{ gain }}%</span></div>
        <div class="glass pad">
          <svg :viewBox="`0 0 ${W} ${H + 18}`" class="spark">
            <defs>
              <linearGradient id="ar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5ee7ff" stop-opacity=".45" /><stop offset="1" stop-color="#5ee7ff" stop-opacity="0" /></linearGradient>
              <linearGradient id="ln" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5ee7ff" /><stop offset="1" stop-color="#8b7bff" /></linearGradient>
            </defs>
            <line v-for="i in 3" :key="i" :x1="PX" :x2="W - PX" :y1="(H / 4) * i" :y2="(H / 4) * i" stroke="rgba(255,255,255,.08)" stroke-dasharray="3 4" />
            <polygon :points="area" fill="url(#ar)" />
            <polyline :points="line" fill="none" stroke="url(#ln)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" style="filter:drop-shadow(0 0 5px rgba(94,231,255,.7))" />
            <g v-for="(p, i) in pts" :key="i">
              <circle :cx="p[0]" :cy="p[1]" :r="i === pts.length - 1 ? 5 : 3" :fill="i === pts.length - 1 ? '#fff' : '#5ee7ff'" stroke="#5ee7ff" stroke-width="1.5" />
              <text :x="p[0]" :y="H + 12" text-anchor="middle" font-size="9.5" fill="rgba(200,212,245,.5)">W{{ i + 1 }}</text>
            </g>
            <text :x="pts[pts.length - 1][0]" :y="pts[pts.length - 1][1] - 10" text-anchor="end" font-size="11" font-weight="700" fill="#fff">{{ tr[tr.length - 1] }}%</text>
          </svg>
        </div>
      </section>

      <section class="sec">
        <div class="sec-head"><div class="h2">知识点明细</div></div>
        <div class="hscroll tabs">
          <button v-for="n in courseNames" :key="n" class="chip fl" :class="{ cyan: cur === n }" @click="cur = n">{{ n }}</button>
        </div>

        <div v-for="g in groups" :key="g.name" class="glass pad grp">
          <div class="row between" style="margin-bottom:12px">
            <div class="row gap8" style="min-width:0">
              <img v-if="g.course" class="gimg" :src="img('courses/' + g.course.cover)" alt="" />
              <div class="h2 ellipsis" style="font-size:15px">{{ g.name }}</div>
            </div>
            <router-link v-if="g.course" :to="`/course/${g.course.id}`" class="more" style="font-size:12px;color:var(--cyan)">课程 →</router-link>
          </div>
          <div v-for="s in g.items" :key="s.name" class="it">
            <div class="row between">
              <span class="row gap8" style="min-width:0"><span class="nm ellipsis">{{ s.name }}</span><span class="chip" :class="lv(s.value).k">{{ lv(s.value).t }}</span></span>
              <b class="mono" :style="{ color: lv(s.value).c }">{{ s.value }}%</b>
            </div>
            <div class="bar"><i :style="{ width: s.value + '%', background: `linear-gradient(90deg, ${lv(s.value).c}88, ${lv(s.value).c})`, boxShadow: `0 0 10px ${lv(s.value).c}` }" /></div>
            <div v-if="s.value < 50" class="row between fix">
              <span class="muted">建议每天练习 10 分钟</span>
              <button class="btn ghost sm" @click="toast(`已开启「${s.name}」专项练习`)"><Icon name="bolt" :size="14" />一键练习</button>
            </div>
          </div>
        </div>
      </section>

      <section v-if="reco.length" class="sec">
        <div class="sec-head"><div class="h2">补强课程推荐</div><span class="muted">针对待加强知识点</span></div>
        <div class="hscroll"><CourseCard v-for="c in reco" :key="c.id" :c="c" /></div>
      </section>
    </template>
  </div>
</template>

<style scoped>
.top { margin-top: 4px; background: linear-gradient(150deg, rgba(139,123,255,.2), rgba(94,231,255,.08) 60%, rgba(255,255,255,.04)); }
.big { display: flex; align-items: baseline; gap: 2px; }
.big b { font-size: 44px; line-height: 1.1; }
.big span { font-size: 18px; color: var(--text2); }
.cnt { display: flex; flex-direction: column; align-items: flex-end; gap: 5px; }
.spark { width: 100%; display: block; }
.tabs { margin-bottom: 8px; }
.fl { padding: 6px 14px; font-size: 12.5px; }
.grp { margin-top: 10px; }
.gimg { width: 38px; height: 28px; border-radius: 8px; object-fit: cover; flex: none; }
.it + .it { margin-top: 16px; padding-top: 14px; border-top: 1px solid var(--stroke-soft); }
.it .bar { margin-top: 8px; height: 7px; }
.nm { font-size: 13.5px; }
.fix { margin-top: 10px; }
.empty { margin-top: 20px; display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 26px 20px; text-align: center; }
.empty img { width: 200px; }
</style>
