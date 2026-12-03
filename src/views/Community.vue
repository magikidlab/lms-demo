<script setup>
import { ref, computed } from 'vue'
import { works, img } from '../data/index.js'
import { store, toast, toggle, child } from '../store.js'
import Icon from '../components/Icon.vue'
import TopBar from '../components/TopBar.vue'

const tab = ref('works')
const tabs = [{ k: 'works', t: '优秀作品' }, { k: 'challenge', t: '本周挑战' }, { k: 'rank', t: '排行榜' }]
const tags = ['全部', 'Scratch', 'Python', '机器人', '积木', '无人机']
const tag = ref('全部')

const list = computed(() => works.filter(w => tag.value === '全部' || w.tag === tag.value))
const cols = computed(() => [list.value.filter((_, i) => i % 2 === 0), list.value.filter((_, i) => i % 2 === 1)])
const ratios = [['4/5', '1/1', '4/3', '4/5', '1/1'], ['1/1', '4/3', '4/5', '1/1', '4/3']]
const likes = w => w.likes + (store.likedWorks.includes(w.id) ? 1 : 0)
function like(w) { toast(toggle('likedWorks', w.id) ? '已点赞，作者收到啦' : '已取消点赞') }

const challenges = ref([
  { id: 'ch1', icon: 'robot', color: '#5ee7ff', tag: '机器人', title: '设计一个太空垃圾清理机器人', desc: '画出设计图或搭出原型，说说它如何抓取与回收垃圾。', reward: 80, deadline: '12-09', joined: 326, joinedMe: false },
  { id: 'ch2', icon: 'code', color: '#ff6bd6', tag: 'Scratch', title: '做一个会讲冷笑话的角色', desc: '用 Scratch 让角色说出笑话，还要有表情和音效变化。', reward: 50, deadline: '12-07', joined: 512, joinedMe: false },
  { id: 'ch3', icon: 'bulb', color: '#ffc766', tag: 'micro:bit', title: '圣诞节 micro:bit 小夜灯', desc: '用 LED 点阵做出会闪烁的圣诞树或雪花图案。', reward: 100, deadline: '12-20', joined: 188, joinedMe: false }
])
function join(c) {
  if (c.joinedMe) return toast('你已经参加啦，加油完成作品')
  c.joinedMe = true; c.joined++
  toast(`已参加挑战，完成可得 ${c.reward} 颗星星`)
}

const board = computed(() => {
  const base = [
    { name: '小航', avatar: 'kid-3', v: 286 }, { name: '悠悠', avatar: 'kid-4', v: 254 }, { name: '阿杰', avatar: 'kid-5', v: 231 },
    { name: '诺诺', avatar: 'kid-6', v: 208 }, { name: '小墨', avatar: 'kid-7', v: 187 }, { name: '安安', avatar: 'kid-8', v: 165 },
    { me: true, name: child.value.name, avatar: child.value.avatar, v: 142 + (store.stars || 0) },
    { name: '澄澄', avatar: 'kid-4', v: 118 }, { name: '阿凯', avatar: 'kid-3', v: 96 }, { name: '小鱼', avatar: 'kid-5', v: 74 }
  ]
  return base.map((r, i) => ({ ...r, rank: i + 1 }))
})
const podium = computed(() => [board.value[1], board.value[0], board.value[2]])
const medal = ['', '#ffc766', '#cfd8ff', '#ff9d5c']
</script>

