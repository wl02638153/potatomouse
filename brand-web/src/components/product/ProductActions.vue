<script setup lang="ts">
import type { Product } from '../../types/product'

defineProps<{ product: Product; inquiry: string | null }>()
</script>

<template>
  <div class="actions">
    <a v-if="product.purchaseUrl" class="button button-primary" :href="product.purchaseUrl" target="_blank" rel="noopener noreferrer">立即購買</a>
    <template v-else>
      <span class="button disabled" aria-disabled="true">立即購買｜連結待補</span>
      <a v-if="inquiry" class="button" :href="inquiry" target="_blank" rel="noopener noreferrer">詢問此商品</a>
      <span v-else class="button disabled" aria-disabled="true">詢問此商品｜連結待補</span>
    </template>
  </div>
</template>
