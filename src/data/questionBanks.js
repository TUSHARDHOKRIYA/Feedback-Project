// Question Banks for Student Feedback Portal - 5 Rating Options (including Neutral)

export const RATING_OPTIONS = [
  {
    value: 4,
    label: 'Strongly Agree',
    description: 'Excellent teaching and strong learning support.'
  },
  {
    value: 3,
    label: 'Agree',
    description: 'Good teaching with effective learning support.'
  },
  {
    value: 2,
    label: 'Neutral',
    description: 'Adequate teaching; some improvement may help.'
  },
  {
    value: 1,
    label: 'Disagree',
    description: 'Some areas need clearer explanation or more support.'
  },
  {
    value: 0,
    label: 'Strongly Disagree',
    description: 'Significant improvement is needed in teaching and support.'
  }
];

// Theory Questions (1 to 6) - Exactly matched to Teacher Portal
export const THEORY_QUESTIONS = [
  {
    id: 1,
    shortTitle: 'Punctuality & Preparation',
    statement: 'The teacher is punctual and comes well-prepared for classes and explains the concepts clearly'
  },
  {
    id: 2,
    shortTitle: 'Syllabus Coverage & Outcomes',
    statement: 'The syllabus coverage is adequate and the teacher explains expected competencies, course outcomes'
  },
  {
    id: 3,
    shortTitle: 'Fair Internal Evaluation',
    statement: 'The internal evaluation was fair, and my performance in assignments was discussed with me.'
  },
  {
    id: 4,
    shortTitle: 'Student-Centric Methods',
    statement: 'The teacher used student-centric and project-based methods (illustrations, experiential learning, participative learning, problem-solving) effectively.'
  },
  {
    id: 5,
    shortTitle: 'Academic Support & Guidance',
    statement: 'The teacher identified my academic strengths and weaknesses and provided appropriate support/guidance.'
  },
  {
    id: 6,
    shortTitle: 'Overall Teaching Quality',
    statement: 'Overall, the quality of the teaching-learning process of this teacher was effective'
  }
];

// Lab Questions (1 to 6) - Exactly matched to Teacher Portal
export const LAB_QUESTIONS = [
  {
    id: 1,
    shortTitle: 'Experiment Clarity',
    statement: 'The teacher explains the experiments, objectives, and related concepts clearly.'
  },
  {
    id: 2,
    shortTitle: 'Practical Skills & Problem Solving',
    statement: 'The teacher helps an individual in developing practical skills, problem-solving, and analytical abilities.'
  },
  {
    id: 3,
    shortTitle: 'Approachability & Doubts',
    statement: 'The teacher is approachable and available during lab sessions for clarifying doubts.'
  },
  {
    id: 4,
    shortTitle: 'Teamwork & Participation',
    statement: 'The teacher encourages participation, teamwork, and independent learning in the laboratory.'
  },
  {
    id: 5,
    shortTitle: 'Lab Feedback & Evaluation',
    statement: 'The teacher provides effective feedback on individual lab work, assignments, and evaluations.'
  },
  {
    id: 6,
    shortTitle: 'Overall Lab Conduct',
    statement: 'Overall quality of lab conduct'
  }
];

export const SYLLABUS_QUESTIONS = [
  {
    id: 1,
    statement: 'The course syllabus is well-designed, updated, and aligned with current industry standards.'
  },
  {
    id: 2,
    statement: 'The balance between theoretical concepts and practical lab applications is appropriate.'
  },
  {
    id: 3,
    statement: 'Course learning objectives and competencies were clearly articulated at the beginning of the semester.'
  },
  {
    id: 4,
    statement: 'The workload, assignments, and reading materials specified in the syllabus are reasonable.'
  },
  {
    id: 5,
    statement: 'Textbooks, digital resources, and reference material recommendations are adequate and accessible.'
  }
];

export const INFRASTRUCTURE_QUESTIONS = [
  {
    id: 1,
    statement: 'High-speed internet Wi-Fi and computer lab hardware/software tools are functional and accessible.'
  },
  {
    id: 2,
    statement: 'Smart classrooms, projectors, and seating arrangements provide a comfortable learning environment.'
  },
  {
    id: 3,
    statement: 'Central Library resources, physical books, quiet study spaces, and e-journals are satisfactory.'
  },
  {
    id: 4,
    statement: 'Canteen food quality, hygiene standards, and seating capacity meet expectations.'
  },
  {
    id: 5,
    statement: 'Campus safety, cleanliness, sports facilities, and student common spaces are well-maintained.'
  }
];
