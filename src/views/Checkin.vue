<script setup>
import { ref, computed } from 'vue'
import { checkinRewards } from '../data/extra.js'
import { store, child, addStars, toast } from '../store.js'
import Icon from '../components/Icon.vue'
import TopBar from '../components/TopBar.vue'

const TODAY = '2026-12-02'
const wk = ['一', '二', '三', '四', '五', '六', '日']
const lead = 1 // Dec 1 2026 is Tuesday -> Monday-first offset 1
const iso = d => `2026-12-${String(d).padStart(2, '0')}`
const cells = computed(() => [...Array(lead).fill(null), ...Array.from({ length: 31 }, (_, i) => i + 1)])

const doneToday = computed(() => store.checkinDays.includes(TODAY))
const monthDays = computed(() => store.checkinDays.filter(d => d.startsWith('2026-12')).length)
const streak = computed(() => child.value.streak + (doneToday.value ? 1 : 0))
const rewardIdx = computed(() => (doneToday.value ? streak.value - 1 : streak.value) % 7)
const todayReward = computed(() => checkinRewards[rewardIdx.value])
const fly = ref(0)

function sign() {
  if (doneToday.value) return toast('今天已经打过卡啦')
  const r = todayReward.value
  store.checkinDays.push(TODAY)
  addStars(r)
  fly.value = r
  setTimeout(() => (fly.value = 0), 1500)
  toast(`打卡成功，获得 ${r} 颗星星`)
}
const state = i => {
  const cur = rewardIdx.value
  if (i < cur) return 'past'
  if (i === cur) return doneToday.value ? 'past' : 'now'
  return 'next'
}
const tips = ['每天打卡一次，连续 7 天可获得 50 颗星星大礼包。', '断签后连续天数会从 1 重新计算，别忘了哦。', '星星可以在「星星商城」兑换贴纸、积木和卫衣。']
</script>

<template>
  <div class="page no-tab">
    <TopBar title="每日打卡" />

    <div class="glass pad head">
      <div class="stats">
        <div><b class="grad-text">{{ streak }}</b><span>连续打卡（天）</span></div>
        <i />
        <div><b class="grad-text">{{ monthDays }}</b><span>本月已打卡（天）</span></div>
        <i />
        <div><b class="grad-text">{{ todayReward }}</b><span>今日可得星星</span></div>
      </div>
    </div>

    <div class="btnwrap">
      <button class="big" :class="{ done: doneToday }" :disabled="doneToday" @click="sign">
        <span class="ring r1" /><span class="ring r2" />
        <Icon :name="doneToday ? 'check' : 'flame'" :size="40" :sw="2.2" />
        <b>{{ doneToday ? '今日已打卡' : '立即打卡' }}</b>
        <small>{{ doneToday ? '明天继续加油' : `+${todayReward} 颗星星` }}</small>
      </button>
      <Transition name="fly"><div v-if="fly" class="flystar row gap4"><Icon name="star" :size="26" fill />+{{ fly }}</div></Transition>
    </div>

    <div class="sec">
      <div class="sec-head"><div class="h2">连续打卡奖励</div><span class="muted">第 {{ rewardIdx + 1 }} / 7 天</span></div>
      <div class="track glass pad">
        <div v-for="(r, i) in checkinRewards" :key="i" class="tk" :class="state(i)">
          <div class="ic">
            <Icon v-if="i === 6" name="gift" :size="22" />
            <Icon v-else-if="state(i) === 'past'" name="check" :size="20" :sw="2.6" />
            <Icon v-else name="star" :size="19" fill />
          </div>
          <b>{{ r }}</b>
          <span>{{ i === 6 ? '宝箱' : '第' + (i + 1) + '天' }}</span>
        </div>
      </div>
    </div>

    <div class="sec">
      <div class="sec-head"><div class="h2">12 月打卡日历</div><span class="muted">2026</span></div>
      <div class="glass pad cal">
        <div class="wk"><span v-for="w in wk" :key="w">{{ w }}</span></div>
        <div class="days">
          <template v-for="(d, i) in cells" :key="i">
            <span v-if="!d" />
            <span v-else class="d" :class="{ on: store.checkinDays.includes(iso(d)), today: iso(d) === TODAY, future: iso(d) > TODAY }">
              <Icon v-if="store.checkinDays.includes(iso(d))" name="check" :size="15" :sw="2.8" />
              <template v-else>{{ d }}</template>
            </span>
          </template>
        </div>
      </div>
    </div>

    <div class="sec">
      <div class="sec-head"><div class="h2">小贴士</div></div>
      <div class="glass pad tips">
        <div v-for="t in tips" :key="t" class="tp"><Icon name="sparkle" :size="15" /><span>{{ t }}</span></div>
      </div>
      <router-link to="/mall" class="btn ghost block" style="margin-top:14px"><Icon name="gift" :size="18" />去星星商城兑换</router-link>
    </div>
  </div>
