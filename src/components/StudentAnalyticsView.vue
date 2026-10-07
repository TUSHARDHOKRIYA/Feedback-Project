<script setup>
import { computed } from 'vue'
import AppIcon from './AppIcon.vue'
import CompletionDoughnut from './CompletionDoughnut.vue'
import { THEORY_COURSES, LAB_COURSES, STUDENT_PROFILE } from '../data/studentData.js'
import { useFeedbackStore } from '../composables/useFeedbackStore.js'

const { state, evaluatedCount, totalCount } = useFeedbackStore()

const pending = computed(() => Math.max(0, totalCount - evaluatedCount.value))
const percent = computed(() => Math.round((evaluatedCount.value / totalCount) * 100) || 0)

const stats = computed(() => [
  { label: 'TOTAL ENROLLED COURSES', value: totalCount, color: 'var(--navy-dark)' },
  { label: 'COMPLETED EVALUATIONS', value: evaluatedCount.value, color: 'var(--emerald-600)' },
  { label: 'PENDING EVALUATIONS', value: pending.value, color: 'var(--amber-600)' },
  { label: 'COMPLETION RATE', value: `${percent.value}%`, color: 'var(--primary)' }
])

// Static benchmark figures (same placeholder values as the original app)
const scorecards = [
  { label: 'Theory Teaching Quality', value: '92.4%', valueColor: 'var(--primary)', tag: '(Excellent)', tagColor: 'var(--emerald-600)' },
  { label: 'Lab Practical Guidance', value: '89.6%', valueColor: 'var(--emerald-600)', tag: '(Very Good)', tagColor: 'var(--emerald-600)' },
  { label: 'Syllabus Curriculum Design', value: '90.2%', valueColor: 'var(--primary)', tag: '(Outstanding)', tagColor: 'var(--emerald-600)' },
  { label: 'Campus Infra & Wi-Fi', value: '86.5%', valueColor: 'var(--amber-600)', tag: '(Good)', tagColor: 'var(--amber-600)' }
]

const rows = computed(() =>
  [
    ...THEORY_COURSES.map(c => ({ ...c, type: 'Theory' })),
    ...LAB_COURSES.map(c => ({ ...c, type: 'Lab' }))
  ].map(c => ({ ...c, done: Boolean(state.evaluations[c.id]?.completed) }))
)

const headers = ['#', 'Course Title & Code', 'Course Type', 'Assigned Faculty', 'Status', 'Feedback Index']
const print = () => window.print()
</script>

