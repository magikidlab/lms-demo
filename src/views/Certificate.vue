<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import TopBar from '../components/TopBar.vue'
import Icon from '../components/Icon.vue'
import { child as childRef, childData as dataRef, toast } from '../store.js'
import { img } from '../data/index.js'

const route = useRoute()
const kid = computed(() => childRef.value)
const a = computed(() => dataRef.value.awards.find(x => x.id === route.params.id))
</script>

<template>
  <div class="page no-tab">
    <TopBar title="荣誉证书" />

    <template v-if="a">
      <div class="wrap">
        <div class="cert" :style="{ backgroundImage: `url(${img('misc/certificate')})` }">
          <div class="in">
            <div class="c-kicker">CERTIFICATE OF HONOR</div>
            <div class="c-t grad-text">荣 誉 证 书</div>
            <div class="c-to">兹授予 <b>{{ kid.name }}</b> 小朋友</div>
            <img class="c-badge" :src="img('awards/' + a.icon)" alt="" />
            <div class="c-ti">{{ a.title }}</div>
            <div class="c-ds">{{ a.desc }}</div>
            <div class="c-ft"><span>授予机构：Magikid</span><span>{{ a.date }}</span></div>
          </div>
        </div>
      </div>

      <div class="row gap8 meta">
        <span class="chip" :style="{ color: a.color, borderColor: a.color + '55', background: a.color + '18' }">{{ a.rank }}</span>
        <span class="chip">{{ a.level }}</span>
        <span class="muted">证书编号 XJ-{{ a.date.replace(/-/g, '') }}-{{ a.id.toUpperCase() }}</span>
      </div>

      <div class="row gap12 acts">
        <button class="btn ghost grow" @click="toast('证书已保存到相册')"><Icon name="upload" :size="18" />保存图片</button>
        <button class="btn primary grow" @click="toast('已生成证书分享链接')"><Icon name="share" :size="18" />分享</button>
      </div>
    </template>

    <div v-else class="empty glass">
      <img :src="img('misc/empty')" alt="" />
      <div class="h2">没有找到这个证书</div>
      <div class="sub">它可能属于另一位孩子，或者还没有获得。</div>
      <router-link to="/awards" class="btn primary sm">返回获奖荣誉</router-link>
    </div>
  </div>
</template>

<style scoped>
.wrap { margin-top: 10px; filter: drop-shadow(0 20px 50px rgba(94,231,255,.2)); }
.cert { container-type: inline-size; position: relative; width: 100%; aspect-ratio: 640 / 440; background: #0b1022 center / 100% 100% no-repeat; border-radius: 6px; overflow: hidden; }
.in { position: absolute; inset: 12% 10% 11%; display: flex; flex-direction: column; align-items: center; justify-content: space-between; text-align: center; }
.c-kicker { font-size: 2.4cqw; letter-spacing: .4em; color: rgba(200,212,245,.6); }
.c-t { font-size: 7cqw; font-weight: 800; letter-spacing: .1em; }
.c-to { font-size: 3.4cqw; color: var(--text2); }
.c-to b { color: #fff; font-size: 4.2cqw; border-bottom: 1px solid rgba(255,255,255,.4); padding: 0 .6em; }
.c-badge { width: 13cqw; filter: drop-shadow(0 0 2cqw rgba(255,199,102,.7)); }
.c-ti { font-size: 4cqw; font-weight: 700; line-height: 1.3; }
.c-ds { font-size: 2.6cqw; color: var(--text2); line-height: 1.4; }
.c-ft { width: 62%; align-self: flex-start; display: flex; justify-content: space-between; font-size: 2.3cqw; color: rgba(200,212,245,.65); }
.meta { margin-top: 18px; flex-wrap: wrap; }
.acts { margin-top: 22px; }
.empty { margin-top: 20px; display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 26px 20px; text-align: center; }
.empty img { width: 200px; }
</style>
