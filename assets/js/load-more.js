/**
 * "Load the next articles" button on the homepage, tag and author pages.
 *
 * Follows the <link rel="next"> that {{ghost_head}} outputs, takes the
 * article.post-card elements out of that page and appends them to .feed.
 */
export function initLoadMore() {
	const button = document.querySelector('.load-next-page');
	const feed = document.querySelector('.feed');

	if (!button || !feed) {
		return;
	}

	let nextUrl = document.querySelector('link[rel=next]')?.href;

	if (!nextUrl) {
		button.remove();
		return;
	}

	button.addEventListener('click', async () => {
		button.disabled = true;

		try {
			const response = await fetch(nextUrl);

			if (!response.ok) {
				throw new Error(`${response.status} ${response.statusText}`);
			}

			const page = new DOMParser().parseFromString(await response.text(), 'text/html');
			const posts = [...page.querySelectorAll('article.post-card')];

			// importNode: Safari missizes `object-fit: cover` images owned by another document
			const added = posts.map(post => document.importNode(post, true));
			feed.append(...added);

			// Keyboard users go on from the first new post, not from the end of the list
			added[0]?.querySelector('a')?.focus({preventScroll: true});

			// getAttribute: a parsed document resolves relative urls differently per browser
			const next = page.querySelector('link[rel=next]')?.getAttribute('href');

			if (next) {
				nextUrl = new URL(next, nextUrl).href;
			} else {
				button.remove();
			}
		} catch (error) {
			console.error('Could not load the next articles', error);
		} finally {
			button.disabled = false;
		}
	});
}
