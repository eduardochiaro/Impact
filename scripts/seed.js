// Fills the local Ghost from compose.yaml with test content and activates the theme.
// Runs once on a fresh install; to start over: docker compose down -v
const site = 'http://localhost:2368';
const api = `${site}/ghost/api/admin`;
// Local test login only.
const owner = {name: 'Test Owner', email: 'owner@example.com', password: 'impact-local-test-1', blogTitle: 'Impact test'};
const image = `${site}/assets/images/bg-photo.png`;
let cookie = '';

async function call(method, path, body) {
	const response = await fetch(api + path, {
		method,
		headers: {'Content-Type': 'application/json', Origin: site, Cookie: cookie},
		body: body && JSON.stringify(body)
	});
	const text = await response.text();

	if (!response.ok) {
		throw new Error(`${method} ${path}: ${response.status} ${text}`);
	}

	cookie ||= response.headers.get('set-cookie')?.split(';')[0] ?? '';
	return text.startsWith('{') ? JSON.parse(text) : text;
}

const {setup: [{status}]} = await call('GET', '/authentication/setup/');

if (status) {
	console.log('Already set up, nothing to do.');
	process.exit();
}

await call('POST', '/authentication/setup/', {setup: [owner]});
cookie = '';
await call('POST', '/session/', {username: owner.email, password: owner.password});
await call('PUT', '/themes/impact/activate/');
await call('PUT', '/settings/', {settings: [
	{key: 'facebook', value: 'ghost'},
	{key: 'twitter', value: '@ghost'},
	{key: 'cover_image', value: image},
	{key: 'comments_enabled', value: 'all'}
]});

const {users: [user]} = await call('GET', '/users/me/');
await call('PUT', `/users/${user.id}/`, {users: [{
	...user, website: 'https://example.com', facebook: 'testauthor', twitter: '@testauthor'
}]});

const galleryImage = (width, height) => `<div class="kg-gallery-image"><img src="${image}" width="${width}" height="${height}" alt=""></div>`;
const kitchenSink = `
<p>Paragraph with <a href="#">a link</a> and <code>inline code</code>.</p>
<h2>Heading two</h2><h3>Heading three</h3>
<blockquote>A quote</blockquote>
<ul><li>One</li><li>Two</li></ul>
<pre><code class="language-js">const a = 1;\nfunction add(b) {\n  return a + b;\n}</code></pre>
<figure class="kg-card kg-image-card kg-width-wide"><img src="${image}" class="kg-image" alt="" width="1200" height="800"></figure>
<figure class="kg-card kg-gallery-card kg-width-wide"><div class="kg-gallery-container"><div class="kg-gallery-row">
${galleryImage(1200, 800)}${galleryImage(800, 1200)}${galleryImage(1000, 1000)}</div></div></figure>
<hr><h2>Another heading, so the table of contents shows</h2><p>Last paragraph.</p>`;

// 21 posts: three pages with the two locked ones below (plus Ghost's own sample post, if any).
for (let i = 1; i <= 21; i++) {
	await call('POST', '/posts/?source=html', {posts: [{
		title: i === 21 ? 'Kitchen sink' : `Test post ${i}`,
		slug: i === 21 ? 'kitchen-sink' : `test-post-${i}`,
		html: i === 21 ? kitchenSink : `<p>${'Some text to fill the card. '.repeat(20)}</p>`,
		status: 'published',
		published_at: new Date(Date.UTC(2026, 0, i)).toISOString(),
		featured: i === 20,
		feature_image: i % 3 ? image : null,
		tags: [{name: i % 2 ? 'Odd' : 'Even'}]
	}]});
}

// Locked posts, newest so they show first. Text above the members-only comment is the free preview.
for (const [i, visibility] of ['members', 'paid'].entries()) {
	await call('POST', '/posts/?source=html', {posts: [{
		title: `Test post for ${visibility === 'paid' ? 'paying members' : 'members'}`,
		slug: `test-post-${visibility}`,
		html: '<p>Free preview, visible to everyone.</p><!--members-only--><h2>Locked heading</h2><p>Locked text.</p>',
		status: 'published',
		published_at: new Date(Date.UTC(2026, 0, 22 + i)).toISOString(),
		visibility,
		feature_image: image,
		tags: [{name: 'Even'}]
	}]});
}

console.log(`Ready: ${site} (admin: ${site}/ghost, login in scripts/seed.js)`);
