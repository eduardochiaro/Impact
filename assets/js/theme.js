/**
 * Light/dark button. Without a click the site follows the reader's system.
 * The choice is read back by the inline script in default.hbs.
 */
export function initTheme() {
	const root = document.documentElement;

	const toggle = () => {
		const current = root.dataset.theme ?? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
		const next = current === 'dark' ? 'light' : 'dark';

		root.dataset.theme = next;

		// Ghost's comments check their colours again when this element's class changes
		document.querySelector('.article-comments')?.classList.toggle('is-dark', next === 'dark');

		try {
			localStorage.setItem('impact-theme', next);
		} catch {
			// Storage is blocked: the choice lasts until the next page
		}
	};

	// One in the header, one in the menu for small screens
	for (const button of document.querySelectorAll('.theme-switch')) {
		button.addEventListener('click', toggle);
	}
}
