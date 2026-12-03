<script setup>
import { ref, computed } from 'vue'
import Icon from '../components/Icon.vue'
import TopBar from '../components/TopBar.vue'
import Sheet from '../components/Sheet.vue'
import { img } from '../data/index.js'
import { courseMap } from '../data/courses.js'
import { faqs, packages } from '../data/extra.js'
import { store, child, childData, allChildren, toast } from '../store.js'

const TODAY = '2026-12-02'
const addDays = (s, n) => {
  const [y, m, d] = s.split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10)
}
const daysTo = s => Math.round((Date.parse(s) - Date.parse(TODAY)) / 86400000)
const kidName = id => allChildren.value.find(c => c.id === id)?.name || child.value.name

const orders = computed(() => {
  const base = childData.value.orders.map(o => ({ ...o }))
  const extra = store.enrolled.map((e, i) => {
    const obj = typeof e === 'string' ? { course: e } : e
    if (obj.child && obj.child !== store.childId) return null
    const c = courseMap[obj.course]
    if (!c) return null
    const pkg = typeof obj.pkg === 'string' ? packages.find(p => p.id === obj.pkg) : obj.pkg
    const total = pkg?.lessons ?? c.lessons
    return { id: 'new' + i, course: c.id, child: obj.child || store.childId, total, left: total, price: Math.round((c.price * total) / c.lessons * (1 - (pkg?.off || 0))), status: '新报名', expire: addDays(TODAY, 240), date: TODAY, isNew: true }
  }).filter(Boolean)
  return [...base, ...extra]
})

const totalLeft = computed(() => orders.value.reduce((s, o) => s + o.left, 0))
const totalAll = computed(() => orders.value.reduce((s, o) => s + o.total, 0))
const warn = computed(() => {
  const low = orders.value.filter(o => o.left > 0 && o.left <= 6)
  const soon = orders.value.filter(o => daysTo(o.expire) <= 90)
  const parts = []
  if (low.length) parts.push(`《${courseMap[low[0].course].title}》仅剩 ${low[0].left} 节课`)
  if (soon.length) parts.push(`《${courseMap[soon[0].course].title}》将在 ${daysTo(soon[0].expire)} 天后到期`)
  return parts
})

const rule = faqs.find(f => f.q.includes('退款'))
const rules = [
  '未使用的课时可在有效期内申请退款，已用课时按原价折算，优惠金额同步扣除',
  '同一家庭的兄弟姐妹之间可免费转让剩余课时，不可转让给他人',
  '退款审核 1–3 个工作日，原路退回支付账户'
]
const refundOpen = ref(false)
const ro = ref(null)
const sent = ref([])
function openRefund(o) { ro.value = o; refundOpen.value = true }
function doRefund() {
  sent.value.push(ro.value.id)
  refundOpen.value = false
  toast('申请已提交，课程顾问将在 24 小时内联系你')
}
function doTransfer() {
  refundOpen.value = false
  toast('转让申请已提交，请在家长端确认接收')
}

const coupons = ref([
  { id: 'cp1', amt: '¥300', unit: '', name: '新学期立减券', rule: '满 3000 元可用 · 全部课程', exp: '2026-12-31', color: '#5ee7ff', state: 'have' },
  { id: 'cp2', amt: '9', unit: '折', name: '兄弟姐妹同报优惠', rule: '二孩同时报名自动抵扣', exp: '2027-02-28', color: '#ff6bd6', state: 'have' },
  { id: 'cp3', amt: '¥100', unit: '', name: '机器人套件抵扣券', rule: '购买回家练习套件可用', exp: '2027-01-15', color: '#ffc766', state: 'claim' }
])
function useCoupon(c) {
  if (c.state === 'claim') { c.state = 'have'; toast('领取成功，已放入卡包') }
  else toast('选课付款时将自动使用')
}
</script>

