<h1>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="designs/logo/logo-dark.svg">
    <img src="designs/logo/logo.svg" alt="Impact" width="320">
  </picture>
</h1>

Ghost blogging theme using [Tailwindcss](https://tailwindcss.com/).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="designs/screenshot-dark.png">
  <img src="designs/screenshot.png" alt="Homepage of a site with the Impact theme: title and cover image, featured post, list of posts">
</picture>

# Design
Made for people who write about code. The site's accent colour is used as a highlighter pen on a plain page, so pick a bright one in Ghost Admin.

- Two homepage headers: the cover image beside the title, or full width behind it. Choose with "Homepage header".
- Light and dark: follows the reader's system, with a button to switch. Set "Color scheme" to Light or Dark to fix it. "Logo for dark mode" is for logos that disappear on a dark page.
- Table of contents on posts with three or more headings. "Table of contents" turns it off.
- Code blocks with line numbers, the language name and a copy button.

# Development
Needs Node.js 20.11 or newer.

```bash
npm install
npm run dev     # rebuild css and js on change
npm run zip     # production build + dist/impact.zip, ready to upload in Ghost
npm test        # check dist/impact.zip with Ghost's theme validator (gscan)
```

To try the theme in a local Ghost 6 (needs Docker):

```bash
mkdir -p dist && docker compose up -d --wait   # http://localhost:2368, admin at /ghost
npm run seed                                    # activate the theme, add test posts (login in scripts/seed.js)
docker compose down                             # stop; add -v to also delete the test site
```

Styles are in `assets/css` (colours and fonts at the top of `global.css`), scripts in `assets/js`. `assets/built` is generated: don't edit it by hand.

Translations are in `locales`, one file per language. To add one, copy `en.json`, translate the values, then run `node scripts/check-locales.js` to find missing texts.

# Libraries
- [Tailwindcss](https://tailwindcss.com/) - Structure and style.
- [SimpleLightbox](https://github.com/dbrekalo/simpleLightbox) - Lightbox for photogalleries.
- [Casper](https://github.com/TryGhost/Casper) - Infinite scroll and gallery resize.
- [Atkinson Hyperlegible](https://www.brailleinstitute.org/freefont/) - Fonts, included in `assets/fonts` ([license](assets/fonts/OFL.txt)).
- [highlight.js](https://highlightjs.org/) - Code highlighting, loaded from a CDN.

# License
Released under the [MIT license](LICENSE).
