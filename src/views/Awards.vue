<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import TopBar from '../components/TopBar.vue'
import Icon from '../components/Icon.vue'
import Sheet from '../components/Sheet.vue'
import { child as childRef, childData as dataRef, toast } from '../store.js'
import { img } from '../data/index.js'

const router = useRouter()
const kid = computed(() => childRef.value)
const awards = computed(() => dataRef.value.awards)

const cat = a => (a.title.includes('证书') ? '证书' : a.rank === '徽章' || a.rank === '荣誉' ? '徽章' : '赛事')
const levelMap = { 全国: '国家', 市级: '市', 区级: '区', 校内: '校内' }
const summary = computed(() => ['国家', '市', '区', '校内'].map(k => ({ k, n: awards.value.filter(a => levelMap[a.level] === k).length })))

const filters = ['全部', '赛事', '证书', '徽章']
const cur = ref('全部')
const list = computed(() => awards.value.filter(a => cur.value === '全部' || cat(a) === cur.value))

const sel = ref(null)
const show = ref(false)
function open(a) { sel.value = a; show.value = true }
function cert() { show.value = false; router.push(`/certificate/${sel.value.id}`) }

const locked = computed(() => [
  { title: '连续学习 60 天', hint: `当前已连续 ${kid.value.streak} 天，继续加油`, icon: 'a05' },
  { title: '首个 Python 作品', hint: '完成 Python 启蒙课程并发布一个作品', icon: 'a08' },
  { title: '满分达人', hint: '在任意等级考试中获得满分 3 次', icon: 'a06' },
  { title: '冠军之星', hint: '获得省级及以上赛事一等奖', icon: 'a03' }
])
</script>

<template>
  <div class="page no-tab">
    <TopBar title="获奖荣誉" />

    <section class="sum glass">
      <img class="sum-glow" :src="img('misc/hero-glow')" alt="" />
      <div class="row gap12" style="position:relative">
        <div class="trophy"><img :src="img('awards/a01')" alt="" /></div>
        <div>
          <div class="sub">{{ kid.name }} 已获得</div>
          <div class="big"><b class="grad-text mono">{{ awards.length }}</b><span>项荣誉</span></div>
        </div>
      </div>
      <div class="lv-grid">
        <div v-for="s in summary" :key="s.k"><b class="mono">{{ s.n }}</b><span>{{ s.k }}级</span></div>
      </div>
    </section>

    <div class="row gap8 filters">
      <button v-for="f in filters" :key="f" class="chip fl" :class="{ cyan: cur === f }" @click="cur = f">{{ f }}</button>
    </div>

    <div v-if="list.length" class="grid">
      <button v-for="a in list" :key="a.id" class="tile glass press" @click="open(a)">
        <div class="t-img" :style="{ '--g': a.color }"><img :src="img('awards/' + a.icon)" :alt="a.title" /></div>
        <div class="t-t clamp2">{{ a.title }}</div>
        <div class="row between" style="width:100%"><span class="chip" :style="{ color: a.color, borderColor: a.color + '55', background: a.color + '18' }">{{ a.level }}</span><span class="muted">{{ a.date.slice(2) }}</span></div>
      </button>
    </div>
    <div v-else class="empty glass">
      <img :src="img('misc/empty')" alt="" />
      <div class="sub">{{ awards.length ? '这个分类下暂时没有荣誉' : `${kid.name} 还没有获奖，参加比赛来赢取第一枚勋章吧` }}</div>
      <button v-if="!awards.length" class="btn primary sm" @click="router.push('/events')">看看赛事活动</button>
    </div>

    <section class="sec">
      <div class="sec-head"><div class="h2">待解锁</div><span class="muted">{{ locked.length }} 枚</span></div>
      <div class="grid">
        <div v-for="a in locked" :key="a.title" class="tile lk glass flat">
          <div class="t-img"><img :src="img('awards/' + a.icon)" alt="" /><span class="lock"><Icon name="lock" :size="16" /></span></div>
          <div class="t-t">{{ a.title }}</div>
          <div class="muted hint">{{ a.hint }}</div>
        </div>
      </div>
    </section>

    <Sheet v-model="show" title="荣誉详情">
      <div v-if="sel" class="det">
        <div class="d-img" :style="{ '--g': sel.color }"><img :src="img('awards/' + sel.icon)" :alt="sel.title" /></div>
        <div class="h2" style="margin:10px 0 6px">{{ sel.title }}</div>
        <div class="row gap8" style="justify-content:center">
          <span class="chip" :style="{ color: sel.color, borderColor: sel.color + '55', background: sel.color + '18' }">{{ sel.rank }}</span>
          <span class="chip">{{ sel.level }}</span>
          <span class="chip">{{ sel.date }}</span>
        </div>
        <p class="sub" style="margin:14px 8px 20px">{{ sel.desc }}</p>
        <div class="row gap12">
          <button class="btn ghost grow" @click="toast('已生成分享海报')"><Icon name="share" :size="18" />分享</button>
          <button class="btn primary grow" @click="cert"><Icon name="cert" :size="18" />查看证书</button>
        </div>
      </div>
    </Sheet>
  </div>
