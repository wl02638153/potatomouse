<script setup lang="ts">
import PageBanner from '../components/common/PageBanner.vue'
import { linkGroups } from '../data/site'
</script>

<template>
  <PageBanner eyebrow="Links" title="相關連結" lead="追蹤鼠泥的日常、買買周邊、下載貼圖與桌布，都從這裡出發。" />

  <section class="section">
    <div v-for="g in linkGroups" :key="g.title" class="link-group">
      <h2 class="sub">{{ g.title }}</h2>
      <ul class="link-list">
        <li v-for="l in g.items" :key="l.url">
          <a class="link-card" :href="l.url" target="_blank" rel="noopener noreferrer">
            <strong>{{ l.label }}</strong>
            <span class="muted small">{{ l.desc }}</span>
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>
