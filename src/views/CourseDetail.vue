<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import Icon from '../components/Icon.vue'
import TopBar from '../components/TopBar.vue'
import CourseCard from '../components/CourseCard.vue'
import Sheet from '../components/Sheet.vue'
import { courseMap, stageMap } from '../data/courses.js'
import { img, teacherMap, reviews } from '../data/index.js'
import { packages } from '../data/extra.js'
import { store, child, childData, allChildren, toggle, toast } from '../store.js'

const route = useRoute()
const router = useRouter()
const c = computed(() => courseMap[route.params.id])
const stage = computed(() => stageMap[c.value.stage])
const teacher = computed(() => teacherMap[c.value.teacher])
const next = computed(() => c.value.next.map(id => courseMap[id]).filter(Boolean))

const sy = ref(0)
const onScroll = e => (sy.value = e.target.scrollTop)
const heroStyle = computed(() => ({ transform: `translateY(${sy.value * 0.4}px) scale(${1 + Math.max(0, -sy.value) * 0.003})` }))

const tabs = [
  { k: 'intro', l: '课程介绍' },
  { k: 'know', l: '知识点' },
  { k: 'out', l: '学完能做' },
  { k: 'rev', l: '评价' }
]
const tab = ref('intro')

const fit = computed(() => child.value.age >= c.value.ageMin && child.value.age <= c.value.ageMax)
const fitText = computed(() => {
  const k = child.value, x = c.value
  if (fit.value) return `适合 ${k.age} 岁的${k.name}`
  if (k.age < x.ageMin) return `建议 ${x.ageMin}–${x.ageMax} 岁，${k.name}（${k.age} 岁）略有挑战`
  return `建议 ${x.ageMin}–${x.ageMax} 岁，对${k.name}（${k.age} 岁）可能偏简单`
})

const isFav = computed(() => store.favs.includes(c.value.id))

const open = ref(new Set([0]))
const toggleUnit = i => { open.value.has(i) ? open.value.delete(i) : open.value.add(i); open.value = new Set(open.value) }

const skills = computed(() => childData.value.mastery.skills.filter(s => s.course === c.value.title))
const bigrams = s => { const r = new Set(); for (let i = 0; i < s.length - 1; i++) r.add(s.slice(i, i + 2)); return r }
function masteryOf(point) {
  const pb = bigrams(point)
  let best = null, score = 0
  for (const s of skills.value) {
    let n = 0
    for (const b of bigrams(s.name)) if (pb.has(b)) n++
    if (n > score) { score = n; best = s }
  }
  return best
}

const dist = [78, 16, 4, 1, 1]

const showEnroll = ref(false)
const pkgId = ref('pk2')
const kidId = ref(child.value.id)
const pkg = computed(() => packages.find(p => p.id === pkgId.value))
const origin = computed(() => Math.round((c.value.price / c.value.lessons) * pkg.value.lessons))
const total = computed(() => Math.round(origin.value * (1 - pkg.value.off)))
const money = n => '¥' + n.toLocaleString()

function confirm() {
  const d = new Date()
  const exp = new Date(d); exp.setMonth(exp.getMonth() + 8)
  const f = x => x.toISOString().slice(0, 10)
  store.enrolled.push({ id: 'en' + Date.now(), course: c.value.id, child: kidId.value, total: pkg.value.lessons, left: pkg.value.lessons, price: total.value, status: '待开课', expire: f(exp), date: f(d) })
  showEnroll.value = false
  toast('报名成功，已生成课时包')
  router.push('/orders')
}
</script>

