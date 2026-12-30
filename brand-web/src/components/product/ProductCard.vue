<script setup lang="ts">
import { RouterLink } from 'vue-router'
import type { Product } from '../../types/product'
import { formatPrice } from '../../data/products'

defineProps<{ product: Product }>()
</script>

<template>
  <RouterLink class="product-card" :to="`/products/${product.slug}`">
    <div class="product-thumb">
      <img :src="product.images[0].src" :alt="product.images[0].alt" loading="lazy" width="400" height="400" />
      <span v-if="product.placeholder" class="badge">示意圖</span>
    </div>
    <div class="product-meta">
      <span class="muted small">{{ product.category }}</span>
      <h3>{{ product.name }}</h3>
      <p class="price" :class="{ pending: product.price === null }">{{ formatPrice(product.price) }}</p>
    </div>
  </RouterLink>
</template>
