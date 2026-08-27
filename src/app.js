// Main Application Orchestrator for EduPlus Student Feedback Portal

import { createIcons, UserCheck, BookOpen, Building, BarChart2, Edit3, Home, Check, CheckCircle2, Laptop, Cpu, Binary, Database, Code, PenTool, Settings, LineChart, Terminal, Bell, HelpCircle, Save, MessageSquarePlus, X } from 'lucide';

import { STUDENT_PROFILE, THEORY_COURSES, LAB_COURSES } from './data/studentData.js';
import { THEORY_QUESTIONS, LAB_QUESTIONS } from './data/questionBanks.js';

import { createHeader } from './components/Header.js';
import { createProgressHeader } from './components/ProgressHeader.js';
import { createFacultyList } from './components/FacultyList.js';
import { createQuestionnaireView } from './components/QuestionnaireView.js';
import { createSyllabusFeedbackView } from './components/SyllabusFeedbackView.js';
import { createInfraFeedbackView } from './components/InfraFeedbackView.js';
import { createStudentAnalyticsView } from './components/StudentAnalyticsView.js';
import { renderStudentAnalytics } from './components/ChartsManager.js';

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

class StudentPortalApp {
  constructor() {
    this.profile = STUDENT_PROFILE;
    this.theoryCourses = THEORY_COURSES;
    this.labCourses = LAB_COURSES;

    this.activeMainTab = 'faculty'; // 'faculty' | 'syllabus' | 'infra' | 'analytics'
    this.activeSubTab = 'theory';  // 'theory' | 'lab'

    this.activeQuestionnaire = null; // { course, questions, stepIndex, answers }
    this.activeSuggestion = null;

    this.loadState();
    this.init();
  }