</template>

<style scoped>
.head { margin-top: 4px; }
.stats { display: flex; align-items: center; justify-content: space-around; text-align: center; }
.stats div { display: flex; flex-direction: column; gap: 4px; flex: 1; }
.stats b { font-size: 30px; line-height: 1.1; }
.stats span { font-size: 11.5px; color: var(--text2); }
.stats i { width: 1px; height: 36px; background: var(--stroke-soft); }
.btnwrap { position: relative; display: grid; place-items: center; margin: 26px 0 6px; height: 190px; }
.big { position: relative; width: 150px; height: 150px; border-radius: 50%; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; color: #04101e;
  background: radial-gradient(circle at 32% 25%, #b8f6ff, #5ee7ff 40%, #8b7bff); box-shadow: 0 0 60px rgba(94,231,255,.55), inset 0 2px 0 rgba(255,255,255,.7), inset 0 -10px 24px rgba(80,60,200,.35); transition: transform .15s; }
.big:active { transform: scale(.95); }
.big b { font-size: 17px; margin-top: 2px; } .big small { font-size: 12px; opacity: .75; }
.ring { position: absolute; inset: -10px; border-radius: 50%; border: 1.5px solid rgba(94,231,255,.5); animation: rp 2.4s ease-out infinite; }
.ring.r2 { animation-delay: 1.2s; }
@keyframes rp { from { transform: scale(.95); opacity: .8; } to { transform: scale(1.35); opacity: 0; } }
.big.done { color: var(--text2); background: radial-gradient(circle at 32% 25%, rgba(255,255,255,.22), rgba(255,255,255,.07)); box-shadow: inset 0 1px 0 rgba(255,255,255,.3), 0 0 30px rgba(125,255,178,.2); border: 1px solid var(--stroke); cursor: default; }
.big.done .ring { display: none; } .big.done svg { color: var(--lime); }
.flystar { position: absolute; top: 20px; color: var(--amber); font-size: 30px; font-weight: 800; filter: drop-shadow(0 0 12px #ffc766); }
.fly-enter-active { animation: up 1.5s ease-out forwards; } .fly-leave-active { display: none; }
@keyframes up { 0% { transform: translateY(80px) scale(.5); opacity: 0; } 25% { transform: translateY(20px) scale(1.2); opacity: 1; } 100% { transform: translateY(-50px) scale(1); opacity: 0; } }
.track { display: flex; gap: 6px; justify-content: space-between; padding: 14px 10px; }
.tk { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 4px; font-size: 10.5px; color: var(--text3); }
.tk b { font-size: 13px; color: var(--text2); }
.tk .ic { width: 38px; height: 38px; border-radius: 50%; display: grid; place-items: center; background: rgba(255,255,255,.07); border: 1px solid var(--stroke-soft); color: var(--text3); }
.tk.past .ic { background: rgba(125,255,178,.16); border-color: rgba(125,255,178,.4); color: var(--lime); }
.tk.now .ic { background: rgba(255,199,102,.18); border-color: var(--amber); color: var(--amber); box-shadow: 0 0 18px rgba(255,199,102,.5); animation: glow-pulse 1.8s infinite; }
.tk.now b { color: var(--amber); }
.tk:last-child .ic { width: 42px; height: 42px; color: var(--magenta); border-color: rgba(255,107,214,.4); background: rgba(255,107,214,.12); }
.cal { padding: 14px 12px; }
.wk, .days { display: grid; grid-template-columns: repeat(7, 1fr); text-align: center; }
.wk { font-size: 12px; color: var(--text3); margin-bottom: 8px; }
.days { row-gap: 6px; }
.d { width: 36px; height: 36px; margin: 0 auto; border-radius: 50%; display: grid; place-items: center; font-size: 13.5px; color: var(--text2); }
.d.future { color: var(--text3); opacity: .6; }
.d.on { color: #04101e; background: linear-gradient(135deg, #5ee7ff, #8b7bff); box-shadow: 0 0 14px rgba(94,231,255,.5); }
.d.today:not(.on) { border: 1.5px dashed var(--cyan); color: var(--cyan); }
.tips { display: flex; flex-direction: column; gap: 10px; }
.tp { display: flex; gap: 8px; font-size: 13px; color: var(--text2); line-height: 1.5; }
.tp svg { color: var(--cyan); flex: none; margin-top: 3px; }
</style>
