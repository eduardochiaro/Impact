// Every {{t "text"}} in the templates must be translated in every file in locales/, and nothing more.
import {readFile, readdir} from 'node:fs/promises';
import {join} from 'node:path';

const root = join(import.meta.dirname, '..');
const templates = [
	...(await readdir(root)).filter(name => name.endsWith('.hbs')),
	...(await readdir(join(root, 'partials'), {recursive: true})).filter(name => name.endsWith('.hbs')).map(name => join('partials', name))
];
const used = new Set();

for (const name of templates) {
	const source = await readFile(join(root, name), 'utf8');

	for (const [, text] of source.matchAll(/(?:\{\{|\()t "([^"]+)"/g)) {
		used.add(text);
	}
}

let failed = false;

for (const file of await readdir(join(root, 'locales'))) {
	const strings = JSON.parse(await readFile(join(root, 'locales', file), 'utf8'));
	const placeholders = text => (text.match(/\{\w+\}|%/g) ?? []).sort().join();
	const problems = [
		...[...used].filter(text => !strings[text]).map(text => `missing "${text}"`),
		...Object.keys(strings).filter(text => !used.has(text)).map(text => `unused "${text}"`),
		...Object.entries(strings).filter(([text, value]) => placeholders(text) !== placeholders(value)).map(([text]) => `placeholders differ in "${text}"`)
	];

	for (const problem of problems) {
		failed = true;
		console.error(`locales/${file}: ${problem}`);
	}
}

if (failed) {
	process.exit(1);
}

console.log(`locales: ${used.size} strings, all translated`);
