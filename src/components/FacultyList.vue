<script setup>
import { computed } from 'vue'
import AppIcon from './AppIcon.vue'
import { THEORY_COURSES, LAB_COURSES } from '../data/studentData.js'
import { useFeedbackStore } from '../composables/useFeedbackStore.js'

const subTab = defineModel('subTab', { type: String, default: 'theory' })
const emit = defineEmits(['start'])
const { state } = useFeedbackStore()

const courses = computed(() => (subTab.value === 'theory' ? THEORY_COURSES : LAB_COURSES))
const isEvaluated = id => Boolean(state.evaluations[id]?.completed)
const metaFields = [
  ['SUBJECT CODE', 'subjectCode'],
  ['LOAD TYPE', 'loadType'],
  ['CATEGORY', 'category'],
  ['BATCH', 'batch']
]
</script>

<template>
  <div class="faculty-container-card">
    <div class="section-hero-title">
      <h3>Review Your Faculty</h3>
      <p>Select a faculty member and review the subject details before starting feedback.</p>
    </div>

    <!-- Theory vs Lab Subtabs -->
    <div class="subtab-pill-bar">
      <button class="subtab-pill" :class="{ active: subTab === 'theory' }" @click="subTab = 'theory'">Theory Courses</button>
      <button class="subtab-pill" :class="{ active: subTab === 'lab' }" @click="subTab = 'lab'">Lab Courses</button>
    </div>

    <!-- Faculty Cards Grid -->
    <div class="faculty-cards-grid">
      <div v-for="item in courses" :key="item.id" class="faculty-card">
        <div>
          <div class="faculty-card-header">
            <div class="faculty-card-icon"><AppIcon :name="item.icon" :size="18" /></div>
            <div class="faculty-card-title">
              <h4>{{ item.facultyName }}</h4>
              <p>{{ item.subjectName }}</p>
            </div>
          </div>

          <div class="faculty-meta-grid">
            <div v-for="[label, key] in metaFields" :key="key" class="meta-col">
              <span class="meta-label">{{ label }}</span>
              <span class="meta-val">{{ item[key] }}</span>
            </div>
          </div>
        </div>

        <div v-if="isEvaluated(item.id)" class="evaluated-badge">
          <AppIcon name="circle-check" :size="12" /> Evaluated ✓
        </div>
        <button v-else class="btn-start-review" @click="emit('start', item)">Start Review &rarr;</button>
      </div>
    </div>
  </div>
</template>
