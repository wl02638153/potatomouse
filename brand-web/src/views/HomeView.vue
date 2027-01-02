<script setup lang="ts">
import { RouterLink } from 'vue-router'
import ProductCard from '../components/product/ProductCard.vue'
import StarField from '../components/common/StarField.vue'
import { featuredProducts } from '../data/products'
import { pillarsShort } from '../data/brand'
import { ENGLISH_TAGLINE, TAGLINE } from '../data/site'
</script>

<template>
  <section class="hero">
    <StarField />
    <div class="hero-inner">
      <div class="hero-copy">
        <p class="eyebrow">Potato Mouse · 鼠泥寶寶</p>
        <h1 class="wordmark">Potato Mouse<span class="sr-only"> 鼠泥寶寶</span></h1>
        <p class="hero-tagline">「{{ TAGLINE }}」</p>
        <p class="lead">以「可愛、治癒、有趣」為品牌核心的倉鼠角色品牌。</p>
        <div class="actions">
          <RouterLink class="button button-primary" to="/characters">認識鼠泥</RouterLink>
          <RouterLink class="button" to="/about">品牌故事</RouterLink>
        </div>
      </div>
    </div>
    <div class="hero-ground" aria-hidden="true"></div>
  </section>

  <section class="section intro">
    <div>
      <p class="eyebrow">Introduction</p>
      <h2>倉鼠「鼠泥」</h2>
      <p>鼠泥寶寶以「可愛、治癒、有趣」為品牌核心，在忙碌的日常生活中，療癒「泥」的心。</p>
      <p class="muted small">{{ ENGLISH_TAGLINE }}</p>
      <RouterLink class="text-link" to="/about">閱讀完整品牌故事 →</RouterLink>
    </div>
  </section>

  <section class="section">
    <div class="section-head">
      <div><p class="eyebrow">Original Merchandise</p><h2>原創商品</h2></div>
      <RouterLink class="text-link" to="/products">看全部 →</RouterLink>
    </div>
    <div class="product-grid">
      <ProductCard v-for="p in featuredProducts" :key="p.slug" :product="p" />
    </div>
  </section>

  <section class="band">
    <div class="section">
      <p class="eyebrow">Brand Values</p>
      <h2>品牌的四個關鍵字</h2>
      <p class="muted small">完整內容請見<RouterLink class="text-link" to="/about">品牌故事</RouterLink>。</p>
      <div class="value-grid">
        <article v-for="p in pillarsShort" :key="p.title"><h3>{{ p.title }}</h3><p>{{ p.text }}</p></article>
      </div>
    </div>
  </section>
</template>
