// theme.js: For theme switching logic
export function setupThemeToggle() {
	const btn = document.querySelector('.theme-toggle');
	if (!btn) return;

	window.toggleTheme = () => {
		document.body.classList.toggle('dark');
		const mode = document.body.classList.contains('dark') ? 'dark' : 'light';
		localStorage.setItem('theme-bank', mode);
		btn.textContent = mode === 'dark' ? '☀️' : '🌙';
	};

	if (localStorage.getItem('theme-bank') === 'dark') {
		document.body.classList.add('dark');
		btn.textContent = '☀️';
	}
}
