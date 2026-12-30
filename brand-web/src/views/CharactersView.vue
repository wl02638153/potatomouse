<script setup lang="ts">
import PlaceholderNote from '../components/common/PlaceholderNote.vue'
import PageBanner from '../components/common/PageBanner.vue'
import { characterPoses, palette } from '../data/brand'
</script>

<template>
  <PageBanner eyebrow="Characters" title="鼠泥的世界" lead="樂觀貪吃的倉鼠「鼠泥」，圓潤得像熊，嘴邊肉是代表無限能量的「無限符號」。" />

  <section class="section">
    <h2>角色特徵</h2>
    <div class="value-grid">
      <article><h3>圓潤像熊</h3><p>想給人類厚實的肩膀與依靠，所以身材圓滾滾。</p></article>
      <article><h3>無限符號嘴邊肉</h3><p>嘴邊肉像「無限符號」，象徵無限的能量與溫暖。</p></article>
      <article><h3>樂觀貪吃</h3><p>主角鼠泥的個性：樂觀、貪吃，在日常裡陪著你。</p></article>
    </div>
  </section>

  <section class="section">
    <h2>鼠泥的各種模樣</h2>
    <ul class="pose-grid">
      <li v-for="p in characterPoses" :key="p.src">
        <div class="pose-card"><img :src="p.src" :alt="p.alt" :width="p.w" :height="p.h" loading="lazy" /></div>
        <span>{{ p.caption }}</span>
      </li>
    </ul>
    <PlaceholderNote>角色圖取自簡報（解析度有限）。「晚安睡帽」「幸運四葉草」等為便於辨識的暫用說明，非官方命名；高解析原稿與官方角色設定集待補。</PlaceholderNote>
  </section>

  <section class="band">
    <div class="section">
      <h2>色彩</h2>
      <p class="muted">色票取樣自簡報畫面，供網站設計參考；正式品牌色碼待補。</p>
      <ul class="swatches">
        <li v-for="c in palette" :key="c.hex">
          <span class="chip" :style="{ background: c.hex }"></span>
          <strong>{{ c.name }}</strong><code>{{ c.hex }}</code><small>{{ c.note }}</small>
        </li>
      </ul>
    </div>
  </section>

  <section class="section story">
    <img src="/images/story/figure-3d.webp" alt="鼠泥寶寶立體公仔，粉黃漸層色彩帶著小翅膀" width="640" height="640" loading="lazy" />
    <div>
      <p class="eyebrow">3D Figures</p>
      <h2>從平面走進立體</h2>
      <p>鼠泥寶寶已開發 20 多種造型立體公仔，並於 2023 年舉辦首次公仔個展。</p>
    </div>
  </section>
</template>
