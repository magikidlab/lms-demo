<script setup>
import { ref, computed, watch, onMounted, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import Icon from '../components/Icon.vue'
import { img } from '../data/index.js'
import { interestOptions } from '../data/extra.js'
import { stageOfAge } from '../data/courses.js'
import { store, toast } from '../store.js'

const router = useRouter()
const step = ref(1)
const name = ref('')
const gender = ref('boy')
const avatar = ref('kid-1')
const age = ref(8)
const picked = ref([])
const ages = Array.from({ length: 13 }, (_, i) => i + 4)
const avatars = Array.from({ length: 8 }, (_, i) => `kid-${i + 1}`)
const stage = computed(() => stageOfAge(age.value))
const wheel = ref(null)

function centerAge(smooth = true) {
  nextTick(() => {
    const el = wheel.value?.querySelector(`[data-age="${age.value}"]`)
    if (el && wheel.value) wheel.value.scrollTo({ left: el.offsetLeft - wheel.value.clientWidth / 2 + el.clientWidth / 2, behavior: smooth ? 'smooth' : 'auto' })
  })
}
watch(age, () => centerAge())
watch(step, v => { if (v === 2) centerAge(false) })
onMounted(() => centerAge(false))

const togglePick = id => {
  const i = picked.value.indexOf(id)
  i >= 0 ? picked.value.splice(i, 1) : picked.value.push(id)
}
const stepAge = d => { age.value = Math.min(16, Math.max(4, age.value + d)) }

function next() {
  if (step.value === 1 && !name.value.trim()) return toast('先告诉我们孩子的昵称吧')
  if (step.value < 3) { step.value++; return }
  if (!picked.value.length) return toast('至少选一个兴趣方向')
  const labels = picked.value.map(id => interestOptions.find(o => o.id === id).label)
  store.childOverrides.k1 = {
    name: name.value.trim(), nickname: stage.value.name + ' · ' + name.value.trim(), age: age.value, avatar: avatar.value,
    gender: gender.value, interests: labels, interestIds: [...picked.value]
  }
  store.childId = 'k1'
  store.onboarded = true
  router.replace('/recommend')
}
function skip() {
  store.onboarded = true
  router.replace('/')
}
const titles = ['认识一下小探险家', '孩子今年几岁了？', '最感兴趣的方向是？']
</script>

<template>
  <div class="page no-tab wl">
    <div class="halo" />
    <div class="hero">
      <img :src="'./logo.png'" class="logo" alt="logo" />
      <div class="brand grad-text">Magikid</div>
      <div class="en mono">ROBOTICS · CODING · AI</div>
      <div class="sub slogan">少儿机器人 · 编程 · AI 学习舱<br />为每个孩子规划专属的成长航线</div>
    </div>

    <div class="steps">
      <i v-for="n in 3" :key="n" :class="{ on: n <= step, cur: n === step }" />
    </div>

    <div class="card glass pad" :key="step">
      <div class="h2 ct">{{ titles[step - 1] }}</div>
      <div class="muted ct" style="margin-bottom: 16px">第 {{ step }} / 3 步</div>

      <template v-if="step === 1">
        <label class="field glass flat">
          <Icon name="edit" :size="18" />
          <input v-model="name" maxlength="8" placeholder="孩子的昵称，例如：小宇" />
        </label>
        <div class="lab">性别</div>
        <div class="row gap8">
          <button class="gbtn glass flat" :class="{ on: gender === 'boy' }" @click="gender = 'boy'">男孩</button>
          <button class="gbtn glass flat" :class="{ on: gender === 'girl' }" @click="gender = 'girl'">女孩</button>
        </div>
        <div class="lab">选一个太空头像</div>
        <div class="avs">
          <button v-for="a in avatars" :key="a" class="av" :class="{ on: avatar === a }" @click="avatar = a">
            <img :src="img('avatars/' + a)" :alt="a" />
          </button>
        </div>
      </template>

      <template v-else-if="step === 2">
        <div class="big">
          <button class="stp glass flat" @click="stepAge(-1)"><Icon name="back" :size="20" /></button>
          <div class="num grad-text">{{ age }}<small>岁</small></div>
          <button class="stp glass flat" @click="stepAge(1)"><Icon name="chevron" :size="20" /></button>
        </div>
        <div ref="wheel" class="wheel">
          <button v-for="a in ages" :key="a" :data-age="a" class="pill" :class="{ on: a === age }" @click="age = a">{{ a }}</button>
        </div>
        <Transition name="fade" mode="out-in">
          <div :key="stage.id" class="stg glass flat" :style="{ '--ac': stage.color }">
            <img :src="img('stages/' + stage.img)" alt="" />
            <div class="stg-t">
              <div class="chip" :style="{ color: stage.color, borderColor: stage.color + '55', background: stage.color + '18' }">{{ stage.en }} · {{ stage.ages[0] }}–{{ stage.ages[1] }} 岁</div>
              <div class="h2" style="margin: 6px 0 2px">{{ stage.name }}阶段</div>
              <div class="sub">{{ stage.slogan }}</div>
            </div>
          </div>
        </Transition>
      </template>

      <template v-else>
        <div class="ints">
          <button v-for="o in interestOptions" :key="o.id" class="int glass flat" :class="{ on: picked.includes(o.id) }" @click="togglePick(o.id)">
            <span class="ii"><Icon :name="o.icon" :size="24" /></span>
            <span>{{ o.label }}</span>
            <i class="tick"><Icon name="check" :size="12" :sw="3" /></i>
          </button>
        </div>
        <div class="muted ct" style="margin-top: 12px">可多选，我们会据此为 {{ name || 'ta' }} 排序推荐课程</div>
      </template>
    </div>

    <div class="actions">
      <button v-if="step > 1" class="btn ghost" style="width: 96px" @click="step--">上一步</button>
      <button class="btn primary grow" @click="next">
        {{ step < 3 ? '下一步' : '生成专属学习方案' }}<Icon :name="step < 3 ? 'chevron' : 'sparkle'" :size="18" />
      </button>
    </div>
    <div class="skip"><button class="muted" @click="skip">跳过，先逛逛</button></div>
  </div>
</template>

<style scoped>
.wl { padding-top: calc(28px + env(safe-area-inset-top, 0px)); padding-bottom: 30px; }
.halo { position: absolute; top: -140px; left: 50%; width: 520px; height: 520px; transform: translateX(-50%); background: radial-gradient(closest-side, rgba(94,231,255,.28), rgba(139,123,255,.14) 55%, transparent); pointer-events: none; animation: breathe 6s ease-in-out infinite; }
@keyframes breathe { 50% { opacity: .6; transform: translateX(-50%) scale(1.08); } }
.hero { position: relative; text-align: center; animation: rise .7s both; }
@keyframes rise { from { opacity: 0; transform: translateY(18px); } }
.logo { width: 76px; height: 76px; margin: 0 auto 6px; filter: drop-shadow(0 0 18px rgba(94,231,255,.7)); animation: bob 5s ease-in-out infinite; }
@keyframes bob { 50% { transform: translateY(-6px); } }
.brand { font-size: 34px; font-weight: 800; letter-spacing: 6px; text-indent: 6px; }
.en { font-size: 11px; color: var(--cyan); opacity: .8; letter-spacing: 5px; margin-top: 2px; }
.slogan { margin-top: 10px; }
.steps { display: flex; gap: 8px; justify-content: center; margin: 22px 0 14px; }
.steps i { width: 28px; height: 4px; border-radius: 4px; background: rgba(255,255,255,.15); transition: all .4s; }
.steps i.on { background: var(--grad-main); box-shadow: 0 0 10px rgba(94,231,255,.6); }
.steps i.cur { width: 48px; }
.card { animation: rise .45s both; }
.ct { text-align: center; }
.field { display: flex; align-items: center; gap: 10px; padding: 0 16px; height: 52px; border-radius: 16px; color: var(--cyan); }
.field input { flex: 1; min-width: 0; background: none; border: 0; outline: 0; color: var(--text); font-size: 16px; }
.field input::placeholder { color: var(--text3); }
.lab { margin: 18px 0 10px; font-size: 13px; color: var(--text2); }
.gbtn { flex: 1; height: 42px; border-radius: 14px; font-size: 14px; transition: all .25s; }
.gbtn.on { background: rgba(94,231,255,.16); border-color: rgba(94,231,255,.5); color: var(--cyan); box-shadow: 0 0 18px rgba(94,231,255,.25); }
.avs { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }
.av { aspect-ratio: 1; border-radius: 50%; padding: 3px; border: 2px solid transparent; transition: all .25s; overflow: hidden; background: rgba(255,255,255,.06); }
.av img { width: 100%; height: 100%; border-radius: 50%; object-fit: cover; }
.av.on { border-color: var(--cyan); box-shadow: 0 0 20px rgba(94,231,255,.55); transform: scale(1.06); }
.big { display: flex; align-items: center; justify-content: center; gap: 22px; }
.num { font-size: 76px; font-weight: 800; line-height: 1; min-width: 130px; text-align: center; font-variant-numeric: tabular-nums; }
.num small { font-size: 20px; margin-left: 4px; -webkit-text-fill-color: var(--text2); }
.stp { width: 44px; height: 44px; border-radius: 50%; display: grid; place-items: center; }
.wheel { display: flex; gap: 10px; overflow-x: auto; margin: 16px -16px; padding: 8px 50% 10px; scroll-snap-type: x proximity; }
.pill { flex: none; width: 46px; height: 46px; border-radius: 50%; font-size: 17px; font-weight: 600; color: var(--text3); background: rgba(255,255,255,.06); border: 1px solid var(--stroke-soft); transition: all .3s cubic-bezier(.2,.9,.3,1.3); }
.pill.on { color: #04101e; background: var(--grad-main); transform: scale(1.22); box-shadow: 0 0 22px rgba(94,231,255,.6); border-color: transparent; }
.stg { display: flex; gap: 12px; align-items: center; padding: 10px; border-radius: 18px; }
.stg img { width: 112px; height: 76px; object-fit: cover; border-radius: 12px; flex: none; }
.stg-t { min-width: 0; }
.ints { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.int { position: relative; display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 18px 0 14px; border-radius: 18px; font-size: 14px; transition: all .25s; }
.int .ii { width: 48px; height: 48px; border-radius: 15px; display: grid; place-items: center; color: var(--cyan); background: rgba(94,231,255,.1); }
.tick { position: absolute; top: 8px; right: 8px; width: 20px; height: 20px; border-radius: 50%; display: grid; place-items: center; background: var(--cyan); color: #04101e; transform: scale(0); transition: transform .25s cubic-bezier(.2,.9,.3,1.5); }
.int.on { background: rgba(94,231,255,.14); border-color: rgba(94,231,255,.55); box-shadow: 0 0 22px rgba(94,231,255,.25); }
.int.on .tick { transform: scale(1); }
.actions { display: flex; gap: 10px; margin-top: 20px; }
.skip { text-align: center; margin-top: 16px; }
.skip button { text-decoration: underline; text-underline-offset: 3px; }
</style>
