// progress.js: Track user progress
import { bankLessonIds } from '../data/lessons.js';

const lessons = bankLessonIds;

function updateLessonStatus(id) {
	if (localStorage.getItem(id) !== 'done') return;
	// Repeated lesson cards share their original saved-progress key.
	const cards = document.querySelectorAll(`[id="${id}"], [data-progress-key="${id}"]`);
	cards.forEach(lesson => {
		lesson.classList.add('completed');
		const badge = lesson.querySelector('.badge');
		if (badge) {
			badge.textContent = 'Done';
			badge.className = 'badge done';
		}
	});
}

function updateProgress() {
	let completed = 0;
	lessons.forEach(id => {
		if (localStorage.getItem(id) === 'done') completed++;
	});
	const percent = Math.round((completed / lessons.length) * 100);
	const bar = document.getElementById('progressBar');
	if (bar) {
		bar.style.width = `${percent}%`;
		bar.textContent = `${percent}%`;
	}
	const completedEl = document.getElementById('completedLessons');
	if (completedEl) completedEl.textContent = completed;
	const progressEl = document.getElementById('progressPercent');
	if (progressEl) progressEl.textContent = `${percent}%`;
	const dashLessons = document.getElementById('dashLessons');
	if (dashLessons) dashLessons.textContent = completed;
	const weakAreas = document.getElementById('weakAreas');
	if (weakAreas) weakAreas.textContent = completed < 5 ? 'বাংলা ব্যাকরণে মনোযোগ দিন' : 'Keep drilling mocks';
	const dashWeak = document.getElementById('dashWeak');
	if (dashWeak) dashWeak.textContent = completed < 5 ? 'Percentage' : 'Seating';
	const estimate = completed < 6 ? 'Est. 62%' : 'Est. 78%';
	localStorage.setItem('lesson-progress-estimate', JSON.stringify({ value: estimate, completed, updatedAt: new Date().toISOString() }));
	const dashAccuracy = document.getElementById('dashAccuracy');
	const quizStats = JSON.parse(localStorage.getItem('mcq-stats') || '{}');
	if (dashAccuracy && !Object.keys(quizStats).length) dashAccuracy.textContent = estimate;
}

function markComplete(id) {
	localStorage.setItem(id, 'done');
	updateLessonStatus(id);
	updateProgress();
}

export function setupProgress() {
	window.markComplete = markComplete;
	lessons.forEach(updateLessonStatus);
	updateProgress();
}
