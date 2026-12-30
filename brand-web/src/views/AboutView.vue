<script setup lang="ts">
import { RouterLink } from 'vue-router'
import PlaceholderNote from '../components/common/PlaceholderNote.vue'
import { ENGLISH_TAGLINE, TAGLINE } from '../data/site'

// 依「2027 鼠泥寶寶畫博」第 3–4 頁品牌經歷整理（已對照原頁面圖片）。
const timeline = [
  { year: '2021', items: ['鼠泥寶寶品牌創立', '玩美相機動態貼圖比賽｜第一名', '開發 20 多種鼠泥寶寶造型立體公仔'] },
  { year: '2023', items: ['鼠泥寶寶首次公仔個展', '參與 2 場大型展覽（例：台北世貿文具展）', '新莊「宏匯廣場」滿額禮｜授權合作', '「UNICORN」3C 周邊｜授權合作'] },
  { year: '2024', items: ['參與 3 場大型展覽（例：台北插畫博覽會、台灣文博會、首爾插畫博覽會 SIFV18）', '「雨之情」雨具｜授權合作', '「林市製衣」服飾｜授權合作', '「SNAPPP 拍貼機」｜授權合作'] },
  { year: '2025', items: ['參與 4 場大型展覽（例：台中插畫博覽會、台灣文博會…等）', '「LINE 購物」貼圖｜授權合作', '「SMILE 拍貼」店面主視覺、拍貼框｜授權合作', '「MORESHOT 拍貼」拍貼框｜授權合作'] },
  { year: '2026', items: ['參與 3 場大型展覽（例：台中插畫博覽會、台灣文博會…等）', '「Toyselec 拓伊」3C 周邊｜授權合作', '「LINORY」銀飾｜授權合作'] },
]
</script>

<template>
  <section class="page about-hero">
    <div>
      <p class="eyebrow">About</p>
      <h1>{{ TAGLINE }}</h1>
      <p class="lead">鼠泥寶寶以「可愛、治癒、有趣」為品牌核心。</p>
      <p>
        主角是樂觀貪吃的倉鼠「鼠泥」，想給人類厚實的肩膀與依靠，所以身材圓潤像熊一樣！嘴邊肉像是「無限符號」，擁有無限的能量與溫暖，在忙碌的日常生活中，療癒「泥」的心。
      </p>
      <p class="muted small">{{ ENGLISH_TAGLINE }}</p>
    </div>
    <img src="/images/brand/mascot-sleepy.webp" alt="戴著睡帽的鼠泥寶寶" width="700" height="533" loading="lazy" />
  </section>

  <section class="section">
    <h2>品牌理念</h2>
    <div class="value-grid">
      <article><h3>藝術性</h3><p>以圓潤童趣的倉鼠角色、柔和配色與療癒系插畫風格，建立辨識度高的視覺語言，傳遞溫暖陪伴的創作理念。</p></article>
      <article><h3>原創力</h3><p>結合日常生活及趣味元素，持續發展不同主題的插畫與商品設計，展現角色故事性與創意多樣性。</p></article>
      <article><h3>品牌發展</h3><p>透過社群經營、實體展覽及系列商品開發，建立消費者的情感連結，並拓展品牌聯名與圖像授權合作。</p></article>
      <article><h3>圖像應用</h3><p>將原創角色延伸應用於絨毛娃娃、髮飾、服飾及生活雜貨，結合材質與實用功能。</p></article>
    </div>
  </section>

  <section class="section">
    <h2>品牌經歷</h2>
    <ol class="timeline">
      <li v-for="t in timeline" :key="t.year">
        <strong>{{ t.year }}</strong>
        <ul><li v-for="i in t.items" :key="i">{{ i }}</li></ul>
      </li>
    </ol>
    <PlaceholderNote>品牌經歷整理自「2027 鼠泥寶寶畫博」，正式公開前請品牌方確認內容。</PlaceholderNote>
  </section>

  <section class="section cta">
    <h2>想看看鼠泥的商品嗎？</h2>
    <div class="actions center"><RouterLink class="button button-primary" to="/products">瀏覽商品</RouterLink></div>
  </section>
</template>
