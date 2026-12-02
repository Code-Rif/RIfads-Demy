// mcq-core.js: Core MCQ logic (render, check answer, etc.)
import { questionBank } from '../data/questionBank.js';

const mcqStatsKey = 'mcq-stats';

let mcqState = {
	topic: '',
	questions: [],
	answers: [],
	index: 0,
	remaining: 0,
	timerId: null,
	difficulty: 'medium',
	consecutiveWrong: 0,
	consecutiveRight: 0
};

function getDifficultyEmoji(diff) {
	return diff === 'easy' ? '🟢' : diff === 'medium' ? '🟡' : '🔴';
}

function buildQuestionSet(topic, count, difficulty = 'medium', sourceFilter = 'mixed') {
	let base = questionBank[topic] && questionBank[topic].length ? questionBank[topic] : questionBank['Quick Mix'];
	if (!base.length) {
		base = [
			{ q: `${topic}: Find the correct option.`, options: ['Option A', 'Option B', 'Option C', 'Option D'], answer: 0, explain: 'Use provided topic notes to choose best answer.', difficulty: 'medium' }
		];
	}
	if (topic === 'Quick Mix') {
		base = Object.values(questionBank).flat().filter(Boolean);
	}

	if (sourceFilter && sourceFilter !== 'mixed') {
		const filtered = base.filter(q => q.source === sourceFilter);
		base = filtered;
	}

	// For topics where we want full-pool randomization (no adaptive difficulty filter), keep all as medium.
	if (topic === 'ধ্বনি ও বর্ণ') {
		base = base.map(q => ({ ...q, difficulty: 'medium' }));
	}

	base = base.map((q, idx) => ({
		...q,
		difficulty: q.difficulty || (idx < base.length * 0.3 ? 'easy' : idx < base.length * 0.7 ? 'medium' : 'hard')
	}));

	let filtered = base.filter(q => q.difficulty === difficulty);
	if (filtered.length < count) {
		const adjacent = difficulty === 'easy' ? 'medium' : difficulty === 'hard' ? 'medium' : 'easy';
		filtered = [...filtered, ...base.filter(q => q.difficulty === adjacent)];
	}
	if (filtered.length < count) {
		filtered = base;
	}

	const shuffled = [...filtered];
	for (let i = shuffled.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
	}
	const selected = shuffled.slice(0, Math.min(count, shuffled.length));
	return selected.map(item => ({ ...item }));
}

function getSourceCounts(topic) {
	const base = topic === 'Quick Mix' ? Object.values(questionBank).flat().filter(Boolean) : (questionBank[topic] || []);
	return { mixed: base.length, coaching: base.filter(q => q.source === 'coaching').length, ai: base.filter(q => q.source === 'ai').length };
}

function showSourceCounts(topic) {
	const counts = getSourceCounts(topic);
	document.querySelectorAll('.mcq-source-toggle button').forEach(btn => {
		const label = btn.dataset.source === 'mixed' ? 'Mixed' : btn.dataset.source === 'coaching' ? 'Coaching' : 'AI';
		btn.textContent = `${label} (${counts[btn.dataset.source]})`;
	});
}

function renderQuestion() {
	const q = mcqState.questions[mcqState.index];
	if (!q) return;
	const total = mcqState.questions.length;
	document.getElementById('mcqMeta').textContent = `Question ${mcqState.index + 1} of ${total}`;
	document.getElementById('mcqProgress').textContent = `Answered ${mcqState.answers.filter(a => a !== null).length} / ${total}`;
	document.getElementById('mcqNextBtn').style.display = mcqState.index === total - 1 ? 'none' : 'inline-flex';
	document.getElementById('mcqSubmitBtn').textContent = mcqState.index === total - 1 ? 'Submit' : 'Submit Early';

	const checked = mcqState.answers[mcqState.index];
	const options = q.options.map((opt, idx) => {
		const sel = checked === idx ? 'checked' : '';
		return `<label class="mcq-option"><input type="radio" name="mcqOption" value="${idx}" ${sel}> <span>${String.fromCharCode(65 + idx)}. ${opt}</span></label>`;
	}).join('');
	document.getElementById('mcqBody').innerHTML = `
		<div class="mcq-question">${mcqState.index + 1}. ${q.q}</div>
		<div class="mcq-options">${options}</div>
	`;
}

function captureSelection() {
	const selected = document.querySelector('input[name="mcqOption"]:checked');
	if (!selected) return null;
	const val = Number(selected.value);
	mcqState.answers[mcqState.index] = val;
	return val;
}