</template>

<style scoped>
.sum { position: relative; overflow: hidden; padding: 18px 16px 14px; margin-top: 4px; background: linear-gradient(150deg, rgba(255,199,102,.2), rgba(139,123,255,.14) 60%, rgba(255,255,255,.04)); }
.sum-glow { position: absolute; right: -150px; top: -190px; width: 420px; opacity: .5; pointer-events: none; }
.trophy { width: 68px; height: 68px; display: grid; place-items: center; border-radius: 50%; background: radial-gradient(circle, rgba(255,199,102,.35), transparent 70%); }
.trophy img { width: 58px; filter: drop-shadow(0 0 12px #ffc766); }
.big { display: flex; align-items: baseline; gap: 6px; }
.big b { font-size: 40px; line-height: 1.1; }
.big span { color: var(--text2); font-size: 14px; }
.lv-grid { position: relative; display: grid; grid-template-columns: repeat(4, 1fr); margin-top: 14px; padding-top: 12px; border-top: 1px solid var(--stroke-soft); text-align: center; }
.lv-grid b { display: block; font-size: 20px; }
.lv-grid span { font-size: 11.5px; color: var(--text2); }
.filters { margin: 16px 0 14px; }
.fl { padding: 6px 16px; font-size: 13px; }
.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.tile { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 14px 12px 12px; border-radius: 22px; text-align: center; }
.t-img { position: relative; width: 92px; height: 92px; display: grid; place-items: center; border-radius: 50%; background: radial-gradient(circle, color-mix(in srgb, var(--g, #fff) 32%, transparent), transparent 70%); }
.t-img img { width: 78px; filter: drop-shadow(0 0 12px var(--g, transparent)); }
.t-t { font-size: 13px; font-weight: 600; line-height: 1.35; min-height: 35px; }
.lk { opacity: .75; }
.lk .t-img img { filter: grayscale(1) brightness(.6); opacity: .6; }
.lk .t-t { min-height: 0; color: var(--text2); }
.hint { line-height: 1.4; font-size: 11px; }
.lock { position: absolute; right: 4px; bottom: 6px; width: 28px; height: 28px; display: grid; place-items: center; border-radius: 50%; background: rgba(10,14,30,.8); border: 1px solid var(--stroke); }
.empty { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 18px 16px 20px; text-align: center; }
.empty img { width: 150px; }
.det { text-align: center; }
.d-img { width: 170px; height: 170px; margin: 0 auto; display: grid; place-items: center; border-radius: 50%; background: radial-gradient(circle, color-mix(in srgb, var(--g) 40%, transparent), transparent 70%); animation: pop .5s ease; }
.d-img img { width: 140px; filter: drop-shadow(0 0 20px var(--g)); }
</style>