<template>
  <div class="page no-tab">
    <TopBar title="课时与订单" />

    <div class="sum glass">
      <div class="sum-top">
        <div>
          <div class="muted">{{ child.name }} 的剩余课时</div>
          <div class="big"><span class="grad-text">{{ totalLeft }}</span><small>节 / 共 {{ totalAll }} 节</small></div>
        </div>
        <router-link to="/learn" class="btn ghost sm">查看课表</router-link>
      </div>
      <div class="bar"><i :style="{ width: (totalAll ? ((totalAll - totalLeft) / totalAll) * 100 : 0) + '%' }" /></div>
      <div v-if="warn.length" class="warn">
        <Icon name="bell" :size="15" />
        <div><div v-for="w in warn" :key="w">{{ w }}，建议提前续费</div></div>
      </div>
      <div v-else-if="orders.length" class="ok"><Icon name="check" :size="15" />课时充足，暂无到期提醒</div>
    </div>

    <div v-if="orders.length" class="sec">
      <div class="sec-head"><div class="h2">我的订单</div><span class="muted">{{ orders.length }} 个</span></div>
      <div class="col">
        <div v-for="o in orders" :key="o.id" class="oc glass" :style="{ '--ac': courseMap[o.course].color }">
          <div class="oc-top">
            <img :src="img('courses/' + courseMap[o.course].cover)" alt="" />
            <div class="grow">
              <div class="ttl clamp2">{{ courseMap[o.course].title }}</div>
              <div class="tags">
                <span class="chip" :class="o.isNew ? 'lime' : 'cyan'">{{ o.status }}</span>
                <span class="chip"><Icon name="user" :size="11" />{{ kidName(o.child) }}</span>
              </div>
            </div>
          </div>
          <div class="prog">
            <div class="row between"><span class="muted">课时进度</span><span class="pv">已上 {{ o.total - o.left }} / {{ o.total }}　剩余 <b>{{ o.left }}</b></span></div>
            <div class="bar"><i :style="{ width: ((o.total - o.left) / o.total) * 100 + '%', background: `linear-gradient(90deg, ${courseMap[o.course].color}, #8b7bff)` }" /></div>
          </div>
          <div class="meta">
            <div><span class="muted">有效期至</span><b :class="{ red: daysTo(o.expire) <= 90 }">{{ o.expire }}</b></div>
            <div><span class="muted">订单金额</span><b>¥{{ o.price.toLocaleString() }}</b></div>
            <div><span class="muted">下单日期</span><b>{{ (o.date || TODAY).slice(2) }}</b></div>
          </div>
          <div class="acts">
            <router-link :to="`/course/${o.course}`" class="btn primary sm">续费</router-link>
            <router-link to="/learn" class="btn ghost sm">查看课表</router-link>
            <button v-if="!sent.includes(o.id)" class="more" @click="openRefund(o)">退款 / 转让</button>
            <span v-else class="chip amber more">申请处理中</span>
          </div>
        </div>
      </div>
    </div>
    <div v-else class="empty glass flat">
      <img :src="img('misc/empty')" alt="" />
      <p>{{ child.name }} 还没有订单，先来选一门课吧</p>
      <router-link to="/courses" class="btn primary sm">去选课</router-link>
    </div>

    <button class="inv glass flat press" @click="toast('电子发票已发送至绑定邮箱')">
      <span class="ic"><Icon name="cert" :size="20" /></span>
      <div class="grow"><div class="ttl">电子发票</div><div class="muted">支持个人 / 企业抬头，一键发送到邮箱</div></div>
      <Icon name="chevron" :size="16" />
    </button>

    <div class="sec">
      <div class="sec-head"><div class="h2">优惠券</div><span class="muted">{{ coupons.filter(c => c.state === 'have').length }} 张可用</span></div>
      <div class="col">
        <div v-for="c in coupons" :key="c.id" class="tk glass" :style="{ '--ac': c.color }">
          <div class="tk-l"><b>{{ c.amt }}<small>{{ c.unit }}</small></b><span>优惠券</span></div>
          <div class="tk-r">
            <div class="grow">
              <div class="ttl">{{ c.name }}</div>
              <div class="muted">{{ c.rule }}</div>
              <div class="muted">有效期至 {{ c.exp }}</div>
            </div>
            <button class="btn sm" :class="c.state === 'claim' ? 'primary' : 'ghost'" @click="useCoupon(c)">{{ c.state === 'claim' ? '领取' : '去使用' }}</button>
          </div>
        </div>
      </div>
    </div>

    <Sheet v-model="refundOpen" title="退款 / 转让说明">
      <div v-if="ro" class="rf">
        <div class="glass flat pad">
          <div class="ttl">{{ courseMap[ro.course].title }}</div>
          <div class="muted">剩余 {{ ro.left }} 课时 · 有效期至 {{ ro.expire }}</div>
        </div>
        <p v-if="rule" class="sub" style="margin: 0"><b>{{ rule.q }}</b><br />{{ rule.a }}</p>
        <ul class="rules"><li v-for="r in rules" :key="r"><Icon name="check" :size="13" :sw="2.6" />{{ r }}</li></ul>
        <div class="row gap8">
          <button class="btn ghost grow" @click="doTransfer">转让给兄弟姐妹</button>
          <button class="btn primary grow" @click="doRefund">申请退款</button>
        </div>
      </div>
    </Sheet>
  </div>
</template>