function ensureToastStyle() {
	if (document.getElementById('toastStyle')) return;
	const style = document.createElement('style');
	style.id = 'toastStyle';
	style.textContent = `
		@keyframes fadeInOut {
			0% { opacity: 0; transform: translateX(-50%) translateY(-20px); }
			15% { opacity: 1; transform: translateX(-50%) translateY(0); }
			85% { opacity: 1; transform: translateX(-50%) translateY(0); }
			100% { opacity: 0; transform: translateX(-50%) translateY(-20px); }
		}
	`;
	document.head.appendChild(style);
}

function showDifficultyChange(direction) {
	ensureToastStyle();
	const msg = direction === 'up'
		? '📈 Difficulty increased! You\'re doing great!'
		: '📉 Difficulty adjusted. Let\'s build your confidence!';

	const toast = document.createElement('div');
	toast.style.cssText = 'position:fixed;top:20px;left:50%;transform:translateX(-50%);background:linear-gradient(135deg,#0ea5e9,#2563eb);color:white;padding:12px 20px;border-radius:12px;font-weight:bold;z-index:400;animation:fadeInOut 2s ease forwards;';
	toast.textContent = msg;
	document.body.appendChild(toast);
	setTimeout(() => toast.remove(), 2000);
}

function nextMCQ() {
	const sel = captureSelection();
	if (sel === null) { alert('Select an option to continue.'); return; }

	const currentQ = mcqState.questions[mcqState.index];
	const previousDifficulty = mcqState.difficulty;
	const isCorrect = sel === currentQ.answer;

	if (isCorrect) {
		mcqState.consecutiveRight++;
		mcqState.consecutiveWrong = 0;
		if (mcqState.consecutiveRight >= 3 && mcqState.difficulty !== 'hard') {
			mcqState.difficulty = mcqState.difficulty === 'easy' ? 'medium' : 'hard';
			mcqState.consecutiveRight = 0;
			showDifficultyChange('up');
		}
	} else {
		mcqState.consecutiveWrong++;
		mcqState.consecutiveRight = 0;
		if (mcqState.consecutiveWrong >= 3 && mcqState.difficulty !== 'easy') {
			mcqState.difficulty = mcqState.difficulty === 'hard' ? 'medium' : 'easy';
			mcqState.consecutiveWrong = 0;
			showDifficultyChange('down');
		}
		checkRepeatedMistake(currentQ);
	}
	if (previousDifficulty !== mcqState.difficulty) rebuildUpcomingQuestions();

	document.getElementById('mcqTopic').innerHTML = `${mcqState.topic} MCQ <span class="difficulty-indicator difficulty-${mcqState.difficulty}">${getDifficultyEmoji(mcqState.difficulty)} ${mcqState.difficulty.toUpperCase()}</span>`;

	if (mcqState.index < mcqState.questions.length - 1) {
		mcqState.index++;
		renderQuestion();
	} else {
		submitMCQ();
	}
}

function rebuildUpcomingQuestions() {
	const remainingCount = mcqState.questions.length - mcqState.index - 1;
	if (remainingCount <= 0) return;
	const upcoming = buildQuestionSet(mcqState.topic, remainingCount, mcqState.difficulty, mcqState.sourceFilter);
	if (upcoming.length < remainingCount) {
		alert('Not enough questions at this difficulty. The current queue will continue.');
		return;
	}
	mcqState.questions = [...mcqState.questions.slice(0, mcqState.index + 1), ...upcoming];
}