<template>
  <div v-if="c" class="wrap">
    <div class="top-bg" :style="{ opacity: Math.min(1, Math.max(0, (sy - 120) / 80)) }" />
    <TopBar transparent :title="sy > 220 ? c.title : ''" style="margin: 0">
      <template #right>
        <button class="tb-b glass flat" @click="toast('分享链接已复制')"><Icon name="share" :size="18" /></button>
      </template>
    </TopBar>

    <div class="page no-tab" @scroll.passive="onScroll">
      <section class="hero" :style="{ '--ac': c.color }">
        <img :src="img('courses/' + c.cover)" :style="heroStyle" alt="" />
        <div class="fade" />
        <div class="hero-in">
          <div class="row gap8 wrapx">
            <span class="chip" :style="{ color: c.color, borderColor: c.color + '66', background: c.color + '22' }">{{ stage.name }}</span>
            <span class="chip">{{ c.level }}</span>
            <span class="chip">{{ c.category }}</span>
          </div>
          <div class="h1 title">{{ c.title }}</div>
          <div class="sub">{{ c.subtitle }}</div>
        </div>
      </section>

      <div class="stats glass">
        <div><b>{{ c.lessons }}</b><span>课时</span></div>
        <div><b>{{ c.minutes }}<small>分</small></b><span>每节</span></div>
        <div><b class="amber">{{ c.rating }}</b><span>评分</span></div>
        <div><b>{{ c.students.toLocaleString() }}</b><span>学员</span></div>
      </div>

      <div class="fit glass flat" :class="{ ok: fit }">
        <Icon :name="fit ? 'check' : 'bulb'" :size="18" />
        <span>{{ fitText }}</span>
      </div>

      <div class="tabs glass flat">
        <button v-for="t in tabs" :key="t.k" :class="{ on: tab === t.k }" @click="tab = t.k">{{ t.l }}</button>
      </div>

      <Transition name="fade" mode="out-in">
        <div :key="tab" class="pane">
          <template v-if="tab === 'intro'">
            <div class="glass pad">
              <div class="h2 mb">课程简介</div>
              <p class="sub intro">{{ c.intro }}</p>
              <div class="tagrow"><span v-for="t in c.tags" :key="t" class="chip violet"># {{ t }}</span></div>
            </div>

            <div class="glass pad">
              <div class="h2 mb"><Icon name="target" :size="18" style="color: var(--cyan)" /> 课程目标</div>
              <div v-for="(g, i) in c.goals" :key="i" class="goal"><i>{{ i + 1 }}</i><span>{{ g }}</span></div>
            </div>

            <div class="glass pad" :style="{ '--sc': stage.color }">
              <div class="row between mb">
                <div class="h2">{{ stage.name }}阶段 · 成长目标</div>
                <span class="chip" :style="{ color: stage.color, borderColor: stage.color + '55', background: stage.color + '18' }">{{ stage.ages[0] }}–{{ stage.ages[1] }} 岁</span>
              </div>
              <div class="sub mb">{{ stage.slogan }}</div>
              <div class="goal2" v-for="g in stage.goals" :key="g"><Icon name="check" :size="15" />{{ g }}</div>
            </div>

            <div class="glass pad">
              <div class="h2 mb">上课方式</div>
              <div class="kv"><Icon name="users" :size="16" /><span>班型</span><b>{{ c.mode }}</b></div>
              <div class="kv"><Icon name="gear" :size="16" /><span>设备</span><b>{{ c.equipment }}</b></div>
              <div class="kv"><Icon name="clock" :size="16" /><span>课时</span><b>{{ c.lessons }} 节 × {{ c.minutes }} 分钟</b></div>
            </div>

            <router-link :to="`/teacher/${teacher.id}`" class="glass pad press tch">
              <img :src="img('avatars/' + teacher.avatar)" alt="" />
              <div class="grow">
                <div class="row gap8"><b>{{ teacher.name }}</b><span class="chip amber"><Icon name="star" :size="11" fill />{{ teacher.rating }}</span></div>
                <div class="sub">{{ teacher.title }}</div>
                <div class="muted">{{ teacher.exp }} 年教龄 · 带教 {{ teacher.students }}+ 学员</div>
              </div>
              <Icon name="chevron" :size="18" style="color: var(--text3)" />
            </router-link>
          </template>

          <template v-else-if="tab === 'know'">
            <div v-if="skills.length" class="glass pad mine">
              <div class="row between mb"><div class="h2">{{ child.name }}的当前掌握度</div><span class="chip lime">已学习</span></div>
              <div v-for="s in skills" :key="s.name" class="mrow">
                <div class="row between"><span class="sub">{{ s.name }}</span><b :style="{ color: s.color }">{{ s.value }}%</b></div>
                <div class="bar"><i :style="{ width: s.value + '%', background: s.color }" /></div>
              </div>
            </div>
            <div class="sub tip">共 {{ c.knowledge.length }} 个单元 · {{ c.knowledge.reduce((a, u) => a + u.points.length, 0) }} 个知识点</div>
            <div class="tl">
              <div v-for="(u, i) in c.knowledge" :key="i" class="unit">
                <div class="dot" :class="{ on: open.has(i) }">{{ i + 1 }}</div>
                <div class="glass flat ucard">
                  <button class="uhead" @click="toggleUnit(i)">
                    <span class="grow ut">{{ u.title }}</span>
                    <span class="muted">{{ u.points.length }} 点</span>
                    <Icon name="down" :size="18" class="car" :class="{ rot: open.has(i) }" />
                  </button>
                  <div v-show="open.has(i)" class="upts">
                    <div v-for="(p, j) in u.points" :key="j" class="pt">
                      <div class="row gap8"><i class="pn">{{ j + 1 }}</i><span class="grow">{{ p }}</span></div>
                      <template v-if="masteryOf(p)">
                        <div class="bar sm"><i :style="{ width: masteryOf(p).value + '%', background: masteryOf(p).color }" /></div>
                      </template>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </template>

          <template v-else-if="tab === 'out'">
            <div class="outhead">
              <div class="h2 grad-text">学完这门课，孩子能做什么？</div>
              <div class="sub">不只是学知识，更是看得见、带得走的成果</div>
            </div>
            <div v-for="(o, i) in c.outcomes" :key="i" class="glass pad out" :style="{ '--ac': c.color }">
              <div class="oic"><Icon :name="o.icon" :size="24" /></div>
              <div class="grow"><div class="ot">{{ o.title }}</div><div class="sub">{{ o.desc }}</div></div>
            </div>

            <div class="sec-head" style="margin-top: 22px"><div class="h2">进阶路线</div></div>
            <template v-if="next.length">
              <div class="flow">
                <div class="fnode now glass flat"><img :src="img('courses/' + c.cover)" alt="" /><span>本课</span></div>
                <Icon name="chevron" :size="22" class="farr" />
                <div class="fend glass flat"><b>学完 → 进阶</b><span class="muted">{{ next.length }} 门可选</span></div>
              </div>
              <div class="hscroll">
                <CourseCard v-for="n in next" :key="n.id" :c="n" />
              </div>
            </template>
            <div v-else class="glass pad final">
              <Icon name="trophy" :size="26" style="color: var(--amber)" />
              <div class="grow"><b>已是体系终点</b><div class="sub">可以冲刺赛事，把能力变成荣誉</div></div>
              <router-link to="/events" class="btn sm ghost">看赛事</router-link>
            </div>
          </template>

          <template v-else>
            <div class="glass pad rsum">
              <div class="big grad-text">{{ c.rating }}</div>
              <div class="grow">
                <div class="row gap4 stars"><Icon v-for="n in 5" :key="n" name="star" :size="14" fill :style="{ color: n <= Math.round(c.rating) ? '#ffc766' : 'rgba(255,255,255,.2)' }" /></div>
                <div class="muted">{{ c.students.toLocaleString() }} 位学员 · 好评率 98%</div>
                <div v-for="(d, i) in dist" :key="i" class="drow"><span>{{ 5 - i }}</span><div class="bar"><i :style="{ width: d + '%' }" /></div></div>
              </div>
            </div>
            <div v-for="r in reviews" :key="r.id" class="glass pad rv">
              <div class="row gap12">
                <img :src="img('avatars/' + r.avatar)" alt="" />
                <div class="grow"><b>{{ r.user }}</b><div class="muted">孩子 {{ r.child }} · {{ r.time }}</div></div>
                <div class="row"><Icon v-for="n in r.rating" :key="n" name="star" :size="12" fill style="color: #ffc766" /></div>
              </div>
              <p class="sub" style="margin: 10px 0 0">{{ r.text }}</p>
            </div>
          </template>
        </div>
      </Transition>
    </div>

    <div class="abar glass">
      <button class="fv" :class="{ on: isFav }" @click="toast(toggle('favs', c.id) ? '已加入收藏' : '已取消收藏')">
        <Icon name="heart" :size="22" :fill="isFav" /><span>收藏</span>
      </button>
      <router-link :to="`/trial/${c.id}`" class="btn ghost grow">免费试听</router-link>
      <button class="btn primary grow2" @click="showEnroll = true">立即报名 · {{ money(c.price) }}</button>
    </div>

    <Sheet v-model="showEnroll" title="选择课时包">
      <div class="lbl">学员</div>
      <div class="kids">
        <button v-for="k in allChildren" :key="k.id" class="kid" :class="{ on: kidId === k.id }" @click="kidId = k.id">
          <img :src="img('avatars/' + k.avatar)" alt="" />{{ k.name }}<small>{{ k.age }} 岁</small>
        </button>
      </div>
      <div class="lbl">课时包</div>
      <div class="pkgs">
        <button v-for="p in packages" :key="p.id" class="pkg" :class="{ on: pkgId === p.id }" @click="pkgId = p.id">
          <b>{{ p.name }}</b><span>{{ p.lessons }} 课时</span>
          <em v-if="p.off">{{ Math.round(p.off * 100) }}% OFF</em><em v-else class="no">原价</em>
          <small>{{ p.tip }}</small>
        </button>
      </div>
      <div class="sum glass flat">
        <div class="row between"><span class="sub">课程</span><span>{{ c.title }}</span></div>
        <div class="row between"><span class="sub">原价</span><span :class="{ strike: pkg.off }">{{ money(origin) }}</span></div>
        <div class="row between"><span class="sub">应付</span><b class="pay">{{ money(total) }}</b></div>
      </div>
      <button class="btn primary block" style="margin-top: 14px" @click="confirm">确认报名</button>
    </Sheet>
  </div>
  <div v-else class="wrap"><TopBar title="课程" /><div class="sub" style="text-align: center; margin-top: 80px">课程不存在</div></div>
