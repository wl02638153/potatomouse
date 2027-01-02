<script setup lang="ts">
import { RouterLink } from 'vue-router'
withDefaults(defineProps<{ title?: string }>(), { title: '找不到這個頁面' })
</script>

<template>
  <section class="page not-found">
    <p class="eyebrow">404</p>
    <h1>{{ title }}</h1>
    <p class="lead">鼠泥翻遍了口袋也沒找到，網址可能已變更，或頁面尚未建立。</p>
    <div class="actions">
      <RouterLink class="button button-primary" to="/">返回首頁</RouterLink>
      <RouterLink class="button" to="/products">逛逛商品</RouterLink>
    </div>
  </section>
</template>
