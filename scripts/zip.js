// Packs the files Ghost needs into dist/<name>.zip, ready to upload in the admin.
// This is an allowlist: anything not listed here never ends up in a release.
import {mkdir, readFile, readdir, stat, writeFile} from 'node:fs/promises';
import {join, posix, sep} from 'node:path';
import {zipSync} from 'fflate';

const root = join(import.meta.dirname, '..');
const include = ['package.json', 'LICENSE', 'assets/built', 'assets/fonts', 'assets/images', 'locales', 'partials'];
const required = ['package.json', 'index.hbs', 'post.hbs', 'assets/built/main.css', 'assets/built/main.js', 'assets/built/highlight.js'];

const templates = (await readdir(root)).filter(name => name.endsWith('.hbs'));
const files = {};

for (const entry of [...include, ...templates]) {
	const path = join(root, entry);
	const isDirectory = (await stat(path)).isDirectory();
	const names = isDirectory ? await readdir(path, {recursive: true}) : [''];

	for (const name of names) {
		const file = join(path, name);
		const isHidden = name.split(sep).some(part => part.startsWith('.'));

		if (!isHidden && (await stat(file)).isFile()) {
			files[posix.join(entry, name.split(sep).join('/'))] = await readFile(file);
		}
	}
}

const missing = required.filter(name => !files[name]?.length);

if (missing.length) {
	throw new Error(`Missing or empty: ${missing.join(', ')}`);
}

const {name, version} = JSON.parse(files['package.json']);
const zip = zipSync(files, {level: 9});

await mkdir(join(root, 'dist'), {recursive: true});
await writeFile(join(root, 'dist', `${name}.zip`), zip);

console.log(`dist/${name}.zip: v${version}, ${Object.keys(files).length} files, ${Math.round(zip.length / 1024)} kB`);
