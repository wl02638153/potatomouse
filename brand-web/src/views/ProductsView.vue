<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <section class="page">
    <p class="eyebrow">Products</p>
    <h1>商品一覽</h1>
    <p class="lead">商品資料與卡片元件會在下一階段加入；目前可先確認動態商品路由正常。</p>
    <div class="actions">
      <RouterLink class="button button-primary" to="/products/sample-product">查看範例商品路由</RouterLink>
    </div>
  </section>
</template>
