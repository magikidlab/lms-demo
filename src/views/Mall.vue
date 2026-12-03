<script setup>
import { ref, computed } from 'vue'
import { mallItems, img } from '../data/index.js'
import { store, stars, spendStars, toast } from '../store.js'
import Icon from '../components/Icon.vue'
import TopBar from '../components/TopBar.vue'
import Sheet from '../components/Sheet.vue'

const earn = [
  { icon: 'book', t: '完成一节课', v: '+10' }, { icon: 'edit', t: '提交作业', v: '+10' },
  { icon: 'rocket', t: '发布作品', v: '+20' }, { icon: 'flame', t: '每日打卡', v: '+10~50' },
  { icon: 'trophy', t: '赛事获奖', v: '+100' }, { icon: 'users', t: '邀请好友', v: '+200' }
]
const open = ref(false)
const cur = ref(null)
const ship = ref('自提')
const burst = ref(false)

function ask(it) {
  if (stars.value < it.cost) return toast('星星不够哦，去打卡或上课赚星星吧')
  cur.value = it; ship.value = '自提'; open.value = true
}
function redeem() {
  const it = cur.value
  if (!spendStars(it.cost)) { open.value = false; return toast('星星不够哦') }
  store.redeemed.push({ id: it.id, ship: ship.value, date: '2026-12-02', no: 'XJ' + String(Date.now()).slice(-6) })
  open.value = false
  burst.value = true
  setTimeout(() => (burst.value = false), 1600)
  toast(`兑换成功：${it.title}`)
}
const records = computed(() => [...store.redeemed].reverse().map(r => ({ ...r, item: mallItems.find(m => m.id === (r.id || r)) })).filter(r => r.item))
const tagColor = { 热门: 'coral', 限量: 'magenta', 新品: 'lime' }
const dots = Array.from({ length: 22 }, (_, i) => ({ a: (i / 22) * 360, d: 90 + (i % 4) * 28, c: ['#5ee7ff', '#ffc766', '#ff6bd6', '#7dffb2', '#8b7bff'][i % 5], s: 6 + (i % 3) * 3 }))
</script>

<template>
  <div class="page no-tab">
    <TopBar title="星星商城" />

    <div class="bal glass pad">
      <div class="row between">
        <div>
          <div class="muted">我的星星</div>
          <div class="num row gap8"><Icon name="star" :size="30" fill style="color:#ffc766;filter:drop-shadow(0 0 8px #ffc766)" /><span class="grad-text">{{ stars }}</span></div>
        </div>
        <router-link to="/checkin" class="btn sm primary"><Icon name="flame" :size="15" />去打卡</router-link>
      </div>
      <div class="earn">
        <div v-for="e in earn" :key="e.t" class="ea"><Icon :name="e.icon" :size="18" /><span>{{ e.t }}</span><b>{{ e.v }}</b></div>
      </div>
    </div>

    <div class="sec">
      <div class="sec-head"><div class="h2">兑换好礼</div><span class="muted">{{ mallItems.length }} 件</span></div>
      <div class="grid">
        <div v-for="it in mallItems" :key="it.id" class="it glass press">
          <div class="im">
            <img :src="img('mall/' + it.img)" :alt="it.title" />
            <span v-if="it.tag" class="chip tag" :class="tagColor[it.tag]">{{ it.tag }}</span>
          </div>
          <div class="ii">
            <div class="tt clamp2">{{ it.title }}</div>
            <div class="row between">
              <span class="row gap4 cost" :class="{ no: stars < it.cost }"><Icon name="star" :size="14" fill />{{ it.cost }}</span>
              <button class="btn sm" :class="stars >= it.cost ? 'primary' : 'ghost'" style="height:30px;padding:0 14px" @click="ask(it)">兑换</button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="sec">
      <div class="sec-head"><div class="h2">我的兑换记录</div></div>
      <div v-if="records.length" class="glass recs">
        <div v-for="r in records" :key="r.no || r.id" class="rec">
          <img :src="img('mall/' + r.item.img)" />
          <div class="grow">
            <div style="font-weight:600;font-size:14px">{{ r.item.title }}</div>
            <div class="muted">{{ r.date || '2026-12-02' }} · {{ r.ship || '校区自提' }}{{ r.no ? ' · ' + r.no : '' }}</div>
          </div>
          <span class="chip lime">待领取</span>
        </div>
      </div>
      <div v-else class="glass pad empty">
        <img :src="img('misc/empty')" />
        <div class="muted">还没有兑换记录，攒星星换个礼物吧</div>
      </div>
    </div>

    <Sheet v-model="open" title="确认兑换">
      <template v-if="cur">
        <div class="row gap12 glass flat pad" style="border-radius:18px">
          <img :src="img('mall/' + cur.img)" class="sim" />
          <div class="grow"><div style="font-weight:600">{{ cur.title }}</div>
            <div class="row gap4 cost" style="margin-top:6px"><Icon name="star" :size="15" fill />{{ cur.cost }}<span class="muted" style="margin-left:8px">余额 {{ stars }} → {{ stars - cur.cost }}</span></div></div>
        </div>
        <div class="muted" style="margin:14px 0 8px">收货方式</div>
        <div class="row gap8">
          <button v-for="s in ['自提', '快递']" :key="s" class="sp glass flat" :class="{ on: ship === s }" @click="ship = s">
            <Icon :name="s === '自提' ? 'pin' : 'gift'" :size="18" />{{ s === '自提' ? '校区自提' : '快递到家' }}
          </button>
        </div>
        <div class="muted" style="margin-top:10px;font-size:12px">{{ ship === '自提' ? '下次上课时到前台领取，免运费。' : '快递预计 3–5 个工作日送达，到付运费。' }}</div>
        <button class="btn primary block" style="margin-top:16px" @click="redeem">确认兑换</button>
      </template>
    </Sheet>

    <Transition name="bst">
      <div v-if="burst" class="burst">
        <i v-for="(d, i) in dots" :key="i" :style="{ '--a': d.a + 'deg', '--d': d.d + 'px', background: d.c, width: d.s + 'px', height: d.s + 'px', animationDelay: (i % 5) * 30 + 'ms' }" />
        <div class="ok glass"><Icon name="check" :size="38" :sw="2.6" /></div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.bal { margin-top: 4px; background: linear-gradient(135deg, rgba(255,199,102,.18), rgba(139,123,255,.14) 60%, rgba(94,231,255,.1)); }
