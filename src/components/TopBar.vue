<script setup>
import { useRouter } from 'vue-router'
import Icon from './Icon.vue'
defineProps({ title: String, transparent: Boolean, noBack: Boolean })
const router = useRouter()
const back = () => (window.history.length > 1 ? router.back() : router.push('/'))
</script>

<template>
  <header class="topbar" :class="{ transparent }">
    <button v-if="!noBack" class="tb-btn glass flat" @click="back"><Icon name="back" :size="20" /></button>
    <span v-else class="tb-sp" />
    <div class="tb-title ellipsis">{{ title }}</div>
    <div class="tb-right"><slot name="right"><span class="tb-sp" /></slot></div>
  </header>
</template>

<style scoped>
.topbar { position: sticky; top: 0; z-index: 20; display: flex; align-items: center; gap: 10px; height: 56px; margin: 0 -16px; padding: 10px 16px 0;
  background: linear-gradient(to bottom, rgba(4,6,13,.85), rgba(4,6,13,.55) 70%, transparent); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px);
  mask-image: linear-gradient(#000 80%, transparent); -webkit-mask-image: linear-gradient(#000 80%, transparent); }
.topbar.transparent { background: none; backdrop-filter: none; -webkit-backdrop-filter: none; mask-image: none; -webkit-mask-image: none; position: absolute; left: 0; right: 0; top: 0; }
.tb-btn { width: 38px; height: 38px; border-radius: 50%; display: grid; place-items: center; flex: none; }
.tb-sp { width: 38px; display: block; }
.tb-title { flex: 1; text-align: center; font-size: 16px; font-weight: 600; }
.tb-right { min-width: 38px; display: flex; justify-content: flex-end; gap: 8px; }
</style>
