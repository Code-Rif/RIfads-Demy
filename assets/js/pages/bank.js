// main.js: Entry point for app logic
import '../data/lessons.js';
import { questionBank } from '../data/questionBank.js';
import { setupThemeToggle } from '../ui/theme.js';
import { setupSearch } from '../ui/search.js';
import { setupCarousel } from '../ui/carousel.js';
import { setupTabs } from '../ui/tabs.js';
import { setupScrollAnimations } from '../ui/scroll-animations.js';
import { setupProgress } from '../storage/progress.js';
import { setupMistakeNotebook } from '../storage/mistakes.js';
import { setupMCQ } from '../mcq/mcq-core.js';

document.addEventListener('click', event => {
	const trigger = event.target.closest('[data-action]');
	if (!trigger) return;
	const handlers = {
		'toggle-theme': () => window.toggleTheme(),
		'show-module': () => window.showModule(trigger.dataset.arg, trigger),
		'start-mcq': () => window.startMCQ(trigger.dataset.topic, Number(trigger.dataset.count), trigger.dataset.difficulty || 'medium'),
		'mark-complete': () => window.markComplete(trigger.dataset.arg),
		'simulate-weak-area': () => window.simulateWeakArea(),
		'start-mock': () => window.startMock(),
		'show-analysis': () => window.showAnalysis(),
		'set-source': () => window.setMCQSource(trigger.dataset.arg),
		'close-mcq': () => window.closeMCQ(),
		'next-mcq': () => window.nextMCQ(),
		'submit-mcq': () => window.submitMCQ(),
		'open-notebook': () => window.openMistakeNotebook(),
		'close-notebook': () => window.closeNotebook(),
		'clear-notebook': () => window.clearMistakeNotebook(),
		'revise-now': () => window.reviseNow(),
		'close-concept': () => window.closeConceptPopup()
	};
	if (handlers[trigger.dataset.action]) handlers[trigger.dataset.action]();
});

document.addEventListener('keyup', event => {
	if (event.target.matches('[data-action="search-lessons"]')) window.searchLessons();
});

window.addEventListener('load', () => {
	setupThemeToggle();
	setupSearch();
	setupCarousel();
	setupTabs();
	setupScrollAnimations();
	setupProgress();
	setupMistakeNotebook();
	setupMCQ();
	const params = new URLSearchParams(location.search);
	const requested = params.get('topic');
	if (requested && window.startMCQ) {
		const topics = Object.keys(questionBank).filter(topic => topic !== 'Quick Mix');
		const topic = requested === 'Video 1' ? topics[0] : requested === 'Video 2' ? topics[1] : requested;
		if (questionBank[topic]) window.startMCQ(topic, Number(params.get('count') || 10));
	}
});
