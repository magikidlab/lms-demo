<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import Icon from '../components/Icon.vue'
import TopBar from '../components/TopBar.vue'
import { img, notices } from '../data/index.js'
import { store, toast } from '../store.js'

const router = useRouter()
const cats = [
  { k: 'all', label: '全部' },
  { k: 'class', label: '课程' },
  { k: 'homework', label: '作业' },
  { k: 'report', label: '报告' },
  { k: 'award', label: '荣誉' },
  { k: 'system', label: '系统' }
]
const meta = {
  class: { icon: 'calendar', color: '#5ee7ff', to: '/learn', tag: '课程' },
  homework: { icon: 'edit', color: '#ffc766', to: '/homework', tag: '作业' },
  report: { icon: 'chart', color: '#8b7bff', to: '/report', tag: '报告' },
  award: { icon: 'trophy', color: '#ff6bd6', to: '/awards', tag: '荣誉' },
  system: { icon: 'bell', color: '#7dffb2', to: '/orders', tag: '系统' }
}
const cat = ref('all')
const isUnread = n => !(n.unread === false || store.readNotices.includes(n.id))
const list = computed(() => notices.filter(n => cat.value === 'all' || n.type === cat.value))
const unreadCount = computed(() => notices.filter(isUnread).length)
const countOf = k => notices.filter(n => (k === 'all' || n.type === k) && isUnread(n)).length

function open(n) {
  if (isUnread(n)) store.readNotices.push(n.id)
  router.push(meta[n.type].to)
}
function readAll() {
  if (!unreadCount.value) return toast('没有未读消息啦')
  notices.forEach(n => { if (isUnread(n)) store.readNotices.push(n.id) })
  toast('已全部标为已读')
}
</script>

<template>
  <div class="page no-tab">
    <TopBar title="消息通知">
      <template #right><button class="chip cyan ra" @click="readAll">全部已读</button></template>
    </TopBar>

    <div class="head">
      <div class="h1">消息中心</div>
      <div class="sub">{{ unreadCount ? `你有 ${unreadCount} 条未读消息` : '所有消息都已读，真棒！' }}</div>
    </div>

    <div class="cats hscroll">
      <button v-for="c in cats" :key="c.k" class="cat" :class="{ on: cat === c.k }" @click="cat = c.k">
        <Icon v-if="c.k !== 'all'" :name="meta[c.k].icon" :size="14" />{{ c.label }}
        <b v-if="countOf(c.k)">{{ countOf(c.k) }}</b>
      </button>
    </div>

    <div v-if="list.length" class="col">
      <button v-for="n in list" :key="n.id" class="nt glass press" :class="{ unread: isUnread(n) }" @click="open(n)">
        <span class="ic" :style="{ color: meta[n.type].color, background: meta[n.type].color + '1f', borderColor: meta[n.type].color + '55' }">
          <Icon :name="meta[n.type].icon" :size="20" />
        </span>
        <div class="grow tx">
          <div class="row between">
            <span class="tg" :style="{ color: meta[n.type].color }">{{ meta[n.type].tag }}</span>
            <span class="muted">{{ n.time }}</span>
          </div>
          <div class="tt">{{ n.title }}</div>
          <div class="sub clamp2">{{ n.body }}</div>
        </div>
        <i v-if="isUnread(n)" class="dot" />
      </button>
    </div>
    <div v-else class="empty glass flat">
      <img :src="img('misc/empty')" alt="" />
      <p>这里还没有消息</p>
    </div>
  </div>
</template>

<style scoped>
.ra { cursor: pointer; padding: 5px 12px; white-space: nowrap; }
.head { padding: 4px 2px 0; }
.cats { margin-top: 16px; }
.cat { display: inline-flex; align-items: center; gap: 5px; height: 34px; padding: 0 14px; border-radius: 99px; font-size: 13px; color: var(--text2); background: rgba(255,255,255,.06); border: 1px solid var(--stroke-soft); transition: all .25s; white-space: nowrap; }
.cat b { min-width: 16px; height: 16px; padding: 0 4px; border-radius: 8px; font-size: 10px; line-height: 16px; text-align: center; color: #04101e; background: var(--coral); }
.cat.on { color: #fff; border-color: rgba(94,231,255,.55); background: linear-gradient(120deg, rgba(94,231,255,.25), rgba(139,123,255,.25)); box-shadow: 0 0 16px rgba(94,231,255,.25), inset 0 1px 0 rgba(255,255,255,.3); }

.col { display: flex; flex-direction: column; gap: 10px; margin-top: 12px; }
.nt { position: relative; display: flex; gap: 12px; align-items: flex-start; width: 100%; text-align: left; padding: 14px; border-radius: 20px; }
.nt.unread { background: linear-gradient(160deg, rgba(94,231,255,.14), rgba(139,123,255,.06)); border-color: rgba(94,231,255,.3); }
.ic { width: 42px; height: 42px; border-radius: 14px; display: grid; place-items: center; flex: none; border: 1px solid; }
.tx { display: flex; flex-direction: column; gap: 3px; }
.tg { font-size: 11px; font-weight: 600; letter-spacing: .5px; }
.tt { font-size: 14.5px; font-weight: 600; line-height: 1.4; }
.dot { position: absolute; right: 14px; bottom: 14px; width: 8px; height: 8px; border-radius: 50%; background: var(--coral); box-shadow: 0 0 10px var(--coral); }
.nt .sub { padding-right: 12px; }

.empty { margin-top: 16px; padding: 22px 16px 20px; text-align: center; display: flex; flex-direction: column; align-items: center; gap: 12px; border-radius: 24px; }
.empty img { width: 70%; max-width: 240px; }
.empty p { margin: 0; color: var(--text2); font-size: 13.5px; }
</style>
