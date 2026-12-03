<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import Icon from '../components/Icon.vue'
import TopBar from '../components/TopBar.vue'
import { courseMap } from '../data/courses.js'
import { img, campuses } from '../data/index.js'
import { store, child, allChildren, toast } from '../store.js'

const route = useRoute()
const router = useRouter()
const c = computed(() => courseMap[route.params.id])

const kidId = ref(child.value.id)
const campus = ref(campuses[0].id)
const dateIdx = ref(0)
const slot = ref('')
const phone = ref('')

const days = Array.from({ length: 7 }, (_, i) => {
  const d = new Date(); d.setDate(d.getDate() + i + 1)
  return { d: `${d.getMonth() + 1}/${d.getDate()}`, w: '日一二三四五六'[d.getDay()], full: `${d.getMonth() + 1} 月 ${d.getDate()} 日 周${'日一二三四五六'[d.getDay()]}` }
})
const slots = ['09:30', '10:30', '14:00', '15:30', '16:30', '19:00']
const full = (di, si) => (di * 3 + si) % 5 === 0
const pickDate = i => { dateIdx.value = i; if (slot.value && full(i, slots.indexOf(slot.value))) slot.value = '' }

const done = ref(null)

function submit() {
  if (!slot.value) return toast('请选择试听时间')
  if (!/^1\d{10}$/.test(phone.value.trim())) return toast('请输入正确的 11 位手机号')
  const no = 'TY' + String(Date.now()).slice(-8)
  const kid = allChildren.value.find(k => k.id === kidId.value)
  const cp = campuses.find(x => x.id === campus.value)
  const rec = { id: no, course: c.value.id, child: kidId.value, childName: kid.name, campus: cp.name, addr: cp.addr, date: days[dateIdx.value].full, slot: slot.value, phone: phone.value.trim() }
  store.trials.push(rec)
  done.value = rec
  toast('预约成功')
}

const N = 21
const cells = computed(() => {
  let s = (done.value ? [...done.value.id].reduce((a, ch) => a * 31 + ch.charCodeAt(0), 7) : 1) >>> 0
  const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296)
  const out = []
  for (let r = 0; r < N; r++) for (let q = 0; q < N; q++) {
    const finder = (r < 8 && q < 8) || (r < 8 && q >= N - 8) || (r >= N - 8 && q < 8)
    if (!finder && rnd() > 0.52) out.push({ r, q })
  }
  return out
})
const finders = [[0, 0], [0, N - 7], [N - 7, 0]]
</script>

