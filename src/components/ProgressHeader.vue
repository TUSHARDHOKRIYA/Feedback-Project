<script setup>
import { computed } from 'vue'
import AppIcon from './AppIcon.vue'
import { useFeedbackStore } from '../composables/useFeedbackStore.js'

const tab = defineModel({ type: String, default: 'faculty' })
const { evaluatedCount, totalCount } = useFeedbackStore()

const tabs = [
  { id: 'faculty', icon: 'user-check', label: 'Faculty Feedback', title: 'Faculty Feedback' },
  { id: 'syllabus', icon: 'book-open', label: 'Syllabus Feedback', title: 'Syllabus Feedback' },
  { id: 'infra', icon: 'building', label: 'Infrastructure Feedback', title: 'Infrastructure Feedback' },
  { id: 'analytics', icon: 'chart-column', label: 'My Feedback Analytics', title: 'Feedback Analytics' }
]
const title = computed(() => tabs.find(t => t.id === tab.value)?.title)
const percent = computed(() => Math.round((evaluatedCount.value / totalCount) * 100) || 0)
</script>

<template>
  <div style="margin-bottom: 0.85rem;">
    <div style="font-size: 0.8rem; color: var(--slate-600); margin-bottom: 0.85rem; display: flex; align-items: center; gap: 6px;">
      <AppIcon name="house" :size="14" /> Home &nbsp;/&nbsp; <strong>Process Student Feedback</strong>
    </div>

    <!-- Compact Navigation Tabs -->
    <div class="portal-tabs-nav">
      <button
        v-for="t in tabs"
        :key="t.id"
        class="main-tab-btn"
        :class="{ active: tab === t.id }"
        @click="tab = t.id"
      >
        <AppIcon :name="t.icon" :size="15" /> {{ t.label }}
      </button>
    </div>

    <!-- Progress Tracker Card -->
    <div class="progress-card">
      <div class="progress-title">
        <AppIcon name="pen-line" :size="16" style="color: var(--primary);" />
        {{ title }}
      </div>

      <div class="progress-meter">
        <span>{{ evaluatedCount }} / {{ totalCount }} Evaluated</span>
        <div class="progress-bar-bg">
          <div class="progress-bar-fill" :style="{ width: percent + '%' }"></div>
        </div>
      </div>
    </div>
  </div>
</template>
