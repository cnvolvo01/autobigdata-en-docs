<script setup lang="ts">
import { computed } from 'vue'
import { useData, useRoute } from 'vitepress'

const route = useRoute()
const { lang } = useData()

const isHome = computed(() => route.path === '/' || route.path === '/index.html')
const isZh = computed(() => lang.value?.startsWith('zh'))

const dateStr = computed(() => {
  const d = new Date()
  if (isZh.value) {
    const week = ['日', '一', '二', '三', '四', '五', '六'][d.getDay()]
    return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日 星期${week}`
  }
  return d.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
})
</script>

<template>
  <header v-if="isHome" class="editorial-masthead" :class="{ 'editorial-masthead--en': !isZh }">
    <div class="editorial-masthead__topline">
      <span>{{ isZh ? '汽车数据 · 接口服务 · 行业研究' : 'Automotive data · APIs · Research' }}</span>
      <span class="editorial-masthead__date">{{ dateStr }}</span>
    </div>
    <div class="editorial-masthead__brand">
      <span class="editorial-masthead__wordmark">AutoBigData</span>
    </div>
    <div class="editorial-masthead__tagline">
      {{ isZh ? '让汽车数据成为决策依据' : 'Turning automotive data into decisions' }}
    </div>
    <div class="editorial-masthead__rule" aria-hidden="true"><span></span></div>
  </header>
</template>
