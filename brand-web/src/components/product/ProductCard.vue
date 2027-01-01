<script setup lang="ts">
import { RouterLink } from 'vue-router'
import type { Product } from '../../types/product'
import { formatPrice } from '../../data/products'
import { IS_PREVIEW } from '../../data/site'

defineProps<{ product: Product }>()
</script>

<template>
  <RouterLink class="product-card" :to="`/products/${product.slug}`">
    <div class="product-thumb">
      <img :src="product.images[0].src" :alt="product.images[0].alt" loading="lazy" width="400" height="400" />
      <span v-if="IS_PREVIEW && product.placeholder" class="badge">示意圖</span>
    </div>
    <div class="product-meta">
      <span class="muted small">{{ product.category }}</span>
      <h3>{{ product.name }}<small v-if="IS_PREVIEW && product.nameIsTemporary" class="temp-name">（暫名）</small></h3>
      <p class="price" :class="{ pending: product.price === null }">{{ formatPrice(product.price) }}</p>
    </div>
  </RouterLink>
</template>
