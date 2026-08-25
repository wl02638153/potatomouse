<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <section class="page">
    <p class="eyebrow">404</p>
    <h1>找不到這個頁面</h1>
    <p class="lead">你造訪的網址可能已變更，或頁面尚未建立。</p>
    <div class="actions"><RouterLink class="button button-primary" to="/">返回首頁</RouterLink></div>
  </section>
</template>