<template>
  <div v-if="c" class="wrap">
    <div class="page no-tab">
      <TopBar :title="done ? '预约成功' : '免费试听预约'" />

      <template v-if="!done">
        <div class="glass pad sum" :style="{ '--ac': c.color }">
          <img :src="img('courses/' + c.cover)" alt="" />
          <div class="grow">
            <div class="chip lime" style="margin-bottom: 6px">免费 · 45 分钟体验课</div>
            <div class="st clamp2">{{ c.title }}</div>
            <div class="muted">{{ c.ageMin }}–{{ c.ageMax }} 岁 · {{ c.mode }}</div>
          </div>
        </div>

        <div class="sec"><div class="sec-head"><div class="h2">1 · 试听学员</div></div>
          <div class="kids">
            <button v-for="k in allChildren" :key="k.id" class="kid" :class="{ on: kidId === k.id }" @click="kidId = k.id">
              <img :src="img('avatars/' + k.avatar)" alt="" />{{ k.name }}<small>{{ k.age }} 岁</small>
            </button>
          </div>
        </div>

        <div class="sec"><div class="sec-head"><div class="h2">2 · 选择校区</div></div>
          <button v-for="cp in campuses" :key="cp.id" class="cp glass flat" :class="{ on: campus === cp.id }" @click="campus = cp.id">
            <Icon name="pin" :size="20" />
            <div class="grow"><b>{{ cp.name }}</b><div class="sub">{{ cp.addr }}</div><div class="muted">{{ cp.open }}</div></div>
            <span class="chip">{{ cp.dist }}</span>
          </button>
        </div>

        <div class="sec"><div class="sec-head"><div class="h2">3 · 日期与时间</div></div>
          <div class="hscroll days">
            <button v-for="(d, i) in days" :key="i" class="day" :class="{ on: dateIdx === i }" @click="pickDate(i)"><small>周{{ d.w }}</small><b>{{ d.d }}</b></button>
          </div>
          <div class="slots">
            <button v-for="(s, i) in slots" :key="s" class="slot" :class="{ on: slot === s }" :disabled="full(dateIdx, i)" @click="slot = s">
              {{ s }}<small>{{ full(dateIdx, i) ? '已满' : '可约' }}</small>
            </button>
          </div>
        </div>

        <div class="sec"><div class="sec-head"><div class="h2">4 · 家长手机号</div></div>
          <label class="ph glass flat"><Icon name="phone" :size="18" /><input v-model="phone" type="tel" inputmode="numeric" maxlength="11" placeholder="用于接收预约通知" /></label>
          <div class="muted" style="margin-top: 8px">仅用于到店提醒，不会向第三方披露。</div>
        </div>
      </template>

      <template v-else>
        <div class="ticket glass">
          <div class="ok"><Icon name="check" :size="28" :sw="2.6" /></div>
          <div class="h2" style="margin-top: 10px">预约成功！</div>
          <div class="sub">到店出示二维码即可签到</div>
          <div class="cut"><i class="l" /><b /><i class="r" /></div>
          <div class="tcourse">{{ c.title }}</div>
          <div class="trows">
            <div><span>学员</span><b>{{ done.childName }}</b></div>
            <div><span>时间</span><b>{{ done.date }} {{ done.slot }}</b></div>
            <div><span>校区</span><b>{{ done.campus }}</b></div>
            <div><span>地址</span><b>{{ done.addr }}</b></div>
          </div>
          <div class="qr">
            <svg viewBox="-1 -1 23 23" shape-rendering="crispEdges">
              <rect x="-1" y="-1" width="23" height="23" fill="#fff" rx="1.5" />
              <rect v-for="(p, i) in cells" :key="i" :x="p.q" :y="p.r" width="1" height="1" fill="#070a18" />
              <g v-for="(f, i) in finders" :key="'f' + i">
                <rect :x="f[1]" :y="f[0]" width="7" height="7" fill="#070a18" />
                <rect :x="f[1] + 1" :y="f[0] + 1" width="5" height="5" fill="#fff" />
                <rect :x="f[1] + 2" :y="f[0] + 2" width="3" height="3" fill="#070a18" />
              </g>
            </svg>
          </div>
          <div class="no mono">预约号 {{ done.id }}</div>
        </div>
        <div class="acts">
          <button class="btn ghost" @click="router.replace('/course/' + c.id)">返回课程</button>
          <router-link to="/learn" class="btn primary">查看课表</router-link>
        </div>
      </template>
    </div>

    <div v-if="!done" class="abar glass">
      <button class="btn primary block" @click="submit">提交预约</button>
    </div>
  </div>
  <div v-else class="wrap"><TopBar title="免费试听预约" /><div class="sub" style="text-align: center; margin-top: 80px">课程不存在</div></div>
</template>

