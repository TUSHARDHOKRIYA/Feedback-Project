<script setup>
import { ref, reactive, computed } from 'vue'
import AppIcon from './AppIcon.vue'
import SuggestionModal from './SuggestionModal.vue'
import { RATING_OPTIONS, THEORY_QUESTIONS, LAB_QUESTIONS } from '../data/questionBanks.js'
import { useFeedbackStore } from '../composables/useFeedbackStore.js'

const props = defineProps({ course: { type: Object, required: true } })
const emit = defineEmits(['close'])
const { state, showToast, saveState } = useFeedbackStore()

const questions = props.course.loadType === 'Theory' ? THEORY_QUESTIONS : LAB_QUESTIONS
const saved = state.evaluations[props.course.id]

const step = ref(0)
const answers = reactive({ ...(saved?.answers || {}) })
const suggestions = reactive({ ...(saved?.suggestions || {}) })
const editingSuggestion = ref(false)

const q = computed(() => questions[step.value])
const isLast = computed(() => step.value === questions.length - 1)
const hasSuggestion = computed(() => Boolean(suggestions[q.value.id]?.trim()))
const pad = n => String(n).padStart(2, '0')

function saveSuggestion(text) {
  suggestions[q.value.id] = text
  state.evaluations[props.course.id] = {
    ...(state.evaluations[props.course.id] || {}),
    answers: { ...answers },
    suggestions: { ...suggestions }
  }
  editingSuggestion.value = false
  saveState(false)
}

function next() {
  if (answers[q.value.id] === undefined) {
    showToast('Please select a rating option before continuing!')
    return
  }
  if (!isLast.value) {
    step.value++
    return
  }
  state.evaluations[props.course.id] = {
    completed: true,
    answers: { ...answers },
    suggestions: { ...suggestions }
  }
  saveState(false)
  showToast('Faculty feedback submitted successfully!')
  emit('close')
}
</script>

<template>
  <div class="faculty-container-card">
    <div class="questionnaire-container">
      <!-- Top Bar -->
      <div class="q-top-bar">
        <div class="q-faculty-pill">
          <AppIcon name="book-open" :size="14" />
          {{ course.subjectName }} • {{ course.facultyName }}
        </div>
        <button class="btn-close-q" @click="emit('close')">&times; Faculty List</button>
      </div>

      <!-- Question Body -->
      <div style="margin: 1rem 0;">
        <div class="q-step-counter">QUESTION {{ pad(step + 1) }} / {{ pad(questions.length) }}</div>
        <h2 class="q-statement-text">{{ q.statement }}</h2>
      </div>

      <!-- Rating Options -->
      <div class="rating-cards-grid">
        <button
          v-for="opt in RATING_OPTIONS"
          :key="opt.value"
          class="option-card-btn"
          :class="[`rate-${opt.value}`, { selected: answers[q.id] === opt.value }]"
          @click="answers[q.id] = opt.value"
        >
          <div class="option-card-title">{{ opt.label }}</div>
          <div class="option-card-desc">{{ opt.description }}</div>
        </button>
      </div>

      <button
        class="suggestion-trigger"
        :class="{ 'has-suggestion': hasSuggestion }"
        type="button"
        @click="editingSuggestion = true"
      >
        <AppIcon name="message-square-plus" :size="15" />
        {{ hasSuggestion ? 'Edit suggestion' : 'Add a suggestion' }}
      </button>
      <div v-if="hasSuggestion" class="suggestion-preview">
        <span class="suggestion-preview-label">Your suggestion</span>{{ suggestions[q.id] }}
      </div>

      <!-- Bottom Navigation Bar -->
      <div class="q-bottom-nav">
        <button
          class="btn-nav-back"
          :disabled="step === 0"
          :style="step === 0 ? 'opacity:0.3; cursor:not-allowed;' : ''"
          @click="step > 0 && step--"
        >
          &larr; Back
        </button>

        <span class="saved-indicator"><AppIcon name="check" :size="13" /> Response saved</span>

        <button class="btn-nav-continue" @click="next">
          {{ isLast ? 'Submit Feedback ✓' : 'Continue →' }}
        </button>
      </div>
    </div>

    <SuggestionModal
      v-if="editingSuggestion"
      :initial="suggestions[q.id] || ''"
      @save="saveSuggestion"
      @close="editingSuggestion = false"
    />
  </div>
</template>
