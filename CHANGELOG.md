# Changelog

All notable changes to this project will be documented here.
Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)

## [Unreleased]

### Added
- Added the blog skeleton: markdown-pages.js as submodule, header, footer, menu and home page.
- Added excerpts of the seven newest posts on the home page, cut at `<!--more-->`, and an archive page listing all posts.
- Added a search over all posts.
- Added clickable tags: `#tag` in a post leads to all posts with that tag, the archive lists all tags.
- Added the publication date below the title of each post.
- Added an update date next to it, set with `<!--updated YYYY-MM-DD-->`.
- Added the 13 posts of the previous blog, blog.sanifair.xyz.
- Added the opening post "Re: It's Alive" about the move from the previous blog; the blog is in British English.
- Added the GitHub Pages workflow with custom domain blog.hm1b.de; pull requests are built without deploying.
- Added automatic merge of green Dependabot pull requests for the submodule and non-major GitHub Actions updates.
- Added Dependabot for the markdown-pages.js submodule (daily) and GitHub Actions (weekly).
