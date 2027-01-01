<script setup lang="ts">
import { computed, watchEffect } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import PlaceholderNote from '../components/common/PlaceholderNote.vue'
import ProductCard from '../components/product/ProductCard.vue'
import NotFoundView from './NotFoundView.vue'
import { findProduct, formatPrice, relatedProducts } from '../data/products'
import { IS_PREVIEW, socialLinks } from '../data/site'
import { setPageMeta } from '../router/meta'

const route = useRoute()
const product = computed(() => findProduct(String(route.params.slug)))
const related = computed(() => (product.value ? relatedProducts(product.value.slug) : []))
// 詢問入口：優先 Threads，其次 Instagram；皆無網址時顯示「待補」
const inquiry = computed(() => socialLinks.find((s) => s.url)?.url ?? null)

watchEffect(() => {
  if (product.value) setPageMeta(`${product.value.name}｜Potato Mouse 鼠泥寶寶`, `鼠泥寶寶原創商品「${product.value.name}」：${product.value.description}`)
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
        <p class="price big" :class="{ pending: product.price === null }">{{ formatPrice(product.price) }}</p>
        <p>{{ product.description }}</p>
        <dl class="specs">
          <template v-for="s in product.specs" :key="s.label">
            <dt>{{ s.label }}</dt>
            <dd :class="{ pending: s.value === null }">{{ s.value ?? '待補' }}</dd>
          </template>
        </dl>
        <div class="actions">
          <a v-if="product.purchaseUrl" class="button button-primary" :href="product.purchaseUrl" target="_blank" rel="noopener noreferrer">立即購買</a>
          <template v-else>
            <span class="button disabled" aria-disabled="true">立即購買｜連結待補</span>
            <a v-if="inquiry" class="button" :href="inquiry" target="_blank" rel="noopener noreferrer">詢問此商品</a>
            <span v-else class="button disabled" aria-disabled="true">詢問此商品｜連結待補</span>
          </template>
        </div>
        <PlaceholderNote v-if="product.placeholder">圖片為品牌簡報示意，正式商品照、規格與購買連結待補。</PlaceholderNote>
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
