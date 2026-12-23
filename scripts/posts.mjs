// Pure functions for turning post files into the generated pages (unit tested).

const POST_FILE = /^(\d{4}-\d{2}-\d{2})-[a-z0-9_.-]+\.md$/i;
const TITLE = /^#\s+(\S.*)$/;
const MORE = /<!--\s*more\s*-->/i;
const DATE_FORMAT = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export const isPostFile = (name) => POST_FILE.test(name);

export function escapeHtml(text) {
	return text.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}

/** Lines of a Markdown text, each marked as inside or outside a fenced code block */
function scanLines(markdown) {
	let fence = null;
	return markdown.split(/\r?\n/).map((text) => {
		const marker = text.match(/^ {0,3}(`{3,}|~{3,})(.*)$/);
		if (fence) {
			if (marker && marker[1][0] === fence[0] && marker[1].length >= fence.length && !marker[2].trim()) {
				fence = null;
			}
			return { text, code: true };
		}
		if (marker && !marker[2].includes('`')) {
			fence = marker[1];
			return { text, code: true };
		}
		return { text, code: false };
	});
}

/** Splits at the first <!--more--> that is not part of code; rest is null without one */
function splitAtMore(markdown) {
	const lines = scanLines(markdown);
	for (let i = 0; i < lines.length; i++) {
		const match = lines[i].code ? null : lines[i].text.match(MORE);
		if (!match) {
			continue;
		}
		const before = lines[i].text.slice(0, match.index);
		if ((before.match(/`/g) ?? []).length % 2 === 1) {
			continue; // inline code
		}
		const text = lines.map((line) => line.text);
		return {
			intro: [...text.slice(0, i), before].join('\n'),
			rest: [lines[i].text.slice(match.index + match[0].length), ...text.slice(i + 1)].join('\n'),
		};
	}
	return { intro: markdown, rest: null };
}

export function parsePost(name, markdown) {
	const slug = name.replace(/\.md$/i, '');
	const lines = scanLines(markdown);
	const titleIndex = lines.findIndex((line) => !line.code && TITLE.test(line.text));
	const body = lines.filter((_, i) => i !== titleIndex).map((line) => line.text).join('\n').trim();
	const { intro, rest } = splitAtMore(body);
	const iso = name.match(POST_FILE)[1];
	return {
		slug,
		iso,
		date: DATE_FORMAT.format(new Date(`${iso}T00:00:00Z`)),
		title: titleIndex < 0 ? slug : lines[titleIndex].text.match(TITLE)[1].trim(),
		url: `?posts=${encodeURIComponent(slug)}`,
		excerpt: intro.trim(),
		truncated: rest !== null && rest.trim() !== '',
		body: rest === null ? body : intro + rest,
	};
}

const time = (post) => `<time datetime="${post.iso}">${post.date}</time>`;

/** Post titles are h2 on the home page, so headings inside an excerpt move down a level */
function demoteHeadings(markdown) {
	return scanLines(markdown)
		.map(({ text, code }) => (!code && /^#{1,5}\s/.test(text) ? `#${text}` : text))
		.join('\n');
}

export function renderPost(post) {
	return `# ${post.title}\n\n<p class="post-date">${time(post)}</p>\n\n${post.body}\n`;
}

export function renderExcerpts(posts) {
	if (posts.length === 0) {
		return '*No posts yet.*';
	}
	return posts.map((post) => [
		`<h2 class="post-title"><a href="${post.url}">${escapeHtml(post.title)}</a></h2>`,
		`<p class="post-date">${time(post)}</p>`,
		demoteHeadings(post.excerpt),
		...(post.truncated ? [`<p class="post-more"><a href="${post.url}" aria-label="Read more: ${escapeHtml(post.title)}">Read more…</a></p>`] : []),
	].join('\n\n')).join('\n\n---\n\n');
}

export function renderArchive(posts) {
	const items = posts.map((post) => `<li>${time(post)} <a href="${post.url}">${escapeHtml(post.title)}</a></li>`);
	return `# Archive\n\n{{tags}}\n\n<ul class="post-list">\n${items.join('\n')}\n</ul>\n`;
}

/**
 * Lists the posts below the archive in menu.json. The search of markdown-pages.js
 * and its tags cover the pages of the menu; {{menu:main}} only shows its top level.
 */
export function addPostsToMenu(menu, posts) {
	if (!menu.main.some((item) => item.page === 'archive')) {
		throw new Error('menu.json has no item with "page": "archive"');
	}
	const children = posts.map((post) => ({ title: post.title, href: post.url }));
	return { ...menu, main: menu.main.map((item) => (item.page === 'archive' ? { ...item, children } : item)) };
}