<style scoped>
.sum { margin-top: 6px; padding: 18px 16px; border-radius: 26px; display: flex; flex-direction: column; gap: 14px; background: linear-gradient(150deg, rgba(94,231,255,.18), rgba(139,123,255,.12) 55%, rgba(255,107,214,.1)); }
.sum-top { display: flex; justify-content: space-between; align-items: flex-end; }
.big { display: flex; align-items: baseline; gap: 6px; }
.big .grad-text { font-size: 46px; font-weight: 800; line-height: 1.1; }
.big small { font-size: 12px; color: var(--text2); }
.warn, .ok { display: flex; gap: 8px; align-items: flex-start; padding: 10px 12px; border-radius: 14px; font-size: 12.5px; line-height: 1.55; }
.warn { color: var(--amber); background: rgba(255,199,102,.1); border: 1px solid rgba(255,199,102,.28); }
.warn svg { flex: none; margin-top: 2px; }
.ok { color: var(--lime); align-items: center; background: rgba(125,255,178,.08); border: 1px solid rgba(125,255,178,.25); }

.col { display: flex; flex-direction: column; gap: 12px; }
.oc { padding: 14px; border-radius: 22px; display: flex; flex-direction: column; gap: 12px; }
.oc::before { content: ''; position: absolute; left: 14px; right: 14px; top: 0; height: 2px; background: linear-gradient(90deg, transparent, var(--ac), transparent); }
.oc-top { display: flex; gap: 12px; align-items: center; }
.oc-top img { width: 88px; height: 62px; border-radius: 12px; object-fit: cover; flex: none; }
.ttl { font-size: 14.5px; font-weight: 600; line-height: 1.35; }
.tags { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 7px; }
.prog { display: flex; flex-direction: column; gap: 7px; }
.pv { font-size: 12px; color: var(--text2); }
.pv b { color: var(--cyan); font-size: 14px; }
.meta { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; padding: 10px 4px 0; border-top: 1px dashed var(--stroke-soft); }
.meta div { display: flex; flex-direction: column; gap: 2px; }
.meta .muted { font-size: 11px; }
.meta b { font-size: 13px; font-weight: 600; }
.meta b.red { color: var(--coral); }
.acts { display: flex; align-items: center; gap: 8px; }
.acts .more { margin-left: auto; font-size: 12px; color: var(--text2); text-decoration: underline; text-underline-offset: 3px; }
.acts .chip.more { text-decoration: none; }

.inv { display: flex; align-items: center; gap: 12px; width: 100%; margin-top: 20px; padding: 14px; border-radius: 20px; text-align: left; }
.inv .ic { width: 42px; height: 42px; border-radius: 14px; display: grid; place-items: center; color: var(--violet); background: rgba(139,123,255,.14); border: 1px solid rgba(139,123,255,.35); flex: none; }

.tk { --x: 92px; display: flex; padding: 0; border-radius: 20px; overflow: visible;
  -webkit-mask: radial-gradient(circle 9px at var(--x) 0, #0000 98%, #000), radial-gradient(circle 9px at var(--x) 100%, #0000 98%, #000); -webkit-mask-composite: source-in;
  mask: radial-gradient(circle 9px at var(--x) 0, #0000 98%, #000), radial-gradient(circle 9px at var(--x) 100%, #0000 98%, #000); mask-composite: intersect; }
.tk-l { width: var(--x); flex: none; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; padding: 14px 0; background: linear-gradient(160deg, color-mix(in srgb, var(--ac) 35%, transparent), color-mix(in srgb, var(--ac) 8%, transparent)); border-right: 1.5px dashed rgba(255,255,255,.25); border-radius: 20px 0 0 20px; }
.tk-l b { font-size: 25px; font-weight: 800; color: var(--ac); text-shadow: 0 0 16px var(--ac); line-height: 1.1; }
.tk-l b small { font-size: 13px; margin-left: 1px; }
.tk-l span { font-size: 10.5px; color: var(--text2); }
.tk-r { flex: 1; min-width: 0; display: flex; align-items: center; gap: 8px; padding: 12px 14px; }
.tk-r .muted { font-size: 11px; line-height: 1.5; }

.empty { margin-top: 20px; padding: 22px 16px 20px; text-align: center; display: flex; flex-direction: column; align-items: center; gap: 12px; border-radius: 24px; }
.empty img { width: 70%; max-width: 240px; }
.empty p { margin: 0; color: var(--text2); font-size: 13.5px; }

.rf { display: flex; flex-direction: column; gap: 12px; }
.rules { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 8px; }
.rules li { display: flex; gap: 8px; align-items: flex-start; font-size: 12.5px; line-height: 1.55; color: var(--text2); }
.rules li svg { flex: none; margin-top: 3px; color: var(--lime); }
</style>
