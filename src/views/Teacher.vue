<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import Icon from '../components/Icon.vue'
import TopBar from '../components/TopBar.vue'
import CourseCard from '../components/CourseCard.vue'
import { courses } from '../data/courses.js'
import { img, teacherMap, reviews } from '../data/index.js'
import { toast } from '../store.js'

const route = useRoute()
const t = computed(() => teacherMap[route.params.id])
const mine = computed(() => courses.filter(c => c.teacher === route.params.id))
const follow = ref(false)
function onFollow() { follow.value = !follow.value; toast(follow.value ? '已关注，开课会第一时间通知你' : '已取消关注') }
</script>

<template>
  <div class="page no-tab" v-if="t">
    <TopBar title="老师主页" />

    <section class="hero glass">
      <div class="ava">
        <img :src="img('avatars/' + t.avatar)" alt="" />
        <i class="ring" />
      </div>
      <div class="h1">{{ t.name }}</div>
      <div class="sub tt">{{ t.title }}</div>
      <div class="tags">
        <span v-for="(g, i) in t.tags" :key="g" class="chip" :class="['cyan', 'violet', 'magenta'][i % 3]">{{ g }}</span>
      </div>
      <div class="stats">
        <div><b>{{ t.exp }}<small>年</small></b><span>教龄</span></div>
        <div><b>{{ t.students }}<small>+</small></b><span>带教学员</span></div>
        <div><b class="amber">{{ t.rating }}</b><span>评分</span></div>
      </div>
      <div class="acts">
        <button class="btn sm grow" :class="follow ? 'ghost' : 'primary'" @click="onFollow"><Icon :name="follow ? 'check' : 'plus'" :size="15" />{{ follow ? '已关注' : '关注' }}</button>
        <button class="btn sm ghost grow" @click="toast('已发送咨询请求，老师会尽快回复')"><Icon name="chat" :size="15" />咨询</button>
      </div>
    </section>

    <div class="sec">
      <div class="sec-head"><div class="h2">老师介绍</div></div>
      <div class="glass pad"><p class="sub bio">{{ t.bio }}</p></div>
    </div>

    <div class="sec">
      <div class="sec-head"><div class="h2">授课课程</div><span class="muted">{{ mine.length }} 门</span></div>
      <div v-if="mine.length" class="hscroll"><CourseCard v-for="c in mine" :key="c.id" :c="c" /></div>
      <div v-else class="sub">暂无在售课程</div>
    </div>

    <div class="sec">
      <div class="sec-head"><div class="h2">学员评价</div><span class="chip amber"><Icon name="star" :size="11" fill />{{ t.rating }}</span></div>
      <div class="col">
        <div v-for="r in reviews" :key="r.id" class="glass pad">
          <div class="row gap12">
            <img class="rav" :src="img('avatars/' + r.avatar)" alt="" />
            <div class="grow"><b>{{ r.user }}</b><div class="muted">孩子 {{ r.child }} · {{ r.time }}</div></div>
            <div class="row"><Icon v-for="n in r.rating" :key="n" name="star" :size="12" fill style="color: #ffc766" /></div>
          </div>
          <p class="sub" style="margin: 10px 0 0">{{ r.text }}</p>
        </div>
      </div>
    </div>
  </div>
  <div class="page no-tab" v-else><TopBar title="老师主页" /><div class="sub" style="text-align: center; margin-top: 80px">老师不存在</div></div>
</template>

<style scoped>
.hero { margin-top: 8px; padding: 70px 18px 18px; display: flex; flex-direction: column; align-items: center; gap: 8px; text-align: center; overflow: visible; margin-top: 56px;
  background: linear-gradient(170deg, rgba(139,123,255,.2), rgba(94,231,255,.07) 55%, rgba(255,255,255,.03)); }
.ava { position: absolute; top: -48px; left: 50%; width: 112px; height: 112px; transform: translateX(-50%); }
.ava img { width: 100%; height: 100%; border-radius: 50%; object-fit: cover; border: 3px solid rgba(255,255,255,.35); box-shadow: 0 10px 40px rgba(94,231,255,.35); }
.ring { position: absolute; inset: -8px; border-radius: 50%; border: 1px dashed rgba(94,231,255,.55); animation: spin 18s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }
.tt { margin-top: -4px; }
.tags { display: flex; gap: 6px; flex-wrap: wrap; justify-content: center; }
.stats { display: grid; grid-template-columns: repeat(3, 1fr); width: 100%; margin: 10px 0 4px; padding: 12px 0; border-top: 1px solid var(--stroke-soft); border-bottom: 1px solid var(--stroke-soft); }
.stats > div { display: flex; flex-direction: column; gap: 3px; }
.stats b { font-size: 20px; }
.stats small { font-size: 11px; opacity: .7; font-weight: 500; }
.stats .amber { color: var(--amber); }
.stats span { font-size: 11px; color: var(--text3); }
.acts { display: flex; gap: 10px; width: 100%; }
.acts .grow { flex: 1; }
.bio { margin: 0; font-size: 14px; }
.col { display: flex; flex-direction: column; gap: 12px; }
.rav { width: 38px; height: 38px; border-radius: 50%; object-fit: cover; }
</style>
