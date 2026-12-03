<script setup>
import { computed, ref, onMounted } from 'vue'
const props = defineProps({ value: Number, size: { type: Number, default: 64 }, stroke: { type: Number, default: 6 }, color: { type: String, default: '#5ee7ff' }, label: { type: Boolean, default: true } })
const r = computed(() => (props.size - props.stroke) / 2)
const C = computed(() => 2 * Math.PI * r.value)
const v = ref(0)
onMounted(() => requestAnimationFrame(() => (v.value = props.value)))
</script>

<template>
  <div class="ring" :style="{ width: size + 'px', height: size + 'px' }">
    <svg :width="size" :height="size" :viewBox="`0 0 ${size} ${size}`">
      <circle :cx="size / 2" :cy="size / 2" :r="r" fill="none" stroke="rgba(255,255,255,.1)" :stroke-width="stroke" />
      <circle :cx="size / 2" :cy="size / 2" :r="r" fill="none" :stroke="color" :stroke-width="stroke" stroke-linecap="round"
        :stroke-dasharray="C" :stroke-dashoffset="C * (1 - v / 100)" :transform="`rotate(-90 ${size / 2} ${size / 2})`"
        :style="{ filter: `drop-shadow(0 0 4px ${color})`, transition: 'stroke-dashoffset 1s cubic-bezier(.2,.8,.2,1)' }" />
    </svg>
    <span v-if="label" class="v" :style="{ fontSize: size / 4.2 + 'px' }">{{ value }}<small>%</small></span>
  </div>
</template>

<style scoped>
.ring { position: relative; flex: none; }
.v { position: absolute; inset: 0; display: grid; place-items: center; font-weight: 700; }
.v small { font-size: .6em; opacity: .7; margin-left: 1px; }
</style>
