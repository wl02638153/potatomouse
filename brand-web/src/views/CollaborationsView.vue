<script setup lang="ts">
import PlaceholderNote from '../components/common/PlaceholderNote.vue'
import PageBanner from '../components/common/PageBanner.vue'
import { collabs, otherCollabs } from '../data/brand'
</script>

<template>
  <PageBanner eyebrow="Licensing Collaborations" title="授權合作案例" lead="從貼圖、3C 周邊、服飾到拍貼店面，鼠泥寶寶以圖像授權走進更多日常場景。" />

  <section class="section">
    <ul class="collab-grid">
      <li v-for="c in collabs" :key="c.id" class="collab-card">
        <img v-if="c.image" :src="c.image.src" :alt="c.image.alt" :width="c.image.w" :height="c.image.h" loading="lazy" />
        <div><span class="muted small">{{ c.kind }}</span><h3>{{ c.partner }} × 鼠泥寶寶</h3></div>
      </li>
    </ul>
    <h2 class="sub">其他合作</h2>
    <ul class="collab-chips"><li v-for="o in otherCollabs" :key="o"><strong>{{ o }}</strong></li></ul>
    <PlaceholderNote>合作案例整理自 2027 畫博，圖片為簡報截圖；各合作品牌名稱／標誌使用及商品現況，公開前請向品牌方與合作方確認。商業合作聯絡方式待補。</PlaceholderNote>
  </section>
</template>
