<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import Icon from '../components/Icon.vue'
import { courses } from '../data/courses.js'
import { img, teachers, works } from '../data/index.js'
import { store } from '../store.js'

const router = useRouter()
const q = ref('')
const input = ref(null)
onMounted(() => input.value?.focus())

const hot = ['Scratch', 'Python', '机器人', '无人机', 'AI', '游戏', '信奥', '积木']
const qt = computed(() => q.value.trim())
const has = (s, k) => String(s).toLowerCase().includes(k.toLowerCase())

const rc = computed(() => qt.value ? courses.filter(c => [c.title, c.subtitle, c.category, c.intro, ...c.tags, ...c.knowledge.flatMap(u => [u.title, ...u.points])].some(s => has(s, qt.value))) : [])
const rt = computed(() => qt.value ? teachers.filter(t => [t.name, t.title, t.bio, ...t.tags].some(s => has(s, qt.value))) : [])
const rw = computed(() => qt.value ? works.filter(w => [w.title, w.author, w.tag].some(s => has(s, qt.value))) : [])
const total = computed(() => rc.value.length + rt.value.length + rw.value.length)

function hl(text, k = qt.value) {
  const i = k ? text.toLowerCase().indexOf(k.toLowerCase()) : -1
  if (i < 0) return [{ t: text }]
  return [{ t: text.slice(0, i) }, { t: text.slice(i, i + k.length), m: 1 }, { t: text.slice(i + k.length) }]
}

function remember() {
  const k = qt.value
  if (!k) return
  store.searchHistory = [k, ...store.searchHistory.filter(x => x !== k)].slice(0, 8)
}
function pick(k) { q.value = k; remember() }
function go(path) { remember(); router.push(path) }
</script>

<template>
  <div class="page no-tab">
    <div class="sbar">
      <button class="bk glass flat" @click="router.back()"><Icon name="back" :size="20" /></button>
      <form class="inp glass flat" @submit.prevent="remember">
        <Icon name="search" :size="18" />
        <input ref="input" v-model="q" placeholder="搜索课程、老师、知识点" enterkeyhint="search" />
        <button v-if="q" type="button" class="x" @click="q = ''; input.focus()"><Icon name="close" :size="15" /></button>
      </form>
    </div>

    <template v-if="!qt">
      <div v-if="store.searchHistory.length" class="sec">
        <div class="sec-head"><div class="h2">搜索历史</div><button class="more" @click="store.searchHistory = []">清空</button></div>
        <div class="tags">
          <button v-for="h in store.searchHistory" :key="h" class="tag" @click="pick(h)"><Icon name="clock" :size="13" />{{ h }}</button>
        </div>
      </div>
      <div class="sec">
        <div class="sec-head"><div class="h2">热门搜索</div></div>
        <div class="hots">
          <button v-for="(h, i) in hot" :key="h" class="hotc glass flat" @click="pick(h)">
            <i :class="{ top: i < 3 }">{{ i + 1 }}</i>{{ h }}<Icon v-if="i < 3" name="flame" :size="13" style="color: var(--coral)" />
          </button>
        </div>
      </div>
    </template>

    <template v-else-if="total">
      <div v-if="rc.length" class="sec">
        <div class="sec-head"><div class="h2">课程</div><span class="muted">{{ rc.length }} 门</span></div>
        <div class="col">
          <button v-for="c in rc" :key="c.id" class="rrow glass flat press" @click="go('/course/' + c.id)">
            <img :src="img('courses/' + c.cover)" alt="" />
            <div class="grow">
              <div class="rt"><template v-for="(p, i) in hl(c.title)" :key="i"><mark v-if="p.m">{{ p.t }}</mark><template v-else>{{ p.t }}</template></template></div>
              <div class="sub ellipsis">{{ c.subtitle }}</div>
              <div class="row gap8" style="margin-top: 6px"><span class="chip cyan">{{ c.ageMin }}–{{ c.ageMax }} 岁</span><span class="chip">{{ c.category }}</span></div>
            </div>
          </button>
        </div>
      </div>

      <div v-if="rt.length" class="sec">
        <div class="sec-head"><div class="h2">老师</div></div>
        <div class="col">
          <button v-for="t in rt" :key="t.id" class="rrow glass flat press" @click="go('/teacher/' + t.id)">
            <img class="av" :src="img('avatars/' + t.avatar)" alt="" />
            <div class="grow">
              <div class="rt"><template v-for="(p, i) in hl(t.name)" :key="i"><mark v-if="p.m">{{ p.t }}</mark><template v-else>{{ p.t }}</template></template></div>
              <div class="sub ellipsis">{{ t.title }}</div>
              <div class="muted ellipsis">{{ t.tags.join(' · ') }}</div>
            </div>
          </button>
        </div>
      </div>

      <div v-if="rw.length" class="sec">
        <div class="sec-head"><div class="h2">学员作品</div></div>
        <div class="hscroll">
          <button v-for="w in rw" :key="w.id" class="wk glass flat press" @click="go('/work/' + w.id)">
            <img :src="img('works/' + w.cover)" alt="" />
            <div class="wt ellipsis"><template v-for="(p, i) in hl(w.title)" :key="i"><mark v-if="p.m">{{ p.t }}</mark><template v-else>{{ p.t }}</template></template></div>
            <div class="muted">{{ w.author }} · {{ w.tag }}</div>
          </button>
        </div>
      </div>
    </template>

    <div v-else class="empty">
      <img :src="img('misc/empty')" alt="" />
      <div class="sub">没有找到「{{ qt }}」相关内容</div>
      <div class="tags" style="justify-content: center">
        <button v-for="h in hot.slice(0, 4)" :key="h" class="tag" @click="pick(h)">试试 {{ h }}</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page { padding-top: 12px; }
