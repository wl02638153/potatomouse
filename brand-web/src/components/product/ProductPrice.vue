<script setup lang="ts">
import type { Product } from '../../types/product'
import { formatPrice } from '../../data/products'

defineProps<{ product: Product; big?: boolean }>()
</script>

<template>
  <p class="price" :class="{ pending: product.price === null, big }">{{ formatPrice(product.price) }}</p>
</template>