function submitMCQ() {
	captureSelection();
	stopTimer();
	const total = mcqState.questions.length;
	let correct = 0; let wrong = 0; let skipped = 0; const breakdown = [];
	mcqState.questions.forEach((q, idx) => {
		const sel = mcqState.answers[idx];
		if (sel === null) { skipped++; }
		else if (sel === q.answer) { correct++; }
		else { wrong++; trackMistake(q, mcqState.topic); }
		breakdown.push({
			q: q.q,
			selected: sel,
			correct: q.answer,
			options: q.options,
			explain: q.explain
		});
	});
	const scorePct = Math.round((correct / total) * 100);
	persistMcqStats(mcqState.topic, correct, total);
	const weakList = computeWeakAreas();
	updateWeakAreaWidgets();

	const rows = breakdown.map((item, i) => {
		const selText = item.selected === null ? 'Not answered' : `${String.fromCharCode(65 + item.selected)}. ${item.options[item.selected]}`;
		const correctText = `${String.fromCharCode(65 + item.correct)}. ${item.options[item.correct]}`;
		const status = item.selected === item.correct ? '<span class="pill green">Correct</span>' : '<span class="pill red">Wrong</span>';
		return `<div class="explain"><div><strong>Q${i + 1}.</strong> ${item.q}</div><div>${status} | Your: ${selText} | Key: ${correctText}</div><div>${item.explain}</div></div>`;
	}).join('');

	document.getElementById('mcqBody').innerHTML = `
		<div class="mcq-result">
			<div class="mcq-score">
				<span class="pill blue">Score: ${scorePct}%</span>
				<span class="pill green">Correct: ${correct}</span>
				<span class="pill red">Wrong: ${wrong}</span>
				<span class="pill">Skipped: ${skipped}</span>
				<span class="pill">Time used: ${formatTimeUsed()}</span>
			</div>
			<div class="weak-hint">Weak hint: ${weakList[0] || 'Keep practicing strong topics'}</div>
		</div>
		${rows}
	`;
	document.getElementById('mcqMeta').textContent = 'Result';
	document.getElementById('mcqProgress').textContent = 'Review explanations to reinforce learning.';
	document.getElementById('mcqNextBtn').style.display = 'none';
	document.getElementById('mcqSubmitBtn').textContent = 'Close';
	document.getElementById('mcqSubmitBtn').dataset.action = 'close-mcq';
}

function formatTimeUsed() {
	const used = Math.max(0, (mcqState.questions.length * 60) - mcqState.remaining);
	const m = Math.floor(used / 60).toString().padStart(2, '0');
	const s = (used % 60).toString().padStart(2, '0');
	return `${m}:${s}`;
}

function startTimer() {
	updateTimerText();
	mcqState.timerId = setInterval(() => {
		mcqState.remaining -= 1;
		if (mcqState.remaining <= 0) {
			mcqState.remaining = 0;
			updateTimerText();
			submitMCQ(true);
		} else {
			updateTimerText();
		}
	}, 1000);
}

function stopTimer() {
	if (mcqState.timerId) { clearInterval(mcqState.timerId); mcqState.timerId = null; }
}

function updateTimerText() {
	const m = Math.floor(mcqState.remaining / 60).toString().padStart(2, '0');
	const s = (mcqState.remaining % 60).toString().padStart(2, '0');
	const timer = document.getElementById('mcqTimer');
	if (timer) timer.textContent = `${m}:${s}`;
}

function closeMCQ() {
	stopTimer();
	const modal = document.getElementById('mcqModal');
	if (modal) modal.style.display = 'none';
	document.body.style.overflow = 'auto';
}

function persistMcqStats(topic, correct, total) {
	const data = JSON.parse(localStorage.getItem(mcqStatsKey) || '{}');
	const prev = data[topic] || { correct: 0, total: 0 };
	data[topic] = { correct: prev.correct + correct, total: prev.total + total };
	localStorage.setItem(mcqStatsKey, JSON.stringify(data));
}

function computeWeakAreas() {
	const data = JSON.parse(localStorage.getItem(mcqStatsKey) || '{}');
	const entries = Object.entries(data).map(([topic, stats]) => {
		const acc = stats.total ? Math.round((stats.correct / stats.total) * 100) : 0;
		return { topic, acc, total: stats.total };
	}).filter(e => e.total >= 3);
	entries.sort((a, b) => a.acc - b.acc);
	return entries.slice(0, 3).map(e => `${e.topic} (${e.acc}%)`);
}

function updateWeakAreaWidgets() {
	const weakList = computeWeakAreas();
	const data = JSON.parse(localStorage.getItem(mcqStatsKey) || '{}');
	const totals = Object.values(data).reduce((acc, cur) => {
		acc.correct += cur.correct || 0; acc.total += cur.total || 0; return acc;
	}, { correct: 0, total: 0 });
	const overallAcc = totals.total ? Math.round((totals.correct / totals.total) * 100) : '—';
	const weakAreas = document.getElementById('weakAreas');
	if (weakAreas) weakAreas.textContent = weakList[0] || 'No weak area yet';
	const dashWeak = document.getElementById('dashWeak');
	if (dashWeak) dashWeak.textContent = weakList.join(', ') || 'Balanced';
	const dashAccuracy = document.getElementById('dashAccuracy');
	if (dashAccuracy) dashAccuracy.textContent = overallAcc === '—' ? '—' : `${overallAcc}%`;
}