.sbar { display: flex; gap: 10px; align-items: center; position: sticky; top: 0; z-index: 10; padding: 4px 0 8px; }
.bk { width: 42px; height: 42px; border-radius: 50%; display: grid; place-items: center; flex: none; }
.inp { flex: 1; height: 44px; border-radius: 22px; display: flex; align-items: center; gap: 8px; padding: 0 14px; color: var(--cyan); }
.inp input { flex: 1; min-width: 0; height: 100%; background: none; border: 0; outline: 0; font-size: 15px; color: var(--text); }
.inp input::placeholder { color: var(--text3); }
.x { width: 22px; height: 22px; border-radius: 50%; display: grid; place-items: center; background: rgba(255,255,255,.16); color: var(--text); }
.sec-head .more { font-size: 12px; color: var(--text3); }
.tags { display: flex; flex-wrap: wrap; gap: 8px; }
.tag { display: inline-flex; align-items: center; gap: 5px; padding: 7px 14px; border-radius: 99px; font-size: 13px; color: var(--text2); background: var(--glass); border: 1px solid var(--stroke-soft); }
.hots { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.hotc { display: flex; align-items: center; gap: 10px; padding: 12px 14px; border-radius: 16px; font-size: 14px; text-align: left; }
.hotc i { font-style: normal; font-size: 13px; font-weight: 700; color: var(--text3); width: 14px; }
.hotc i.top { color: var(--amber); }
.col { display: flex; flex-direction: column; gap: 10px; }
.rrow { display: flex; gap: 12px; padding: 10px; border-radius: 18px; text-align: left; width: 100%; }
.rrow img { width: 96px; height: 68px; border-radius: 12px; object-fit: cover; flex: none; }
.rrow img.av { width: 62px; height: 62px; border-radius: 50%; }
.rt { font-size: 15px; font-weight: 600; margin-bottom: 2px; }
mark { background: rgba(94,231,255,.22); color: var(--cyan); border-radius: 4px; padding: 0 2px; }
.wk { width: 150px; padding: 8px; border-radius: 16px; text-align: left; }
.wk img { width: 100%; aspect-ratio: 4/3; object-fit: cover; border-radius: 10px; margin-bottom: 8px; }
.wt { font-size: 13.5px; font-weight: 600; }
.empty { display: flex; flex-direction: column; align-items: center; gap: 14px; padding-top: 40px; }
.empty img { width: 240px; }
</style>
