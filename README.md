# Sooraj Sathyanarayanan · profincognito.me

The source for my personal portfolio, security and privacy research, open-source work, and writing. Built with [Hugo](https://gohugo.io/) and [WonderMod](https://github.com/Wonderfall/hugo-WonderMod).

[Website](https://profincognito.me/) · [GitHub Pages mirror](https://ianonymous3000.github.io/Pr0f3ss0r-1nc0gn1t0/) · [Google Scholar](https://scholar.google.com/citations?user=NwIwfYkAAAAJ) · [RSS](https://profincognito.me/index.xml)

[![GitHub Pages deployment](https://github.com/iAnonymous3000/Pr0f3ss0r-1nc0gn1t0/actions/workflows/gh-pages.yml/badge.svg)](https://github.com/iAnonymous3000/Pr0f3ss0r-1nc0gn1t0/actions/workflows/gh-pages.yml)

## Explore

| Section | What you will find |
| --- | --- |
| [Investigations](https://profincognito.me/investigations/) | Reports, corrections and maintainer responses |
| [About](https://profincognito.me/about/) | Background, teaching, talks, short bio and press coverage |
| [Research](https://profincognito.me/research/) | Publications, security analysis and research support |
| [Projects](https://profincognito.me/projects/) | Open-source projects and contributions |
| [Tools](https://profincognito.me/tools/) | A searchable directory of privacy and security tools |
| [Writing](https://profincognito.me/blog/) | Practical guides and writing on security, privacy and digital rights |
| [Chess](https://profincognito.me/chess/) | Chess writing and competitive experience |

## Develop locally

Install Git and **[Hugo Extended 0.167.0](https://github.com/gohugoio/hugo/releases/tag/v0.167.0)**, the version used by the deployment workflow and verified for this site.

```bash
git clone --recurse-submodules https://github.com/iAnonymous3000/Pr0f3ss0r-1nc0gn1t0.git
cd Pr0f3ss0r-1nc0gn1t0
hugo version
hugo server --disableFastRender
```

Open the local address printed by Hugo. Add `-D` to the server command to preview draft content.

For an existing checkout, initialize the theme before building:

```bash
git submodule update --init --recursive
```

## Build

Build the primary site into `public/`:

```bash
hugo --ignoreCache --gc --minify --printPathWarnings --cleanDestinationDir
```

Check the GitHub Pages project path with a separate build into `public-mirror/`:

```bash
hugo --ignoreCache --gc --minify --printPathWarnings --cleanDestinationDir \
  --baseURL "https://ianonymous3000.github.io/Pr0f3ss0r-1nc0gn1t0/" \
  --destination public-mirror
```

Both output directories are ignored by Git. Check links, images and assets on both builds when changing templates or URL handling.

### Portfolio checks

After building both destinations, run the offline regression checks with Node.js 22.7 or newer. The checks use the theme’s existing Fuse library. No package installation is needed.

```bash
node tests/portfolio.mjs public public-mirror
```

The checks cover search, DOI links, disclosures, homepage links, Chess photos, paused donation options, feed selection and date order. Also test the mobile menu with Tab, Enter, Space and Escape, check both color schemes and try a long article at phone width. In Tools, filter for Brave and tab through the results. The order should match the screen for both relevance and alphabetical sorting. Clearing the filter should restore the original category and card order.

### Updating the portfolio

- Files in `content/investigations/` separate the date of the write-up from the month of the underlying work. Keep links to the original report and any response or correction. The homepage reads the featured page path from `content/_index.md`.
- Record pages in Projects and Research have a `recordType`. Link them from their section introduction. For software and contributions, set `date` to the date the profile was written. Give a separate `eventMonth` for historical work when useful. The publication shortcode reuses the citation and author list from the paper page.
- Direct crypto donations are paused. The Support shortcode and the two static mount exclusions keep those details out of the rendered site. Restore the section and assets together only after both destinations have been verified privately.
- Use `braveProduct: true` on directory entries for Brave products. This displays the same affiliation in the directory and on the detail page.
- For articles that disclose an affiliation in the body, set `summaryDisclosure` to the short note readers should see in search and RSS summaries. The note stays separate from search scoring and the full article.
- Use `exactSearchTerms` for complete search phrases that should match one page. Use `searchTerms` for keywords that should also participate in partial and fuzzy matching.
- The `chess-photo` shortcode generates two local WebP sizes from the original PNGs in `static/images/content/`. Keep the original names so existing photo links continue to work.
- `archiveRecord: true` marks a date by which a piece was in the archive. These dates order the archive and appear as month and year. They are excluded from publication dates in feeds and structured data. A guide’s archive date does not certify that it was retested.

## Deployment

- **Primary:** [profincognito.me](https://profincognito.me/) is hosted on Cloudflare Pages. The repository's primary header configuration is in [`static/_headers`](static/_headers).
- **Mirror:** [GitHub Pages](https://ianonymous3000.github.io/Pr0f3ss0r-1nc0gn1t0/) is deployed by [`.github/workflows/gh-pages.yml`](.github/workflows/gh-pages.yml). The workflow checks out the theme submodule, verifies the Hugo download checksum, builds for the project URL, uploads the `public/` directory as a Pages artifact, and deploys it with `actions/deploy-pages`.

The mirror workflow runs on qualifying pushes to `main` and can also be started manually from Actions. Changes limited to `README.md`, `LICENSE` or `images/` are excluded by its path filter.

## Search metadata

The primary search URL is `https://profincognito.me/`, configured through `params.canonicalBaseURL`. The mirror keeps its own working navigation and assets while its canonical links, sitemap and structured identities point to the primary site. Paginated lists retain their distinct page URLs.

Metadata helpers live in [`layouts/partials/seo/`](layouts/partials/seo/). The homepage and About use the same author identifier. Articles reference that identity. Search results, error pages and empty taxonomies carry a noindex directive. The sitemap and structured metadata omit modification timestamps.

Hugo generates `llms.txt` from the published profile, investigations, project records and papers. The index is optional. Keep the primary evidence linked in ordinary HTML. Set `codeRepository` only for projects I authored. For papers, check `paperAuthors` in publisher order, `paperDate` against the publication record, and the DOI, volume title and page range before rebuilding. The same fields supply the citation tags, structured data and feed credits.

## Repository layout

| Path | Purpose |
| --- | --- |
| [`content/`](content/) | Markdown pages, articles, projects and tools entries |
| [`layouts/`](layouts/) | Theme overrides, RSS feeds, structured metadata and image rendering |
| [`assets/css/extended/`](assets/css/extended/) | Site-specific styles |
| [`assets/js/`](assets/js/) | Browser-side search, theme behavior and tools filtering |
| [`static/`](static/) | Images, icons, fonts, security metadata and other copied assets |
| [`themes/hugo-WonderMod/`](themes/hugo-WonderMod/) | The pinned WonderMod theme submodule |
| [`config.yml`](config.yml) | Hugo configuration, navigation and site metadata |

Site search uses a generated JSON index, and tools filtering runs in the browser. See the [privacy policy](https://profincognito.me/privacy/) for hosting and data-handling details.

## Contributions and security

Corrections, broken-link reports and focused improvements are welcome through [issues](https://github.com/iAnonymous3000/Pr0f3ss0r-1nc0gn1t0/issues) and pull requests. Read the [contribution guide](CONTRIBUTING.md) for tool-submission criteria and validation expectations.

For vulnerabilities, follow [`SECURITY.md`](SECURITY.md) and the published [security contact information](https://profincognito.me/.well-known/security.txt). Keep sensitive details out of public issues.

## License

- Website source code: [GNU Affero General Public License v3.0](LICENSE).
- Content and articles: [Creative Commons Attribution-ShareAlike 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
- WonderMod theme: [MIT License](https://github.com/Wonderfall/hugo-WonderMod/blob/3b0ee00eb05135a162fdb83de65576b968bab4f0/LICENSE), retaining its upstream attribution.
