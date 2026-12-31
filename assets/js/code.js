/**
 * Code blocks: language name, copy button, highlighting and a line per span for the CSS line numbers.
 * highlight.js itself is a separate file, see highlight.js in this folder.
 */
export function initCode() {
	for (const code of document.querySelectorAll('.article-content pre > code')) {
		addToolbar(code);
	}

	const {hljs} = window;

	if (!hljs) {
		return;
	}

	hljs.addPlugin({
		'after:highlightElement': ({el}) => {
			el.innerHTML = el.innerHTML.trim().replace(/^(.*)$/mg, '<span class="line">$1</span>');
		}
	});
	hljs.highlightAll();
}

function addToolbar(code) {
	const text = code.textContent.trim();
	const language = code.className.match(/language-(\S+)/)?.[1];
	const block = document.createElement('div');

	block.className = 'code-block';
	// Long lines scroll sideways, also with the keyboard
	code.parentElement.tabIndex = 0;
	code.parentElement.replaceWith(block);
	block.append(code.parentElement);

	if (language) {
		const label = document.createElement('span');
		label.className = 'code-language';
		label.textContent = language;
		block.prepend(label);
	}

	// Browsers only offer the clipboard on https and localhost
	if (!navigator.clipboard) {
		return;
	}

	const button = document.querySelector('#copy-code').content.firstElementChild.cloneNode(true);
	const label = button.textContent;
	let timer;

	button.addEventListener('click', async () => {
		try {
			await navigator.clipboard.writeText(text);
		} catch (error) {
			console.error('Could not copy the code', error);
			return;
		}

		button.textContent = button.dataset.copied;
		button.classList.add('is-copied');
		clearTimeout(timer);
		timer = setTimeout(() => {
			button.textContent = label;
			button.classList.remove('is-copied');
		}, 2000);
	});
	block.append(button);
}
