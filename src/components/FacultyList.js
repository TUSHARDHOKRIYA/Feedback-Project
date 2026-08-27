// Faculty List Component with clean compact layout (NO emojis)

export function createFacultyList(activeSubTab, theoryCourses, labCourses, evaluations) {
  const currentList = activeSubTab === 'theory' ? theoryCourses : labCourses;

  const cardsHTML = currentList.map(item => {
    const isEvaluated = evaluations[item.id] && evaluations[item.id].completed;

    return `
      <div class="faculty-card">
        <div>
          <div class="faculty-card-header">
            <div class="faculty-card-icon">
              <i data-lucide="${item.icon || 'book-open'}" style="width: 18px; height: 18px;"></i>
            </div>
            <div class="faculty-card-title">
              <h4>${item.facultyName}</h4>
              <p>${item.subjectName}</p>
            </div>
          </div>

          <div class="faculty-meta-grid">
            <div class="meta-col">
              <span class="meta-label">SUBJECT CODE</span>
              <span class="meta-val">${item.subjectCode}</span>
            </div>
            <div class="meta-col">
              <span class="meta-label">LOAD TYPE</span>
              <span class="meta-val">${item.loadType}</span>
            </div>
            <div class="meta-col">
              <span class="meta-label">CATEGORY</span>
              <span class="meta-val">${item.category}</span>
            </div>
            <div class="meta-col">
              <span class="meta-label">BATCH</span>
              <span class="meta-val">${item.batch}</span>
            </div>
          </div>
        </div>

        ${
          isEvaluated
            ? `<div class="evaluated-badge"><i data-lucide="check-circle-2" style="width: 12px; height: 12px;"></i> Evaluated ✓</div>`
            : `<button class="btn-start-review" data-course-id="${item.id}">Start Review &rarr;</button>`
        }
      </div>
    `;
  }).join('');

  return `
    <div class="faculty-container-card">
      <div class="section-hero-title">
        <h3>Review Your Faculty</h3>
        <p>Select a faculty member and review the subject details before starting feedback.</p>
      </div>

      <!-- Theory vs Lab Subtabs (Clean, No Emojis) -->
      <div class="subtab-pill-bar">
        <button class="subtab-pill ${activeSubTab === 'theory' ? 'active' : ''}" data-subtab="theory">
          Theory Courses
        </button>
        <button class="subtab-pill ${activeSubTab === 'lab' ? 'active' : ''}" data-subtab="lab">
          Lab Courses
        </button>
      </div>

      <!-- Faculty Cards Grid -->
      <div class="faculty-cards-grid">
        ${cardsHTML}
      </div>
    </div>
  `;
}
