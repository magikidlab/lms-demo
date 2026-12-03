<script setup>
import { ref, computed } from 'vue'
import TopBar from '../components/TopBar.vue'
import Icon from '../components/Icon.vue'
import { img } from '../data/index.js'
import { interestOptions } from '../data/extra.js'
import { stageOfAge, fitCourses, courses, courseMap, stageMap } from '../data/courses.js'
import { child } from '../store.js'

const clamp = n => Math.min(16, Math.max(4, n))
const age = ref(clamp(child.value.age))
const stage = computed(() => stageOfAge(age.value))
const name = computed(() => child.value.name)

const interestStrs = computed(() => child.value.interests || [])
const keywords = computed(() => {
  const set = new Set()
  for (const s of interestStrs.value) {
    set.add(s)
    for (const o of interestOptions) {
      if (o.label === s || o.id === s || (s.length > 1 && o.label.includes(s))) {
        o.cats?.forEach(c => set.add(c))
        o.tags?.forEach(t => set.add(t))
        set.add(o.label)
      }
    }
  }
  return [...set]
})

function matchInfo(c) {
  const hay = [c.category, c.title, ...c.tags]
  let hit = null
  let n = 0
  for (const s of interestStrs.value) {
    const ks = new Set([s])
    interestOptions.forEach(o => {
      if (o.label === s || o.id === s || (s.length > 1 && o.label.includes(s))) { o.cats?.forEach(x => ks.add(x)); o.tags?.forEach(x => ks.add(x)) }
    })
    if ([...ks].some(k => hay.some(h => h.includes(k)))) { n++; if (!hit) hit = s }
  }
  const mid = (c.ageMin + c.ageMax) / 2
  const ageScore = 6 - Math.min(6, Math.abs(age.value - mid))
  const score = Math.min(99, Math.round(80 + n * 5 + ageScore * 1.5))
  const reason = hit
    ? `因为${name.value}喜欢「${hit}」，这门课能把兴趣变成真正的作品`
    : `${age.value} 岁正处于「${stage.value.name}」阶段，这门课循序渐进、很容易上手`
  return { score, reason }
}

const list = computed(() => {
  let base = fitCourses(age.value)
  if (!base.length) base = stage.value.path.map(id => courseMap[id])
  return base.map(c => ({ c, ...matchInfo(c) })).sort((a, b) => b.score - a.score)
})
const top = computed(() => list.value[0]?.c)
const nextCourses = computed(() => (top.value?.next || []).map(id => courseMap[id]).filter(Boolean))
const ageHint = computed(() => (child.value.age !== age.value ? `（演示：假设 ${age.value} 岁）` : ''))
</script>

