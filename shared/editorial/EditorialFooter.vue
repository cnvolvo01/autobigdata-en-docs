<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'

const { lang } = useData()
const isZh = computed(() => lang.value?.startsWith('zh'))
</script>

<template>
  <footer class="editorial-footer">
    <div class="editorial-footer__inner">
      <div class="editorial-footer__identity">
        <span class="editorial-footer__wordmark">AutoBigData</span>
        <span class="editorial-footer__descriptor">
          {{ isZh ? '汽车数据与智能决策服务' : 'Automotive data & intelligence' }}
        </span>
      </div>
      <div class="editorial-footer__legal">
        <p>{{ isZh ? '北京奥图德塔咨询有限公司' : 'Beijing AutoData Consulting Co., Ltd.' }}</p>
        <p>
          {{ isZh ? '版权所有 © 2026' : 'Copyright © 2026. All rights reserved.' }}
          <a v-if="isZh" href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer">京ICP备16010040号-1</a>
        </p>
      </div>
    </div>
  </footer>
</template>
