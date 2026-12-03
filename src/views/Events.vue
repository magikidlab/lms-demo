<script setup>
import { ref, computed } from 'vue'
import { events, img } from '../data/index.js'
import { store, toast, child, allChildren } from '../store.js'
import Icon from '../components/Icon.vue'
import TopBar from '../components/TopBar.vue'
import Sheet from '../components/Sheet.vue'

const TODAY = new Date('2026-12-02')
const cats = ['全部', '机器人', '编程', '竞赛', '活动']
const cat = ref('全部')
const list = computed(() => events.filter(e => cat.value === '全部' || e.tag === cat.value))
const hero = events[0]
const daysTo = e => Math.max(0, Math.ceil((new Date(e.date) - TODAY) / 864e5))
const mon = e => Number(e.date.slice(5, 7)) + '月'
const day = e => e.date.slice(8, 10)
const fit = (e, c = child.value) => c.age >= e.ageMin && c.age <= e.ageMax
const signed = e => e.signed + (store.eventSigned.includes(e.id) && e.id !== 'e2' ? 1 : 0)
const isSigned = e => store.eventSigned.includes(e.id)
const waitlist = ref([])
const isFull = e => e.status === 'full' || signed(e) >= e.limit

const open = ref(false)
const cur = ref(null)
const pick = ref('')
function openSign(e) {
  if (isSigned(e)) return toast('已报名，赛事前一天会提醒你')
  if (waitlist.value.includes(e.id)) return toast('已在候补队列，有名额会通知你')
  cur.value = e; pick.value = child.value.id; open.value = true
}
const pickChild = computed(() => allChildren.value.find(c => c.id === pick.value))
function confirm() {
  const e = cur.value
  if (isFull(e)) { waitlist.value.push(e.id); toast('已加入候补队列') }
  else { store.eventSigned.push(e.id); toast(`已为${pickChild.value.name}报名成功`) }
  open.value = false
}
const btn = e => isSigned(e) ? '已报名' : waitlist.value.includes(e.id) ? '已候补' : isFull(e) ? '候补' : '报名'
const past = ['w01', 'w04', 'w05', 'w02', 'w03', 'w09']
</script>

<template>
  <div class="page no-tab">
    <TopBar title="赛事与活动" />

    <div class="hero" :style="{ '--ac': hero.color }">
      <div class="hbg" />
      <img :src="img('banners/b4')" class="hbi" />
      <div class="hin">
        <span class="chip amber">精选赛事</span>
        <div class="h1 ht">{{ hero.title }}</div>
        <div class="muted row gap8"><span class="row gap4"><Icon name="calendar" :size="13" />{{ hero.date }}</span><span class="row gap4"><Icon name="pin" :size="13" />{{ hero.place.replace('线下 · ', '') }}</span></div>
        <div class="cd row gap12">
          <div class="cdn"><b class="grad-text">{{ daysTo(hero) }}</b><span>天后开赛</span></div>
          <button class="btn sm" :class="isSigned(hero) ? 'ghost' : 'primary'" @click="openSign(hero)">{{ btn(hero) }}</button>
        </div>
      </div>
    </div>

    <div class="hscroll tagrow">
      <button v-for="t in cats" :key="t" class="chip tg" :class="{ cyan: cat === t }" @click="cat = t">{{ t }}</button>
    </div>

    <div v-for="e in list" :key="e.id" class="glass pad ev" :style="{ '--ac': e.color }">
      <div class="row gap12" style="align-items:flex-start">
        <div class="dt">
          <small>{{ mon(e) }}</small><b>{{ day(e) }}</b>
        </div>
        <div class="grow">
          <div class="row gap8" style="flex-wrap:wrap">
            <span class="chip" :style="{ color: e.color, borderColor: e.color + '55', background: e.color + '18' }">{{ e.tag }}</span>
            <span class="chip" :class="fit(e) ? 'lime' : 'coral'">{{ fit(e) ? child.name + ' 适合参加' : '年龄不符' }}</span>
          </div>
          <div class="et">{{ e.title }}</div>
          <div class="muted row gap4"><Icon name="pin" :size="12" />{{ e.place }}</div>
          <div class="muted row gap4" style="margin-top:2px"><Icon name="users" :size="12" />适龄 {{ e.ageMin }}–{{ e.ageMax }} 岁</div>
        </div>
      </div>
      <p class="sub clamp2" style="margin:10px 0">{{ e.desc }}</p>
      <div class="row gap12">
        <div class="grow">
          <div class="row between muted" style="margin-bottom:5px"><span>报名进度</span><span>{{ signed(e) }} / {{ e.limit }}</span></div>
          <div class="bar"><i :style="{ width: Math.min(100, signed(e) / e.limit * 100) + '%', background: isFull(e) ? 'linear-gradient(90deg,#ff7a8a,#ffc766)' : undefined }" /></div>
        </div>
        <button class="btn sm" :class="isSigned(e) || waitlist.includes(e.id) ? 'ghost' : isFull(e) ? 'ghost' : 'primary'" :style="isFull(e) && !isSigned(e) ? { color: '#ffc766' } : {}" @click="openSign(e)">
          <Icon v-if="isSigned(e)" name="check" :size="15" />{{ btn(e) }}
        </button>
      </div>
    </div>
    <div v-if="!list.length" class="muted" style="text-align:center;padding:40px 0">暂时没有这类活动</div>

    <div class="sec">
      <div class="sec-head"><div class="h2">往期精彩</div><span class="muted">2026 秋季</span></div>
      <div class="hscroll">
        <router-link v-for="id in past" :key="id" :to="`/work/${id}`" class="pg glass press"><img :src="img('works/' + id)" /></router-link>
      </div>
    </div>

    <Sheet v-model="open" title="确认报名">
      <template v-if="cur">
        <div class="glass flat pad" style="border-radius:18px">
          <div style="font-weight:600">{{ cur.title }}</div>
          <div class="muted" style="margin-top:4px">{{ cur.date }} · {{ cur.place }}</div>
        </div>
        <div class="muted" style="margin:14px 0 8px">选择参赛的孩子</div>
        <div class="col-list">
          <button v-for="c in allChildren" :key="c.id" class="kid glass flat" :class="{ on: pick === c.id }" @click="pick = c.id">
            <img :src="img('avatars/' + c.avatar)" />
            <div class="grow" style="text-align:left"><b>{{ c.name }}</b><div class="muted">{{ c.age }} 岁</div></div>
            <span class="chip" :class="fit(cur, c) ? 'lime' : 'coral'">{{ fit(cur, c) ? '年龄符合' : '年龄不符' }}</span>
          </button>
        </div>
        <div v-if="pickChild && !fit(cur, pickChild)" class="warn">{{ pickChild.name }} 的年龄不在 {{ cur.ageMin }}–{{ cur.ageMax }} 岁范围，主办方可能会取消资格。</div>
        <div v-if="isFull(cur)" class="warn">名额已满，确认后将进入候补队列，有空位按顺序通知。</div>
        <button class="btn primary block" style="margin-top:16px" @click="confirm">{{ isFull(cur) ? '加入候补' : '确认报名（免费）' }}</button>
      </template>
    </Sheet>
  </div>
