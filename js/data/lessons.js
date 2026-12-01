// lessons.js: List of lessons for the course catalog
export const lessons = [
  { id: 1, title: "Web Development", category: "it", description: "HTML, CSS, JS, Backend" },
  { id: 2, title: "Programming Basics", category: "it", description: "Learn programming fundamentals" },
  { id: 3, title: "AI & Machine Learning", category: "it", description: "Intro to AI concepts" },
  { id: 4, title: "Bangla", category: "bcs", description: "BCS Bangla preparation" },
  { id: 5, title: "English", category: "bcs", description: "BCS English preparation" },
  { id: 6, title: "General Knowledge", category: "bcs", description: "GK for BCS" },
  { id: 7, title: "Math & Mental Ability", category: "bcs", description: "Math for BCS" },
  { id: 8, title: "Quantitative Aptitude", category: "bank", description: "Bank job math" },
  { id: 9, title: "Reasoning", category: "bank", description: "Bank job reasoning" },
  { id: 10, title: "Computer Knowledge", category: "bank", description: "Bank job computer" },
  { id: 11, title: "Model Tests", category: "bank", description: "Practice tests for bank jobs" }
];

// bank lesson ids for progress tracking
export const bankLessonIds = [
  'lesson-number-system','lesson-percentage','lesson-ratio','lesson-profit-loss','lesson-si-ci','lesson-time-work','lesson-speed-distance',
  'lesson-series','lesson-analogy','lesson-blood','lesson-coding','lesson-direction','lesson-seating',
  'lesson-ms-office','lesson-internet-email','lesson-hardware-software','lesson-networking',
  'lesson-vocab','lesson-grammar','lesson-comprehension','lesson-error-detection',
  'lesson-banking-awareness','lesson-central-bank','lesson-economy','lesson-financial-news'
];
