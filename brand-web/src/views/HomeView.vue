<script setup lang="ts">
import { RouterLink } from 'vue-router'
import ProductCard from '../components/product/ProductCard.vue'
import PlaceholderNote from '../components/common/PlaceholderNote.vue'
import StarField from '../components/common/StarField.vue'
import { featuredProducts } from '../data/products'
import { characterPoses, collabs, pillarsShort } from '../data/brand'
import { ENGLISH_TAGLINE, socialLinks, TAGLINE, THREADS_HANDLE } from '../data/site'

const instagram = socialLinks.find((s) => s.label === 'Instagram')
const threads = socialLinks.find((s) => s.label === 'Threads')
</script>

<template>
  <section class="hero">
    <StarField />
    <div class="hero-inner">
      <div class="hero-copy">
        <p class="eyebrow">Potato Mouse · 鼠泥寶寶</p>
        <h1 class="wordmark">Potato Mouse<span class="sr-only"> 鼠泥寶寶</span></h1>
        <p class="hero-tagline">「{{ TAGLINE }}」</p>
        <p class="lead">以「可愛、治癒、有趣」為品牌核心的倉鼠角色品牌。鼠泥想成為你忙碌日常裡，可以靠一靠的溫暖肩膀。</p>
        <div class="actions">
          <RouterLink class="button button-primary" to="/characters">認識鼠泥</RouterLink>
          <RouterLink class="button" to="/about">品牌故事</RouterLink>
        </div>
      </div>
      <img class="hero-art" src="/images/characters/sleepy.webp" alt="戴著藍色睡帽、托著臉頰的鼠泥寶寶，腳邊有一隻粉紅小熊娃娃" width="574" height="471" fetchpriority="high" />
    </div>
    <div class="hero-ground" aria-hidden="true"></div>
  </section>

  <section class="section intro">
    <img class="intro-art" src="/images/characters/clover.webp" alt="抱著四葉草的鼠泥寶寶" width="512" height="417" loading="lazy" />
    <div>
      <p class="eyebrow">Introduction</p>
      <h2>主角是樂觀貪吃的倉鼠「鼠泥」</h2>
      <p>想給人類厚實的肩膀與依靠，所以身材圓潤像熊一樣！嘴邊肉像是「無限符號」，擁有無限的能量與溫暖，在忙碌的日常生活中，療癒「泥」的心。</p>
      <p class="muted small">{{ ENGLISH_TAGLINE }}</p>
      <RouterLink class="text-link" to="/about">閱讀完整品牌故事 →</RouterLink>
    </div>
  </section>

  <section class="section">
    <div class="section-head">
      <div><p class="eyebrow">Characters</p><h2>鼠泥的日常</h2></div>
      <RouterLink class="text-link" to="/characters">角色世界 →</RouterLink>
    </div>
    <ul class="pose-strip">
      <li v-for="p in characterPoses" :key="p.src">
        <img :src="p.src" :alt="p.alt" :width="p.w" :height="p.h" loading="lazy" />
        <span>{{ p.caption }}</span>
      </li>
    </ul>
  </section>

  <section class="section">
    <div class="section-head">
      <div><p class="eyebrow">Original Merchandise</p><h2>原創商品</h2></div>
      <RouterLink class="text-link" to="/products">看全部 →</RouterLink>
    </div>
    <div class="product-grid">
      <ProductCard v-for="p in featuredProducts" :key="p.slug" :product="p" />
    </div>
    <PlaceholderNote>部分商品圖為品牌簡報示意（標示「示意圖」者）；價格與購買連結待補。</PlaceholderNote>
  </section>

  <section class="section">
    <div class="section-head">
      <div><p class="eyebrow">Collaborations</p><h2>鼠泥出現在這些地方</h2></div>
      <RouterLink class="text-link" to="/collaborations">全部合作案例 →</RouterLink>
    </div>
    <ul class="collab-chips">
      <li v-for="c in collabs" :key="c.id"><strong>{{ c.partner }}</strong><span>{{ c.kind }}</span></li>
    </ul>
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

  <section class="section cta">
    <h2>想找到鼠泥？</h2>
    <p class="muted">追蹤 Threads <strong>@{{ THREADS_HANDLE }}</strong>，第一時間看到鼠泥的新日常。</p>
    <div class="actions center">
      <a v-if="threads?.url" class="button button-primary" :href="threads.url" target="_blank" rel="noopener noreferrer">追蹤 Threads</a>
      <span v-else class="button disabled" aria-disabled="true">Threads｜連結待補</span>
      <a v-if="instagram?.url" class="button" :href="instagram.url" target="_blank" rel="noopener noreferrer">追蹤 Instagram</a>
      <span v-else class="button disabled" aria-disabled="true">Instagram｜連結待補</span>
    </div>
  </section>
</template>