  loadState() {
    const saved = localStorage.getItem('eduplus_student_evaluations');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        this.evaluations = parsed.evaluations || {};
        this.syllabusAnswers = parsed.syllabusAnswers || {};
        this.syllabusSuggestions = parsed.syllabusSuggestions || {};
        this.syllabusSubmitted = parsed.syllabusSubmitted || false;
        this.infraAnswers = parsed.infraAnswers || {};
        this.infraSuggestions = parsed.infraSuggestions || {};
        this.infraSubmitted = parsed.infraSubmitted || false;
      } catch (e) {
        console.error('Failed to parse student saved evaluations:', e);
        this.resetDefaults();
      }
    } else {
      this.resetDefaults();
    }
  }

  resetDefaults() {
    this.evaluations = {};
    this.syllabusAnswers = {};
    this.syllabusSuggestions = {};
    this.syllabusSubmitted = false;
    this.infraAnswers = {};
    this.infraSuggestions = {};
    this.infraSubmitted = false;
  }

  saveState(showToast = true) {
    const dataToSave = {
      evaluations: this.evaluations,
      syllabusAnswers: this.syllabusAnswers,
      syllabusSuggestions: this.syllabusSuggestions,
      syllabusSubmitted: this.syllabusSubmitted,
      infraAnswers: this.infraAnswers,
      infraSuggestions: this.infraSuggestions,
      infraSubmitted: this.infraSubmitted,
      timestamp: new Date().toISOString()
    };

    localStorage.setItem('eduplus_student_evaluations', JSON.stringify(dataToSave));

    if (showToast) {
      this.showToast('Student feedback state saved successfully!');
    }
  }

  showToast(message) {
    const toastContainer = document.getElementById('toast-container') || this.createToastContainer();
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i data-lucide="check" style="color: #34d399;"></i> ${message}`;
    toastContainer.appendChild(toast);

    createIcons({
      icons: { UserCheck, BookOpen, Building, BarChart2, Edit3, Home, Check, CheckCircle2, Laptop, Cpu, Binary, Database, Code, PenTool, Settings, LineChart, Terminal, Bell, HelpCircle, Save }
    });

    setTimeout(() => {
      toast.remove();
    }, 3000);
  }

  createToastContainer() {
    const container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
    return container;
  }

  getEvaluatedCount() {
    let count = Object.values(this.evaluations).filter(e => e && e.completed).length;
    if (this.syllabusSubmitted) count++;
    if (this.infraSubmitted) count++;
    return count;
  }

  getTotalCount() {
    return this.theoryCourses.length + this.labCourses.length + 2;
  }

  render() {
    const appEl = document.getElementById('app');
    const evaluatedCount = this.getEvaluatedCount();
    const totalCount = this.getTotalCount();

    let mainBodyHTML = '';

    if (this.activeQuestionnaire) {
      // Step-by-Step Question Interface
      mainBodyHTML = createQuestionnaireView(
        this.activeQuestionnaire.course,
        this.activeQuestionnaire.questions,
        this.activeQuestionnaire.stepIndex,
        this.activeQuestionnaire.answers,
        this.activeQuestionnaire.suggestions
      );
    } else if (this.activeMainTab === 'faculty') {
      mainBodyHTML = createFacultyList(this.activeSubTab, this.theoryCourses, this.labCourses, this.evaluations);
    } else if (this.activeMainTab === 'syllabus') {
      mainBodyHTML = createSyllabusFeedbackView(this.syllabusAnswers, this.syllabusSubmitted, this.syllabusSuggestions);
    } else if (this.activeMainTab === 'infra') {
      mainBodyHTML = createInfraFeedbackView(this.infraAnswers, this.infraSubmitted, this.infraSuggestions);
    } else if (this.activeMainTab === 'analytics') {
      mainBodyHTML = createStudentAnalyticsView(evaluatedCount, totalCount, this.evaluations);
    }

    appEl.innerHTML = `
      ${createHeader(this.profile, this.activeMainTab)}

      <main class="main-content-wrapper">
        ${createProgressHeader(this.activeMainTab, evaluatedCount, totalCount)}
        <div id="main-tab-body">
          ${mainBodyHTML}
        </div>
      </main>
      ${this.createSuggestionModal()}
    `;

    // Render Lucide Icons
    createIcons({
      icons: { UserCheck, BookOpen, Building, BarChart2, Edit3, Home, Check, CheckCircle2, Laptop, Cpu, Binary, Database, Code, PenTool, Settings, LineChart, Terminal, Bell, HelpCircle, Save, MessageSquarePlus, X }
    });

    // Render Analytics Charts if on analytics tab
    if (this.activeMainTab === 'analytics') {
      setTimeout(() => {
        renderStudentAnalytics(evaluatedCount, totalCount);
      }, 50);
    }

    this.attachEvents();
  }

  attachEvents() {
    document.querySelectorAll('[data-suggestion-scope]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        this.activeSuggestion = {
          scope: e.currentTarget.dataset.suggestionScope,
          id: e.currentTarget.dataset.suggestionId
        };
        this.render();
        document.getElementById('suggestion-text')?.focus();
      });
    });

    const suggestionForm = document.getElementById('suggestion-form');
    if (suggestionForm) {
      suggestionForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = document.getElementById('suggestion-text').value.trim();
        const { scope, id } = this.activeSuggestion;

        if (scope === 'faculty') {
          this.activeQuestionnaire.suggestions[id] = text;
          const courseId = this.activeQuestionnaire.course.id;
          this.evaluations[courseId] = {
            ...(this.evaluations[courseId] || {}),
            answers: { ...this.activeQuestionnaire.answers },
            suggestions: { ...this.activeQuestionnaire.suggestions }
          };
        } else if (scope === 'syllabus') {
          this.syllabusSuggestions[id] = text;
        } else {
          this.infraSuggestions[id] = text;
        }

        this.activeSuggestion = null;
        this.saveState(false);
        this.render();
      });
    }

    document.querySelectorAll('[data-close-suggestion]').forEach(btn => {
      btn.addEventListener('click', () => {
        this.activeSuggestion = null;
        this.render();
      });
    });

    const suggestionBackdrop = document.getElementById('suggestion-backdrop');
    if (suggestionBackdrop) {
      suggestionBackdrop.addEventListener('click', (e) => {
        if (e.target === suggestionBackdrop) {
          this.activeSuggestion = null;
          this.render();
        }
      });
    }

    // Navigation Tabs
    document.querySelectorAll('.main-tab-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const tab = e.currentTarget.dataset.tab;
        this.activeMainTab = tab;
        this.activeQuestionnaire = null;
        this.render();
      });
    });

    // Subtabs (Theory vs Lab)
    document.querySelectorAll('.subtab-pill').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const subtab = e.currentTarget.dataset.subtab;
        this.activeSubTab = subtab;
        this.activeQuestionnaire = null;
        this.render();
      });
    });

    // Start Review Buttons
    document.querySelectorAll('.btn-start-review').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const courseId = e.currentTarget.dataset.courseId;
        if (!courseId) return;

        const allCourses = [...this.theoryCourses, ...this.labCourses];
        const course = allCourses.find(c => c.id === courseId);
        if (course) {
          const questions = course.loadType === 'Theory' ? THEORY_QUESTIONS : LAB_QUESTIONS;
          this.activeQuestionnaire = {
            course,
            questions,
            stepIndex: 0,
            answers: this.evaluations[courseId] ? { ...this.evaluations[courseId].answers } : {},
            suggestions: this.evaluations[courseId]?.suggestions ? { ...this.evaluations[courseId].suggestions } : {}
          };
          this.render();
        }
      });
    });

    // Questionnaire Interactions
    if (this.activeQuestionnaire) {
      // Option Selection Cards
      document.querySelectorAll('.option-card-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const val = parseInt(e.currentTarget.dataset.value, 10);
          const qId = this.activeQuestionnaire.questions[this.activeQuestionnaire.stepIndex].id;
          this.activeQuestionnaire.answers[qId] = val;
          this.render();
        });
      });

      // Cancel / Close Questionnaire
      const btnCancelQ = document.getElementById('btn-cancel-q');
      if (btnCancelQ) {
        btnCancelQ.addEventListener('click', () => {
          this.activeQuestionnaire = null;
          this.render();
        });
      }

      // Back Button
      const btnBackQ = document.getElementById('btn-q-back');
      if (btnBackQ) {
        btnBackQ.addEventListener('click', () => {
          if (this.activeQuestionnaire.stepIndex > 0) {
            this.activeQuestionnaire.stepIndex--;
            this.render();
          }
        });
      }

      // Continue / Submit Button
      const btnContinueQ = document.getElementById('btn-q-continue');
      if (btnContinueQ) {
        btnContinueQ.addEventListener('click', () => {
          const qId = this.activeQuestionnaire.questions[this.activeQuestionnaire.stepIndex].id;
          if (this.activeQuestionnaire.answers[qId] === undefined) {
            this.showToast('Please select a rating option before continuing!');
            return;
          }

          if (this.activeQuestionnaire.stepIndex < this.activeQuestionnaire.questions.length - 1) {
            this.activeQuestionnaire.stepIndex++;
            this.render();
          } else {
            // Completed course evaluation!
            const courseId = this.activeQuestionnaire.course.id;
            this.evaluations[courseId] = {
              completed: true,
              answers: { ...this.activeQuestionnaire.answers },
              suggestions: { ...this.activeQuestionnaire.suggestions }
            };
            this.activeQuestionnaire = null;
            this.saveState(false);
            this.showToast('Faculty feedback submitted successfully!');
            this.render();
          }
        });
      }
    }

    // Syllabus Feedback interactions
    document.querySelectorAll('[data-syl-q]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const qId = e.currentTarget.dataset.sylQ;
        const val = parseInt(e.currentTarget.dataset.value, 10);
        this.syllabusAnswers[qId] = val;
        this.render();
      });
    });

    const btnSubmitSyl = document.getElementById('btn-submit-syllabus');
    if (btnSubmitSyl) {
      btnSubmitSyl.addEventListener('click', () => {
        this.syllabusSubmitted = true;
        this.saveState(false);
        this.showToast('Syllabus feedback submitted successfully!');
        this.render();
      });
    }

    const btnEditSyl = document.getElementById('btn-edit-syllabus');
    if (btnEditSyl) {
      btnEditSyl.addEventListener('click', () => {
        this.syllabusSubmitted = false;
        this.render();
      });
    }

    // Infrastructure Feedback interactions
    document.querySelectorAll('[data-infra-q]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const qId = e.currentTarget.dataset.infraQ;
        const val = parseInt(e.currentTarget.dataset.value, 10);
        this.infraAnswers[qId] = val;
        this.render();
      });
    });

    const btnSubmitInfra = document.getElementById('btn-submit-infra');
    if (btnSubmitInfra) {
      btnSubmitInfra.addEventListener('click', () => {
        this.infraSubmitted = true;
        this.saveState(false);
        this.showToast('Campus Infrastructure feedback submitted successfully!');
        this.render();
      });
    }

    const btnEditInfra = document.getElementById('btn-edit-infra');
    if (btnEditInfra) {
      btnEditInfra.addEventListener('click', () => {
        this.infraSubmitted = false;
        this.render();
      });
    }

    // Explicit Save & Sync Button
    const btnSync = document.getElementById('btn-sync-student-data');
    if (btnSync) {
      btnSync.addEventListener('click', () => {
        this.saveState(true);
      });
    }
  }

  createSuggestionModal() {
    if (!this.activeSuggestion) return '';

    const { scope, id } = this.activeSuggestion;
    const suggestions = scope === 'faculty'
      ? this.activeQuestionnaire.suggestions
      : scope === 'syllabus' ? this.syllabusSuggestions : this.infraSuggestions;
    const existingSuggestion = escapeHtml(suggestions[id] || '');

    return `
      <div class="suggestion-backdrop" id="suggestion-backdrop">
        <section class="suggestion-modal" role="dialog" aria-modal="true" aria-labelledby="suggestion-title">
          <div class="suggestion-modal-header">
            <div>
              <div class="suggestion-eyebrow">Optional response</div>
              <h2 id="suggestion-title">Share your thought</h2>
            </div>
            <button class="suggestion-close" data-close-suggestion type="button" aria-label="Close suggestion box">
              <i data-lucide="x" style="width: 18px; height: 18px;"></i>
            </button>
          </div>
          <p class="suggestion-modal-copy">Add context that will help us understand your rating.</p>
          <form id="suggestion-form">
            <label class="suggestion-label" for="suggestion-text">Your suggestion</label>
            <textarea id="suggestion-text" class="suggestion-textarea" maxlength="500" placeholder="Tell us a little more...">${existingSuggestion}</textarea>
            <div class="suggestion-modal-actions">
              <button class="suggestion-cancel" data-close-suggestion type="button">Cancel</button>
              <button class="btn-nav-continue suggestion-save" type="submit">Save suggestion</button>
            </div>
          </form>
        </section>
      </div>
    `;
  }

  init() {
    this.render();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new StudentPortalApp();
});
