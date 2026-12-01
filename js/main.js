// main.js: Entry point for app logic
import './data/lessons.js';
import './data/questionBank.js';
import { setupThemeToggle } from './ui/theme.js';
import { setupSearch } from './ui/search.js';
import { setupCarousel } from './ui/carousel.js';
import { setupTabs } from './ui/tabs.js';
import { setupScrollAnimations } from './ui/scroll-animations.js';
import { setupProgress } from './storage/progress.js';
import { setupMistakeNotebook } from './storage/mistakes.js';
import { setupMCQ } from './mcq/mcq-core.js';

window.addEventListener('load', () => {
	setupThemeToggle();
	setupSearch();
	setupCarousel();
	setupTabs();
	setupScrollAnimations();
	setupProgress();
	setupMistakeNotebook();
	setupMCQ();
});
