<script setup lang="ts">
import ProductCard from '../components/product/ProductCard.vue'
import PlaceholderNote from '../components/common/PlaceholderNote.vue'
import { visibleProducts } from '../data/products'
</script>

<template>
  <section class="page">
    <p class="eyebrow">Products</p>
    <h1>商品一覽</h1>
    <p class="lead">鼠泥寶寶的原創商品涵蓋零錢包、飲料提袋、磁吸卡夾、髮夾等日常用品，也會依節日推出限定商品。</p>
    <div class="product-grid">
      <ProductCard v-for="p in visibleProducts" :key="p.slug" :product="p" />
    </div>
    <PlaceholderNote>目前為品牌簡報示意商品；正式商品名稱、價格、規格與購買連結待補。</PlaceholderNote>
  </section>
</template>
