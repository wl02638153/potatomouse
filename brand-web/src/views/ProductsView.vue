<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import ProductCard from '../components/product/ProductCard.vue'
import PlaceholderNote from '../components/common/PlaceholderNote.vue'
import { productCategories, visibleProducts } from '../data/products'

const route = useRoute()
// 篩選狀態存於 query string（?category=提袋），可分享、可上一頁
const active = computed(() => {
  const c = route.query.category
  return typeof c === 'string' && productCategories.includes(c) ? c : ''
})
const shown = computed(() => (active.value ? visibleProducts.filter((p) => p.category === active.value) : visibleProducts))
</script>

<template>
  <section class="page">
    <p class="eyebrow">Products</p>
    <h1>商品一覽</h1>
    <p class="lead">鼠泥寶寶的原創商品涵蓋零錢包、飲料提袋、磁吸卡夾、髮夾等日常用品，也會依節日推出限定商品。</p>
    <nav class="filter-chips" aria-label="商品分類">
      <RouterLink class="chip-link" :class="{ active: !active }" :aria-current="!active ? 'true' : undefined" :to="{ path: '/products' }">全部</RouterLink>
      <RouterLink
        v-for="c in productCategories"
        :key="c"
        class="chip-link"
        :class="{ active: active === c }"
        :aria-current="active === c ? 'true' : undefined"
        :to="{ path: '/products', query: { category: c } }"
      >{{ c }}</RouterLink>
    </nav>
    <p class="muted small" aria-live="polite">共 {{ shown.length }} 項商品</p>
    <div class="product-grid">
      <ProductCard v-for="p in shown" :key="p.slug" :product="p" />
    </div>
    <PlaceholderNote>部分商品圖為品牌簡報示意（標示「示意圖」者）；價格、規格與購買連結待補。</PlaceholderNote>
  </section>
</template>
