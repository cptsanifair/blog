// Builds the site into _site/ for GitHub Pages.
// - home.md becomes README.md (the home page of markdown-pages.js), with the
//   line "<!-- posts -->" replaced by a list of all posts, newest first
// - only the files the site needs are copied (allowlist)
// Usage: node scripts/build.mjs   (no dependencies)

import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUT = '_site';
const LIB = 'lib/markdown-pages';
const POST_FILE = /^(\d{4})-(\d{2})-(\d{2})-[a-z0-9_.-]+\.md$/i;
const MARKER = '<!-- posts -->';

function escapeHtml(text) {
	return text.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}

function readPosts() {
	if (!existsSync('posts')) {
		return [];
	}
	return readdirSync('posts')
		.filter((name) => POST_FILE.test(name))
		.map((name) => {
			const [, year, month, day] = name.match(POST_FILE);
			const text = readFileSync(join('posts', name), 'utf8');
			const heading = text.split(/\r?\n/).find((line) => /^#\s+\S/.test(line));
			const slug = name.slice(0, -3);
			return {
				slug,
				iso: `${year}-${month}-${day}`,
				date: `${day}.${month}.${year}`,
				title: heading ? heading.replace(/^#\s+/, '').trim() : slug,
			};
		})
		.sort((a, b) => b.slug.localeCompare(a.slug));
}

function postList(posts) {
	if (posts.length === 0) {
		return '*Noch keine Artikel.*';
	}
	const items = posts.map((post) =>
		`<li><time datetime="${post.iso}">${post.date}</time> <a href="?posts=${encodeURIComponent(post.slug)}">${escapeHtml(post.title)}</a></li>`);
	return `<ul class="post-list">\n${items.join('\n')}\n</ul>`;
}

if (!existsSync(join(LIB, 'markdown-pages.js'))) {
	console.error(`${LIB} is missing - run: git submodule update --init ${LIB}`);
	process.exit(1);
}

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT);

const copy = (path) => {
	if (existsSync(path)) {
		cpSync(path, join(OUT, path), { recursive: true });
	}
};

['index.html', 'CNAME', '.nojekyll', 'header.md', 'footer.md', 'menu.json', '404.md', 'assets', 'posts', 'pages']
	.forEach(copy);
[`${LIB}/markdown-pages.js`, `${LIB}/assets`, `${LIB}/LICENSE`].forEach(copy);

const posts = readPosts();
const home = readFileSync('home.md', 'utf8');
if (!home.includes(MARKER)) {
	console.warn(`home.md has no "${MARKER}" line - the post list is not shown`);
}
writeFileSync(join(OUT, 'README.md'), home.replace(MARKER, postList(posts)));

console.log(`Built ${OUT}/ with ${posts.length} post(s)`);