<template>
  <div class="page">
    <TopBar title="星际社区" no-back>
      <template #right><button class="glass flat ibtn" @click="toast('发布作品功能在小程序版开放')"><Icon name="plus" :size="20" /></button></template>
    </TopBar>

    <div class="seg glass flat">
      <button v-for="t in tabs" :key="t.k" :class="{ on: tab === t.k }" @click="tab = t.k">{{ t.t }}</button>
    </div>

    <!-- works -->
    <template v-if="tab === 'works'">
      <div class="hscroll tagrow">
        <button v-for="t in tags" :key="t" class="chip tg" :class="{ cyan: tag === t }" @click="tag = t">{{ t }}</button>
      </div>
      <div class="masonry">
        <div v-for="(col, ci) in cols" :key="ci" class="col">
          <router-link v-for="(w, i) in col" :key="w.id" :to="`/work/${w.id}`" class="wk glass press">
            <div class="cv" :style="{ aspectRatio: ratios[ci][i % 5] }">
              <img :src="img('works/' + w.cover)" :alt="w.title" loading="lazy" />
              <span class="tgb chip">{{ w.tag }}</span>
            </div>
            <div class="inf">
              <div class="tt clamp2">{{ w.title }}</div>
              <div class="row between">
                <div class="row gap4 au grow"><img :src="img('avatars/' + w.avatar)" class="av" /><span class="ellipsis">{{ w.author }} · {{ w.age }}岁</span></div>
                <button class="lk" :class="{ on: store.likedWorks.includes(w.id) }" @click.prevent.stop="like(w)">
                  <Icon name="heart" :size="14" :fill="store.likedWorks.includes(w.id)" />{{ likes(w) }}
                </button>
              </div>
            </div>
          </router-link>
        </div>
      </div>
      <div v-if="!list.length" class="muted" style="text-align:center;padding:40px 0">这个分类还没有作品</div>
    </template>

    <!-- challenges -->
    <template v-else-if="tab === 'challenge'">
      <div class="glass pad hero-ch sec">
        <div class="muted">第 49 周 · 12.01 – 12.20</div>
        <div class="h2" style="margin:4px 0">本周挑战 · 完成赢星星</div>
        <div class="sub">参加挑战、提交作品，老师点评后即可获得星星奖励，用于兑换商城礼品。</div>
      </div>
      <div v-for="c in challenges" :key="c.id" class="glass pad chc" :style="{ '--ac': c.color }">
        <div class="row gap12">
          <div class="cic"><Icon :name="c.icon" :size="26" /></div>
          <div class="grow">
            <div class="row gap8"><span class="chip" :style="{ color: c.color, borderColor: c.color + '55', background: c.color + '18' }">{{ c.tag }}</span><span class="muted">截止 {{ c.deadline }}</span></div>
            <div class="tt2">{{ c.title }}</div>
          </div>
        </div>
        <p class="sub" style="margin:10px 0 12px">{{ c.desc }}</p>
        <div class="row between">
          <div class="row gap12 muted">
            <span class="row gap4"><Icon name="star" :size="14" fill style="color:#ffc766" /><b style="color:#ffc766;font-size:14px">+{{ c.reward }}</b></span>
            <span class="row gap4"><Icon name="users" :size="14" />{{ c.joined }} 人参与</span>
          </div>
          <button class="btn sm" :class="c.joinedMe ? 'ghost' : 'primary'" @click="join(c)">{{ c.joinedMe ? '已参加' : '去参加' }}</button>
        </div>
      </div>
    </template>

    <!-- ranking -->
    <template v-else>
      <div class="podium sec">
        <div v-for="(p, i) in podium" :key="p.rank" class="pd" :class="'r' + p.rank">
          <div class="pav" :style="{ '--mc': medal[p.rank] }">
            <img :src="img('avatars/' + p.avatar)" />
            <span class="crown" v-if="p.rank === 1"><Icon name="star" :size="16" fill /></span>
          </div>
          <div class="pn ellipsis">{{ p.name }}</div>
          <div class="pv">{{ p.v }}<small> ★</small></div>
          <div class="base glass flat" :style="{ '--mc': medal[p.rank] }"><b>{{ p.rank }}</b></div>
        </div>
      </div>
      <div class="glass lb">
        <div v-for="r in board.slice(3)" :key="r.rank" class="lr" :class="{ me: r.me }">
          <span class="rk mono">{{ r.rank }}</span>
          <img :src="img('avatars/' + r.avatar)" class="av2" />
          <span class="grow ellipsis">{{ r.name }}<span v-if="r.me" class="chip cyan" style="margin-left:6px">我</span></span>
          <span class="row gap4"><Icon name="star" :size="14" fill style="color:#ffc766" /><b>{{ r.v }}</b></span>
        </div>
      </div>
      <div class="muted" style="text-align:center;margin-top:12px">本周星星 = 上课 + 作业 + 作品 + 打卡所得 · 每周一 0 点刷新</div>
    </template>
  </div>
</template>

