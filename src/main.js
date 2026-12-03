import { createApp } from 'vue'
import { createRouter, createWebHashHistory } from 'vue-router'
import App from './App.vue'
import './styles.css'
import { store } from './store.js'

const V = n => () => import(`./views/${n}.vue`)

const routes = [
  { path: '/', component: V('Home'), meta: { tab: true } },
  { path: '/courses', component: V('Courses'), meta: { tab: true } },
  { path: '/learn', component: V('Learn'), meta: { tab: true } },
  { path: '/community', component: V('Community'), meta: { tab: true } },
  { path: '/me', component: V('Me'), meta: { tab: true } },

  { path: '/welcome', component: V('Welcome') },
  { path: '/recommend', component: V('Recommend') },
  { path: '/path', component: V('GrowthPath') },
  { path: '/course/:id', component: V('CourseDetail') },
  { path: '/lesson/:id', component: V('LessonDetail') },
  { path: '/search', component: V('Search') },
  { path: '/teacher/:id', component: V('Teacher') },
  { path: '/project/:id', component: V('ProjectDetail') },
  { path: '/work/:id', component: V('WorkDetail') },
  { path: '/awards', component: V('Awards') },
  { path: '/mastery', component: V('Mastery') },
  { path: '/report', component: V('Report') },
  { path: '/homework', component: V('Homework') },
  { path: '/notices', component: V('Notices') },
  { path: '/events', component: V('Events') },
  { path: '/mall', component: V('Mall') },
  { path: '/checkin', component: V('Checkin') },
  { path: '/trial/:id', component: V('Trial') },
  { path: '/orders', component: V('Orders') },
  { path: '/children', component: V('Children') },
  { path: '/favorites', component: V('Favorites') },
  { path: '/help', component: V('Help') },
  { path: '/certificate/:id', component: V('Certificate') },
  { path: '/:pathMatch(.*)*', redirect: '/' }
]

const router = createRouter({ history: createWebHashHistory(), routes })
router.beforeEach(to => {
  if (!store.onboarded && to.path !== '/welcome') return '/welcome'
})

createApp(App).use(router).mount('#app')
