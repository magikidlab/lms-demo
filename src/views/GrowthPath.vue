<script setup>
import { ref, computed } from 'vue'
import TopBar from '../components/TopBar.vue'
import Icon from '../components/Icon.vue'
import { img } from '../data/index.js'
import { stages, courseMap, stageOfAge } from '../data/courses.js'
import { child } from '../store.js'

const cur = computed(() => stageOfAge(child.value.age).id)
const open = ref(cur.value)
const toggleOpen = id => (open.value = open.value === id ? '' : id)
const idx = computed(() => stages.findIndex(s => s.id === cur.value))

const milestones = [
  { t: 'Scratch 一级', sub: '少儿编程等级考试', age: '7+', i: 'cert', c: '#7dffb2' },
  { t: 'WRO / 机器人赛', sub: '区赛 → 市赛 → 全国', age: '8+', i: 'robot', c: '#5ee7ff' },
  { t: 'Python 一~二级', sub: '全国青少年软件编程', age: '10+', i: 'code', c: '#8b7bff' },
  { t: 'NOC 创新大赛', sub: 'AI / 创客 / 编程', age: '11+', i: 'bulb', c: '#ff6bd6' },
  { t: 'CSP-J / S', sub: '信息学认证 · 升学加分', age: '12+', i: 'trophy', c: '#ffc766' },
  { t: '名校科创作品集', sub: '项目 + 证书 + 奖项', age: '14+', i: 'rocket', c: '#ff7a8a' }
]
</script>

<template>
  <div class="page no-tab">
    <TopBar title="成长路径" />

    <section class="intro">
      <div class="h1">一条看得见的<br /><span class="grad-text">星际成长航线</span></div>
      <div class="sub" style="margin-top: 8px">从 4 岁启蒙到 16 岁竞赛，每一站都有明确的能力目标。</div>
    </section>

    <section class="road">
      <div class="line"><i :style="{ height: ((idx + 0.5) / stages.length) * 100 + '%' }" /></div>

      <div v-for="(s, i) in stages" :key="s.id" class="node" :class="{ cur: s.id === cur, past: i < idx }" :style="{ '--ac': s.color, animationDelay: i * 120 + 'ms' }">
        <div class="orb"><Icon :name="i < idx ? 'check' : ['baby', 'bulb', 'gear', 'rocket'][i]" :size="20" :sw="2.2" /></div>
        <div class="card glass" :class="{ open: open === s.id }">
          <button class="head" @click="toggleOpen(s.id)">
            <img :src="img('stages/' + s.img)" alt="" />
            <div class="grow">
              <div class="row gap8">
                <b class="nm" :style="{ color: s.color }">{{ s.name }}</b>
                <em class="mono">{{ s.en }}</em>
                <span v-if="s.id === cur" class="here">你在这里</span>
              </div>
              <div class="muted" style="margin: 2px 0">{{ s.ages[0] }}–{{ s.ages[1] }} 岁</div>
              <div class="sub ellipsis">{{ s.slogan }}</div>
            </div>
            <Icon name="down" :size="18" class="arrow" />
          </button>

          <div v-show="open === s.id" class="body">
            <div class="g-t">阶段目标</div>
            <div v-for="g in s.goals" :key="g" class="goal"><Icon name="check" :size="13" :sw="3" />{{ g }}</div>
            <div class="g-t" style="margin-top: 14px">推荐课程路线</div>
            <div class="steps">
              <router-link v-for="(id, k) in s.path" :key="id" :to="`/course/${id}`" class="cs glass flat press">
                <span class="no mono">{{ k + 1 }}</span>
                <img :src="img('courses/' + courseMap[id].cover)" alt="" />
                <div class="grow">
                  <div class="ct ellipsis">{{ courseMap[id].title }}</div>
                  <div class="muted">{{ courseMap[id].level }} · {{ courseMap[id].ageMin }}–{{ courseMap[id].ageMax }}岁 · {{ courseMap[id].lessons }} 课时</div>
                </div>
                <Icon name="chevron" :size="16" />
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="sec">
      <div class="sec-head"><div class="h2">升学 · 竞赛 · 证书</div><span class="muted">横向滑动</span></div>
      <div class="hscroll tlh">
        <div v-for="(m, i) in milestones" :key="m.t" class="ms" :style="{ '--ac': m.c }">
          <div class="mrow"><span class="mdot"><Icon :name="m.i" :size="16" /></span><i v-if="i < milestones.length - 1" class="mline" /></div>
          <div class="mc glass flat">
            <span class="chip" :style="{ color: m.c, borderColor: m.c + '55', background: m.c + '18' }">{{ m.age }} 岁</span>
            <div class="mt">{{ m.t }}</div>
            <div class="muted">{{ m.sub }}</div>
          </div>
        </div>
      </div>
    </section>

    <router-link to="/recommend" class="btn primary block" style="margin-top: 28px"><Icon name="sparkle" :size="18" />查看 {{ child.name }} 的专属推荐</router-link>
  </div>
