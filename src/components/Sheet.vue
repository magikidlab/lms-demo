<script setup>
defineProps({ modelValue: Boolean, title: String })
defineEmits(['update:modelValue'])
</script>

<template>
  <Teleport to=".phone">
    <Transition name="sheet">
      <div v-if="modelValue" class="mask" @click.self="$emit('update:modelValue', false)">
        <div class="sheet glass">
          <div class="grab" />
          <div v-if="title" class="sh-title">{{ title }}</div>
          <div class="sh-body"><slot /></div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.mask { position: absolute; inset: 0; z-index: 100; background: rgba(2,4,12,.55); backdrop-filter: blur(4px); -webkit-backdrop-filter: blur(4px); display: flex; align-items: flex-end; }
.sheet { width: 100%; max-height: 86%; display: flex; flex-direction: column; border-radius: 30px 30px 0 0; background: linear-gradient(170deg, rgba(40,48,90,.78), rgba(12,16,36,.9)); padding: 8px 18px calc(22px + var(--safe-b)); }
.grab { width: 40px; height: 4px; border-radius: 4px; background: rgba(255,255,255,.3); margin: 4px auto 12px; flex: none; }
.sh-title { font-size: 17px; font-weight: 650; text-align: center; margin-bottom: 14px; flex: none; }
.sh-body { overflow-y: auto; }
.sheet-enter-active, .sheet-leave-active { transition: opacity .25s; }
.sheet-enter-active .sheet, .sheet-leave-active .sheet { transition: transform .35s cubic-bezier(.2,.9,.3,1); }
.sheet-enter-from, .sheet-leave-to { opacity: 0; }
.sheet-enter-from .sheet, .sheet-leave-to .sheet { transform: translateY(100%); }
</style>
