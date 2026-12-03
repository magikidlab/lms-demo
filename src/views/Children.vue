<script setup>
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import TopBar from '../components/TopBar.vue'
import Icon from '../components/Icon.vue'
import Sheet from '../components/Sheet.vue'
import { store, child as childRef, allChildren as kidsRef, toast } from '../store.js'
import { img } from '../data/index.js'
import { stageOfAge } from '../data/courses.js'

const router = useRouter()
const kids = computed(() => kidsRef.value)
const curId = computed(() => childRef.value.id)

const avatarOpts = Array.from({ length: 8 }, (_, i) => `kid-${i + 1}`)
const interestOpts = ['机器人', '编程', '游戏', '太空', '画画', '故事', '动物', '音乐', '搭积木', '科学实验']

const show = ref(false)
const mode = ref('edit')
const form = reactive({ id: '', name: '', age: 7, gender: 'boy', avatar: 'kid-1', interests: [] })
const isCustom = computed(() => store.customChildren.some(c => c.id === form.id))

function pick(c) {
  if (c.id === curId.value) return
  store.childId = c.id
  toast(`已切换到 ${c.name}`)
}
function edit(c) {
  mode.value = 'edit'
  Object.assign(form, { id: c.id, name: c.name, age: c.age, gender: c.gender, avatar: c.avatar, interests: [...(c.interests || [])] })
  show.value = true
}
function add() {
  mode.value = 'add'
  Object.assign(form, { id: '', name: '', age: 7, gender: 'boy', avatar: avatarOpts[Math.floor(Math.random() * 8)], interests: [] })
  show.value = true
}
function step(n) { form.age = Math.min(16, Math.max(3, form.age + n)) }
function toggleInterest(t) {
  const i = form.interests.indexOf(t)
  if (i >= 0) form.interests.splice(i, 1)
  else form.interests.push(t)
}
function save() {
  const name = form.name.trim()
  if (!name) return toast('请输入孩子的名字')
  if (mode.value === 'edit') {
    store.childOverrides[form.id] = { ...(store.childOverrides[form.id] || {}), name, age: form.age, gender: form.gender, avatar: form.avatar, interests: [...form.interests] }
    toast('已保存')
  } else {
    const id = 'k' + Date.now()
    store.customChildren.push({
      id, name, nickname: '新星探索者', age: form.age, gender: form.gender, avatar: form.avatar, grade: '', school: '',
      interests: [...form.interests], level: 1, exp: 0, expNext: 500, stars: 0, streak: 0,
      joinedAt: new Date().toISOString().slice(0, 10), totalHours: 0, totalLessons: 0
    })
    store.childId = id
    toast(`已添加 ${name}，并切换到 TA`)
  }
  show.value = false
}
function del() {
  const id = form.id
  const i = store.customChildren.findIndex(c => c.id === id)
  if (i < 0) return
  store.customChildren.splice(i, 1)
  delete store.childOverrides[id]
  if (store.childId === id) store.childId = 'k1'
  show.value = false
  toast('已删除')
}
</script>

