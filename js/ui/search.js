// search.js: For search/filter UI logic
export function setupSearch() {
	const searchBox = document.getElementById('searchBox');
	if (!searchBox) return;

	window.searchLessons = () => {
		const q = searchBox.value.toLowerCase();
		document.querySelectorAll('.lesson').forEach(lsn => {
			const match = lsn.textContent.toLowerCase().includes(q);
			lsn.style.display = match ? 'block' : 'none';
		});
	};
}