<style scoped>
.ibtn { width: 38px; height: 38px; border-radius: 50%; display: grid; place-items: center; }
.seg { display: flex; padding: 4px; border-radius: 99px; margin-top: 4px; }
.seg button { flex: 1; height: 34px; border-radius: 99px; font-size: 13.5px; color: var(--text2); transition: all .25s; }
.seg button.on { color: #04101e; font-weight: 600; background: linear-gradient(120deg, #5ee7ff, #8b7bff); box-shadow: 0 4px 16px rgba(94,231,255,.35); }
.tagrow { margin-top: 12px; }
.tg { font-size: 12.5px; padding: 6px 14px; }
.masonry { display: flex; gap: 10px; margin-top: 8px; }
.col { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 10px; }
.wk { display: block; overflow: hidden; border-radius: 18px; }
.cv { position: relative; overflow: hidden; }
.cv img { width: 100%; height: 100%; object-fit: cover; }
.tgb { position: absolute; left: 8px; top: 8px; background: rgba(10,14,30,.55); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); font-size: 10.5px; }
.inf { padding: 9px 10px 10px; }
.tt { font-size: 13.5px; font-weight: 600; margin-bottom: 7px; line-height: 1.35; }
.au { font-size: 11px; color: var(--text2); }
.av { width: 18px; height: 18px; border-radius: 50%; flex: none; }
.lk { display: flex; align-items: center; gap: 3px; font-size: 11.5px; color: var(--text2); flex: none; }
.lk.on { color: #ff6b8b; }
.hero-ch { background: linear-gradient(135deg, rgba(94,231,255,.18), rgba(139,123,255,.12) 55%, rgba(255,107,214,.14)); }
.chc { margin-top: 12px; }
.cic { width: 50px; height: 50px; border-radius: 16px; display: grid; place-items: center; flex: none; color: var(--ac); background: color-mix(in srgb, var(--ac) 16%, transparent); border: 1px solid color-mix(in srgb, var(--ac) 40%, transparent); box-shadow: 0 0 20px color-mix(in srgb, var(--ac) 30%, transparent); }
.tt2 { font-size: 15.5px; font-weight: 650; margin-top: 5px; line-height: 1.35; }
.podium { display: flex; align-items: flex-end; justify-content: center; gap: 10px; padding-top: 24px; }
.pd { flex: 1; display: flex; flex-direction: column; align-items: center; min-width: 0; }
.pav { position: relative; width: 62px; height: 62px; border-radius: 50%; padding: 3px; background: var(--mc); box-shadow: 0 0 22px color-mix(in srgb, var(--mc) 60%, transparent); }
.pd.r1 .pav { width: 78px; height: 78px; }
.pav img { width: 100%; height: 100%; border-radius: 50%; }
.crown { position: absolute; top: -14px; left: 50%; transform: translateX(-50%); color: #ffc766; filter: drop-shadow(0 0 6px #ffc766); }
.pn { margin-top: 8px; font-size: 13px; max-width: 90px; }
.pv { font-size: 15px; font-weight: 700; color: #ffc766; margin: 2px 0 6px; }
.pv small { font-size: 11px; }
.base { width: 100%; border-radius: 16px 16px 0 0; display: grid; place-items: center; font-size: 26px; color: var(--mc); border-bottom: 0; background: linear-gradient(to bottom, color-mix(in srgb, var(--mc) 28%, transparent), rgba(255,255,255,.03)); }
.r1 .base { height: 92px; } .r2 .base { height: 68px; } .r3 .base { height: 52px; }
.lb { margin-top: 0; border-radius: 0 0 22px 22px; padding: 6px 4px; }
.lr { display: flex; align-items: center; gap: 12px; padding: 10px 12px; border-radius: 14px; font-size: 14px; }
.lr + .lr { border-top: 1px solid var(--stroke-soft); }
.lr.me { background: linear-gradient(90deg, rgba(94,231,255,.2), rgba(139,123,255,.12)); border: 1px solid rgba(94,231,255,.4); box-shadow: 0 0 18px rgba(94,231,255,.2); }
.rk { width: 20px; text-align: center; color: var(--text3); }
.av2 { width: 34px; height: 34px; border-radius: 50%; }
</style>
