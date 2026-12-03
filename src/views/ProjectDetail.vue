<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import Icon from '../components/Icon.vue'
import TopBar from '../components/TopBar.vue'
import Sheet from '../components/Sheet.vue'
import ProgressRing from '../components/ProgressRing.vue'
import { img } from '../data/index.js'
import { courseMap } from '../data/courses.js'
import { store, child, childData, toast, toggle, addStars } from '../store.js'

const route = useRoute()
const p = computed(() => childData.value.projects.find(x => x.id === route.params.id))

if (!store.projUpd) store.projUpd = {}
const upd = computed(() => store.projUpd[route.params.id] || 0)

const baseSteps = computed(() => {
  if (!p.value) return []
  if (p.value.steps.length) return p.value.steps
  return ['创意构思', '搭建 / 编程', '测试优化', '展示发布'].map(t => ({ t, done: true }))
})
const steps = computed(() => {
  let left = upd.value
  const arr = baseSteps.value.map(s => {
    if (!s.done && left > 0) { left--; return { ...s, done: true, fresh: true } }
    return { ...s }
  })
  const cur = arr.findIndex(s => !s.done)
  return arr.map((s, i) => ({ ...s, state: s.done ? 'done' : i === cur ? 'cur' : 'todo' }))
})
const allDone = computed(() => steps.value.length > 0 && steps.value.every(s => s.done))
const progress = computed(() => {
  if (!p.value) return 0
  if (allDone.value) return 100
  const undone = baseSteps.value.filter(s => !s.done).length
  if (!undone || !upd.value) return p.value.progress
  return Math.min(99, p.value.progress + Math.ceil(((100 - p.value.progress) / undone) * upd.value))
})
const isDone = computed(() => p.value && (p.value.status === 'done' || allDone.value))
const course = computed(() => (p.value ? courseMap[p.value.course] : null))

const liked = computed(() => store.likedProjects.includes(route.params.id))
const likes = computed(() => (p.value ? p.value.likes + (liked.value ? 1 : 0) : 0))
function like() { toast(toggle('likedProjects', route.params.id) ? '已点赞，作品更受欢迎啦' : '已取消点赞') }

const open = ref(false)
const note = ref('')
const picked = ref([])
const samples = ['w01', 'w02', 'w04', 'w05', 'w07', 'w09']
function pick(s) {
  const i = picked.value.indexOf(s)
  if (i >= 0) picked.value.splice(i, 1)
  else picked.value.push(s)
}
function openUpdate() { note.value = ''; picked.value = []; open.value = true }
function submitUpdate() {
  const hasNext = baseSteps.value.some((s, i) => !steps.value[i].done)
  open.value = false
  if (hasNext) {
    store.projUpd[route.params.id] = upd.value + 1
    addStars(5)
    toast(allDone.value || steps.value.filter(s => !s.done).length === 1 ? '项目完成啦！+5 星星' : '进展已更新 +5 星星')
  } else toast('进展已记录')
}
</script>

