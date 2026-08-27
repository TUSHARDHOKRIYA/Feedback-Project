// Progress Header Component rendering compact navigation tabs and progress bar (NO emojis)

export function createProgressHeader(activeTab, evaluatedCount, totalCount) {
  const percent = Math.round((evaluatedCount / totalCount) * 100) || 0;

  return `
    <div style="margin-bottom: 0.85rem;">
      <div style="font-size: 0.8rem; color: var(--slate-600); margin-bottom: 0.85rem; display: flex; align-items: center; gap: 6px;">
        <i data-lucide="home" style="width: 14px; height: 14px;"></i> Home &nbsp;/&nbsp; <strong>Process Student Feedback</strong>
      </div>

      <!-- Compact Navigation Tabs (Matching Teacher Portal Tab Style) -->
      <div class="portal-tabs-nav">
        <button class="main-tab-btn ${activeTab === 'faculty' ? 'active' : ''}" data-tab="faculty">
          <i data-lucide="user-check" style="width: 15px; height: 15px;"></i> Faculty Feedback
        </button>
        <button class="main-tab-btn ${activeTab === 'syllabus' ? 'active' : ''}" data-tab="syllabus">
          <i data-lucide="book-open" style="width: 15px; height: 15px;"></i> Syllabus Feedback
        </button>
        <button class="main-tab-btn ${activeTab === 'infra' ? 'active' : ''}" data-tab="infra">
          <i data-lucide="building" style="width: 15px; height: 15px;"></i> Infrastructure Feedback
        </button>
        <button class="main-tab-btn ${activeTab === 'analytics' ? 'active' : ''}" data-tab="analytics">
          <i data-lucide="bar-chart-2" style="width: 15px; height: 15px;"></i> My Feedback Analytics
        </button>
      </div>

      <!-- Progress Tracker Card (Sleek Compact Strip) -->
      <div class="progress-card">
        <div class="progress-title">
          <i data-lucide="edit-3" style="width: 16px; height: 16px; color: var(--primary);"></i>
          ${
            activeTab === 'faculty' ? 'Faculty Feedback' :
            activeTab === 'syllabus' ? 'Syllabus Feedback' :
            activeTab === 'infra' ? 'Infrastructure Feedback' : 'Feedback Analytics'
          }
        </div>

        <div class="progress-meter">
          <span>${evaluatedCount} / ${totalCount} Evaluated</span>
          <div class="progress-bar-bg">
            <div class="progress-bar-fill" style="width: ${percent}%;"></div>
          </div>
        </div>
      </div>
    </div>
  `;
}