</template>

<style scoped>
.hero { position: relative; margin-top: 4px; border-radius: 26px; overflow: hidden; min-height: 210px; border: 1px solid var(--stroke); box-shadow: 0 16px 40px rgba(0,0,0,.4), 0 0 40px color-mix(in srgb, var(--ac) 20%, transparent); }
.hbi { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.hbg { position: absolute; inset: 0; z-index: 1; background: linear-gradient(95deg, rgba(4,6,13,.92) 30%, rgba(4,6,13,.35) 80%); }
.hin { position: relative; z-index: 2; padding: 18px; display: flex; flex-direction: column; gap: 8px; align-items: flex-start; }
.ht { font-size: 21px; max-width: 78%; line-height: 1.25; }
.cd { width: 100%; justify-content: space-between; margin-top: 8px; }
.cdn { display: flex; align-items: baseline; gap: 6px; font-size: 12px; color: var(--text2); }
.cdn b { font-size: 36px; line-height: 1; }
.tagrow { margin-top: 16px; }
.tg { font-size: 12.5px; padding: 6px 14px; }
.ev { margin-top: 12px; }
.dt { width: 54px; height: 62px; flex: none; border-radius: 16px; display: flex; flex-direction: column; align-items: center; justify-content: center; color: var(--ac); background: color-mix(in srgb, var(--ac) 15%, transparent); border: 1px solid color-mix(in srgb, var(--ac) 40%, transparent); }
.dt small { font-size: 11px; opacity: .85; }
.dt b { font-size: 24px; line-height: 1.1; }
.et { font-size: 16px; font-weight: 650; margin: 8px 0 4px; line-height: 1.3; }
.pg { flex: none; width: 150px; border-radius: 16px; overflow: hidden; aspect-ratio: 4/3; }
.pg img { width: 100%; height: 100%; object-fit: cover; }
.col-list { display: flex; flex-direction: column; gap: 8px; }
.kid { display: flex; align-items: center; gap: 12px; padding: 10px 12px; border-radius: 16px; width: 100%; }
.kid img { width: 40px; height: 40px; border-radius: 50%; }
.kid.on { border-color: var(--cyan); box-shadow: 0 0 0 1px var(--cyan), 0 0 20px rgba(94,231,255,.3); }
.warn { margin-top: 12px; padding: 10px 12px; font-size: 12.5px; color: var(--amber); background: rgba(255,199,102,.1); border: 1px solid rgba(255,199,102,.25); border-radius: 12px; }
</style>
