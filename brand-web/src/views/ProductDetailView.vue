<script setup lang="ts">
import { RouterLink, useRoute } from 'vue-router'

const route = useRoute()
</script>

<template>
  <section class="page">
    <p class="eyebrow">Product detail</p>
    <h1>商品詳細頁</h1>
    <p class="lead">目前商品 slug：{{ route.params.slug }}</p>
    <div class="actions"><RouterLink class="button" to="/products">返回商品一覽</RouterLink></div>
  </section>
</template>
