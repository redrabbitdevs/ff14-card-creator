# Aethercard

A browser-based Final Fantasy XIV (FF14 / FFXIV) character card editor. Create cards with themed layouts, portraits, job icons, stickers, and character details. Preview the canvas live and export images, video where supported, or portable card ZIPs.

**Try it online** at [Aethercard](https://redrabbitdevs.github.io/ff14-card-creator/). Support the project on [Ko-fi](https://ko-fi.com/redrabbitdevs).

## Run locally

Use Node.js 20 or later and npm. No package installation is required.

```sh
npm start
```

Open [http://127.0.0.1:8080](http://127.0.0.1:8080). Set `PORT` to change the port. The app needs an HTTP server because it loads local icon files and the ZIP library.

## Project commands

- `npm run build` verifies the bundled JSZip browser distribution and license.
- `npm test` checks script syntax, the icon files, and entry-point references.
- `npm start` checks the bundled vendor assets and serves the app locally.

For static hosting, run the build and deploy the contents of `public/`. The bundled vendor files are included in the repository.

## Features

- Live canvas preview, multiple card designs, front/back layouts where available, and adjustable colors and typography.
- Portrait uploads, image adjustments, collage placement, stickers, and decorative effects.
- Photo position, zoom, rotation, and flips are saved independently for each design and each Collage photo. The uploaded image files are shared across designs.
- Seven bundled job icon sets with centered artwork, plus a separate set for uploaded icons.
- English, Japanese, French, and German editor and built-in card labels. Choose a language in the header. The preference is saved in the browser, and player-written text stays as entered.
- Character details, jobs, levels, interests, availability, and a local card library.
- Lodestone text or bookmark import with local parsing.
- PNG previews, browser-dependent video export, and ZIP import/export with images and icons.
- Share to X prepares the visible card side as a PNG and opens the composer with #FF14 and #FF14キャラカード. Supported devices can share the image and hashtags through the system share sheet. The X composer link copies the image when clipboard access is available, so you can paste it into the post. You can also download the PNG and attach it manually.

## Sharing on X

The X composer is prefilled with `#FF14 #FF14キャラカード`, with two line breaks before the hashtags to leave room for your own text. The site URL is left out of the post. Use the device share sheet where available, or paste the copied card image into the composer with Ctrl+V or Cmd+V. If clipboard access is unavailable, download the PNG and attach it in X.

## Project layout

```text
public/
  index.html            Editor markup
  styles/app.css        Responsive styles
  scripts/app.js        Editor state, rendering, and interactions
  scripts/icon-assets.js
  assets/icons/         Extracted PNG icons
scripts/                Build and local server
tests/                  Node.js project checks
docs/                   Asset notes and enhancement ideas
```

## Privacy and compatibility

Cards and drafts are stored in the browser's local storage. Browser storage can be cleared or exceed its quota, so keep important cards as ZIP backups. No account or application server is required. Google Fonts is optional and uses system fallbacks if unavailable. Lodestone bookmark import runs on the profile page when the user invokes it. Video export depends on browser recording support.

The original HTML's optional host-specific AI and download hooks are disabled for standalone use. Character text parsing remains local. See [asset notes](docs/ASSETS.md) for attribution and rights considerations.

The site provides a static social preview through Open Graph and X Card metadata. X controls when it fetches and displays the preview, including whether it appears in the composer. The current card image stays in the browser until you share or download it. Attaching an image directly through the X API would require an authorized X integration. The composer link cannot attach a local image automatically.

The bundled social preview can be regenerated with `python3 scripts/build-social-preview.py`. This optional artwork tool requires Pillow and the DejaVu fonts at `/usr/share/fonts/truetype/dejavu`.

## Future work

See [enhancement ideas](docs/ENHANCEMENTS.md) for suggested improvements.

## GitHub Actions

The Project checks workflow runs the build verification and tests on pushes and pull requests. It also uploads the static site as an artifact on pushes to `main` and on manual runs from the Actions tab. Download `aethercard-static-site` from the workflow run to host the site elsewhere.

The [Pages workflow](.github/workflows/pages.yml) tests and deploys `public/` to [GitHub Pages](https://redrabbitdevs.github.io/ff14-card-creator/) on pushes to `main`. It can also be run manually from the Actions tab on `main`. Set the Pages publishing source to GitHub Actions. Review the artwork rights described in [asset notes](docs/ASSETS.md).

## Icon alignment

The [per-icon alignment audit](docs/icon-alignment-audit.md) lists the drawing adjustments for every job in each set. Run `npm run audit:icons` to regenerate it after changing the icon assets or alignment logic. Run `npm run check:icons` to check it.
