// Helper module for rendering lightweight completion gauge chart for Student Analytics

import {
  Chart,
  DoughnutController,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js';

Chart.register(
  DoughnutController,
  ArcElement,
  Tooltip,
  Legend
);

let doughnutChartInstance = null;

export function renderStudentAnalytics(evaluatedCount, totalCount) {
  const ctxDoughnut = document.getElementById('chart-student-completion');
  if (ctxDoughnut) {
    if (doughnutChartInstance) {
      doughnutChartInstance.destroy();
    }
    
    doughnutChartInstance = new Chart(ctxDoughnut, {
      type: 'doughnut',
      data: {
        labels: [`Evaluated Courses (${evaluatedCount})`, `Pending Courses (${Math.max(0, totalCount - evaluatedCount)})`],
        datasets: [{
          data: [evaluatedCount, Math.max(0, totalCount - evaluatedCount)],
          backgroundColor: ['#2563eb', '#e2e8f0'],
          borderWidth: 2,
          borderColor: '#ffffff'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: { font: { family: 'Inter', size: 12, weight: '600' } }
          }
        },
        cutout: '72%'
      }
    });
  }
}