<template>
  <div class="page no-tab">
    <TopBar title="项目详情" />

    <template v-if="p">
      <div class="hero glass">
        <img :src="img('projects/' + p.cover)" :alt="p.title" />
        <div class="hero-fade" />
        <span class="chip st" :class="isDone ? 'lime' : 'cyan'">{{ isDone ? '已完成' : '进行中' }}</span>
        <div class="hero-t">
          <div class="h1">{{ p.title }}</div>
          <div class="muted">更新于 {{ p.updated }}<span v-if="p.due && !isDone"> · 截止 {{ p.due.slice(5) }}</span></div>
        </div>
      </div>

      <div class="info glass">
        <div class="grow">
          <p class="sub" style="margin: 0 0 10px">{{ p.desc }}</p>
          <div class="tags">
            <span v-for="t in p.tools" :key="t" class="chip violet"><Icon name="chip" :size="11" />{{ t }}</span>
            <span v-for="t in p.tags" :key="t" class="chip">#{{ t }}</span>
          </div>
        </div>
        <ProgressRing :key="progress" :value="progress" :size="76" :stroke="7" :color="isDone ? '#7dffb2' : '#5ee7ff'" />
      </div>

      <div class="sec">
        <div class="sec-head"><div class="h2">项目进度</div><span class="muted">{{ steps.filter(s => s.done).length }}/{{ steps.length }} 步</span></div>
        <div class="steps glass pad">
          <div v-for="(s, i) in steps" :key="i" class="step" :class="s.state">
            <div class="node"><Icon v-if="s.state === 'done'" name="check" :size="13" :sw="3" /><i v-else-if="s.state === 'cur'" /></div>
            <div class="st-body">
              <div class="st-t">{{ s.t }}</div>
              <div class="muted">{{ s.state === 'done' ? (s.fresh ? '刚刚完成' : '已完成') : s.state === 'cur' ? '正在进行' : '待开始' }}</div>
            </div>
          </div>
        </div>
      </div>

      <div v-if="p.teacherNote || isDone" class="sec">
        <div class="sec-head"><div class="h2">老师点评</div></div>
        <div class="note glass pad">
          <Icon name="chat" :size="18" style="color: var(--cyan); flex: none" />
          <p>{{ p.teacherNote || '作品完成度很高，创意与细节都很棒，推荐发布到社区和小伙伴分享！' }}</p>
        </div>
      </div>

      <router-link v-if="course" :to="`/course/${course.id}`" class="rel glass flat press sec">
        <img :src="img('courses/' + course.cover)" alt="" />
        <div class="grow">
          <div class="muted">所属课程</div>
          <div class="rt ellipsis">{{ course.title }}</div>
        </div>
        <Icon name="chevron" :size="16" />
      </router-link>

      <div class="bar-act glass">
        <button class="ib" :class="{ on: liked }" @click="like"><Icon name="thumb" :size="20" :fill="liked" /><span>{{ likes }}</span></button>
        <button class="ib" @click="toast('分享链接已复制')"><Icon name="share" :size="20" /><span>分享</span></button>
        <button v-if="isDone" class="btn primary grow" @click="toast('已发布到社区，等待小伙伴点赞～')"><Icon name="upload" :size="16" />发布到社区</button>
        <button v-else class="btn primary grow" @click="openUpdate"><Icon name="edit" :size="16" />更新进展</button>
      </div>

      <Sheet v-model="open" title="更新项目进展">
        <div class="sh">
          <div class="muted">上传今天的进展（演示，点选图片即可）</div>
          <div class="thumbs">
            <button v-for="s in samples" :key="s" class="th" :class="{ on: picked.includes(s) }" @click="pick(s)">
              <img :src="img('works/' + s)" alt="" />
              <span v-if="picked.includes(s)" class="ck"><Icon name="check" :size="14" :sw="3" /></span>
            </button>
          </div>
          <textarea v-model="note" class="ta" rows="3" placeholder="今天完成了什么？遇到了什么困难？" />
          <button class="btn primary block" @click="submitUpdate">保存进展</button>
        </div>
      </Sheet>
    </template>

    <div v-else class="empty glass flat">
      <img :src="img('misc/empty')" alt="" />
      <p>没有找到这个项目{{ child ? '（' + child.name + ' 的项目列表里没有它）' : '' }}</p>
      <router-link to="/learn" class="btn ghost sm">回到学习中心</router-link>
    </div>
  </div>
</template>

<style scoped>
.hero { position: relative; overflow: hidden; border-radius: 26px; margin-top: 4px; }
.hero img { width: 100%; aspect-ratio: 16/10; object-fit: cover; }
.hero-fade { position: absolute; inset: 0; background: linear-gradient(to top, rgba(4,6,13,.85), transparent 60%); }
.hero .st { position: absolute; right: 12px; top: 12px; backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); }
.hero-t { position: absolute; left: 16px; right: 16px; bottom: 12px; }
.info { display: flex; gap: 14px; align-items: center; margin-top: 14px; padding: 16px; }
.tags { display: flex; flex-wrap: wrap; gap: 6px; }

