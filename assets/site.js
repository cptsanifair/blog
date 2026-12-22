// Options of the blog, set before markdown-pages.js renders a page.

// "#tag at the start of a line" is a hashtag, not a heading
MarkdownPages.showdownOptions.requireSpaceBeforeHeadingText = true;
// bare URLs become links; underscores inside them stay as they are
MarkdownPages.showdownOptions.simplifiedAutoLink = true;
MarkdownPages.showdownOptions.literalMidWordUnderscores = true;

// the search (docs.js) covers posts only; the home page and the archive repeat their text
(function () {
	var flattenMenu = MarkdownPages.flattenMenu;
	MarkdownPages.flattenMenu = function (menu) {
		return flattenMenu(menu).filter(function (page) {
			return page.file !== null && page.file.indexOf('posts/') === 0;
		});
	};
})();
