<script setup>
import { ref, computed } from 'vue'
import Icon from '../components/Icon.vue'
import TopBar from '../components/TopBar.vue'
import Sheet from '../components/Sheet.vue'
import { img } from '../data/index.js'
import { courseMap } from '../data/courses.js'
import { store, child, childData, toast, addStars } from '../store.js'

const TODAY = '2026-12-02'
const tab = ref('todo')
const typeColor = { 作品: 'violet', 拍照: 'cyan', 测验: 'lime', 视频: 'magenta', 记录: 'amber', 亲子: 'coral' }

const list = computed(() => childData.value.homework.map(h => ({ ...h, done: h.status === 'done' || store.doneHomework.includes(h.id), fresh: h.status !== 'done' && store.doneHomework.includes(h.id) })))
const todo = computed(() => list.value.filter(h => !h.done).sort((a, b) => a.due.localeCompare(b.due)))
const done = computed(() => list.value.filter(h => h.done))
const shown = computed(() => (tab.value === 'todo' ? todo.value : done.value))

const daysLeft = due => Math.round((Date.parse(due) - Date.parse(TODAY)) / 86400000)
function urgency(h) {
  const n = daysLeft(h.due)
  if (n < 0) return { cls: 'coral', text: '已逾期 ' + -n + ' 天' }
  if (n === 0) return { cls: 'coral', text: '今天截止' }
  if (n <= 3) return { cls: 'amber', text: `还剩 ${n} 天` }
  return { cls: 'cyan', text: `还剩 ${n} 天` }
}

const open = ref(false)
const cur = ref(null)
const note = ref('')
const picked = ref([])
const samples = ['w01', 'w02', 'w04', 'w07', 'w08', 'w11']
function start(h) { cur.value = h; note.value = ''; picked.value = []; open.value = true }
function pick(s) {
  const i = picked.value.indexOf(s)
  if (i >= 0) picked.value.splice(i, 1)
  else picked.value.push(s)
}
function submit() {
  if (!cur.value || store.doneHomework.includes(cur.value.id)) return
  store.doneHomework.push(cur.value.id)
  addStars(10)
  open.value = false
  toast('提交成功 +10 星星')
}
</script>

<template>
  <div class="page no-tab">
    <TopBar title="我的作业" />

    <div class="sum glass">
      <div class="sm"><b class="grad-text">{{ todo.length }}</b><span>待完成</span></div>
      <i />
      <div class="sm"><b style="color: var(--lime)">{{ done.length }}</b><span>已完成</span></div>
      <i />
      <div class="sm"><b style="color: var(--amber)">+10</b><span>每次提交星星</span></div>
    </div>

    <div class="seg glass flat">
      <i class="ind" :style="{ transform: `translateX(${tab === 'todo' ? 0 : 100}%)` }" />
      <button :class="{ on: tab === 'todo' }" @click="tab = 'todo'">待完成 · {{ todo.length }}</button>
      <button :class="{ on: tab === 'done' }" @click="tab = 'done'">已完成 · {{ done.length }}</button>
    </div>

    <div v-if="shown.length" class="col">
      <div v-for="h in shown" :key="h.id" class="hw glass" :class="{ finished: h.done }">
        <div class="tags">
          <span class="chip" :style="{ color: courseMap[h.course].color, borderColor: courseMap[h.course].color + '55', background: courseMap[h.course].color + '18' }">{{ courseMap[h.course].title }}</span>
          <span class="chip" :class="typeColor[h.type]">{{ h.type }}</span>
        </div>
        <div class="ttl">{{ h.title }}</div>
        <p v-if="h.tip" class="sub tip"><Icon name="bulb" :size="13" />{{ h.tip }}</p>
        <div class="foot">
          <template v-if="!h.done">
            <span class="chip" :class="urgency(h).cls"><Icon name="clock" :size="11" />{{ urgency(h).text }} · {{ h.due.slice(5) }}</span>
            <button class="btn primary sm" @click="start(h)">去完成</button>
          </template>
          <template v-else>
            <span class="muted">{{ h.fresh ? '刚刚提交' : '截止 ' + h.due.slice(5) }}</span>
            <span v-if="h.score != null" class="score"><small>得分</small> {{ h.score }}</span>
            <span v-else class="chip violet">待老师批改</span>
          </template>
        </div>
      </div>
    </div>
    <div v-else class="empty glass flat">
      <img :src="img('misc/empty')" alt="" />
      <p v-if="!list.length">{{ child.name }} 暂时没有作业</p>
      <p v-else-if="tab === 'todo'">太棒了，作业全部完成！去领星星兑换礼物吧</p>
      <p v-else>还没有完成的作业，加油～</p>
      <router-link v-if="list.length && tab === 'todo'" to="/mall" class="btn ghost sm">去星星商城</router-link>
    </div>

    <Sheet v-model="open" title="提交作业">
      <div v-if="cur" class="sub-body">
        <div class="glass flat pad">
          <div class="ttl">{{ cur.title }}</div>
          <p v-if="cur.tip" class="sub" style="margin: 6px 0 0">{{ cur.tip }}</p>
        </div>
        <div class="muted lbl">上传作品 / 照片（演示，点选图片即可）</div>
        <div class="drop">
          <div class="drop-hint"><Icon name="upload" :size="22" /><span>点击下方图片模拟上传</span></div>
          <div class="thumbs">
            <button v-for="s in samples" :key="s" class="th" :class="{ on: picked.includes(s) }" @click="pick(s)">
              <img :src="img('works/' + s)" alt="" />
              <span v-if="picked.includes(s)" class="ck"><Icon name="check" :size="14" :sw="3" /></span>
            </button>
          </div>
        </div>
        <div class="muted lbl">想对老师说的话</div>
        <textarea v-model="note" class="ta" rows="3" placeholder="今天做得最开心的是……" />
        <button class="btn primary block" @click="submit">提交作业</button>
      </div>
    </Sheet>
  </div>
