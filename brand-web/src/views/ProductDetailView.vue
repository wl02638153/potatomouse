<script setup lang="ts">
import { computed, watchEffect } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import ProductCard from '../components/product/ProductCard.vue'
import NotFoundView from './NotFoundView.vue'
import { findProduct, relatedProducts } from '../data/products'
import { IS_PREVIEW } from '../data/site'
import { ProductActions, ProductPrice } from '../components/product/commerce'
import { setPageMeta } from '../router/meta'

const route = useRoute()
const product = computed(() => findProduct(String(route.params.slug)))
const related = computed(() => (product.value ? relatedProducts(product.value.slug) : []))
const hasSpecs = computed(() => !!product.value?.specs.some((s) => s.value !== null))
const inquiry = null

watchEffect(() => {
  if (product.value) setPageMeta(`${product.value.name}｜Potato Mouse 鼠泥寶寶`, `鼠泥寶寶原創商品「${product.value.name}」：${product.value.description}`, true)
  else setPageMeta('找不到商品｜Potato Mouse', '找不到這項商品。', true)
})
</script>

<template>
  <NotFoundView v-if="!product" title="找不到這項商品" />
  <template v-else>
    <section class="page product-detail">
      <img class="detail-img" :src="product.images[0].src" :alt="product.images[0].alt" width="400" height="400" />
      <div>
        <RouterLink class="text-link" to="/products">← 返回商品一覽</RouterLink>
        <p class="eyebrow">{{ product.category }}</p>
        <h1>{{ product.name }}<small v-if="IS_PREVIEW && product.nameIsTemporary" class="temp-name">（暫名）</small></h1>
        <component :is="ProductPrice" v-if="ProductPrice" :product="product" big />
        <p>{{ product.description }}</p>
        <dl v-if="hasSpecs" class="specs">
          <template v-for="s in product.specs" :key="s.label">
            <dt>{{ s.label }}</dt>
            <dd :class="{ pending: s.value === null }">{{ s.value ?? '待補' }}</dd>
          </template>
        </dl>
        <component :is="ProductActions" v-if="ProductActions" :product="product" :inquiry="inquiry" />
      </div>
    </section>
    <section v-if="related.length" class="section">
      <h2>更多原創商品</h2>
      <div class="product-grid">
        <ProductCard v-for="p in related" :key="p.slug" :product="p" />
      </div>
    </section>
  </template>
</template>
