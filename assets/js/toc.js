const MIN_HEADINGS = 3;

/**
 * Table of contents from the post's own h2 and h3 headings. Ghost gives them their ids.
 */
export function initToc() {
	const toc = document.querySelector('.toc');
	const headings = [...document.querySelectorAll('.article-content > :is(h2, h3)[id]')];

	if (!toc || headings.length < MIN_HEADINGS) {
		return;
	}

	const links = headings.map(heading => {
		const link = document.createElement('a');
		link.href = `#${encodeURIComponent(heading.id)}`;
		link.textContent = heading.textContent;

		const item = document.createElement('li');
		item.className = heading.tagName === 'H3' ? 'toc-sub' : '';
		item.append(link);
		toc.querySelector('ol').append(item);
		return link;
	});

	// Open next to the text, folded above it on small screens
	const isWide = matchMedia('(min-width: 64rem)');
	const details = toc.querySelector('details');
	const fold = () => {
		details.open = isWide.matches;
	};

	fold();
	isWide.addEventListener('change', fold);
	toc.hidden = false;

	// The current section is the last heading above the upper third of the window
	const update = () => {
		const current = headings.findLastIndex(heading => heading.getBoundingClientRect().top < innerHeight / 3);

		for (const [index, link] of links.entries()) {
			if (index === current) {
				link.setAttribute('aria-current', 'true');
			} else {
				link.removeAttribute('aria-current');
			}
		}
	};

	let isWaiting = false;

	addEventListener('scroll', () => {
		if (!isWaiting) {
			isWaiting = true;
			requestAnimationFrame(() => {
				isWaiting = false;
				update();
			});
		}
	}, {passive: true});
	update();
}
