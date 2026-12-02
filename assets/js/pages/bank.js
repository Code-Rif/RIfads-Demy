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
