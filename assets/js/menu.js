export function initMenu() {
	const menu = document.querySelector('#navbarResponsive');
	const button = document.querySelector('#buttonShowMenu');

	button?.addEventListener('click', () => {
		menu.hidden = !menu.hidden;
		button.setAttribute('aria-expanded', String(!menu.hidden));
	});
}
