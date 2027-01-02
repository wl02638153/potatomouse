<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { navItems, TAGLINE } from '../../data/site'
</script>

<template>
  <footer class="site-footer">
    <div class="footer-inner">
      <div>
        <p class="footer-brand">Potato Mouse 鼠泥寶寶</p>
        <p class="muted">{{ TAGLINE }}</p>
      </div>
      <nav aria-label="頁尾導覽" class="footer-nav">
        <RouterLink v-for="i in navItems" :key="i.to" :to="i.to">{{ i.label }}</RouterLink>
      </nav>
    </div>
    <p class="copyright">© {{ new Date().getFullYear() }} Potato Mouse. All rights reserved.</p>
  </footer>
</template>
