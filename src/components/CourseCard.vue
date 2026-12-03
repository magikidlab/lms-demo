<script setup>
import { computed } from 'vue'
import { stageMap } from '../data/courses.js'
import { img } from '../data/index.js'
import { store, toggle, toast } from '../store.js'
import Icon from './Icon.vue'
const props = defineProps({ c: Object, size: { type: String, default: 'm' } })
const fav = computed(() => store.favs.includes(props.c.id))
const stage = computed(() => stageMap[props.c.stage])
function onFav(e) { e.preventDefault(); e.stopPropagation(); toast(toggle('favs', props.c.id) ? '已加入收藏' : '已取消收藏') }
</script>

<template>
  <router-link :to="`/course/${c.id}`" class="cc glass press" :class="size" :style="{ '--ac': c.color }">
    <div class="cover">
      <img :src="img('courses/' + c.cover)" :alt="c.title" loading="lazy" />
      <span class="age">{{ c.ageMin }}–{{ c.ageMax }} 岁</span>
      <button class="fav" :class="{ on: fav }" @click="onFav"><Icon name="heart" :size="16" :fill="fav" /></button>
    </div>
    <div class="info">
      <div class="t clamp2">{{ c.title }}</div>
      <div class="meta">
        <span class="chip" :style="{ color: c.color, borderColor: c.color + '55', background: c.color + '18' }">{{ stage.name }}</span>
        <span class="chip">{{ c.level }}</span>
      </div>
      <div class="foot">
        <span class="muted row gap4"><Icon name="star" :size="12" fill style="color:#ffc766" />{{ c.rating }} · {{ c.lessons }} 课时</span>
      </div>
    </div>
  </router-link>
</template>

<style scoped>
.cc { display: block; overflow: hidden; border-radius: 20px; }
.cc.m { width: 220px; }
.cc.full { width: 100%; }
.cover { position: relative; aspect-ratio: 16/10; overflow: hidden; }
.cover img { width: 100%; height: 100%; object-fit: cover; }
.cover::after { content: ''; position: absolute; inset: 0; background: linear-gradient(to top, rgba(4,6,13,.55), transparent 55%); }
.age { position: absolute; left: 10px; top: 10px; z-index: 2; font-size: 11px; padding: 3px 9px; border-radius: 99px; background: rgba(10,14,30,.5); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); border: 1px solid rgba(255,255,255,.2); }
.fav { position: absolute; right: 8px; top: 8px; z-index: 2; width: 30px; height: 30px; border-radius: 50%; display: grid; place-items: center; background: rgba(10,14,30,.5); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); border: 1px solid rgba(255,255,255,.2); color: #fff; }
.fav.on { color: #ff6b8b; }
.info { padding: 11px 12px 12px; }
.t { font-size: 14.5px; font-weight: 600; line-height: 1.35; min-height: 39px; }
.meta { display: flex; gap: 6px; margin: 8px 0 6px; }
.foot { display: flex; justify-content: space-between; }
</style>
