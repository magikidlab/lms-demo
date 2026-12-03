<script setup>
import { computed } from 'vue'
const props = defineProps({ data: Array, size: { type: Number, default: 240 }, color: { type: String, default: '#5ee7ff' } })
const c = computed(() => props.size / 2)
const R = computed(() => props.size / 2 - 38)
const n = computed(() => props.data.length)
const pt = (i, r) => { const a = (Math.PI * 2 * i) / n.value - Math.PI / 2; return [c.value + Math.cos(a) * r, c.value + Math.sin(a) * r] }
const ring = k => props.data.map((_, i) => pt(i, R.value * k).join(',')).join(' ')
const shape = computed(() => props.data.map((d, i) => pt(i, R.value * Math.max(d.value, 4) / 100).join(',')).join(' '))
const labels = computed(() => props.data.map((d, i) => { const [x, y] = pt(i, R.value + 20); return { x, y, t: d.key, v: d.value } }))
</script>

<template>
  <svg :viewBox="`0 0 ${size} ${size}`" :width="size" :height="size" class="radar">
    <defs>
      <linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" :stop-color="color" stop-opacity=".55" /><stop offset="1" stop-color="#8b7bff" stop-opacity=".35" /></linearGradient>
      <filter id="rglow"><feGaussianBlur stdDeviation="3" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
    </defs>
    <polygon v-for="k in [0.25, 0.5, 0.75, 1]" :key="k" :points="ring(k)" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="1" />
    <line v-for="(d, i) in data" :key="'l' + i" :x1="c" :y1="c" :x2="pt(i, R)[0]" :y2="pt(i, R)[1]" stroke="rgba(255,255,255,.1)" />
    <polygon :points="shape" fill="url(#rg)" :stroke="color" stroke-width="2" filter="url(#rglow)" class="shape" />
    <circle v-for="(d, i) in data" :key="'c' + i" :cx="pt(i, R * Math.max(d.value, 4) / 100)[0]" :cy="pt(i, R * Math.max(d.value, 4) / 100)[1]" r="3.5" :fill="color" stroke="#fff" stroke-width="1.2" />
    <g v-for="l in labels" :key="l.t" text-anchor="middle">
      <text :x="l.x" :y="l.y - 2" fill="rgba(226,234,255,.8)" font-size="11">{{ l.t }}</text>
      <text :x="l.x" :y="l.y + 12" :fill="color" font-size="11" font-weight="700">{{ l.v }}</text>
    </g>
  </svg>
</template>

<style scoped>
.radar { display: block; margin: 0 auto; max-width: 100%; height: auto; }
.shape { transform-origin: center; animation: grow .9s cubic-bezier(.2,.8,.2,1); }
@keyframes grow { from { transform: scale(.2); opacity: 0; } }
</style>
