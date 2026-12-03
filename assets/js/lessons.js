// lessons.js: List of lessons for the course catalog
// bank lesson ids for progress tracking
export const bankLessonIds = [
  'lesson-number-system','lesson-percentage','lesson-ratio','lesson-profit-loss','lesson-si-ci','lesson-time-work','lesson-speed-distance',
  'lesson-series','lesson-analogy','lesson-blood','lesson-coding','lesson-direction','lesson-seating',
  'lesson-ms-office','lesson-internet-email','lesson-hardware-software','lesson-networking',
  'lesson-vocab','lesson-grammar','lesson-comprehension','lesson-error-detection',
  'lesson-banking-awareness','lesson-central-bank','lesson-economy','lesson-financial-news'
];

// search.js: For search/filter UI logic
export function setupSearch() {
	const searchBox = document.getElementById('searchBox');
	if (!searchBox) return;

	window.searchLessons = () => {
		const q = searchBox.value.toLowerCase();
		document.querySelectorAll('.lesson').forEach(lsn => {
			const match = lsn.textContent.toLowerCase().includes(q);
			lsn.classList.toggle('is-search-hidden', !match);
		});
	};
}

// tabs.js: Tabbed UI components
export function setupTabs() {
	window.showModule = (id, btn) => {
		document.querySelectorAll('.module').forEach(m => m.classList.remove('active'));
		const target = document.getElementById(id);
		if (target) target.classList.add('active');
		document.querySelectorAll('.module-tabs button').forEach(b => b.classList.remove('active'));
		if (btn) btn.classList.add('active');
	};
}
