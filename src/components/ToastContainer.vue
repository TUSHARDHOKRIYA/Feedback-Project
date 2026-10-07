<script setup>
import AppIcon from './AppIcon.vue'
import { useFeedbackStore } from '../composables/useFeedbackStore.js'

const { toasts } = useFeedbackStore()
</script>

<template>
  <div class="toast-container">
    <div v-for="t in toasts" :key="t.id" class="toast">
      <AppIcon name="check" :size="16" /> {{ t.message }}
    </div>
  </div>
</template>
