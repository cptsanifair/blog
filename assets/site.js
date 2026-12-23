// Options of the blog, set before markdown-pages.js renders a page.

// "#tag" in a post links to the list of all posts with that tag
MarkdownPages.tags = true;
MarkdownPages.tagLabels.empty = 'No posts with this tag.';

// Home is linked as "/" in menu.json: with "." the library would collect the tags
// of the excerpts too and list the home page as a post. The price is that it
// does not recognise the current page, so that is marked here.
document.addEventListener('mdp:rendered', function (event) {
	if (event.detail.region === 'header' && MarkdownPages.resolvePage(window.location.search) === 'README.md') {
		var home = document.querySelector('body > header a[href="/"]');
		if (home) {
			home.setAttribute('aria-current', 'page');
		}
	}
});
