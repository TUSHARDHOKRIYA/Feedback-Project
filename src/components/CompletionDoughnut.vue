<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'
import { Chart, DoughnutController, ArcElement, Tooltip, Legend } from 'chart.js'

Chart.register(DoughnutController, ArcElement, Tooltip, Legend)

const props = defineProps({
  evaluated: { type: Number, required: true },
  total: { type: Number, required: true }
})

const canvas = ref(null)
let chart = null

const pending = () => Math.max(0, props.total - props.evaluated)
const labels = () => [`Evaluated Courses (${props.evaluated})`, `Pending Courses (${pending()})`]

onMounted(() => {
  chart = new Chart(canvas.value, {
    type: 'doughnut',
    data: {
      labels: labels(),
      datasets: [{
        data: [props.evaluated, pending()],
        backgroundColor: ['#2563eb', '#e2e8f0'],
        borderWidth: 2,
        borderColor: '#ffffff'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'bottom', labels: { font: { family: 'Inter', size: 12, weight: '600' } } }
      },
      cutout: '72%'
    }
  })
})

watch(() => [props.evaluated, props.total], () => {
  if (!chart) return
  chart.data.labels = labels()
  chart.data.datasets[0].data = [props.evaluated, pending()]
  chart.update()
})

onBeforeUnmount(() => chart?.destroy())
</script>

<template>
  <canvas ref="canvas"></canvas>
</template>
