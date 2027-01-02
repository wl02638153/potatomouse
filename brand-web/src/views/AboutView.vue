<script setup lang="ts">
import { RouterLink } from 'vue-router'
import PageBanner from '../components/common/PageBanner.vue'
import { pillars, timeline } from '../data/brand'
import { ENGLISH_TAGLINE } from '../data/site'
</script>

<template>
  <PageBanner eyebrow="Brand Story" title="小小的存在，大大的療癒" lead="鼠泥寶寶以「可愛、治癒、有趣」為品牌核心。" />

  <section class="section story">
    <img src="/images/characters/face-clover.webp" alt="鼠泥寶寶圓圓大臉，抱著四葉草" width="316" height="260" loading="lazy" />
    <div>
      <p>主角是樂觀貪吃的倉鼠「鼠泥」，想給人類厚實的肩膀與依靠，所以身材圓潤像熊一樣！</p>
      <p>嘴邊肉像是「無限符號」，擁有無限的能量與溫暖，在忙碌的日常生活中，療癒「泥」的心。</p>
      <blockquote>{{ ENGLISH_TAGLINE }}</blockquote>
    </div>
  </section>

  <section class="band">
    <div class="section">
      <p class="eyebrow">Brand Values</p>
      <h2>創作理念</h2>
      <div class="value-grid">
        <article v-for="p in pillars" :key="p.title"><h3>{{ p.title }}</h3><p>{{ p.text }}</p></article>
      </div>
    </div>
  </section>

  <section class="section">
    <p class="eyebrow">Artist Career</p>
    <h2>品牌經歷</h2>
    <ol class="timeline">
      <li v-for="t in timeline" :key="t.year">
        <strong>{{ t.year }}</strong>
        <img class="timeline-photo" :src="t.photo.src" :alt="t.photo.alt" :width="t.photo.w" :height="t.photo.h" loading="lazy" />
      </li>
    </ol>
  </section>

  <section class="section cta">
    <h2>想看看鼠泥的角色與商品嗎？</h2>
    <div class="actions center">
      <RouterLink class="button button-primary" to="/characters">角色世界</RouterLink>
      <RouterLink class="button" to="/products">原創商品</RouterLink>
    </div>
  </section>
</template>
