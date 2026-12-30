<script setup lang="ts">
import { computed, watchEffect } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import PlaceholderNote from '../components/common/PlaceholderNote.vue'
import NotFoundView from './NotFoundView.vue'
import { findProduct, formatPrice } from '../data/products'
import { setPageMeta } from '../router/meta'

const route = useRoute()
const product = computed(() => findProduct(String(route.params.slug)))
watchEffect(() => {
  if (product.value) setPageMeta(`${product.value.name}｜Potato Mouse`, product.value.description)
  else setPageMeta('找不到商品｜Potato Mouse', '找不到這項商品。', true)
})
</script>

<template>
  <NotFoundView v-if="!product" title="找不到這項商品" />
  <section v-else class="page product-detail">
    <img class="detail-img" :src="product.images[0].src" :alt="product.images[0].alt" width="400" height="400" />
    <div>
      <RouterLink class="text-link" to="/products">← 返回商品一覽</RouterLink>
      <p class="eyebrow">{{ product.category }}</p>
      <h1>{{ product.name }}</h1>
      <p class="price big" :class="{ pending: product.price === null }">{{ formatPrice(product.price) }}</p>
      <p>{{ product.description }}</p>
      <div class="actions">
        <a v-if="product.purchaseUrl" class="button button-primary" :href="product.purchaseUrl" target="_blank" rel="noopener noreferrer">立即購買</a>
        <span v-else class="button disabled" aria-disabled="true">立即購買｜連結待補</span>
      </div>
      <PlaceholderNote v-if="product.placeholder">圖片為品牌簡報示意，正式商品照、規格與購買連結待補。</PlaceholderNote>
    </div>
  </section>
</template>
