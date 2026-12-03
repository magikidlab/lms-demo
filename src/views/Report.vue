<script setup>
import { ref, computed } from 'vue'
import TopBar from '../components/TopBar.vue'
import Icon from '../components/Icon.vue'
import Sheet from '../components/Sheet.vue'
import ProgressRing from '../components/ProgressRing.vue'
import { child as childRef, childData as dataRef, toast } from '../store.js'
import { img, teacherMap } from '../data/index.js'

const kid = computed(() => childRef.value)
const data = computed(() => dataRef.value)
const hasData = computed(() => data.value.recentLessons.length > 0)

const months = {
  '12': { label: '12 月', hours: 14.5, lessons: 9, attend: 96, hw: 92, focus: 88, weeks: [3.2, 4.1, 3.5, 3.7], off: 0, delta: [4, 3, 6, 5, 4, 2], tips: ['「克隆与子弹」是目前最需要巩固的知识点，每周回顾一次课堂视频', '尝试给《太空保卫战》增加 Boss 血条，把变量用得更熟练', '下月建议加报一次机器人挑战赛，把课堂所学用起来'] },
  '11': { label: '11 月', hours: 12.8, lessons: 8, attend: 93, hw: 88, focus: 85, weeks: [3, 3.2, 3.4, 3.2], off: 5, delta: [3, 4, 3, 4, 5, 2], tips: ['作业按时完成率有提升空间，建议固定每周六晚上写作业', '课堂上可以多鼓励孩子主动提问和讲解自己的思路', '建议把巡线任务的流程图画出来，帮助理解“感知-判断-行动”'] },
  '10': { label: '10 月', hours: 11.2, lessons: 7, attend: 90, hw: 85, focus: 82, weeks: [2.6, 2.8, 3, 2.8], off: 10, delta: [3, 3, 4, 3, 3, 2], tips: ['保持每周 3 小时以上的学习节奏，进步最明显', '多让孩子向家人展示作品，提升表达自信', '开始尝试独立完成一个完整项目'] }
}
const keys = ['12', '11', '10']
const mk = ref('12')
const M = computed(() => months[mk.value])

const teacher = computed(() => teacherMap[data.value.recentLessons[0]?.teacher || 't2'])
const quote = computed(() => `${kid.value.name}这个月的课堂表现很棒，思路活跃、敢于表达，遇到 Bug 也不气馁。继续保持这份好奇心，下个月我们一起挑战更有难度的项目！`)

// radar overlay
const S = 260, C = S / 2, R = S / 2 - 40
const cur = computed(() => data.value.mastery.radar.map(d => Math.max(0, d.value - M.value.off)))
const prev = computed(() => cur.value.map((v, i) => Math.max(0, v - M.value.delta[i])))
const labels = computed(() => data.value.mastery.radar.map(d => d.key))
const pt = (i, r) => { const a = (Math.PI * 2 * i) / 6 - Math.PI / 2; return [C + Math.cos(a) * r, C + Math.sin(a) * r] }
const poly = arr => arr.map((v, i) => pt(i, (R * Math.max(v, 4)) / 100).join(',')).join(' ')
const ring = k => labels.value.map((_, i) => pt(i, R * k).join(',')).join(' ')
const best = computed(() => { let b = 0; M.value.delta.forEach((d, i) => { if (d > M.value.delta[b]) b = i }); return labels.value[b] })

// weekly bars
const BW = 300, BH = 130, bmax = 5
const bars = computed(() => M.value.weeks.map((v, i) => ({ v, x: 30 + i * 66, h: (v / bmax) * (BH - 30), w: 36 })))
const goalY = BH - (3.5 / bmax) * (BH - 30)

const showPoster = ref(false)
</script>

