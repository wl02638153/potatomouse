<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { navItems, socialLinks, TAGLINE } from '../../data/site'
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
      <ul class="social-list">
        <li v-for="s in socialLinks" :key="s.label">
          <a v-if="s.url" :href="s.url" target="_blank" rel="noopener noreferrer">{{ s.label }}</a>
          <span v-else class="todo-chip">{{ s.label }}｜連結待補</span>
        </li>
      </ul>
    </div>
    <p class="copyright">© {{ new Date().getFullYear() }} Potato Mouse. All rights reserved.</p>
  </footer>
</template>
