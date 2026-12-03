import { reactive, watch, computed } from 'vue'
import { children, awards, mastery, recentLessons, schedule, projects, orders } from './data/index.js'
import { k2, homework, kidHomework } from './data/extra.js'

const KEY = 'xingji-lms-v1'
const saved = (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {} } catch { return {} } })()

export const store = reactive({
  childId: 'k1',
  onboarded: false,
  favs: ['c03', 'c10'],
  likedWorks: [],
  likedProjects: [],
  trials: [],
  eventSigned: ['e2'],
  checkinDays: [],
  stars: null,
  doneHomework: [],
  readNotices: [],
  enrolled: [],
  redeemed: [],
  childOverrides: {},
  customChildren: [],
  searchHistory: ['Scratch', '机器人'],
  toastMsg: '',
  toastKey: 0,
  ...saved
})

watch(() => JSON.stringify({ ...store, toastMsg: '', toastKey: 0 }), v => {
  try { localStorage.setItem(KEY, v) } catch {}
})

let timer
export function toast(msg) {
  store.toastMsg = msg
  store.toastKey++
  clearTimeout(timer)
  timer = setTimeout(() => (store.toastMsg = ''), 2000)
}

export const allChildren = computed(() => [...children, ...store.customChildren].map(c => ({ ...c, ...(store.childOverrides[c.id] || {}) })))
export const child = computed(() => allChildren.value.find(c => c.id === store.childId) || allChildren.value[0])

const isK1 = () => store.childId === 'k1'
const isK2 = () => store.childId === 'k2'
const isCustom = () => !isK1() && !isK2()

export const childData = computed(() => {
  if (isK1()) {
    return { awards, mastery, recentLessons, schedule, projects, orders: orders.filter(o => o.child === 'k1'), homework: homework.map(h => ({ ...h })) }
  }
  if (isK2()) {
    return { awards: k2.awards, mastery: k2.mastery, recentLessons: k2.recentLessons, schedule: k2.schedule, projects: k2.projects, orders: k2.orders, homework: kidHomework.map(h => ({ ...h })) }
  }
  return {
    awards: [], recentLessons: [], schedule: [], projects: [], orders: [], homework: [],
    mastery: { radar: ['逻辑思维', '创意设计', '动手搭建', '编程能力', '问题解决', '表达协作'].map(k => ({ key: k, value: 0 })), skills: [], trend: [0, 0, 0, 0, 0, 0, 0, 0] }
  }
})

export const stars = computed(() => child.value.stars + (store.stars || 0))

export function toggle(list, id) {
  const i = store[list].indexOf(id)
  if (i >= 0) store[list].splice(i, 1)
  else store[list].push(id)
  return i < 0
}

export function addStars(n) { store.stars = (store.stars || 0) + n }
export function spendStars(n) {
  if (stars.value < n) return false
  store.stars = (store.stars || 0) - n
  return true
}
export function resetDemo() {
  localStorage.removeItem(KEY)
  location.href = location.pathname
}
