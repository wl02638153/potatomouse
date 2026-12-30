<script setup lang="ts">
import { RouterLink } from 'vue-router'
import ProductCard from '../components/product/ProductCard.vue'
import PlaceholderNote from '../components/common/PlaceholderNote.vue'
import { featuredProducts } from '../data/products'
import { ENGLISH_TAGLINE, shopLink, socialLinks, TAGLINE } from '../data/site'

const instagram = socialLinks.find((s) => s.label === 'Instagram')
</script>

<template>
  <section class="hero">
    <div class="hero-copy">
      <p class="eyebrow">Potato Mouse 鼠泥寶寶</p>
      <h1>{{ TAGLINE }}</h1>
      <p class="lead">以「可愛、治癒、有趣」為核心的倉鼠角色 IP，想在忙碌的日常裡，成為你可以依靠的溫暖肩膀。</p>
      <div class="actions">
        <RouterLink class="button button-primary" to="/products">瀏覽商品</RouterLink>
        <RouterLink class="button" to="/about">認識鼠泥</RouterLink>
      </div>
    </div>
    <img
      class="hero-art"
      src="/images/brand/mascot-sleepy.webp"
      alt="戴著藍色睡帽、托著臉頰的鼠泥寶寶，腳邊有一隻粉紅小熊娃娃"
      width="700"
      height="533"
      fetchpriority="high"
    />
  </section>

  <section class="section intro">
    <h2>主角是樂觀貪吃的倉鼠「鼠泥」</h2>
    <p>
      想給人類厚實的肩膀與依靠，所以身材圓潤像熊一樣！嘴邊肉像是「無限符號」，擁有無限的能量與溫暖，在忙碌的日常生活中，療癒「泥」的心。
    </p>
    <p class="muted small">{{ ENGLISH_TAGLINE }}</p>
  </section>

  <section class="section">
    <div class="section-head">
      <h2>精選商品</h2>
      <RouterLink class="text-link" to="/products">看全部 →</RouterLink>
    </div>
    <div class="product-grid">
      <ProductCard v-for="p in featuredProducts" :key="p.slug" :product="p" />
    </div>
    <PlaceholderNote>商品圖為品牌簡報示意；正式商品名稱、價格與購買連結待補。</PlaceholderNote>
  </section>

  <section class="section cta">
    <h2>到哪裡找到鼠泥？</h2>
    <div class="actions center">
      <a v-if="shopLink.url" class="button button-primary" :href="shopLink.url" target="_blank" rel="noopener noreferrer">前往購買</a>
      <span v-else class="button disabled" aria-disabled="true">前往購買｜連結待補</span>
      <a v-if="instagram?.url" class="button" :href="instagram.url" target="_blank" rel="noopener noreferrer">追蹤 Instagram</a>
      <span v-else class="button disabled" aria-disabled="true">Instagram｜連結待補</span>
    </div>
  </section>
</template>
