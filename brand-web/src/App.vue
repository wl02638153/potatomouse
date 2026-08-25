<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <div class="site-shell">
    <header class="site-header">
      <RouterLink class="brand" to="/">Potato Mouse</RouterLink>
      <nav aria-label="主要導覽">
        <RouterLink to="/">首頁</RouterLink>
        <RouterLink to="/about">品牌介紹</RouterLink>
        <RouterLink to="/products">商品</RouterLink>
      </nav>
    </header>

    <main><RouterView /></main>

    <footer class="site-footer">
      <p>© {{ new Date().getFullYear() }} Potato Mouse</p>
    </footer>
  </div>
</template>
