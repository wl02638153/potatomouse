<script setup lang="ts">
import { RouterLink } from 'vue-router'
import PlaceholderNote from '../components/common/PlaceholderNote.vue'
import PageBanner from '../components/common/PageBanner.vue'
import { pillars, timeline } from '../data/brand'
import { ENGLISH_TAGLINE, THREADS_HANDLE } from '../data/site'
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
        <div class="timeline-body">
          <ul><li v-for="i in t.items" :key="i">{{ i }}</li></ul>
          <img v-if="t.photo" :src="t.photo.src" :alt="t.photo.alt" :width="t.photo.w" :height="t.photo.h" loading="lazy" />
        </div>
      </li>
    </ol>
    <PlaceholderNote>品牌經歷整理自「2027 鼠泥寶寶畫博」，正式公開前請品牌方確認內容。</PlaceholderNote>
  </section>

  <section class="section">
    <p class="eyebrow">Social Media</p>
    <h2>社群經營</h2>
    <p class="lead">利用 Instagram、Threads 等社群媒體與粉絲互動，提高品牌黏性。</p>
    <div class="social-grid">
      <ul class="check-list">
        <li>發布節日相關貼文與每月桌布</li>
        <li>小動畫／繪畫日常短影音</li>
        <li>舉辦回饋粉絲抽獎活動</li>
        <li>ibon 免費列印：過年春聯、抽拉紅包</li>
        <li>免費素材下載</li>
      </ul>
      <figure><img src="/images/story/ibon-spring-couplets.webp" alt="鼠泥寶寶過年春聯與抽拉紅包" width="420" height="560" loading="lazy" /><figcaption>ibon 免費列印：過年春聯、抽拉紅包</figcaption></figure>
      <figure><img src="/images/story/free-wallpaper-burger.webp" alt="貼在漢堡照片上的鼠泥寶寶免費素材" width="420" height="560" loading="lazy" /><figcaption>免費素材下載</figcaption></figure>
    </div>
    <p class="muted small">Threads 帳號：{{ THREADS_HANDLE }}（取自簡報截圖）。粉絲數等數字隨時間變動，不列為官方資訊。</p>
    <PlaceholderNote>正式 Instagram／Threads 連結待品牌方提供。</PlaceholderNote>
  </section>

  <section class="section cta">
    <h2>想看看鼠泥的角色與商品嗎？</h2>
    <div class="actions center">
      <RouterLink class="button button-primary" to="/characters">角色世界</RouterLink>
      <RouterLink class="button" to="/products">原創商品</RouterLink>
    </div>
  </section>
</template>
