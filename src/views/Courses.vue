<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import Icon from '../components/Icon.vue'
import CourseCard from '../components/CourseCard.vue'
import { courses, stages, stageMap, categories, stageOfAge } from '../data/courses.js'
import { img } from '../data/index.js'
import { child } from '../store.js'

const router = useRouter()
const age = ref('all')
const cat = ref('全部')
const sort = ref('rec')
const sorts = [
  { k: 'rec', l: '推荐' },
  { k: 'hot', l: '最热' },
  { k: 'rating', l: '评分' },
  { k: 'price', l: '价格' }
]

const myStage = computed(() => stageOfAge(child.value.age))
const stageId = computed(() => (age.value === 'mine' ? myStage.value.id : age.value))
const stageInfo = computed(() => (stageId.value === 'all' ? null : stageMap[stageId.value]))

const fit = c => child.value.age >= c.ageMin && child.value.age <= c.ageMax

const list = computed(() => {
  const l = courses.filter(c => (stageId.value === 'all' || c.stage === stageId.value) && (cat.value === '全部' || c.category === cat.value))
  const by = {
    rec: (a, b) => fit(b) - fit(a) || b.rating - a.rating,
    hot: (a, b) => b.students - a.students,
    rating: (a, b) => b.rating - a.rating || b.students - a.students,
    price: (a, b) => a.price - b.price
  }
  return [...l].sort(by[sort.value])
})

function reset() { age.value = 'all'; cat.value = '全部' }
</script>

<template>
  <div class="page">
    <div class="head">
      <div>
        <div class="h1">探索课程</div>
        <div class="sub">12 门精品课 · 4–16 岁全覆盖</div>
      </div>
      <router-link to="/favorites" class="round glass flat"><Icon name="heart" :size="19" /></router-link>
    </div>

    <button class="search glass flat" @click="router.push('/search')">
      <Icon name="search" :size="18" /><span>搜索课程、老师、知识点</span>
    </button>

    <router-link to="/recommend" class="rec glass press">
      <img :src="img('misc/hero-glow')" class="glow" alt="" />
      <div class="rec-in">
        <div class="chip cyan"><Icon name="sparkle" :size="12" />为你推荐</div>
        <div class="rt">不知道怎么选？告诉我们孩子的年龄</div>
        <div class="sub">30 秒生成 {{ child.name }}（{{ child.age }} 岁）的专属学习路线</div>
      </div>
      <Icon name="chevron" :size="20" class="arr" />
    </router-link>

    <div class="hscroll pills">
      <button class="pill" :class="{ on: age === 'all' }" @click="age = 'all'">全部年龄</button>
      <button class="pill mine" :class="{ on: age === 'mine' }" @click="age = 'mine'">
        <Icon name="baby" :size="14" />{{ child.name }} · {{ child.age }}岁
      </button>
      <button v-for="s in stages" :key="s.id" class="pill" :class="{ on: age === s.id }" :style="age === s.id ? { '--c': s.color } : null" @click="age = s.id">
        {{ s.ages[0] }}–{{ s.ages[1] }} 岁
      </button>
    </div>

    <Transition name="fade" mode="out-in">
      <div v-if="stageInfo" :key="stageInfo.id" class="stage glass flat" :style="{ '--c': stageInfo.color }">
        <img :src="img('stages/' + stageInfo.img)" alt="" />
        <div class="grow">
          <div class="row gap8"><b class="sn">{{ stageInfo.name }}</b><span class="mono en">{{ stageInfo.en }}</span></div>
          <div class="sub">{{ stageInfo.slogan }}</div>
        </div>
      </div>
    </Transition>

    <div class="hscroll cats">
      <button v-for="c in categories" :key="c" class="cat" :class="{ on: cat === c }" @click="cat = c">{{ c }}</button>
    </div>

    <div class="row between bar-row">
      <span class="muted">共 {{ list.length }} 门课程</span>
      <div class="seg glass flat">
        <button v-for="s in sorts" :key="s.k" :class="{ on: sort === s.k }" @click="sort = s.k">{{ s.l }}</button>
      </div>
    </div>

    <TransitionGroup v-if="list.length" name="list" tag="div" class="grid">
      <CourseCard v-for="c in list" :key="c.id" :c="c" size="full" />
    </TransitionGroup>

    <div v-else class="empty">
      <img :src="img('misc/empty')" alt="" />
      <div class="sub">这个条件下暂时没有课程</div>
      <button class="btn ghost sm" @click="reset">清除筛选</button>
    </div>
  </div>
