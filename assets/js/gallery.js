import SimpleLightbox from './lib/simple-lightbox.js';

/**
 * Ghost gallery cards: size the images as in the editor, open them in a lightbox.
 */
export function initGallery() {
	const images = document.querySelectorAll('.kg-gallery-image img');

	for (const image of images) {
		const ratio = image.getAttribute('width') / image.getAttribute('height');

		if (ratio > 0 && Number.isFinite(ratio)) {
			image.closest('.kg-gallery-image').style.flex = `${ratio} 1 0%`;
		}
	}

	// The lightbox only listens for clicks, so make the images work with the keyboard too
	for (const [index, image] of images.entries()) {
		const button = image.closest('.kg-gallery-image');

		button.tabIndex = 0;
		button.role = 'button';
		button.ariaLabel = image.alt || `${index + 1} / ${images.length}`;
		button.addEventListener('keydown', event => {
			if (event.key === 'Enter' || event.key === ' ') {
				event.preventDefault();
				image.click();
			}
		});
	}

	new SimpleLightbox({
		elements: '.kg-gallery-container img',
		urlAttribute: 'src',
		nextOnImageClick: false
	});
}