</template>

<style scoped>
.sum { display: flex; align-items: center; justify-content: space-around; margin-top: 8px; padding: 16px 8px; border-radius: 24px; }
.sum i { width: 1px; height: 32px; background: var(--stroke-soft); }
.sm { display: flex; flex-direction: column; align-items: center; gap: 2px; }
.sm b { font-size: 28px; line-height: 1.1; }
.sm span { font-size: 11px; color: var(--text2); }

.seg { position: relative; display: grid; grid-template-columns: 1fr 1fr; margin: 16px 0; padding: 4px; border-radius: 99px; }
.seg .ind { position: absolute; left: 4px; top: 4px; bottom: 4px; width: calc((100% - 8px) / 2); border-radius: 99px; background: linear-gradient(120deg, rgba(94,231,255,.28), rgba(139,123,255,.28)); box-shadow: 0 0 16px rgba(94,231,255,.3), inset 0 1px 0 rgba(255,255,255,.35); transition: transform .35s cubic-bezier(.2,.9,.3,1.1); }
.seg button { position: relative; z-index: 1; height: 34px; font-size: 13.5px; color: var(--text2); }
.seg button.on { color: #fff; font-weight: 600; }

.col { display: flex; flex-direction: column; gap: 12px; }
.hw { padding: 14px; border-radius: 22px; display: flex; flex-direction: column; gap: 9px; }
.hw.finished { opacity: .88; }
.tags { display: flex; flex-wrap: wrap; gap: 6px; }
.ttl { font-size: 15px; font-weight: 600; line-height: 1.4; }
.tip { margin: 0; display: flex; gap: 6px; align-items: flex-start; }
.tip svg { flex: none; margin-top: 2px; color: var(--amber); }
.foot { display: flex; justify-content: space-between; align-items: center; margin-top: 2px; }
.score { font-size: 22px; font-weight: 700; color: var(--lime); text-shadow: 0 0 14px rgba(125,255,178,.5); }
.score small { font-size: 11px; font-weight: 400; color: var(--text2); text-shadow: none; }

.empty { margin-top: 8px; padding: 22px 16px 20px; text-align: center; display: flex; flex-direction: column; align-items: center; gap: 12px; border-radius: 24px; }
.empty img { width: 70%; max-width: 240px; }
.empty p { margin: 0; color: var(--text2); font-size: 13.5px; }

.sub-body { display: flex; flex-direction: column; gap: 10px; }
.lbl { margin-top: 4px; }
.drop { padding: 12px; border-radius: 18px; border: 1.5px dashed rgba(94,231,255,.4); background: rgba(94,231,255,.05); }
.drop-hint { display: flex; align-items: center; justify-content: center; gap: 8px; color: var(--cyan); font-size: 12.5px; margin-bottom: 10px; }
.thumbs { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
.th { position: relative; aspect-ratio: 4/3; border-radius: 12px; overflow: hidden; border: 1.5px solid transparent; transition: all .2s; }
.th img { width: 100%; height: 100%; object-fit: cover; }
.th.on { border-color: var(--cyan); box-shadow: 0 0 14px rgba(94,231,255,.5); }
.th .ck { position: absolute; right: 4px; top: 4px; width: 20px; height: 20px; border-radius: 50%; background: var(--cyan); color: #04101e; display: grid; place-items: center; }
.ta { width: 100%; resize: none; padding: 12px 14px; font-size: 14px; border-radius: 16px; background: rgba(255,255,255,.06); border: 1px solid var(--stroke); outline: none; }
.ta:focus { border-color: rgba(94,231,255,.6); box-shadow: 0 0 0 3px rgba(94,231,255,.15); }
</style>