</template>

<style scoped>
.page { padding-top: 18px; }
.head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
.round { width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; }
.search { width: 100%; height: 46px; border-radius: 23px; display: flex; align-items: center; gap: 10px; padding: 0 16px; color: var(--text3); font-size: 14px; text-align: left; }
.rec { display: flex; align-items: center; gap: 10px; margin-top: 14px; padding: 16px; overflow: hidden;
  background: linear-gradient(120deg, rgba(94,231,255,.2), rgba(139,123,255,.2) 55%, rgba(255,107,214,.16)); }
.rec .glow { position: absolute; right: -90px; top: -120px; width: 320px; opacity: .55; pointer-events: none; }
.rec-in { position: relative; flex: 1; display: flex; flex-direction: column; gap: 6px; align-items: flex-start; }
.rt { font-size: 15.5px; font-weight: 650; line-height: 1.35; }
.arr { position: relative; color: var(--cyan); }
.pills { margin-top: 16px; padding-bottom: 2px; }
.pill { height: 34px; padding: 0 15px; border-radius: 17px; font-size: 13px; display: inline-flex; align-items: center; gap: 5px; color: var(--text2);
  background: var(--glass); border: 1px solid var(--stroke-soft); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); transition: all .25s; }
.pill.mine { color: var(--cyan); border-color: rgba(94,231,255,.3); }
.pill.on { --c: #5ee7ff; color: #04101e; font-weight: 600; background: linear-gradient(120deg, var(--c), #8b7bff); border-color: transparent; box-shadow: 0 6px 20px rgba(94,231,255,.28); }
.stage { display: flex; align-items: center; gap: 12px; margin-top: 12px; padding: 10px; border-radius: 18px; border-color: color-mix(in srgb, var(--c) 40%, transparent); background: linear-gradient(120deg, color-mix(in srgb, var(--c) 16%, transparent), rgba(255,255,255,.03)); }
.stage img { width: 84px; height: 56px; object-fit: cover; border-radius: 12px; flex: none; }
.sn { font-size: 16px; color: var(--c); }
.en { font-size: 10px; color: var(--text3); }
.cats { margin-top: 14px; gap: 8px; }
.cat { padding: 4px 4px 8px; font-size: 14px; color: var(--text3); position: relative; transition: color .2s; }
.cat.on { color: var(--text); font-weight: 650; }
.cat.on::after { content: ''; position: absolute; left: 20%; right: 20%; bottom: 0; height: 3px; border-radius: 3px; background: var(--grad-main); box-shadow: 0 0 10px var(--cyan); }
.bar-row { margin: 6px 0 12px; }
.seg { display: flex; padding: 3px; border-radius: 99px; }
.seg button { padding: 4px 11px; border-radius: 99px; font-size: 12px; color: var(--text3); transition: all .2s; }
.seg button.on { color: #04101e; font-weight: 600; background: linear-gradient(120deg, #5ee7ff, #8b7bff); }
.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.list-move, .list-enter-active, .list-leave-active { transition: all .3s ease; }
.list-enter-from, .list-leave-to { opacity: 0; transform: scale(.95); }
.list-leave-active { position: absolute; }
.empty { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 20px 0; }
.empty img { width: 220px; }
</style>