.num { font-size: 40px; font-weight: 800; line-height: 1.2; }
.earn { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-top: 14px; }
.ea { display: flex; flex-direction: column; align-items: center; gap: 3px; padding: 10px 4px; border-radius: 14px; background: rgba(255,255,255,.06); border: 1px solid var(--stroke-soft); font-size: 11.5px; color: var(--text2); }
.ea b { color: var(--amber); font-size: 13px; }
.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.it { overflow: hidden; border-radius: 20px; }
.im { position: relative; aspect-ratio: 1; }
.im img { width: 100%; height: 100%; object-fit: cover; }
.tag { position: absolute; left: 8px; top: 8px; backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); }
.ii { padding: 10px 12px 12px; }
.tt { font-size: 13.5px; font-weight: 600; min-height: 36px; line-height: 1.35; margin-bottom: 8px; }
.cost { color: var(--amber); font-weight: 700; font-size: 15px; }
.cost.no { color: var(--text3); }
.recs { padding: 4px 14px; }
.rec { display: flex; align-items: center; gap: 12px; padding: 12px 0; }
.rec + .rec { border-top: 1px solid var(--stroke-soft); }
.rec img { width: 48px; height: 48px; border-radius: 12px; object-fit: cover; }
.empty { text-align: center; }
.empty img { width: 180px; margin: 0 auto 8px; }
.sim { width: 64px; height: 64px; border-radius: 14px; object-fit: cover; flex: none; }
.sp { flex: 1; height: 48px; border-radius: 14px; display: flex; align-items: center; justify-content: center; gap: 6px; font-size: 14px; color: var(--text2); }
.sp.on { color: var(--cyan); border-color: var(--cyan); box-shadow: 0 0 18px rgba(94,231,255,.3); }
.burst { position: absolute; inset: 0; z-index: 150; display: grid; place-items: center; pointer-events: none; }
.burst i { position: absolute; border-radius: 50%; animation: fly 1.2s cubic-bezier(.1,.8,.3,1) forwards; box-shadow: 0 0 10px currentColor; }
@keyframes fly { from { transform: rotate(var(--a)) translateY(0) scale(.4); opacity: 1; } to { transform: rotate(var(--a)) translateY(calc(var(--d) * -1)) scale(1); opacity: 0; } }
.ok { width: 84px; height: 84px; border-radius: 50%; display: grid; place-items: center; color: var(--lime); animation: pop .5s both; box-shadow: 0 0 50px rgba(125,255,178,.5), inset 0 1px 0 rgba(255,255,255,.3); }
.bst-leave-active { transition: opacity .4s; } .bst-leave-to { opacity: 0; }
</style>
