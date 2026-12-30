<script setup lang="ts">
import { ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { navItems } from '../../data/site'

const open = ref(false)
const route = useRoute()
watch(() => route.fullPath, () => (open.value = false))
</script>

<template>
  <header class="site-header">
    <div class="header-inner">
      <RouterLink class="brand" to="/" aria-label="Potato Mouse 首頁">
        <img src="/favicon.svg" alt="" width="28" height="28" />
        <span>Potato Mouse</span>
      </RouterLink>
      <button
        class="menu-toggle"
        type="button"
        :aria-expanded="open"
        aria-controls="primary-nav"
        :aria-label="open ? '關閉選單' : '開啟選單'"
        @click="open = !open"
      >
        <span class="bars" :class="{ open }" aria-hidden="true"></span>
      </button>
      <nav id="primary-nav" class="primary-nav" :class="{ open }" aria-label="主要導覽">
        <RouterLink v-for="item in navItems" :key="item.to" :to="item.to">{{ item.label }}</RouterLink>
      </nav>
    </div>
  </header>
</template>
