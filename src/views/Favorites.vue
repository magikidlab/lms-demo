<script setup>
import { computed } from 'vue'
import TopBar from '../components/TopBar.vue'
import CourseCard from '../components/CourseCard.vue'
import { courseMap } from '../data/courses.js'
import { img } from '../data/index.js'
import { store } from '../store.js'

const list = computed(() => store.favs.map(id => courseMap[id]).filter(Boolean))
</script>

<template>
  <div class="page no-tab">
    <TopBar title="我的收藏" />
    <div v-if="list.length" class="sub cnt">共收藏 {{ list.length }} 门课程</div>
    <TransitionGroup v-if="list.length" name="list" tag="div" class="grid">
      <CourseCard v-for="c in list" :key="c.id" :c="c" size="full" />
    </TransitionGroup>
    <div v-else class="empty">
      <img :src="img('misc/empty')" alt="" />
      <div class="h2">还没有收藏课程</div>
      <div class="sub">点击课程卡片右上角的爱心，就能收藏到这里</div>
      <router-link to="/courses" class="btn primary">去逛逛课程</router-link>
    </div>
  </div>
</template>

<style scoped>
.cnt { margin: 6px 2px 12px; }
.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.list-move, .list-enter-active, .list-leave-active { transition: all .3s ease; }
.list-enter-from, .list-leave-to { opacity: 0; transform: scale(.95); }
.list-leave-active { position: absolute; }
.empty { display: flex; flex-direction: column; align-items: center; gap: 12px; padding-top: 50px; text-align: center; }
.empty img { width: 240px; }
</style>