<template>
  <div class="page no-tab">
    <TopBar title="孩子管理" />

    <p class="sub tip">不同孩子的课程、作品、荣誉独立记录，点击卡片即可切换。</p>

    <div class="list">
      <div v-for="c in kids" :key="c.id" class="card glass press" :class="{ on: c.id === curId }" @click="pick(c)">
        <img class="av" :src="img('avatars/' + c.avatar)" :alt="c.name" />
        <div class="grow">
          <div class="row gap8">
            <b class="nm ellipsis">{{ c.name }}</b>
            <span v-if="c.id === curId" class="chip cyan"><Icon name="check" :size="11" />当前</span>
          </div>
          <div class="sub">{{ c.age }} 岁 · {{ c.gender === 'girl' ? '女孩' : '男孩' }} · LV.{{ c.level }}</div>
          <div class="row gap4 tags">
            <span class="chip" :style="{ color: stageOfAge(c.age).color, borderColor: stageOfAge(c.age).color + '55', background: stageOfAge(c.age).color + '18' }">{{ stageOfAge(c.age).name }}</span>
            <span v-for="t in (c.interests || []).slice(0, 2)" :key="t" class="chip">{{ t }}</span>
          </div>
        </div>
        <button class="ed glass flat" @click.stop="edit(c)"><Icon name="edit" :size="16" /></button>
      </div>
    </div>

    <button class="addbtn glass press" @click="add"><span class="plus"><Icon name="plus" :size="20" /></span>添加孩子</button>

    <div class="glass pad hint row gap12">
      <Icon name="bulb" :size="22" style="color:var(--amber);flex:none" />
      <span class="sub">填写孩子的年龄，系统会按年龄阶段推荐合适的课程和学习路径。</span>
    </div>
    <button class="btn ghost block" style="margin-top:14px" @click="router.push('/recommend')"><Icon name="sparkle" :size="18" />为当前孩子获取推荐</button>

    <Sheet v-model="show" :title="mode === 'add' ? '添加孩子' : '编辑资料'">
      <div class="form">
        <div class="av-pick">
          <button v-for="a in avatarOpts" :key="a" :class="{ on: form.avatar === a }" @click="form.avatar = a"><img :src="img('avatars/' + a)" alt="" /></button>
        </div>

        <label class="fl">昵称</label>
        <input v-model="form.name" class="inp glass flat" maxlength="8" placeholder="孩子的名字或昵称" />

        <label class="fl">年龄</label>
        <div class="row gap12">
          <div class="stepper glass flat row">
            <button @click="step(-1)"><Icon name="back" :size="18" /></button>
            <b class="mono">{{ form.age }} 岁</b>
            <button @click="step(1)"><Icon name="chevron" :size="18" /></button>
          </div>
          <span class="chip" :style="{ color: stageOfAge(form.age).color, borderColor: stageOfAge(form.age).color + '55', background: stageOfAge(form.age).color + '18' }">{{ stageOfAge(form.age).name }} · {{ stageOfAge(form.age).ages[0] }}–{{ stageOfAge(form.age).ages[1] }} 岁</span>
        </div>

        <label class="fl">性别</label>
        <div class="row gap8">
          <button class="chip sx" :class="{ cyan: form.gender === 'boy' }" @click="form.gender = 'boy'">男孩</button>
          <button class="chip sx" :class="{ magenta: form.gender === 'girl' }" @click="form.gender = 'girl'">女孩</button>
        </div>

        <label class="fl">兴趣</label>
        <div class="row gap8 wrap">
          <button v-for="t in interestOpts" :key="t" class="chip sx" :class="{ violet: form.interests.includes(t) }" @click="toggleInterest(t)">{{ t }}</button>
        </div>

        <div class="row gap12" style="margin-top:22px">
          <button v-if="mode === 'edit' && isCustom" class="btn ghost" style="color:var(--coral)" @click="del">删除</button>
          <button class="btn primary grow" @click="save">{{ mode === 'add' ? '添加并切换' : '保存' }}</button>
        </div>
      </div>
    </Sheet>
  </div>
</template>

<style scoped>
.tip { margin: 4px 2px 14px; }
.list { display: flex; flex-direction: column; gap: 12px; }
.card { display: flex; align-items: center; gap: 14px; padding: 14px; border-radius: 24px; }
.card.on { border-color: rgba(94,231,255,.55); background: linear-gradient(150deg, rgba(94,231,255,.16), rgba(139,123,255,.1)); box-shadow: 0 0 26px rgba(94,231,255,.18), inset 0 1px 0 rgba(255,255,255,.3); }
.av { width: 64px; height: 64px; border-radius: 50%; object-fit: cover; flex: none; border: 2px solid rgba(255,255,255,.25); }
.card.on .av { border-color: var(--cyan); box-shadow: 0 0 18px rgba(94,231,255,.5); }
.nm { font-size: 17px; }
.tags { margin-top: 6px; flex-wrap: wrap; }
.ed { width: 36px; height: 36px; border-radius: 50%; display: grid; place-items: center; flex: none; }
.addbtn { width: 100%; margin-top: 14px; height: 60px; display: flex; align-items: center; justify-content: center; gap: 10px; border-radius: 24px; font-size: 15px; font-weight: 600; border-style: dashed; border-color: rgba(94,231,255,.4); color: var(--cyan); }
.plus { width: 32px; height: 32px; border-radius: 50%; display: grid; place-items: center; background: rgba(94,231,255,.15); }
.hint { margin-top: 18px; align-items: flex-start; }

.form { display: flex; flex-direction: column; }
.fl { font-size: 12.5px; color: var(--text2); margin: 16px 0 8px; }
.av-pick { display: grid; grid-template-columns: repeat(8, 1fr); gap: 6px; }
.av-pick button { aspect-ratio: 1; border-radius: 50%; padding: 2px; border: 2px solid transparent; transition: .2s; }
.av-pick button.on { border-color: var(--cyan); box-shadow: 0 0 14px rgba(94,231,255,.6); transform: scale(1.1); }
.av-pick img { width: 100%; height: 100%; border-radius: 50%; object-fit: cover; }
.inp { width: 100%; height: 46px; padding: 0 16px; border-radius: 16px; font-size: 15px; outline: none; }
.inp:focus { border-color: rgba(94,231,255,.6); }
.stepper { height: 44px; border-radius: 22px; padding: 0 6px; gap: 6px; }
.stepper button { width: 34px; height: 34px; border-radius: 50%; display: grid; place-items: center; }
.stepper b { min-width: 52px; text-align: center; font-size: 16px; }
.sx { padding: 6px 14px; font-size: 13px; }
.wrap { flex-wrap: wrap; }
</style>