function simulateWeakArea() {
	const weakList = computeWeakAreas();
	const pick = weakList[0] ? weakList[0].split(' (')[0] : 'Percentage';
	startMCQ(pick, 10);
}

function startMock() {
	startMCQ('Quick Mix', 30);
}

function showAnalysis() {
	const weakList = computeWeakAreas();
	alert(`Recent practice accuracy: ${document.getElementById('dashAccuracy').textContent}\nWeak: ${weakList[0] || 'None detected'}\nTip: attempt a timed Quick Mix mock.`);
}

function startMCQ(topic, count, startDifficulty = 'medium', sourceFilter = 'mixed') {
	const chosenFilter = sourceFilter || mcqState.sourceFilter || 'mixed';
	const sourceCounts = getSourceCounts(topic);
	if (chosenFilter !== 'mixed' && sourceCounts[chosenFilter] === 0) {
		alert(`No ${chosenFilter} questions are available for ${topic}.`);
		return;
	}
	const questions = buildQuestionSet(topic, count, startDifficulty, chosenFilter);
	mcqState = {
		topic,
		questions,
		answers: Array(questions.length).fill(null),
		index: 0,
		remaining: Math.max(1, count) * 60,
		timerId: mcqState.timerId ? clearInterval(mcqState.timerId) : null,
		difficulty: startDifficulty,
		consecutiveWrong: 0,
		consecutiveRight: 0,
		sourceFilter: chosenFilter,
		count
	};

	document.getElementById('mcqTopic').innerHTML = `${topic} MCQ <span class="difficulty-indicator difficulty-${startDifficulty}">${getDifficultyEmoji(startDifficulty)} ${startDifficulty.toUpperCase()}</span>`;
	document.getElementById('mcqSubmitBtn').dataset.action = 'submit-mcq';
	document.getElementById('mcqSubmitBtn').textContent = 'Submit';
	const modal = document.getElementById('mcqModal');
	if (modal) modal.style.display = 'flex';
	document.body.style.overflow = 'hidden';
	updateSourceButtons(chosenFilter);
	showSourceCounts(topic);
	renderQuestion();
	startTimer();
}

function updateSourceButtons(selected) {
	const buttons = document.querySelectorAll('.mcq-source-toggle button');
	buttons.forEach(btn => {
		const isActive = btn.dataset.source === selected;
		btn.classList.toggle('active', isActive);
		btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
	});
}

function setMCQSource(filter) {
	const topic = mcqState.topic || 'Quick Mix';
	const count = mcqState.count || (mcqState.questions ? mcqState.questions.length : 10);
	const diff = mcqState.difficulty || 'medium';
	mcqState.sourceFilter = filter;
	updateSourceButtons(filter);
	startMCQ(topic, count, diff, filter);
}

export function setupMCQ() {
	window.startMCQ = startMCQ;
	window.nextMCQ = nextMCQ;
	window.submitMCQ = submitMCQ;
	window.closeMCQ = closeMCQ;
	window.simulateWeakArea = simulateWeakArea;
	window.startMock = startMock;
	window.showAnalysis = showAnalysis;
	window.setMCQSource = setMCQSource;
	updateWeakAreaWidgets();
}


// mistakes.js: Track user mistakes
const mistakeNotebookKey = 'mistake-notebook';
const conceptThreshold = 3;

function getMistakeNotebook() {
	return JSON.parse(localStorage.getItem(mistakeNotebookKey) || '{}');
}

function saveMistakeNotebook(notebook) {
	localStorage.setItem(mistakeNotebookKey, JSON.stringify(notebook));
	updateMistakeCount();
}

export function trackMistake(question, topic) {
	const notebook = getMistakeNotebook();
	const key = question.q.substring(0, 50);

	if (!notebook[key]) {
		notebook[key] = {
			question: question.q,
			correctAnswer: question.options[question.answer],
			explain: question.explain,
			topic,
			count: 0,
			concept: extractConcept(question),
			lastMistake: null
		};
	}

	notebook[key].count++;
	notebook[key].lastMistake = new Date().toISOString();

	saveMistakeNotebook(notebook);
}

