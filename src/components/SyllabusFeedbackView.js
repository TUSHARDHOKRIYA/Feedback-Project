// Syllabus Feedback Component with compact cards (NO emojis)

import { SYLLABUS_QUESTIONS, RATING_OPTIONS } from '../data/questionBanks.js';

export function createSyllabusFeedbackView(syllabusAnswers, isSubmitted, syllabusSuggestions = {}) {
  if (isSubmitted) {
    return `
      <div class="faculty-container-card" style="text-align: center; padding: 3rem 1.5rem;">
        <div style="width: 56px; height: 56px; background: var(--emerald-50); color: var(--emerald-600); border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-size: 1.8rem; margin-bottom: 1rem; border: 1px solid #a7f3d0;">
          ✓
        </div>
        <h3 style="font-family: var(--font-heading); font-size: 1.25rem; font-weight: 700; margin-bottom: 6px;">Syllabus Feedback Submitted!</h3>
        <p style="color: var(--slate-600); font-size: 0.85rem; margin-bottom: 1.5rem;">
          Thank you for helping us refine the curriculum for academic excellence.
        </p>
        <button class="btn-start-review" id="btn-edit-syllabus" style="display: inline-flex; align-self: center;">
          Edit Responses
        </button>
      </div>
    `;
  }

  const questionsHTML = SYLLABUS_QUESTIONS.map(q => {
    const selectedVal = syllabusAnswers[q.id];
    const hasSuggestion = Boolean(syllabusSuggestions[q.id]?.trim());

    const optsHTML = RATING_OPTIONS.map(opt => `
      <button class="option-card-btn ${selectedVal === opt.value ? 'selected' : ''}" data-syl-q="${q.id}" data-value="${opt.value}" style="min-height: 70px; padding: 8px;">
        <div class="option-card-title" style="font-size: 0.82rem; margin-bottom: 2px;">${opt.label}</div>
      </button>
    `).join('');

    return `
      <div style="background: var(--slate-50); border: 1px solid var(--slate-200); border-radius: var(--radius-md); padding: 1rem 1.25rem; margin-bottom: 1rem;">
        <div style="font-size: 0.72rem; font-weight: 700; color: var(--primary); margin-bottom: 2px;">QUESTION 0${q.id}</div>
        <h4 style="font-family: var(--font-heading); font-size: 0.95rem; font-weight: 700; color: var(--navy-dark); margin-bottom: 10px;">${q.statement}</h4>
        <div class="rating-cards-grid" style="margin: 0; gap: 8px;">
          ${optsHTML}
        </div>
        <button class="suggestion-trigger ${hasSuggestion ? 'has-suggestion' : ''}" data-suggestion-scope="syllabus" data-suggestion-id="${q.id}" type="button">
          <i data-lucide="message-square-plus" style="width: 15px; height: 15px;"></i>
          ${hasSuggestion ? 'Edit suggestion' : 'Add a suggestion'}
        </button>
      </div>
    `;
  }).join('');

  return `
    <div class="faculty-container-card">
      <div class="section-hero-title" style="text-align: left; margin-bottom: 1.25rem;">
        <h3>Syllabus & Course Curriculum Feedback</h3>
        <p>Please rate how well the theory & lab curriculum is designed for your academic goals.</p>
      </div>

      ${questionsHTML}

      <div style="margin-top: 1.25rem; text-align: right;">
        <button class="btn-nav-continue" id="btn-submit-syllabus" style="display: inline-flex;">
          Submit Syllabus Feedback &rarr;
        </button>
      </div>
    </div>
  `;
}
