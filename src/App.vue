<script setup>
import { ref, watch } from 'vue'
import AppHeader from './components/AppHeader.vue'
import ProgressHeader from './components/ProgressHeader.vue'
import FacultyList from './components/FacultyList.vue'
import QuestionnaireView from './components/QuestionnaireView.vue'
import SectionFeedbackView from './components/SectionFeedbackView.vue'
import StudentAnalyticsView from './components/StudentAnalyticsView.vue'
import ToastContainer from './components/ToastContainer.vue'

const activeTab = ref('faculty')      // 'faculty' | 'syllabus' | 'infra' | 'analytics'
const activeSubTab = ref('theory')    // 'theory' | 'lab'
const activeCourse = ref(null)        // course currently being reviewed

// Switching tabs or sub-tabs closes any open questionnaire
watch([activeTab, activeSubTab], () => { activeCourse.value = null })
</script>

<template>
  <AppHeader />

  <main class="main-content-wrapper">
    <ProgressHeader v-model="activeTab" />
    <div id="main-tab-body">
      <QuestionnaireView
        v-if="activeCourse"
        :key="activeCourse.id"
        :course="activeCourse"
        @close="activeCourse = null"
      />
      <FacultyList v-else-if="activeTab === 'faculty'" v-model:sub-tab="activeSubTab" @start="activeCourse = $event" />
      <SectionFeedbackView v-else-if="activeTab === 'syllabus'" section="syllabus" />
      <SectionFeedbackView v-else-if="activeTab === 'infra'" section="infra" />
      <StudentAnalyticsView v-else />
    </div>
  </main>

  <ToastContainer />
</template>
