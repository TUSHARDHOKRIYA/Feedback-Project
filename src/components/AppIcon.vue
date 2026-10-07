<script setup>
import {
  UserCheck, BookOpen, Building, ChartColumn, PenLine, House, Check, CircleCheck,
  Laptop, Cpu, Binary, Database, Code, PenTool, Settings, ChartLine, Terminal,
  Bell, CircleQuestionMark, Save, MessageSquarePlus, X, Printer
} from '@lucide/vue'

// Maps kebab-case names (as used in data/studentData.js) to icon components.
const icons = {
  'user-check': UserCheck, 'book-open': BookOpen, building: Building,
  'chart-column': ChartColumn, 'pen-line': PenLine, house: House, check: Check,
  'circle-check': CircleCheck, laptop: Laptop, cpu: Cpu, binary: Binary,
  database: Database, code: Code, 'pen-tool': PenTool, settings: Settings,
  'line-chart': ChartLine, 'chart-line': ChartLine, terminal: Terminal, bell: Bell,
  'circle-question-mark': CircleQuestionMark, save: Save,
  'message-square-plus': MessageSquarePlus, x: X, printer: Printer
}

defineProps({
  name: { type: String, default: 'book-open' },
  size: { type: Number, default: 16 }
})
</script>

<template>
  <component :is="icons[name] || BookOpen" :size="size" />
</template>
