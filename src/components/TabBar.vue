<script setup>
import { useRoute } from 'vue-router'
import Icon from './Icon.vue'
const route = useRoute()
const tabs = [
  { to: '/', icon: 'home', label: '首页' },
  { to: '/courses', icon: 'book', label: '课程' },
  { to: '/learn', icon: 'calendar', label: '学习' },
  { to: '/community', icon: 'users', label: '社区' },
  { to: '/me', icon: 'user', label: '我的' }
]
const active = t => (t.to === '/' ? route.path === '/' : route.path.startsWith(t.to))
</script>

<template>
  <nav class="tabbar glass">
    <router-link v-for="t in tabs" :key="t.to" :to="t.to" class="tab" :class="{ on: active(t) }">
      <span class="ic"><Icon :name="t.icon" :size="23" :sw="active(t) ? 2.1 : 1.7" /></span>
      <span class="lb">{{ t.label }}</span>
    </router-link>
  </nav>
</template>

<style scoped>
.tabbar { position: absolute; left: 14px; right: 14px; bottom: calc(14px + var(--safe-b)); height: 62px; z-index: 50; display: flex; justify-content: space-around; align-items: center;
  border-radius: 31px; background: linear-gradient(160deg, rgba(40,48,86,.55), rgba(14,18,38,.55)); backdrop-filter: blur(28px) saturate(200%); -webkit-backdrop-filter: blur(28px) saturate(200%); }
.tab { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 2px; color: var(--text3); position: relative; padding: 6px 0; transition: color .25s; }
.tab .ic { display: grid; place-items: center; width: 44px; height: 30px; border-radius: 15px; transition: all .3s cubic-bezier(.2,.9,.3,1.3); }
.tab .lb { font-size: 10.5px; }
.tab.on { color: var(--cyan); }
.tab.on .ic { background: rgba(94,231,255,.16); box-shadow: 0 0 18px rgba(94,231,255,.4), inset 0 1px 0 rgba(255,255,255,.3); transform: translateY(-1px) scale(1.06); }
</style>
