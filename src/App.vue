<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import TabBar from './components/TabBar.vue'
import Toast from './components/Toast.vue'
const route = useRoute()
const showTab = computed(() => route.meta.tab)
</script>

<template>
  <div class="phone">
    <div class="space"><i class="stars" /><i class="stars2" /><i class="orb o1" /><i class="orb o2" /><i class="orb o3" /><i class="grid" /></div>
    <router-view v-slot="{ Component, route: r }">
      <Transition name="fade" mode="out-in">
        <component :is="Component" :key="r.path" />
      </Transition>
    </router-view>
    <TabBar v-if="showTab" />
    <Toast />
  </div>
</template>