<template>
  <div class="page no-tab">
    <TopBar title="学习报告" />

    <div v-if="!hasData" class="empty glass">
      <img :src="img('misc/empty')" alt="" />
      <div class="h2">还没有学习报告</div>
      <div class="sub">{{ kid.name }} 上完第一节课后，我们会为你生成每月学习报告。</div>
      <router-link to="/courses" class="btn primary sm">浏览课程</router-link>
    </div>

    <template v-else>
      <div class="months row gap8">
        <button v-for="k in keys" :key="k" class="chip mt" :class="{ cyan: mk === k }" @click="mk = k">2026 年 {{ months[k].label }}</button>
      </div>

      <section class="glass pad hero">
        <div class="row gap12">
          <img class="av" :src="img('avatars/' + kid.avatar)" alt="" />
          <div class="grow"><div class="h2">{{ kid.name }} 的{{ M.label }}成长报告</div><div class="sub">共上课 {{ M.lessons }} 节 · 累计 {{ M.hours }} 小时</div></div>
        </div>
        <div class="metrics">
          <div class="mt1"><div class="mv grad-text mono">{{ M.hours }}<small>h</small></div><span>学习时长</span></div>
          <div class="mt1"><ProgressRing :key="'a' + mk" :value="M.attend" :size="62" :stroke="6" color="#7dffb2" /><span>出勤率</span></div>
          <div class="mt1"><ProgressRing :key="'h' + mk" :value="M.hw" :size="62" :stroke="6" color="#ffc766" /><span>作业完成</span></div>
          <div class="mt1"><div class="mv mono" style="color:#ff6bd6">{{ M.focus }}</div><span>课堂专注</span></div>
        </div>
      </section>

      <section class="sec">
        <div class="sec-head"><div class="h2">每周学习时长</div><span class="muted">目标 3.5h / 周</span></div>
        <div class="glass pad">
          <svg :viewBox="`0 0 ${BW} ${BH + 22}`" class="chart">
            <defs><linearGradient id="bg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5ee7ff" /><stop offset="1" stop-color="#8b7bff" stop-opacity=".6" /></linearGradient></defs>
            <line x1="10" :x2="BW - 10" :y1="goalY" :y2="goalY" stroke="#ffc766" stroke-dasharray="4 4" stroke-opacity=".7" />
            <line x1="10" :x2="BW - 10" :y1="BH" :y2="BH" stroke="rgba(255,255,255,.15)" />
            <g v-for="(b, i) in bars" :key="i">
              <rect :x="b.x" :y="BH - b.h" :width="b.w" :height="b.h" rx="9" fill="url(#bg1)" style="filter:drop-shadow(0 0 8px rgba(94,231,255,.5))" />
              <text :x="b.x + b.w / 2" :y="BH - b.h - 7" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">{{ b.v }}h</text>
              <text :x="b.x + b.w / 2" :y="BH + 15" text-anchor="middle" font-size="10" fill="rgba(200,212,245,.55)">第 {{ i + 1 }} 周</text>
            </g>
          </svg>
        </div>
      </section>

      <section class="sec">
        <div class="sec-head"><div class="h2">能力成长对比</div><span class="chip lime">{{ best }} 进步最大</span></div>
        <div class="glass pad">
          <svg :viewBox="`0 0 ${S} ${S}`" class="chart" style="max-width:300px;margin:0 auto;display:block">
            <defs><linearGradient id="rc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5ee7ff" stop-opacity=".55" /><stop offset="1" stop-color="#8b7bff" stop-opacity=".3" /></linearGradient></defs>
            <polygon v-for="k in [0.25, 0.5, 0.75, 1]" :key="k" :points="ring(k)" fill="none" stroke="rgba(255,255,255,.12)" />
            <line v-for="(l, i) in labels" :key="'l' + i" :x1="C" :y1="C" :x2="pt(i, R)[0]" :y2="pt(i, R)[1]" stroke="rgba(255,255,255,.1)" />
            <polygon :points="poly(prev)" fill="rgba(255,199,102,.12)" stroke="#ffc766" stroke-width="1.5" stroke-dasharray="4 3" />
            <polygon :points="poly(cur)" fill="url(#rc)" stroke="#5ee7ff" stroke-width="2" style="filter:drop-shadow(0 0 5px rgba(94,231,255,.6))" />
            <g v-for="(l, i) in labels" :key="l" text-anchor="middle">
              <text :x="pt(i, R + 20)[0]" :y="pt(i, R + 20)[1] + 4" font-size="11" fill="rgba(226,234,255,.8)">{{ l }}</text>
              <text :x="pt(i, R + 20)[0]" :y="pt(i, R + 20)[1] + 17" font-size="10.5" font-weight="700" fill="#7dffb2">+{{ M.delta[i] }}</text>
            </g>
          </svg>
          <div class="row gap12 legend"><span><i style="background:#5ee7ff" />{{ M.label }}</span><span><i class="dash" />上月</span></div>
        </div>
      </section>

      <section class="sec">
        <div class="glass pad quote">
          <Icon name="chat" :size="22" style="color:var(--cyan)" />
          <p>{{ quote }}</p>
          <div class="row gap8"><img :src="img('avatars/' + teacher.avatar)" alt="" /><div><b>{{ teacher.name }}</b><div class="muted">{{ teacher.title }}</div></div></div>
        </div>
      </section>

      <section class="sec">
        <div class="sec-head"><div class="h2">下月学习建议</div></div>
        <div class="glass pad">
          <div v-for="(t, i) in M.tips" :key="i" class="tip row gap12">
            <span class="no mono">{{ i + 1 }}</span><span class="sub grow" style="color:var(--text)">{{ t }}</span>
          </div>
        </div>
      </section>

      <div class="row gap12 acts">
        <button class="btn ghost grow" @click="showPoster = true"><Icon name="camera" :size="18" />生成海报</button>
        <button class="btn primary grow" @click="toast('已生成分享链接，可发送给家人')"><Icon name="share" :size="18" />分享给家人</button>
      </div>
    </template>

    <Sheet v-model="showPoster" title="成长海报预览">
      <div class="poster">
        <img class="p-glow" :src="img('misc/hero-glow')" alt="" />
        <div class="row gap8" style="position:relative"><img class="p-logo" :src="'./logo.png'" alt="" /><b>Magikid</b></div>
        <img class="p-av" :src="img('avatars/' + kid.avatar)" alt="" />
        <div class="h2" style="position:relative">{{ kid.name }} 的 {{ M.label }} 成长报告</div>
        <div class="p-g">
          <div><b class="mono grad-text">{{ M.hours }}h</b><span>学习时长</span></div>
          <div><b class="mono grad-text">{{ M.attend }}%</b><span>出勤率</span></div>
          <div><b class="mono grad-text">{{ M.lessons }}</b><span>上课节数</span></div>
        </div>
        <div class="muted" style="position:relative">扫码查看完整报告 · Magikid</div>
      </div>
      <button class="btn primary block" style="margin-top:16px" @click="showPoster = false; toast('海报已保存到相册')">保存海报</button>
    </Sheet>
  </div>