</template>

<style scoped>
.wrap { position: absolute; inset: 0; }
.top-bg { position: absolute; left: 0; right: 0; top: 0; height: 60px; z-index: 19; background: rgba(6,9,22,.78); backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px); border-bottom: 1px solid var(--stroke-soft); pointer-events: none; }
.tb-b { width: 38px; height: 38px; border-radius: 50%; display: grid; place-items: center; }
.hero { position: relative; height: 300px; margin: 0 -16px; overflow: hidden; }
.hero img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; will-change: transform; }
.hero .fade { position: absolute; inset: 0; background: linear-gradient(to top, #070a18 4%, rgba(7,10,24,.45) 48%, rgba(7,10,24,.2)); }
.hero-in { position: absolute; left: 16px; right: 16px; bottom: 18px; display: flex; flex-direction: column; gap: 8px; }
.wrapx { flex-wrap: wrap; }
.title { font-size: 25px; line-height: 1.25; text-shadow: 0 2px 20px rgba(0,0,0,.6); }
.stats { display: grid; grid-template-columns: repeat(4, 1fr); margin-top: 6px; padding: 14px 4px; text-align: center; }
.stats > div { display: flex; flex-direction: column; gap: 3px; border-right: 1px solid var(--stroke-soft); }
.stats > div:last-child { border: 0; }
.stats b { font-size: 19px; }
.stats small { font-size: 11px; font-weight: 500; opacity: .7; }
.stats .amber { color: var(--amber); }
.stats span { font-size: 11px; color: var(--text3); }
.fit { display: flex; align-items: center; gap: 8px; margin-top: 12px; padding: 11px 14px; border-radius: 16px; font-size: 13.5px; color: var(--amber); background: rgba(255,199,102,.1); border-color: rgba(255,199,102,.3); }
.fit.ok { color: var(--lime); background: rgba(125,255,178,.09); border-color: rgba(125,255,178,.28); }
.tabs { display: flex; margin-top: 14px; padding: 4px; border-radius: 99px; position: sticky; top: 8px; z-index: 10; backdrop-filter: blur(24px); }
.tabs button { flex: 1; height: 34px; border-radius: 99px; font-size: 13px; color: var(--text3); transition: all .25s; }
.tabs button.on { color: #04101e; font-weight: 650; background: linear-gradient(120deg, #5ee7ff, #8b7bff); box-shadow: 0 4px 16px rgba(94,231,255,.3); }
.pane { margin-top: 14px; display: flex; flex-direction: column; gap: 12px; }
.mb { margin-bottom: 10px; display: flex; align-items: center; gap: 6px; }
.intro { margin: 0; font-size: 14px; }
.tagrow { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 12px; }
.goal { display: flex; gap: 10px; align-items: flex-start; padding: 7px 0; font-size: 14px; line-height: 1.5; }
.goal i { flex: none; width: 22px; height: 22px; border-radius: 50%; display: grid; place-items: center; font-style: normal; font-size: 12px; font-weight: 700; color: #04101e; background: var(--grad-main); }
.goal2 { display: flex; gap: 8px; align-items: flex-start; padding: 5px 0; font-size: 13.5px; color: var(--text2); }
.goal2 svg { color: var(--sc); flex: none; margin-top: 3px; }
.kv { display: flex; align-items: flex-start; gap: 8px; padding: 6px 0; font-size: 13.5px; }
.kv svg { color: var(--cyan); flex: none; margin-top: 2px; }
.kv span { color: var(--text3); flex: none; width: 34px; }
.kv b { font-weight: 500; flex: 1; }
.tch { display: flex; align-items: center; gap: 12px; }
.tch img { width: 56px; height: 56px; border-radius: 50%; object-fit: cover; border: 2px solid rgba(255,255,255,.25); }
.mine { background: linear-gradient(160deg, rgba(125,255,178,.12), rgba(255,255,255,.03)); }
.mrow { margin-top: 10px; display: flex; flex-direction: column; gap: 5px; }
.tip { padding-left: 4px; }
.tl { position: relative; display: flex; flex-direction: column; gap: 12px; }
.tl::before { content: ''; position: absolute; left: 13px; top: 14px; bottom: 14px; width: 2px; background: linear-gradient(var(--cyan), var(--violet), var(--magenta)); opacity: .4; }
.unit { display: flex; gap: 12px; align-items: flex-start; }
.dot { flex: none; position: relative; z-index: 1; width: 28px; height: 28px; border-radius: 50%; display: grid; place-items: center; font-size: 13px; font-weight: 700; background: #101733; border: 1.5px solid var(--stroke); color: var(--text2); transition: all .3s; }
.dot.on { color: #04101e; background: var(--grad-main); border-color: transparent; box-shadow: 0 0 16px rgba(94,231,255,.6); }
.ucard { flex: 1; min-width: 0; border-radius: 18px; overflow: hidden; }
.uhead { width: 100%; display: flex; align-items: center; gap: 8px; padding: 13px 14px; text-align: left; }
.ut { font-weight: 600; font-size: 15px; }
.car { transition: transform .3s; color: var(--text3); }
.car.rot { transform: rotate(180deg); }
.upts { padding: 0 14px 12px; display: flex; flex-direction: column; gap: 4px; }
.pt { padding: 8px 0; border-top: 1px dashed var(--stroke-soft); font-size: 13.5px; color: var(--text2); display: flex; flex-direction: column; gap: 6px; }
.pn { font-style: normal; flex: none; width: 18px; height: 18px; border-radius: 6px; display: grid; place-items: center; font-size: 10.5px; background: rgba(94,231,255,.14); color: var(--cyan); }
.bar.sm { height: 4px; margin-left: 26px; }
.outhead { padding: 4px 2px 2px; }
.out { display: flex; gap: 14px; align-items: center; background: linear-gradient(120deg, color-mix(in srgb, var(--ac) 16%, transparent), rgba(255,255,255,.03)); }
.oic { flex: none; width: 50px; height: 50px; border-radius: 16px; display: grid; place-items: center; color: var(--ac); background: color-mix(in srgb, var(--ac) 16%, transparent); border: 1px solid color-mix(in srgb, var(--ac) 40%, transparent); box-shadow: 0 0 22px color-mix(in srgb, var(--ac) 35%, transparent); }
.ot { font-weight: 650; font-size: 15px; margin-bottom: 3px; }
.flow { display: flex; align-items: center; gap: 8px; margin-bottom: 12px; }
.fnode { position: relative; width: 92px; height: 60px; border-radius: 14px; overflow: hidden; flex: none; }
.fnode img { width: 100%; height: 100%; object-fit: cover; }
.fnode span { position: absolute; left: 0; right: 0; bottom: 0; text-align: center; font-size: 11px; padding: 2px; background: rgba(4,6,13,.65); }
.farr { color: var(--cyan); filter: drop-shadow(0 0 6px var(--cyan)); }
.fend { flex: 1; height: 60px; border-radius: 14px; padding: 0 14px; display: flex; flex-direction: column; justify-content: center; }
.final { display: flex; align-items: center; gap: 12px; }
.rsum { display: flex; gap: 18px; align-items: center; }
.big { font-size: 46px; font-weight: 800; line-height: 1; }
.drow { display: flex; align-items: center; gap: 8px; font-size: 11px; color: var(--text3); margin-top: 4px; }
.drow .bar { flex: 1; height: 4px; }
.rv img { width: 38px; height: 38px; border-radius: 50%; object-fit: cover; }
.abar { position: absolute; z-index: 40; left: 12px; right: 12px; bottom: calc(14px + var(--safe-b)); height: 64px; border-radius: 32px; display: flex; align-items: center; gap: 10px; padding: 0 9px 0 8px;
  background: linear-gradient(160deg, rgba(40,48,86,.6), rgba(14,18,38,.7)); backdrop-filter: blur(28px) saturate(200%); -webkit-backdrop-filter: blur(28px) saturate(200%); }
.fv { display: flex; flex-direction: column; align-items: center; gap: 1px; width: 48px; font-size: 10.5px; color: var(--text3); }
.fv.on { color: #ff6b8b; }
.abar .btn { height: 46px; padding: 0 12px; font-size: 14px; white-space: nowrap; }
.abar .grow { flex: 1; } .abar .grow2 { flex: 1.7; }
.lbl { font-size: 12.5px; color: var(--text3); margin: 4px 0 8px; }
.kids { display: flex; gap: 10px; flex-wrap: wrap; }
.kid { display: flex; align-items: center; gap: 8px; padding: 6px 14px 6px 6px; border-radius: 99px; font-size: 14px; background: var(--glass); border: 1px solid var(--stroke-soft); transition: all .2s; }
.kid img { width: 30px; height: 30px; border-radius: 50%; object-fit: cover; }
.kid small { color: var(--text3); font-size: 11px; }
.kid.on { border-color: var(--cyan); background: rgba(94,231,255,.14); box-shadow: 0 0 18px rgba(94,231,255,.25); }
.pkgs { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-bottom: 14px; }
.pkg { position: relative; display: flex; flex-direction: column; align-items: center; gap: 3px; padding: 14px 4px 10px; border-radius: 16px; background: var(--glass); border: 1px solid var(--stroke-soft); transition: all .2s; }
.pkg b { font-size: 15px; }
.pkg span { font-size: 12.5px; color: var(--text2); }
.pkg small { font-size: 10.5px; color: var(--text3); }
.pkg em { position: absolute; top: -8px; font-style: normal; font-size: 10px; padding: 2px 8px; border-radius: 99px; color: #04101e; font-weight: 700; background: linear-gradient(120deg, var(--amber), var(--coral)); }
.pkg em.no { background: rgba(255,255,255,.18); color: var(--text2); font-weight: 500; }
.pkg.on { border-color: var(--cyan); background: rgba(94,231,255,.13); box-shadow: 0 0 20px rgba(94,231,255,.25); }
.sum { padding: 14px; display: flex; flex-direction: column; gap: 9px; font-size: 14px; border-radius: 18px; }
.strike { text-decoration: line-through; color: var(--text3); }
.pay { font-size: 22px; color: var(--cyan); }
</style>
