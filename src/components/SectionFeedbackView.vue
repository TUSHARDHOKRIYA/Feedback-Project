<script setup>
// Shared form for the Syllabus and Infrastructure tabs (they differed only in copy/data).
import { ref, computed } from 'vue'
import AppIcon from './AppIcon.vue'
import SuggestionModal from './SuggestionModal.vue'
import { RATING_OPTIONS, SYLLABUS_QUESTIONS, INFRASTRUCTURE_QUESTIONS } from '../data/questionBanks.js'
import { useFeedbackStore } from '../composables/useFeedbackStore.js'

const SECTIONS = {
  syllabus: {
    questions: SYLLABUS_QUESTIONS,
    label: 'QUESTION',
    title: 'Syllabus & Course Curriculum Feedback',
    intro: 'Please rate how well the theory & lab curriculum is designed for your academic goals.',
    submitLabel: 'Submit Syllabus Feedback',
    successTitle: 'Syllabus Feedback Submitted!',
    successText: 'Thank you for helping us refine the curriculum for academic excellence.',
    toast: 'Syllabus feedback submitted successfully!'
  },
  infra: {
    questions: INFRASTRUCTURE_QUESTIONS,
    label: 'FACILITY AREA',
    title: 'Campus & Lab Infrastructure Feedback',
    intro: 'Please rate computer lab hardware, Wi-Fi speed, smart classroom tools, library, and campus hygiene.',
    submitLabel: 'Submit Infrastructure Feedback',
    successTitle: 'Campus Infrastructure Feedback Submitted!',
    successText: 'Your inputs help campus facilities maintain top-tier hardware, Wi-Fi, and library amenities.',
    toast: 'Campus Infrastructure feedback submitted successfully!'
  }
}

const props = defineProps({ section: { type: String, required: true } })
const { state, showToast, saveState } = useFeedbackStore()

const cfg = computed(() => SECTIONS[props.section])
const answers = computed(() => state[`${props.section}Answers`])
const suggestions = computed(() => state[`${props.section}Suggestions`])
const submitted = computed(() => state[`${props.section}Submitted`])
const editingId = ref(null)

function saveSuggestion(text) {
  suggestions.value[editingId.value] = text
  editingId.value = null
  saveState(false)
}

function submit() {
  state[`${props.section}Submitted`] = true
  saveState(false)
  showToast(cfg.value.toast)
}
</script>

<template>
  <!-- Submitted confirmation -->
  <div v-if="submitted" class="faculty-container-card" style="text-align: center; padding: 3rem 1.5rem;">
    <div style="width: 56px; height: 56px; background: var(--emerald-50); color: var(--emerald-600); border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-size: 1.8rem; margin-bottom: 1rem; border: 1px solid #a7f3d0;">
      ✓
    </div>
    <h3 style="font-family: var(--font-heading); font-size: 1.25rem; font-weight: 700; margin-bottom: 6px;">{{ cfg.successTitle }}</h3>
    <p style="color: var(--slate-600); font-size: 0.85rem; margin-bottom: 1.5rem;">{{ cfg.successText }}</p>
    <button class="btn-start-review" style="display: inline-flex; align-self: center;" @click="state[`${section}Submitted`] = false">
      Edit Responses
    </button>
  </div>

  <!-- Form -->
  <div v-else class="faculty-container-card">
    <div class="section-hero-title" style="text-align: left; margin-bottom: 1.25rem;">
      <h3>{{ cfg.title }}</h3>
      <p>{{ cfg.intro }}</p>
    </div>

    <div
      v-for="q in cfg.questions"
      :key="q.id"
      style="background: var(--slate-50); border: 1px solid var(--slate-200); border-radius: var(--radius-md); padding: 1rem 1.25rem; margin-bottom: 1rem;"
    >
      <div style="font-size: 0.72rem; font-weight: 700; color: var(--primary); margin-bottom: 2px;">{{ cfg.label }} 0{{ q.id }}</div>
      <h4 style="font-family: var(--font-heading); font-size: 0.95rem; font-weight: 700; color: var(--navy-dark); margin-bottom: 10px;">{{ q.statement }}</h4>
      <div class="rating-cards-grid" style="margin: 0; gap: 8px;">
        <button
          v-for="opt in RATING_OPTIONS"
          :key="opt.value"
          class="option-card-btn"
          :class="[`rate-${opt.value}`, { selected: answers[q.id] === opt.value }]"
          style="min-height: 70px; padding: 8px;"
          @click="answers[q.id] = opt.value"
        >
          <div class="option-card-title" style="font-size: 0.82rem; margin-bottom: 2px;">{{ opt.label }}</div>
        </button>
      </div>
      <button
        class="suggestion-trigger"
        :class="{ 'has-suggestion': Boolean(suggestions[q.id]?.trim()) }"
        type="button"
        @click="editingId = q.id"
      >
        <AppIcon name="message-square-plus" :size="15" />
        {{ suggestions[q.id]?.trim() ? 'Edit suggestion' : 'Add a suggestion' }}
      </button>
      <div v-if="suggestions[q.id]?.trim()" class="suggestion-preview">
        <span class="suggestion-preview-label">Your suggestion</span>{{ suggestions[q.id] }}
      </div>
    </div>

    <div style="margin-top: 1.25rem; text-align: right;">
      <button class="btn-nav-continue" style="display: inline-flex;" @click="submit">{{ cfg.submitLabel }} &rarr;</button>
    </div>

    <SuggestionModal
      v-if="editingId !== null"
      :initial="suggestions[editingId] || ''"
      @save="saveSuggestion"
      @close="editingId = null"
    />
  </div>
</template>
