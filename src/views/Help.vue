<script setup>
import { ref, nextTick } from 'vue'
import { campuses, img } from '../data/index.js'
import { faqs } from '../data/extra.js'
import { toast, resetDemo } from '../store.js'
import Icon from '../components/Icon.vue'
import TopBar from '../components/TopBar.vue'
import Sheet from '../components/Sheet.vue'

const openFaq = ref(0)
const chat = ref(false)
const msgs = ref([
  { me: false, t: '你好，我是Magikid 的小助手「小星」。有什么可以帮你？' }
])
const quick = ['怎么预约试听？', '怎么请假补课？', '课时包能退吗？']
const input = ref('')
const box = ref(null)
const replies = [
  { k: ['试听', '预约'], r: '在课程详情页点击「预约试听」，选择校区和时间即可，1 节免费，老师会在 2 小时内联系你。' },
  { k: ['请假', '补课'], r: '请在开课前 4 小时到「学习 - 课表」申请请假，30 天内可选择同级别班级补课或观看录播。' },
  { k: ['退', '退款'], r: '未使用课时在有效期内可申请退款（扣除已用课时与优惠），预计 3 个工作日到账。' },
  { k: ['设备', '购买'], r: '线下教室提供全部设备；回家练习可选购同款套装，也可使用免费在线模拟器。' }
]
async function send(text) {
  const t = (text ?? input.value).trim()
  if (!t) return
  msgs.value.push({ me: true, t }); input.value = ''
  await nextTick(); scroll()
  setTimeout(async () => {
    const hit = replies.find(x => x.k.some(k => t.includes(k)))
    msgs.value.push({ me: false, t: hit ? hit.r : '收到～我已经帮你转接人工客服，工作时间 9:00–21:00 内会尽快回复你。' })
    await nextTick(); scroll()
  }, 700)
}
const scroll = () => box.value && (box.value.scrollTop = box.value.scrollHeight)

const fb = ref('')
const fbType = ref('建议')
function submit() {
  if (fb.value.trim().length < 5) return toast('多写几个字吧，至少 5 个字')
  fb.value = ''
  toast('感谢反馈，我们会认真阅读')
}
</script>

<template>
  <div class="page no-tab">
    <TopBar title="帮助与校区" />

    <div class="glass pad svc">
      <div class="row gap12">
        <div class="bot"><Icon name="robot" :size="28" /></div>
        <div class="grow">
          <div style="font-weight:650">在线客服 · 小星</div>
          <div class="muted row gap4"><i class="dot" />在线 · 平均 1 分钟回复</div>
        </div>
        <button class="btn sm primary" @click="chat = true">联系客服</button>
      </div>
      <div class="pre">
        <div class="bub">你好，有什么可以帮你？</div>
        <div class="bub me">怎么预约试听课？</div>
      </div>
    </div>

    <div class="sec">
      <div class="sec-head"><div class="h2">常见问题</div></div>
      <div class="glass faq">
        <div v-for="(f, i) in faqs" :key="i" class="fq" :class="{ open: openFaq === i }">
          <button class="q" @click="openFaq = openFaq === i ? -1 : i">
            <span class="grow" style="text-align:left">{{ f.q }}</span><Icon name="down" :size="18" class="chev" />
          </button>
          <div class="a"><div><p>{{ f.a }}</p></div></div>
        </div>
      </div>
    </div>

    <div class="sec">
      <div class="sec-head"><div class="h2">我们的校区</div><span class="muted">{{ campuses.length }} 个</span></div>
      <div v-for="c in campuses" :key="c.id" class="glass pad cp">
        <div class="row between">
          <div style="font-weight:650;font-size:15.5px">{{ c.name }}</div>
          <span class="chip cyan">{{ c.dist }}</span>
        </div>
        <div class="muted row gap4" style="margin-top:8px"><Icon name="pin" :size="13" />{{ c.addr }}</div>
        <div class="muted row gap4" style="margin-top:4px"><Icon name="clock" :size="13" />营业时间 {{ c.open }}</div>
        <div class="row gap8" style="margin-top:12px">
          <button class="btn ghost sm grow" @click="toast('正在打开地图导航…')"><Icon name="map" :size="15" />导航</button>
          <button class="btn ghost sm grow" @click="toast('正在拨号 400-888-6688')"><Icon name="phone" :size="15" />电话</button>
        </div>
      </div>
    </div>

    <div class="sec">
      <div class="sec-head"><div class="h2">意见反馈</div></div>
      <div class="glass pad">
        <div class="row gap8" style="margin-bottom:10px">
          <button v-for="t in ['建议', '课程', '功能问题', '其它']" :key="t" class="chip tp" :class="{ cyan: fbType === t }" @click="fbType = t">{{ t }}</button>
        </div>
        <textarea v-model="fb" rows="4" maxlength="200" placeholder="告诉我们你的想法，我们会持续改进…" />
        <div class="row between" style="margin-top:10px"><span class="muted">{{ fb.length }}/200</span><button class="btn primary sm" @click="submit">提交反馈</button></div>
      </div>
    </div>

    <div class="sec about glass pad">
      <img :src="'./logo.png'" class="lg" />
      <div class="h2">Magikid · 少儿机器人编程</div>
      <div class="muted" style="margin:4px 0 14px">v0.1 Demo · 数据均为模拟</div>
      <button class="btn ghost sm" @click="resetDemo()"><Icon name="swap" :size="15" />重置演示数据</button>
    </div>

    <Sheet v-model="chat" title="在线客服">
      <div ref="box" class="chatbox">
        <div v-for="(m, i) in msgs" :key="i" class="msg" :class="{ me: m.me }">
          <div class="bub" :class="{ me: m.me }">{{ m.t }}</div>
        </div>
      </div>
      <div class="row gap8 qk"><button v-for="q in quick" :key="q" class="chip cyan" @click="send(q)">{{ q }}</button></div>
      <div class="inp glass flat">
        <input v-model="input" placeholder="输入问题…" @keyup.enter="send()" />
        <button class="snd" @click="send()"><Icon name="chevron" :size="18" :sw="2.4" /></button>
      </div>
    </Sheet>
  </div>