<template>
  <div class="page no-tab">
    <TopBar title="专属学习方案" />

    <section class="head">
      <div class="sub">Magikid · 智能推荐</div>
      <div class="h1">为 <span class="grad-text">{{ name }}</span>（{{ age }}岁）<br />定制的学习方案</div>
      <div class="muted" v-if="ageHint">{{ ageHint }}</div>
      <div class="demo glass flat">
        <span class="muted">换个年龄看看</span>
        <div class="row gap8">
          <button class="sb" @click="age = clamp(age - 1)"><Icon name="back" :size="16" /></button>
          <b class="mono av">{{ age }}</b>
          <button class="sb" @click="age = clamp(age + 1)"><Icon name="chevron" :size="16" /></button>
        </div>
      </div>
    </section>

    <Transition name="fade" mode="out-in">
      <div :key="age">
        <section class="stage glass" :style="{ '--ac': stage.color }">
          <img :src="img('stages/' + stage.img)" alt="" />
          <div class="shade" />
          <div class="st-body">
            <div class="chip" :style="{ color: stage.color, borderColor: stage.color + '66', background: 'rgba(8,12,28,.55)' }">{{ stage.ages[0] }}–{{ stage.ages[1] }} 岁</div>
            <div class="st-name"><span :style="{ color: stage.color }">{{ stage.name }}</span><em class="mono">{{ stage.en }}</em></div>
            <div class="st-slogan">{{ stage.slogan }}</div>
          </div>
        </section>
        <p class="sub desc">{{ stage.desc }}</p>

        <section class="sec">
          <div class="sec-head"><div class="h2">这个年龄段的成长目标</div></div>
          <div class="goals glass pad">
            <div v-for="(g, i) in stage.goals" :key="g" class="goal" :style="{ animationDelay: i * 80 + 'ms' }">
              <i :style="{ background: stage.color + '22', color: stage.color }"><Icon name="check" :size="14" :sw="3" /></i>
              <span>{{ g }}</span>
            </div>
          </div>
          <div class="sub" style="margin: 16px 0 8px">能力培养重点</div>
          <div class="row gap8" style="flex-wrap: wrap">
            <span v-for="a in stage.abilities" :key="a" class="chip cyan" style="padding: 5px 12px; font-size: 12px">{{ a }}</span>
          </div>
        </section>

        <section class="sec">
          <div class="sec-head"><div class="h2">为 ta 精选课程</div><span class="muted">{{ list.length }} 门适龄课程</span></div>
          <div v-for="(it, i) in list" :key="it.c.id" class="rc glass" :style="{ '--ac': it.c.color, animationDelay: i * 90 + 'ms' }">
            <router-link :to="`/course/${it.c.id}`" class="rc-cover">
              <img :src="img('courses/' + it.c.cover)" :alt="it.c.title" loading="lazy" />
              <span class="match"><Icon name="sparkle" :size="12" /> 匹配度 {{ it.score }}%</span>
              <span v-if="i === 0" class="best">首选</span>
            </router-link>
            <div class="rc-body">
              <div class="row between" style="align-items: flex-start; gap: 8px">
                <router-link :to="`/course/${it.c.id}`" class="rt grow">{{ it.c.title }}</router-link>
              </div>
              <div class="muted" style="margin: 2px 0 8px">{{ it.c.ageMin }}–{{ it.c.ageMax }} 岁 · {{ it.c.level }} · {{ it.c.lessons }} 课时</div>
              <div class="reason"><Icon name="bulb" :size="14" /> {{ it.reason }}</div>
              <ul class="gl">
                <li v-for="g in it.c.goals.slice(0, 2)" :key="g"><Icon name="target" :size="13" />{{ g }}</li>
              </ul>
              <div class="can" :style="{ borderColor: it.c.color + '55', background: it.c.color + '12' }">
                <b :style="{ color: it.c.color }">学完能做：</b>{{ it.c.outcomes[0].title }}
              </div>
              <div class="row gap8" style="margin-top: 12px">
                <router-link :to="`/course/${it.c.id}`" class="btn ghost sm grow">查看详情</router-link>
                <router-link :to="`/trial/${it.c.id}`" class="btn primary sm grow">免费试听</router-link>
              </div>
            </div>
          </div>
        </section>

        <section v-if="top" class="sec">
          <div class="sec-head"><div class="h2">学完之后，还能用来做什么？</div></div>
          <div class="sub" style="margin: -4px 0 14px">以首选课程《{{ top.title }}》为例</div>
          <div class="tl">
            <div v-for="(o, i) in top.outcomes" :key="o.title" class="tl-i" :style="{ '--ac': top.color, animationDelay: i * 100 + 'ms' }">
              <div class="dot"><Icon :name="o.icon" :size="18" /></div>
              <div class="tl-c glass flat">
                <div class="tl-t">{{ o.title }}</div>
                <div class="sub">{{ o.desc }}</div>
              </div>
            </div>
            <div v-if="nextCourses.length" class="tl-i" :style="{ '--ac': '#8b7bff' }">
              <div class="dot"><Icon name="rocket" :size="18" /></div>
              <div class="tl-c glass flat">
                <div class="tl-t">解锁下一站</div>
                <div class="row gap8" style="flex-wrap: wrap; margin-top: 6px">
                  <router-link v-for="n in nextCourses" :key="n.id" :to="`/course/${n.id}`" class="chip violet" style="padding: 5px 12px">{{ n.title }} <Icon name="chevron" :size="12" /></router-link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Transition>

    <router-link to="/path" class="pathcard glass press">
      <div class="pc-ic"><Icon name="map" :size="26" /></div>
      <div class="grow">
        <div class="h2" style="font-size: 16px">查看完整成长路径</div>
        <div class="sub">从启蒙到竞赛，4 个阶段一张图看清</div>
      </div>
      <Icon name="chevron" :size="20" />
    </router-link>
  </div>
</template>