</template>

<style scoped>
.intro { padding-top: 6px; }
.intro .h1 { line-height: 1.35; }
.road { position: relative; margin-top: 22px; padding-left: 20px; }
.line { position: absolute; left: 19px; top: 24px; bottom: 24px; width: 2px; background: rgba(255,255,255,.12); border-radius: 2px; }
.line i { display: block; width: 100%; background: linear-gradient(to bottom, var(--amber), var(--violet), var(--cyan)); box-shadow: 0 0 12px var(--cyan); border-radius: 2px; transition: height 1s; }
.node { position: relative; margin: 0 0 18px 26px; animation: rise .6s both; }
@keyframes rise { from { opacity: 0; transform: translateY(18px); } }
.orb { position: absolute; left: -46px; top: 18px; width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; color: var(--ac); background: #0a1126; border: 2px solid var(--ac); box-shadow: 0 0 18px color-mix(in srgb, var(--ac) 55%, transparent); z-index: 2; }
.node.past .orb { background: var(--ac); color: #04101e; }
.node.cur .orb { animation: ping 2s infinite; }
@keyframes ping { 0% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--ac) 70%, transparent), 0 0 18px var(--ac); } 100% { box-shadow: 0 0 0 14px transparent, 0 0 18px var(--ac); } }
.card { padding: 0; overflow: hidden; transition: border-color .3s, box-shadow .3s; }
.node.cur .card { border-color: color-mix(in srgb, var(--ac) 65%, transparent); box-shadow: inset 0 1px 0 rgba(255,255,255,.28), 0 0 28px color-mix(in srgb, var(--ac) 25%, transparent); }
.head { width: 100%; display: flex; align-items: center; gap: 12px; padding: 12px; text-align: left; }
.head img { width: 84px; height: 62px; object-fit: cover; border-radius: 12px; flex: none; }
.nm { font-size: 18px; }
.head em { font-style: normal; font-size: 10px; letter-spacing: 2px; color: var(--text3); }
.here { font-size: 10.5px; padding: 2px 8px; border-radius: 99px; color: #04101e; background: var(--ac); font-weight: 700; box-shadow: 0 0 12px var(--ac); }
.arrow { transition: transform .3s; color: var(--text3); flex: none; }
.card.open .arrow { transform: rotate(180deg); }
.body { padding: 2px 12px 14px; }
.g-t { font-size: 12px; color: var(--text3); margin: 4px 0 8px; letter-spacing: 1px; }
.goal { display: flex; gap: 8px; align-items: flex-start; font-size: 13px; line-height: 1.5; margin-bottom: 6px; }
.goal svg { flex: none; margin-top: 3px; color: var(--ac); }
.steps { display: flex; flex-direction: column; gap: 8px; }
.cs { display: flex; align-items: center; gap: 10px; padding: 8px 12px 8px 8px; border-radius: 14px; }
.no { width: 20px; text-align: center; color: var(--ac); font-weight: 700; }
.cs img { width: 58px; height: 40px; border-radius: 9px; object-fit: cover; flex: none; }
.ct { font-size: 13.5px; font-weight: 600; }
.tlh { padding-top: 6px; }
.ms { width: 168px; }
.mrow { display: flex; align-items: center; margin-bottom: 10px; }
.mdot { flex: none; width: 34px; height: 34px; border-radius: 50%; display: grid; place-items: center; color: var(--ac); background: #0a1126; border: 1.5px solid var(--ac); box-shadow: 0 0 14px color-mix(in srgb, var(--ac) 50%, transparent); }
.mline { flex: 1; height: 2px; margin: 0 4px; background: linear-gradient(90deg, var(--ac), rgba(255,255,255,.1)); }
.mc { padding: 12px; border-radius: 16px; height: 108px; display: flex; flex-direction: column; gap: 5px; align-items: flex-start; }
.mt { font-size: 14.5px; font-weight: 650; }
</style>