<style scoped>
.wrap { position: absolute; inset: 0; }
.sum { display: flex; gap: 12px; align-items: center; margin-top: 8px; padding: 12px; }
.sum img { width: 104px; height: 70px; object-fit: cover; border-radius: 12px; flex: none; }
.st { font-size: 15px; font-weight: 650; }
.kids { display: flex; gap: 10px; flex-wrap: wrap; }
.kid { display: flex; align-items: center; gap: 8px; padding: 6px 14px 6px 6px; border-radius: 99px; font-size: 14px; background: var(--glass); border: 1px solid var(--stroke-soft); transition: all .2s; }
.kid img { width: 30px; height: 30px; border-radius: 50%; object-fit: cover; }
.kid small { color: var(--text3); font-size: 11px; }
.kid.on { border-color: var(--cyan); background: rgba(94,231,255,.14); box-shadow: 0 0 18px rgba(94,231,255,.25); }
.cp { width: 100%; display: flex; align-items: center; gap: 12px; padding: 14px; margin-bottom: 10px; text-align: left; border-radius: 18px; transition: all .2s; color: var(--text3); }
.cp b { color: var(--text); }
.cp.on { color: var(--cyan); border-color: var(--cyan); box-shadow: 0 0 22px rgba(94,231,255,.2), inset 0 1px 0 rgba(255,255,255,.28); }
.days { gap: 8px; }
.day { width: 56px; height: 68px; border-radius: 18px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px; background: var(--glass); border: 1px solid var(--stroke-soft); transition: all .2s; }
.day small { font-size: 11px; color: var(--text3); }
.day b { font-size: 16px; }
.day.on { background: linear-gradient(160deg, #5ee7ff, #8b7bff); border-color: transparent; color: #04101e; box-shadow: 0 8px 22px rgba(94,231,255,.32); }
.day.on small { color: rgba(4,16,30,.7); }
.slots { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-top: 8px; }
.slot { height: 54px; border-radius: 16px; display: flex; flex-direction: column; align-items: center; justify-content: center; font-size: 15px; font-weight: 600; background: var(--glass); border: 1px solid var(--stroke-soft); transition: all .2s; }
.slot small { font-size: 10.5px; font-weight: 400; color: var(--lime); }
.slot:disabled { opacity: .35; cursor: not-allowed; }
.slot:disabled small { color: var(--text3); }
.slot.on { border-color: var(--cyan); background: rgba(94,231,255,.16); box-shadow: 0 0 20px rgba(94,231,255,.28); }
.ph { display: flex; align-items: center; gap: 10px; height: 50px; padding: 0 16px; border-radius: 25px; color: var(--cyan); }
.ph input { flex: 1; min-width: 0; height: 100%; background: none; border: 0; outline: 0; font-size: 16px; color: var(--text); letter-spacing: 1px; }
.ph input::placeholder { color: var(--text3); letter-spacing: 0; font-size: 14px; }
.abar { position: absolute; left: 12px; right: 12px; bottom: calc(14px + var(--safe-b)); z-index: 40; padding: 9px; border-radius: 32px; background: linear-gradient(160deg, rgba(40,48,86,.6), rgba(14,18,38,.7)); backdrop-filter: blur(28px); -webkit-backdrop-filter: blur(28px); }
.ticket { margin-top: 12px; padding: 26px 20px 22px; text-align: center; background: linear-gradient(170deg, rgba(94,231,255,.16), rgba(139,123,255,.12) 50%, rgba(255,255,255,.04)); overflow: hidden; }
.ok { width: 58px; height: 58px; margin: 0 auto; border-radius: 50%; display: grid; place-items: center; color: #04101e; background: linear-gradient(135deg, #7dffb2, #5ee7ff); box-shadow: 0 0 40px rgba(125,255,178,.55); animation: pop .5s both; }
.cut { position: relative; display: flex; align-items: center; margin: 20px -20px 16px; }
.cut b { flex: 1; border-top: 2px dashed var(--stroke); margin: 0 14px; }
.cut i { width: 22px; height: 22px; border-radius: 50%; background: #090d1f; border: 1px solid var(--stroke-soft); flex: none; }
.cut i.l { margin-left: -11px; } .cut i.r { margin-right: -11px; }
.tcourse { font-size: 17px; font-weight: 700; margin-bottom: 12px; }
.trows { display: flex; flex-direction: column; gap: 8px; text-align: left; font-size: 13.5px; }
.trows > div { display: flex; gap: 12px; }
.trows span { flex: none; width: 36px; color: var(--text3); }
.trows b { font-weight: 500; flex: 1; }
.qr { width: 150px; height: 150px; margin: 18px auto 10px; padding: 6px; border-radius: 16px; background: #fff; box-shadow: 0 0 40px rgba(94,231,255,.3); }
.qr svg { width: 100%; height: 100%; display: block; }
.no { font-size: 12.5px; color: var(--text2); }
.acts { display: flex; gap: 12px; margin-top: 20px; }
.acts .btn { flex: 1; }
</style>