</template>

<style scoped>
.months { margin: 4px 0 14px; overflow-x: auto; }
.mt { padding: 7px 16px; font-size: 13px; flex: none; }
.hero { background: linear-gradient(150deg, rgba(94,231,255,.16), rgba(139,123,255,.14) 60%, rgba(255,255,255,.04)); }
.av { width: 50px; height: 50px; border-radius: 50%; object-fit: cover; border: 2px solid rgba(94,231,255,.6); box-shadow: 0 0 14px rgba(94,231,255,.4); }
.metrics { display: grid; grid-template-columns: repeat(4, 1fr); margin-top: 18px; padding-top: 16px; border-top: 1px solid var(--stroke-soft); }
.mt1 { display: flex; flex-direction: column; align-items: center; gap: 8px; }
.mt1 span { font-size: 11.5px; color: var(--text2); }
.mv { height: 62px; display: grid; place-items: center; font-size: 26px; font-weight: 700; }
.mv small { font-size: 13px; margin-left: 1px; opacity: .8; }
.chart { width: 100%; display: block; }
.legend { justify-content: center; font-size: 12px; color: var(--text2); margin-top: 6px; }
.legend span { display: flex; align-items: center; gap: 6px; }
.legend i { width: 14px; height: 4px; border-radius: 2px; }
.legend i.dash { background: repeating-linear-gradient(90deg, #ffc766 0 4px, transparent 4px 7px); }
.quote { position: relative; background: linear-gradient(150deg, rgba(255,107,214,.14), rgba(139,123,255,.12)); }
.quote p { margin: 10px 0 14px; font-size: 14px; line-height: 1.75; }
.quote img { width: 38px; height: 38px; border-radius: 50%; object-fit: cover; }
.tip + .tip { margin-top: 14px; }
.no { flex: none; width: 24px; height: 24px; border-radius: 50%; display: grid; place-items: center; font-size: 12px; font-weight: 700; color: #04101e; background: var(--grad-main); }
.acts { margin-top: 22px; }
.empty { margin-top: 20px; display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 26px 20px; text-align: center; }
.empty img { width: 200px; }
.poster { position: relative; overflow: hidden; text-align: center; display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 24px 18px; border-radius: 24px; border: 1px solid var(--stroke); background: linear-gradient(160deg, #1b2358, #0a0e22 70%); }
.p-glow { position: absolute; width: 420px; top: -180px; left: 50%; transform: translateX(-50%); opacity: .6; }
.p-logo { width: 28px; }
.p-av { position: relative; width: 84px; height: 84px; border-radius: 50%; object-fit: cover; border: 3px solid #5ee7ff; box-shadow: 0 0 28px rgba(94,231,255,.6); }
.p-g { position: relative; display: grid; grid-template-columns: repeat(3, 1fr); width: 100%; margin: 6px 0; }
.p-g b { display: block; font-size: 22px; }
.p-g span { font-size: 11px; color: var(--text2); }
</style>
