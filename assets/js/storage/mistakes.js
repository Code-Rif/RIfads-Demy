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
			html += `<div style="margin-bottom:16px;">`;
			html += `<h4 style="color:#b91c1c;margin:0 0 8px 0;display:flex;justify-content:space-between;"><span>❌ ${concept}</span><span class="count">${totalCount} times</span></h4>`;

			items.slice(0, 3).forEach(item => {
				html += `
					<div class="mistake-item">
						<h4>${item.question.substring(0, 80)}... <span class="count">${item.count}x</span></h4>
						<p><strong>সঠিক উত্তর:</strong> ${item.correctAnswer}</p>
						<p style="font-size:12px;color:#6b7280;margin-top:4px;">${item.explain || ''}</p>
						<span class="concept-link" onclick="startMCQ('${item.topic}', 5, 'easy')">🔄 Practice This Topic</span>
					</div>
				`;
			});

			if (items.length > 3) {
				html += `<p style="color:#6b7280;font-size:12px;text-align:center;">+${items.length - 3} more mistakes in this concept</p>`;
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
