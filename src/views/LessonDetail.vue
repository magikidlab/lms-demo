<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import Icon from '../components/Icon.vue'
import TopBar from '../components/TopBar.vue'
import Sheet from '../components/Sheet.vue'
import { courseMap } from '../data/courses.js'
import { img, teacherMap, recentLessons, schedule } from '../data/index.js'
import { k2 } from '../data/extra.js'
import { childData, toast } from '../store.js'

const route = useRoute()
const l = computed(() => {
  const id = route.params.id
  const pool = [...childData.value.recentLessons, ...childData.value.schedule, ...recentLessons, ...schedule, ...k2.recentLessons, ...k2.schedule]
  return pool.find(x => x.id === id)
})
const c = computed(() => l.value && courseMap[l.value.course])
const t = computed(() => l.value && teacherMap[l.value.teacher])
const done = computed(() => l.value?.status === 'done')
const fmtDate = s => { const d = new Date(s + 'T00:00:00'); return `${d.getMonth() + 1} 月 ${d.getDate()} 日 周${'日一二三四五六'[d.getDay()]}` }

const prep = computed(() => {
  const online = l.value.mode === '线上'
  return online
    ? ['电脑已连上网络，摄像头 / 麦克风正常', '打开上次课保存的作品文件', '准备好水杯与笔记本', '提前 5 分钟进入直播间']
    : ['带好上次课作品 / 设备（如有）', '穿便于活动的衣服，带水杯', '提前 10 分钟到校区签到', '完成上次课作业并带来给老师看']
})
const checked = ref([])
const tog = i => { const k = checked.value.indexOf(i); k >= 0 ? checked.value.splice(k, 1) : checked.value.push(i) }

const unit = computed(() => c.value.knowledge[(l.value.no - 1) % c.value.knowledge.length])

const perf = computed(() => {
  const s = l.value.stars, n = l.value.no
  const cl = x => Math.min(100, x)
  return [
    { k: '课堂专注', v: cl(55 + s * 8 + ((n * 3) % 7)), c: '#5ee7ff' },
    { k: '互动积极性', v: cl(50 + s * 8 + ((n * 5) % 9)), c: '#8b7bff' },
    { k: '任务完成度', v: cl(58 + s * 7 + ((n * 2) % 8)), c: '#7dffb2' }
  ]
})
const photos = computed(() => [0, 3, 6].map(o => `w${String(((l.value.no + o) % 12) + 1).padStart(2, '0')}`))

const showLeave = ref(false)
const reasons = ['孩子身体不适', '家里临时有事', '与学校活动冲突', '其他原因']
const reason = ref(reasons[0])
function leave() { showLeave.value = false; toast('请假已提交，30 天内可选择补课') }
function enter() { toast(l.value.mode === '线上' ? '正在进入直播间…' : '线下课程，请到教室签到') }
</script>

<template>
  <div class="page no-tab" v-if="l && c">
    <TopBar title="课程详情" />

    <section class="hero glass" :style="{ '--ac': c.color }">
      <img :src="img('courses/' + c.cover)" alt="" />
      <div class="fade" />
      <div class="hin">
        <div class="row gap8"><span class="chip" :class="done ? 'lime' : 'cyan'">{{ done ? '已完成' : '待上课' }}</span><span class="chip">{{ l.mode || '线下' }}</span></div>
        <div class="h2 lt">{{ l.title }}</div>
        <div class="sub">{{ c.title }} · 第 {{ l.no }}{{ l.total ? ' / ' + l.total : '' }} 课</div>
      </div>
    </section>

    <div class="glass pad info">
      <div class="irow"><Icon name="calendar" :size="17" /><span>{{ fmtDate(l.date) }}</span></div>
      <div class="irow"><Icon name="clock" :size="17" /><span>{{ l.time }}</span></div>
      <div class="irow"><Icon name="pin" :size="17" /><span>{{ l.room || '线上课堂' }}</span></div>
      <router-link :to="`/teacher/${t.id}`" class="irow tl">
        <img :src="img('avatars/' + t.avatar)" alt="" /><span>{{ t.name }} · {{ t.title }}</span><Icon name="chevron" :size="16" />
      </router-link>
    </div>

    <template v-if="!done">
      <div class="sec">
        <div class="sec-head"><div class="h2">课前准备</div><span class="muted">{{ checked.length }}/{{ prep.length }}</span></div>
        <div class="glass pad">
          <button v-for="(p, i) in prep" :key="i" class="ck" :class="{ on: checked.includes(i) }" @click="tog(i)">
            <i><Icon name="check" :size="13" :sw="3" /></i><span>{{ p }}</span>
          </button>
          <div class="bar" style="margin-top: 12px"><i :style="{ width: (checked.length / prep.length) * 100 + '%' }" /></div>
        </div>
      </div>

      <div class="sec">
        <div class="sec-head"><div class="h2">本课知识点</div><span class="chip violet">{{ unit.title }}</span></div>
        <div class="glass pad">
          <div v-for="(p, i) in unit.points" :key="i" class="kp"><i>{{ i + 1 }}</i>{{ p }}</div>
        </div>
      </div>

      <div class="acts">
        <button class="btn ghost" @click="showLeave = true">请假</button>
        <button class="btn primary" @click="enter"><Icon name="play" :size="16" fill />{{ l.mode === '线上' ? '进入教室' : '到校签到' }}</button>
      </div>
    </template>

    <template v-else>
      <div class="sec">
        <div class="sec-head"><div class="h2">教师点评</div>
          <div class="row"><Icon v-for="n in 5" :key="n" name="star" :size="15" fill :style="{ color: n <= l.stars ? '#ffc766' : 'rgba(255,255,255,.18)' }" /></div>
        </div>
        <div class="glass pad cm">
          <img :src="img('avatars/' + t.avatar)" alt="" />
          <div class="grow"><b>{{ t.name }}</b><p class="sub" style="margin: 6px 0 0">{{ l.comment }}</p></div>
        </div>
      </div>

      <div class="sec">
        <div class="sec-head"><div class="h2">课堂表现</div></div>
        <div class="glass pad">
          <div v-for="p in perf" :key="p.k" class="pf">
            <div class="row between"><span class="sub">{{ p.k }}</span><b :style="{ color: p.c }">{{ p.v }}</b></div>
            <div class="bar"><i :style="{ width: p.v + '%', background: p.c }" /></div>
          </div>
        </div>
      </div>

      <div class="sec">
        <div class="sec-head"><div class="h2">课堂照片</div><span class="muted">3 张</span></div>
        <div class="photos"><img v-for="p in photos" :key="p" :src="img('works/' + p)" alt="" @click="toast('已保存到相册')" /></div>
      </div>

      <div class="sec">
        <div class="sec-head"><div class="h2">本课知识点</div></div>
        <div class="glass pad"><div v-for="(p, i) in unit.points" :key="i" class="kp"><i>{{ i + 1 }}</i>{{ p }}</div></div>
      </div>

      <div class="acts">
        <button class="btn ghost" @click="toast('正在加载课堂回放…')"><Icon name="video" :size="17" />观看回放</button>
        <router-link to="/homework" class="btn primary"><Icon name="edit" :size="16" />去做作业</router-link>
      </div>
    </template>

    <Sheet v-model="showLeave" title="申请请假">
      <div class="sub" style="margin-bottom: 12px">请假后 30 天内可选择同级别班级补课，也可观看录播。</div>
      <button v-for="r in reasons" :key="r" class="rs" :class="{ on: reason === r }" @click="reason = r"><i /><span>{{ r }}</span></button>
      <button class="btn primary block" style="margin-top: 16px" @click="leave">提交请假</button>
    </Sheet>
  </div>
  <div class="page no-tab" v-else>
    <TopBar title="课程详情" />
    <div class="sub" style="text-align: center; margin-top: 80px">没有找到这节课</div>
  </div>
