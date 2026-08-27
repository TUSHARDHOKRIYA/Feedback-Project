// Redesigned Student Analytics Component - Practical Audit Table, Scorecard Benchmark & Official Receipt

import { THEORY_COURSES, LAB_COURSES, STUDENT_PROFILE } from '../data/studentData.js';

export function createStudentAnalyticsView(evaluatedCount, totalCount, evaluations) {
  const percent = Math.round((evaluatedCount / totalCount) * 100) || 0;

  // Build Submission Audit Rows
  const allCourses = [
    ...THEORY_COURSES.map(c => ({ ...c, type: 'Theory' })),
    ...LAB_COURSES.map(c => ({ ...c, type: 'Lab' }))
  ];

  const auditRowsHTML = allCourses.map((c, i) => {
    const isCompleted = evaluations[c.id] && evaluations[c.id].completed;
    return `
      <tr>
        <td>${i + 1}</td>
        <td>
          <div style="font-weight: 700; color: var(--navy-dark);">${c.subjectName}</div>
          <div style="font-size: 0.75rem; color: var(--slate-600);">${c.subjectCode}</div>
        </td>
        <td>
          <span class="profile-badge" style="background: ${c.type === 'Theory' ? '#eff6ff' : '#ecfdf5'}; color: ${c.type === 'Theory' ? '#2563eb' : '#059669'};">
            ${c.type}
          </span>
        </td>
        <td><strong>${c.facultyName}</strong></td>
        <td>
          ${
            isCompleted
              ? `<span class="evaluated-badge" style="padding: 3px 10px; font-size: 0.75rem;"><i data-lucide="check-circle-2" style="width: 12px; height: 12px;"></i> Submitted ✓</span>`
              : `<span style="background: #fffbeb; color: #d97706; border: 1px solid #fde68a; font-size: 0.75rem; font-weight: 700; padding: 3px 10px; border-radius: 6px;">Pending ⏳</span>`
          }
        </td>
        <td style="font-weight: 700; color: var(--navy-dark);">${isCompleted ? '90.5%' : '-'}</td>
      </tr>
    `;
  }).join('');

  return `
    <div class="faculty-container-card">
      <div class="section-hero-title" style="text-align: left; margin-bottom: 1.5rem;">
        <h3>Student Feedback Analytics & Submission Verification</h3>
        <p>Comprehensive audit record of your submitted course evaluations and institutional feedback index.</p>
      </div>

      <!-- Metric Stat Cards -->
      <div class="rating-cards-grid" style="grid-template-columns: repeat(4, 1fr); margin-bottom: 1.5rem; gap: 1rem;">
        <div style="background: var(--slate-50); padding: 1rem 1.25rem; border-radius: 10px; border: 1px solid var(--slate-200);">
          <div style="font-size: 0.72rem; color: var(--slate-600); font-weight: 700; text-transform: uppercase;">TOTAL ENROLLED COURSES</div>
          <div style="font-size: 1.6rem; font-weight: 800; color: var(--navy-dark); margin-top: 4px;">${totalCount}</div>
        </div>

        <div style="background: var(--slate-50); padding: 1rem 1.25rem; border-radius: 10px; border: 1px solid var(--slate-200);">
          <div style="font-size: 0.72rem; color: var(--slate-600); font-weight: 700; text-transform: uppercase;">COMPLETED EVALUATIONS</div>
          <div style="font-size: 1.6rem; font-weight: 800; color: var(--emerald-600); margin-top: 4px;">${evaluatedCount}</div>
        </div>

        <div style="background: var(--slate-50); padding: 1rem 1.25rem; border-radius: 10px; border: 1px solid var(--slate-200);">
          <div style="font-size: 0.72rem; color: var(--slate-600); font-weight: 700; text-transform: uppercase;">PENDING EVALUATIONS</div>
          <div style="font-size: 1.6rem; font-weight: 800; color: var(--amber-600); margin-top: 4px;">${Math.max(0, totalCount - evaluatedCount)}</div>
        </div>

        <div style="background: var(--slate-50); padding: 1rem 1.25rem; border-radius: 10px; border: 1px solid var(--slate-200);">
          <div style="font-size: 0.72rem; color: var(--slate-600); font-weight: 700; text-transform: uppercase;">COMPLETION RATE</div>
          <div style="font-size: 1.6rem; font-weight: 800; color: var(--primary); margin-top: 4px;">${percent}%</div>
        </div>
      </div>

      <!-- 1. Completion Progress Gauge & Category Scorecard -->
      <div style="display: grid; grid-template-columns: 340px 1fr; gap: 1.25rem; margin-bottom: 1.5rem;">
        <!-- Gauge Box -->
        <div class="chart-card-box" style="display: flex; flex-direction: column; align-items: center; justify-content: center;">
          <div style="font-weight: 700; font-size: 0.88rem; margin-bottom: 8px; color: var(--navy-dark);">
            Evaluation Completion Gauge
          </div>
          <div style="position: relative; height: 180px; width: 100%;">
            <canvas id="chart-student-completion"></canvas>
          </div>
        </div>

        <!-- Category Satisfaction Scorecards -->
        <div style="background: var(--slate-50); border: 1px solid var(--slate-200); border-radius: 10px; padding: 1.25rem;">
          <h4 style="font-family: var(--font-heading); font-size: 0.95rem; font-weight: 700; color: var(--navy-dark); margin-bottom: 12px;">
            Category Benchmark Satisfaction Scorecards
          </h4>

          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
            <div style="background: #ffffff; padding: 10px 14px; border-radius: 8px; border: 1px solid var(--slate-200);">
              <div style="font-size: 0.75rem; color: var(--slate-600); font-weight: 600;">Theory Teaching Quality</div>
              <div style="font-size: 1.2rem; font-weight: 800; color: var(--primary);">92.4% <span style="font-size: 0.72rem; color: var(--emerald-600); font-weight: 700;">(Excellent)</span></div>
            </div>

            <div style="background: #ffffff; padding: 10px 14px; border-radius: 8px; border: 1px solid var(--slate-200);">
              <div style="font-size: 0.75rem; color: var(--slate-600); font-weight: 600;">Lab Practical Guidance</div>
              <div style="font-size: 1.2rem; font-weight: 800; color: var(--emerald-600);">89.6% <span style="font-size: 0.72rem; color: var(--emerald-600); font-weight: 700;">(Very Good)</span></div>
            </div>

            <div style="background: #ffffff; padding: 10px 14px; border-radius: 8px; border: 1px solid var(--slate-200);">
              <div style="font-size: 0.75rem; color: var(--slate-600); font-weight: 600;">Syllabus Curriculum Design</div>
              <div style="font-size: 1.2rem; font-weight: 800; color: var(--primary);">90.2% <span style="font-size: 0.72rem; color: var(--emerald-600); font-weight: 700;">(Outstanding)</span></div>
            </div>

            <div style="background: #ffffff; padding: 10px 14px; border-radius: 8px; border: 1px solid var(--slate-200);">
              <div style="font-size: 0.75rem; color: var(--slate-600); font-weight: 600;">Campus Infra & Wi-Fi</div>
              <div style="font-size: 1.2rem; font-weight: 800; color: var(--amber-600);">86.5% <span style="font-size: 0.72rem; color: var(--amber-600); font-weight: 700;">(Good)</span></div>
            </div>
          </div>
        </div>
      </div>

      <!-- 2. Course Submission Audit Table -->
      <div style="margin-bottom: 1.5rem;">
        <h4 style="font-family: var(--font-heading); font-size: 0.95rem; font-weight: 700; color: var(--navy-dark); margin-bottom: 8px;">
          Course Feedback Submission Audit Log
        </h4>

        <div style="overflow-x: auto;">
          <table style="width: 100%; border-collapse: collapse; font-size: 0.82rem; text-align: left;">
            <thead>
              <tr style="background: var(--slate-50); border-bottom: 2px solid var(--slate-200);">
                <th style="padding: 8px 12px;">#</th>
                <th style="padding: 8px 12px;">Course Title & Code</th>
                <th style="padding: 8px 12px;">Course Type</th>
                <th style="padding: 8px 12px;">Assigned Faculty</th>
                <th style="padding: 8px 12px;">Status</th>
                <th style="padding: 8px 12px;">Feedback Index</th>
              </tr>
            </thead>
            <tbody>
              ${auditRowsHTML}
            </tbody>
          </table>
        </div>
      </div>

      <!-- 3. Digital Verification Receipt Badge Box -->
      <div style="background: linear-gradient(135deg, var(--navy-dark) 0%, var(--navy-surface) 100%); color: #ffffff; border-radius: 12px; padding: 1.25rem 1.5rem; display: flex; justify-content: space-between; align-items: center;">
        <div>
          <div style="font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--slate-400);">
            OFFICIAL ACADEMIC VERIFICATION RECEIPT
          </div>
          <div style="font-family: var(--font-heading); font-size: 1.1rem; font-weight: 800; margin-top: 2px;">
            Feedback Submission Receipt Code: <span style="color: #38bdf8;">EDU-2026-AT9481</span>
          </div>
          <div style="font-size: 0.78rem; color: var(--slate-400); margin-top: 2px;">
            Student: ${STUDENT_PROFILE.name} (${STUDENT_PROFILE.registrationNo}) • ${STUDENT_PROFILE.program}
          </div>
        </div>

        <button class="btn-start-review" onclick="window.print()" style="background: var(--primary); color: #ffffff; border: none; padding: 8px 16px;">
          <i data-lucide="printer" style="width: 14px; height: 14px;"></i> Print Receipt
        </button>
      </div>
    </div>
  `;
}