<template>
  <div class="faculty-container-card">
    <div class="section-hero-title" style="text-align: left; margin-bottom: 1.5rem;">
      <h3>Student Feedback Analytics &amp; Submission Verification</h3>
      <p>Comprehensive audit record of your submitted course evaluations and institutional feedback index.</p>
    </div>

    <!-- Metric Stat Cards -->
    <div class="rating-cards-grid" style="grid-template-columns: repeat(4, 1fr); margin-bottom: 1.5rem; gap: 1rem;">
      <div v-for="s in stats" :key="s.label" style="background: var(--slate-50); padding: 1rem 1.25rem; border-radius: 10px; border: 1px solid var(--slate-200);">
        <div style="font-size: 0.72rem; color: var(--slate-600); font-weight: 700; text-transform: uppercase;">{{ s.label }}</div>
        <div :style="{ fontSize: '1.6rem', fontWeight: 800, color: s.color, marginTop: '4px' }">{{ s.value }}</div>
      </div>
    </div>

    <!-- Completion Gauge & Category Scorecards -->
    <div style="display: grid; grid-template-columns: 340px 1fr; gap: 1.25rem; margin-bottom: 1.5rem;">
      <div class="chart-card-box" style="display: flex; flex-direction: column; align-items: center; justify-content: center;">
        <div style="font-weight: 700; font-size: 0.88rem; margin-bottom: 8px; color: var(--navy-dark);">Evaluation Completion Gauge</div>
        <div style="position: relative; height: 180px; width: 100%;">
          <CompletionDoughnut :evaluated="evaluatedCount" :total="totalCount" />
        </div>
      </div>

      <div style="background: var(--slate-50); border: 1px solid var(--slate-200); border-radius: 10px; padding: 1.25rem;">
        <h4 style="font-family: var(--font-heading); font-size: 0.95rem; font-weight: 700; color: var(--navy-dark); margin-bottom: 12px;">
          Category Benchmark Satisfaction Scorecards
        </h4>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
          <div v-for="c in scorecards" :key="c.label" style="background: #ffffff; padding: 10px 14px; border-radius: 8px; border: 1px solid var(--slate-200);">
            <div style="font-size: 0.75rem; color: var(--slate-600); font-weight: 600;">{{ c.label }}</div>
            <div :style="{ fontSize: '1.2rem', fontWeight: 800, color: c.valueColor }">
              {{ c.value }} <span :style="{ fontSize: '0.72rem', fontWeight: 700, color: c.tagColor }">{{ c.tag }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Course Submission Audit Table -->
    <div style="margin-bottom: 1.5rem;">
      <h4 style="font-family: var(--font-heading); font-size: 0.95rem; font-weight: 700; color: var(--navy-dark); margin-bottom: 8px;">
        Course Feedback Submission Audit Log
      </h4>
      <div style="overflow-x: auto;">
        <table style="width: 100%; border-collapse: collapse; font-size: 0.82rem; text-align: left;">
          <thead>
            <tr style="background: var(--slate-50); border-bottom: 2px solid var(--slate-200);">
              <th v-for="h in headers" :key="h" style="padding: 8px 12px;">{{ h }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(c, i) in rows" :key="c.id">
              <td>{{ i + 1 }}</td>
              <td>
                <div style="font-weight: 700; color: var(--navy-dark);">{{ c.subjectName }}</div>
                <div style="font-size: 0.75rem; color: var(--slate-600);">{{ c.subjectCode }}</div>
              </td>
              <td>
                <span
                  class="profile-badge"
                  :style="{ background: c.type === 'Theory' ? '#eff6ff' : '#ecfdf5', color: c.type === 'Theory' ? '#2563eb' : '#059669' }"
                >{{ c.type }}</span>
              </td>
              <td><strong>{{ c.facultyName }}</strong></td>
              <td>
                <span v-if="c.done" class="evaluated-badge" style="padding: 3px 10px; font-size: 0.75rem;">
                  <AppIcon name="circle-check" :size="12" /> Submitted ✓
                </span>
                <span v-else style="background: #fffbeb; color: #d97706; border: 1px solid #fde68a; font-size: 0.75rem; font-weight: 700; padding: 3px 10px; border-radius: 6px;">Pending ⏳</span>
              </td>
              <td style="font-weight: 700; color: var(--navy-dark);">{{ c.done ? '90.5%' : '-' }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Digital Verification Receipt -->
    <div style="background: var(--primary-light); border: 1px solid #bfdbfe; color: var(--navy-dark); border-radius: 12px; padding: 1.25rem 1.5rem; display: flex; justify-content: space-between; align-items: center;">
      <div>
        <div style="font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--slate-600);">
          OFFICIAL ACADEMIC VERIFICATION RECEIPT
        </div>
        <div style="font-family: var(--font-heading); font-size: 1.1rem; font-weight: 800; margin-top: 2px;">
          Feedback Submission Receipt Code: <span style="color: var(--primary);">EDU-2026-AT9481</span>
        </div>
        <div style="font-size: 0.78rem; color: var(--slate-600); margin-top: 2px;">
          Student: {{ STUDENT_PROFILE.name }} ({{ STUDENT_PROFILE.registrationNo }}) • {{ STUDENT_PROFILE.program }}
        </div>
      </div>

      <button class="btn-start-review" style="background: var(--primary); color: #ffffff; border: none; padding: 8px 16px;" @click="print">
        <AppIcon name="printer" :size="14" /> Print Receipt
      </button>
    </div>
  </div>
</template>
