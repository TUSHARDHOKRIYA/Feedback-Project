// Questionnaire View Component matching Screenshot 2 with compact cards (NO emojis)

import { RATING_OPTIONS } from '../data/questionBanks.js';

export function createQuestionnaireView(course, questions, currentStepIndex, currentAnswers, currentSuggestions = {}) {
  const q = questions[currentStepIndex];
  const totalQuestions = questions.length;
  const currentAnswerVal = currentAnswers[q.id];
  const hasSuggestion = Boolean(currentSuggestions[q.id]?.trim());

  const optionsHTML = RATING_OPTIONS.map(opt => {
    const isSelected = currentAnswerVal === opt.value;
    return `
      <button class="option-card-btn ${isSelected ? 'selected' : ''}" data-value="${opt.value}">
        <div class="option-card-title">${opt.label}</div>
        <div class="option-card-desc">${opt.description}</div>
      </button>
    `;
  }).join('');

  return `
    <div class="faculty-container-card">
      <div class="questionnaire-container">
        <!-- Top Bar -->
        <div class="q-top-bar">
          <div class="q-faculty-pill">
            <i data-lucide="book-open" style="width: 14px; height: 14px;"></i>
            ${course.subjectName} • ${course.facultyName}
          </div>
          <button class="btn-close-q" id="btn-cancel-q">&times; Faculty List</button>
        </div>

        <!-- Question Body -->
        <div style="margin: 1rem 0;">
          <div class="q-step-counter">QUESTION ${String(currentStepIndex + 1).padStart(2, '0')} / ${String(totalQuestions).padStart(2, '0')}</div>
          <h2 class="q-statement-text">${q.statement}</h2>
        </div>

        <!-- 5 Clean Rating Options (NO Emojis) -->
        <div class="rating-cards-grid">
          ${optionsHTML}
        </div>

        <button class="suggestion-trigger ${hasSuggestion ? 'has-suggestion' : ''}" data-suggestion-scope="faculty" data-suggestion-id="${q.id}" type="button">
          <i data-lucide="message-square-plus" style="width: 15px; height: 15px;"></i>
          ${hasSuggestion ? 'Edit suggestion' : 'Add a suggestion'}
        </button>

        <!-- Bottom Navigation Bar -->
        <div class="q-bottom-nav">
          <button class="btn-nav-back" id="btn-q-back" ${currentStepIndex === 0 ? 'disabled style="opacity:0.3; cursor:not-allowed;"' : ''}>
            &larr; Back
          </button>

          <span class="saved-indicator">
            <i data-lucide="check" style="width: 13px; height: 13px;"></i> Response saved
          </span>

          <button class="btn-nav-continue" id="btn-q-continue">
            ${currentStepIndex === totalQuestions - 1 ? 'Submit Feedback ✓' : 'Continue &rarr;'}
          </button>
        </div>
      </div>
    </div>
  `;
}
