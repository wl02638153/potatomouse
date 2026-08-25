<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <section class="page">
    <p class="eyebrow">Brand website · V1</p>
    <h1>讓可愛，陪你過每一個普通日子。</h1>
    <p class="lead">Potato Mouse 品牌官網的 Vue 3 專案骨架已就緒。接下來可在這裡加入正式的品牌主視覺、故事與精選商品。</p>
    <div class="actions">
      <RouterLink class="button button-primary" to="/products">瀏覽商品</RouterLink>
      <RouterLink class="button" to="/about">認識品牌</RouterLink>
    </div>
  </section>
</template>
