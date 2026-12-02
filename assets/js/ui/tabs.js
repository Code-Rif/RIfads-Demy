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