.steps { display: flex; flex-direction: column; padding: 18px 16px 6px; }
.step { position: relative; display: flex; gap: 14px; padding-bottom: 20px; }
.step::before { content: ''; position: absolute; left: 11px; top: 24px; bottom: -2px; width: 2px; background: rgba(255,255,255,.12); }
.step:last-child::before { display: none; }
.step.done::before { background: linear-gradient(var(--lime), rgba(125,255,178,.2)); box-shadow: 0 0 8px rgba(125,255,178,.5); }
.node { width: 24px; height: 24px; border-radius: 50%; flex: none; display: grid; place-items: center; border: 2px solid rgba(255,255,255,.25); background: #0b1022; }
.step.done .node { background: var(--lime); border-color: var(--lime); color: #04200f; box-shadow: 0 0 14px rgba(125,255,178,.6); }
.step.cur .node { border-color: var(--cyan); box-shadow: 0 0 0 4px rgba(94,231,255,.18), 0 0 16px rgba(94,231,255,.6); animation: glow-pulse 2s infinite; }
.step.cur .node i { width: 8px; height: 8px; border-radius: 50%; background: var(--cyan); }
.st-t { font-size: 14.5px; font-weight: 600; }
.step.todo .st-t { color: var(--text2); font-weight: 500; }
.step.cur .st-t { color: var(--cyan); }
.step.cur .muted { color: rgba(94,231,255,.7); }

.note { display: flex; gap: 10px; }
.note p { margin: 0; font-size: 13.5px; line-height: 1.65; color: var(--text2); }
.rel { display: flex; align-items: center; gap: 12px; padding: 10px 14px 10px 10px; border-radius: 18px; }
.rel img { width: 72px; height: 50px; border-radius: 10px; object-fit: cover; }
.rt { font-size: 14.5px; font-weight: 600; }

.bar-act { position: fixed; position: absolute; left: 14px; right: 14px; bottom: calc(14px + var(--safe-b)); z-index: 30; display: flex; align-items: center; gap: 8px; padding: 8px; border-radius: 99px; background: linear-gradient(160deg, rgba(40,48,86,.6), rgba(14,18,38,.6)); backdrop-filter: blur(28px) saturate(200%); -webkit-backdrop-filter: blur(28px) saturate(200%); }
.ib { display: flex; flex-direction: column; align-items: center; gap: 1px; width: 54px; color: var(--text2); font-size: 10.5px; }
.ib.on { color: var(--magenta); filter: drop-shadow(0 0 6px rgba(255,107,214,.6)); }

.sh { display: flex; flex-direction: column; gap: 10px; }
.thumbs { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; padding: 12px; border-radius: 18px; border: 1.5px dashed rgba(94,231,255,.4); background: rgba(94,231,255,.05); }
.th { position: relative; aspect-ratio: 4/3; border-radius: 12px; overflow: hidden; border: 1.5px solid transparent; transition: all .2s; }
.th img { width: 100%; height: 100%; object-fit: cover; }
.th.on { border-color: var(--cyan); box-shadow: 0 0 14px rgba(94,231,255,.5); }
.th .ck { position: absolute; right: 4px; top: 4px; width: 20px; height: 20px; border-radius: 50%; background: var(--cyan); color: #04101e; display: grid; place-items: center; }
.ta { width: 100%; resize: none; padding: 12px 14px; font-size: 14px; border-radius: 16px; background: rgba(255,255,255,.06); border: 1px solid var(--stroke); outline: none; }
.ta:focus { border-color: rgba(94,231,255,.6); box-shadow: 0 0 0 3px rgba(94,231,255,.15); }

.empty { margin-top: 16px; padding: 22px 16px 20px; text-align: center; display: flex; flex-direction: column; align-items: center; gap: 12px; border-radius: 24px; }
.empty img { width: 70%; max-width: 240px; }
.empty p { margin: 0; color: var(--text2); font-size: 13.5px; }
</style>
