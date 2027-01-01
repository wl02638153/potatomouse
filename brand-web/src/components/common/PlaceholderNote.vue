<script setup lang="ts">
import { IS_PREVIEW } from '../../data/site'
</script>

<template>
  <p v-if="IS_PREVIEW" class="todo-note"><strong>待補｜</strong><slot /></p>
</template>
