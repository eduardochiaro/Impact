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

# Setup
You need Ghost 6.39 or newer, and a plan that allows custom themes if you use Ghost(Pro).

1. Download `impact.zip` from the [latest release](https://github.com/eduardochiaro/Impact/releases/latest). Don't unzip it.
2. In Ghost Admin, go to **Settings → Theme → Change theme → Upload theme**, choose the file and activate it.
3. Go to **Settings → Design & branding → Customize**. In the **Brand** tab, set:
   - **Accent color**: the highlighter pen. Bright colours work best.
   - **Publication logo**: shown in the header. Without one, the site title is shown.
   - **Publication cover**: the picture in the homepage header. Optional.
4. Go to **Settings → Title & description**. Both are shown at the top of the homepage.

## Theme settings
In **Settings → Design & branding → Customize**, on the **Theme** tab.

| Setting | What it does |
|---|---|
| Homepage header | Cover image beside the title, or full width behind it |
| Subscribe homepage banner | Large sign-up block at the end of the homepage |
| Subscribe homepage text | Text in that block |
| Subscribe post banner | Sign-up block at the end of posts |
| Table of contents | List of headings on posts that have three or more |
| Login header link | Account icon in the header |
| Show author | Authors on posts and in lists |
| Color scheme | Auto follows the reader's system and adds a switch. Light and Dark are fixed. |
| Logo for dark mode | Second logo, for when yours is hard to see on a dark page |

## Writing
- **Featured post**: the newest post marked as featured gets the large spot on the homepage.
- **Code**: type three backticks and the language in the editor, for example ` ```python `, then press Enter. The language name is shown above the code. Without a language, the colours are a guess.
- **Table of contents**: made from the *Heading 2* and *Heading 3* in the post.
- **Paid posts**: choose who can read a post in its settings. For everyone else, text above a *Public preview* divider stays readable and a box to subscribe or upgrade follows.
- **Social icons**: add your profiles in **Settings → Social accounts**. They show up in the footer.

# Help
Found a bug, or stuck on something? [Open an issue on GitHub](https://github.com/eduardochiaro/Impact/issues). Include your Ghost version, the theme version, the browser, and a link or screenshot if you can.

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
- [highlight.js](https://highlightjs.org/) - Code highlighting, included in `assets/built/highlight.js`.

# License
Released under the [MIT license](LICENSE).
