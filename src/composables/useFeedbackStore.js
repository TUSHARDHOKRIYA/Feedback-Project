// Shared reactive state + localStorage persistence + toasts (module-level singleton).
import { reactive, ref, computed } from 'vue'
import { THEORY_COURSES, LAB_COURSES } from '../data/studentData.js'

const STORAGE_KEY = 'eduplus_student_evaluations'

const defaults = () => ({
  evaluations: {},
  syllabusAnswers: {},
  syllabusSuggestions: {},
  syllabusSubmitted: false,
  infraAnswers: {},
  infraSuggestions: {},
  infraSubmitted: false
})

function load() {
  const base = defaults()
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')
    if (!saved) return base
    for (const key of Object.keys(base)) base[key] = saved[key] || base[key]
  } catch (e) {
    console.error('Failed to parse student saved evaluations:', e)
    return defaults()
  }
  return base
}

const state = reactive(load())
const toasts = ref([])
let toastId = 0

const totalCount = THEORY_COURSES.length + LAB_COURSES.length + 2
const evaluatedCount = computed(() =>
  Object.values(state.evaluations).filter(e => e && e.completed).length +
  (state.syllabusSubmitted ? 1 : 0) +
  (state.infraSubmitted ? 1 : 0)
)

function showToast(message) {
  const id = ++toastId
  toasts.value.push({ id, message })
  setTimeout(() => { toasts.value = toasts.value.filter(t => t.id !== id) }, 3000)
}

function saveState(withToast = true) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...state, timestamp: new Date().toISOString() }))
  if (withToast) showToast('Student feedback state saved successfully!')
}

export function useFeedbackStore() {
  return { state, toasts, evaluatedCount, totalCount, showToast, saveState }
}