</template>

<style scoped>
.svc { margin-top: 4px; background: linear-gradient(135deg, rgba(94,231,255,.14), rgba(139,123,255,.12)); }
.bot { width: 50px; height: 50px; border-radius: 16px; display: grid; place-items: center; color: var(--cyan); background: rgba(94,231,255,.12); border: 1px solid rgba(94,231,255,.35); box-shadow: 0 0 20px rgba(94,231,255,.3); }
.dot { width: 7px; height: 7px; border-radius: 50%; background: var(--lime); box-shadow: 0 0 8px var(--lime); display: inline-block; }
.pre { display: flex; flex-direction: column; gap: 8px; margin-top: 14px; }
.bub { align-self: flex-start; max-width: 80%; padding: 9px 14px; border-radius: 16px 16px 16px 4px; font-size: 13.5px; line-height: 1.5; background: rgba(255,255,255,.1); border: 1px solid var(--stroke-soft); }
.bub.me { align-self: flex-end; border-radius: 16px 16px 4px 16px; color: #04101e; background: linear-gradient(120deg, #5ee7ff, #8b7bff); border: 0; }
.faq { padding: 0 16px; }
.fq + .fq { border-top: 1px solid var(--stroke-soft); }
.q { width: 100%; display: flex; align-items: center; gap: 10px; padding: 15px 0; font-size: 14.5px; font-weight: 600; }
.chev { transition: transform .3s; color: var(--text3); }
.fq.open .chev { transform: rotate(180deg); color: var(--cyan); }
.a { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .3s ease; }
.a > div { overflow: hidden; }
.fq.open .a { grid-template-rows: 1fr; }
.a p { margin: 0 0 14px; font-size: 13.5px; line-height: 1.65; color: var(--text2); }
.cp { margin-bottom: 12px; }
.tp { font-size: 12.5px; padding: 5px 13px; }
textarea { width: 100%; resize: none; padding: 12px 14px; border-radius: 16px; font-size: 14px; line-height: 1.5; outline: 0; background: rgba(255,255,255,.06); border: 1px solid var(--stroke-soft); }
textarea:focus { border-color: rgba(94,231,255,.5); box-shadow: 0 0 0 3px rgba(94,231,255,.12); }
textarea::placeholder { color: var(--text3); }
.about { text-align: center; }
.lg { width: 60px; height: 60px; margin: 0 auto 8px; filter: drop-shadow(0 0 14px rgba(94,231,255,.5)); }
.chatbox { height: 300px; overflow-y: auto; display: flex; flex-direction: column; gap: 10px; padding: 4px 2px 8px; }
.msg { display: flex; flex-direction: column; }
.qk { flex-wrap: wrap; margin: 8px 0; }
.qk .chip { font-size: 12px; padding: 5px 12px; }
.inp { display: flex; align-items: center; padding: 6px 6px 6px 16px; border-radius: 99px; }
.inp input { flex: 1; min-width: 0; background: none; border: 0; outline: 0; font-size: 14px; }
.snd { width: 36px; height: 36px; border-radius: 50%; display: grid; place-items: center; color: #04101e; background: linear-gradient(120deg, #5ee7ff, #8b7bff); }
</style>
