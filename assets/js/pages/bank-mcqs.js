function renderMcqs(listEl, mcqs) {
    mcqs.forEach((item, index) => {
        const correct = String.fromCharCode(65 + item.answer);
        const optionsHtml = item.options.map((opt, i) => `<li>${String.fromCharCode(65 + i)}. ${opt}</li>`).join('');
        const el = document.createElement('div');
        el.className = 'mcq-item';
        el.innerHTML = `
            <h4>Q${index + 1}. ${item.q}</h4>
            <ul>${optionsHtml}</ul>
            <p><strong>Answer:</strong> ${correct}</p>
            <p><em>${item.explain || ''}</em></p>
            <p><strong>Source:</strong> ${item.source || ''}</p>
        `;
        listEl.appendChild(el);
    });
}

renderMcqs(document.getElementById('video1List'), video1Mcqs);
renderMcqs(document.getElementById('video2List'), video2Mcqs);

document.addEventListener('click', event => {
    const trigger = event.target.closest('[data-action="navigate"]');
    if (trigger) location.href = trigger.dataset.href;
});