<style scoped>
.head { padding-top: 6px; animation: rise .6s both; }
@keyframes rise { from { opacity: 0; transform: translateY(14px); } }
.head .h1 { margin: 4px 0 8px; line-height: 1.35; }
.demo { display: flex; justify-content: space-between; align-items: center; padding: 8px 8px 8px 16px; border-radius: 99px; margin-top: 10px; }
.sb { width: 32px; height: 32px; border-radius: 50%; display: grid; place-items: center; background: rgba(255,255,255,.1); border: 1px solid var(--stroke-soft); }
.av { min-width: 34px; text-align: center; font-size: 20px; color: var(--cyan); }
.stage { margin-top: 16px; height: 190px; overflow: hidden; padding: 0; }
.stage img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.shade { position: absolute; inset: 0; background: linear-gradient(to top, rgba(4,6,13,.88), rgba(4,6,13,.1) 65%); }
.st-body { position: absolute; left: 16px; bottom: 14px; right: 16px; }
.st-name { font-size: 28px; font-weight: 800; margin-top: 6px; display: flex; align-items: baseline; gap: 10px; }
.st-name em { font-style: normal; font-size: 11px; letter-spacing: 3px; color: var(--text2); }
.st-slogan { font-size: 13px; color: var(--text2); margin-top: 2px; }
.desc { margin: 12px 2px 0; }
.goals { display: flex; flex-direction: column; gap: 12px; }
.goal { display: flex; gap: 10px; align-items: flex-start; font-size: 14px; line-height: 1.45; animation: rise .5s both; }
.goal i { flex: none; width: 22px; height: 22px; border-radius: 50%; display: grid; place-items: center; margin-top: 1px; }
.rc { margin-bottom: 16px; overflow: hidden; animation: rise .6s both; }
.rc-cover { display: block; position: relative; aspect-ratio: 16/9; overflow: hidden; }
.rc-cover img { width: 100%; height: 100%; object-fit: cover; }
.rc-cover::after { content: ''; position: absolute; inset: 0; background: linear-gradient(to top, rgba(4,6,13,.6), transparent 50%); }
.match { position: absolute; z-index: 2; left: 12px; top: 12px; display: inline-flex; align-items: center; gap: 4px; padding: 4px 11px; border-radius: 99px; font-size: 12px; font-weight: 700; color: #04101e; background: var(--grad-main); box-shadow: 0 0 18px rgba(94,231,255,.5); }
.best { position: absolute; z-index: 2; right: 12px; top: 12px; padding: 3px 10px; font-size: 11px; border-radius: 99px; background: rgba(255,199,102,.2); color: var(--amber); border: 1px solid rgba(255,199,102,.5); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); }
.rc-body { padding: 14px; }
.rt { font-size: 17px; font-weight: 650; }
.reason { display: flex; gap: 6px; align-items: flex-start; font-size: 12.5px; color: var(--cyan); line-height: 1.5; }
.reason svg { flex: none; margin-top: 2px; }
.gl { list-style: none; padding: 0; margin: 10px 0; display: flex; flex-direction: column; gap: 5px; font-size: 12.5px; color: var(--text2); }
.gl li { display: flex; gap: 6px; align-items: flex-start; }
.gl svg { flex: none; margin-top: 2px; color: var(--violet); }
.can { padding: 9px 12px; border: 1px dashed; border-radius: 12px; font-size: 13px; line-height: 1.5; }
.tl { position: relative; padding-left: 8px; }
.tl::before { content: ''; position: absolute; left: 25px; top: 10px; bottom: 30px; width: 2px; background: linear-gradient(to bottom, var(--cyan), var(--violet), transparent); box-shadow: 0 0 8px var(--cyan); }
.tl-i { position: relative; display: flex; gap: 14px; margin-bottom: 14px; animation: rise .5s both; }
.dot { flex: none; z-index: 1; width: 36px; height: 36px; border-radius: 50%; display: grid; place-items: center; color: var(--ac); background: #0a1126; border: 1.5px solid var(--ac); box-shadow: 0 0 16px color-mix(in srgb, var(--ac) 55%, transparent); }
.tl-c { flex: 1; padding: 12px 14px; border-radius: 16px; }
.tl-t { font-size: 14.5px; font-weight: 600; margin-bottom: 2px; }
.pathcard { margin-top: 26px; display: flex; align-items: center; gap: 14px; padding: 16px; }
.pc-ic { width: 50px; height: 50px; border-radius: 16px; display: grid; place-items: center; color: #04101e; background: var(--grad-main); box-shadow: 0 0 22px rgba(94,231,255,.4); }
</style>