</template>

<style scoped>
.hero { position: relative; height: 190px; overflow: hidden; margin-top: 4px; }
.hero img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.hero .fade { position: absolute; inset: 0; background: linear-gradient(to top, rgba(4,6,13,.92), rgba(4,6,13,.1) 70%); }
.hin { position: absolute; left: 16px; right: 16px; bottom: 14px; display: flex; flex-direction: column; gap: 6px; }
.lt { font-size: 19px; }
.info { margin-top: 12px; display: flex; flex-direction: column; gap: 4px; }
.irow { display: flex; align-items: center; gap: 10px; padding: 7px 0; font-size: 14px; }
.irow svg:first-child { color: var(--cyan); flex: none; }
.tl { border-top: 1px dashed var(--stroke-soft); margin-top: 4px; padding-top: 12px; }
.tl img { width: 28px; height: 28px; border-radius: 50%; object-fit: cover; }
.tl span { flex: 1; color: var(--text2); }
.ck { width: 100%; display: flex; align-items: center; gap: 12px; padding: 10px 0; text-align: left; font-size: 14px; color: var(--text2); transition: color .2s; }
.ck i { flex: none; width: 22px; height: 22px; border-radius: 8px; display: grid; place-items: center; color: transparent; border: 1.5px solid var(--stroke); transition: all .25s; }
.ck.on { color: var(--text3); }
.ck.on span { text-decoration: line-through; }
.ck.on i { color: #04101e; background: var(--grad-main); border-color: transparent; box-shadow: 0 0 12px rgba(94,231,255,.5); }
.kp { display: flex; gap: 10px; align-items: center; padding: 7px 0; font-size: 14px; }
.kp i { flex: none; width: 22px; height: 22px; border-radius: 8px; display: grid; place-items: center; font-style: normal; font-size: 12px; color: var(--cyan); background: rgba(94,231,255,.14); }
.acts { display: flex; gap: 12px; margin-top: 24px; }
.acts .btn { flex: 1; }
.acts .btn:first-child { flex: .8; }
.cm { display: flex; gap: 12px; }
.cm img { width: 44px; height: 44px; border-radius: 50%; object-fit: cover; flex: none; }
.pf { margin-bottom: 14px; display: flex; flex-direction: column; gap: 6px; }
.pf:last-child { margin: 0; }
.photos { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
.photos img { width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 14px; border: 1px solid var(--stroke); }
.rs { width: 100%; display: flex; align-items: center; gap: 12px; padding: 14px 4px; font-size: 15px; border-bottom: 1px solid var(--stroke-soft); text-align: left; }
.rs i { width: 20px; height: 20px; border-radius: 50%; border: 1.5px solid var(--stroke); position: relative; }
.rs.on i { border-color: var(--cyan); }
.rs.on i::after { content: ''; position: absolute; inset: 3px; border-radius: 50%; background: var(--cyan); box-shadow: 0 0 8px var(--cyan); }
</style>