function extractConcept(question) {
	const concepts = ['বাহুল্য দোষ', 'আসত্তি', 'যোগ্যতা', 'জটিল বাক্য', 'সরল বাক্য', 'যৌগিক বাক্য', 'Percentage', 'Ratio', 'Time & Work', 'Series'];
	const qText = `${question.q} ${question.explain || ''}`;
	for (const c of concepts) {
		if (qText.includes(c)) return c;
	}
	return question.explain ? question.explain.substring(0, 30) : 'General';
}

export function checkRepeatedMistake(question) {
	const notebook = getMistakeNotebook();
	const key = question.q.substring(0, 50);
	if (notebook[key] && notebook[key].count >= conceptThreshold) {
		showConceptPopup(notebook[key].concept, notebook[key].topic);
	}
}

function showConceptPopup(concept, topic) {
	const title = document.getElementById('conceptTitle');
	const message = document.getElementById('conceptMessage');
	const popup = document.getElementById('conceptPopup');
	if (!title || !message || !popup) return;

	title.textContent = "You're repeatedly missing this concept!";
	message.innerHTML = `<strong>"${concept}"</strong><br>Revise this concept now to improve your score.`;
	popup.style.display = 'flex';
	popup.dataset.topic = topic;
}

function closeConceptPopup() {
	const popup = document.getElementById('conceptPopup');
	if (popup) popup.style.display = 'none';
}

function reviseNow() {
	closeConceptPopup();
	if (window.closeMCQ) window.closeMCQ();
	const topic = document.getElementById('conceptPopup')?.dataset?.topic || '';
	alert(`📖 Revision Tip: Review the notes for "${topic}" and focus on the concept highlighted. Then retry the MCQ!`);
}

function openMistakeNotebook() {
	const notebook = getMistakeNotebook();
	const entries = Object.values(notebook).sort((a, b) => b.count - a.count);
	const body = document.getElementById('notebookBody');
	if (!body) return;

	if (entries.length === 0) {
		body.innerHTML = `
			<div class="empty-notebook">
				<div class="icon">🎉</div>
				<h3>No Mistakes Yet!</h3>
				<p>Start practicing MCQs. Your mistakes will be tracked here for revision.</p>
			</div>
		`;
	} else {
		const grouped = {};
		entries.forEach(e => {
			if (!grouped[e.concept]) grouped[e.concept] = [];
			grouped[e.concept].push(e);
		});

		let html = '';
		for (const [concept, items] of Object.entries(grouped)) {
			const totalCount = items.reduce((sum, i) => sum + i.count, 0);
			html += `<div class="mistake-group">`;
			html += `<h4 class="mistake-group-title"><span>❌ ${concept}</span><span class="count">${totalCount} times</span></h4>`;

			items.slice(0, 3).forEach(item => {
				html += `
					<div class="mistake-item">
						<h4>${item.question.substring(0, 80)}... <span class="count">${item.count}x</span></h4>
						<p><strong>সঠিক উত্তর:</strong> ${item.correctAnswer}</p>
						<p class="mistake-explanation">${item.explain || ''}</p>
						<span class="concept-link" data-action="start-mcq" data-topic="${item.topic}" data-count="5" data-difficulty="easy">🔄 Practice This Topic</span>
					</div>
				`;
			});

			if (items.length > 3) {
				html += `<p class="mistake-more">+${items.length - 3} more mistakes in this concept</p>`;
			}
			html += `</div>`;
		}

		body.innerHTML = html;
	}

	const modal = document.getElementById('notebookModal');
	if (modal) modal.style.display = 'flex';
}

function closeNotebook() {
	const modal = document.getElementById('notebookModal');
	if (modal) modal.style.display = 'none';
}

function clearMistakeNotebook() {
	if (confirm('Are you sure you want to clear all tracked mistakes?')) {
		localStorage.removeItem(mistakeNotebookKey);
		updateMistakeCount();
		closeNotebook();
	}
}

export function updateMistakeCount() {
	const notebook = getMistakeNotebook();
	const total = Object.values(notebook).reduce((sum, m) => sum + m.count, 0);
	const badge = document.getElementById('mistakeCount');
	if (!badge) return;
	badge.textContent = total > 99 ? '99+' : total;
	badge.style.display = total > 0 ? 'block' : 'none';
}

export function setupMistakeNotebook() {
	window.openMistakeNotebook = openMistakeNotebook;
	window.closeNotebook = closeNotebook;
	window.clearMistakeNotebook = clearMistakeNotebook;
	window.closeConceptPopup = closeConceptPopup;
	window.reviseNow = reviseNow;
	updateMistakeCount();
}
