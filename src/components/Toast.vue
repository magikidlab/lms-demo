<script setup>
import { store } from '../store.js'
</script>

<template>
  <Transition name="toast">
    <div v-if="store.toastMsg" :key="store.toastKey" class="toast glass">{{ store.toastMsg }}</div>
  </Transition>
</template>

<style scoped>
.toast { position: absolute; left: 50%; bottom: 110px; transform: translateX(-50%); z-index: 200; padding: 11px 20px; border-radius: 99px; font-size: 13.5px; white-space: nowrap;
  background: rgba(20,26,52,.7); box-shadow: 0 10px 40px rgba(0,0,0,.5), 0 0 24px rgba(94,231,255,.25), inset 0 1px 0 rgba(255,255,255,.3); }
.toast-enter-active, .toast-leave-active { transition: all .3s cubic-bezier(.2,.9,.3,1.2); }
.toast-enter-from, .toast-leave-to { opacity: 0; transform: translate(-50%, 16px) scale(.9); }
</style>
