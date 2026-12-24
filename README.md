# PackageHunter — landing page

Static landing page for **PackageHunter**, the native macOS package manager.

```
app-website/
├── index.html          # single page, all sections
├── css/styles.css      # design tokens + all styling (light/dark)
├── js/main.js          # vanilla JS, no dependencies
└── img/app-icon.png    # the real app icon, exported from AppIcon.icon
```

## Run it

No build step. Open `index.html` directly, or serve the folder:

```sh
python3 -m http.server 8000 --directory app-website
```

`index.html` links the stylesheet and the script as `css/styles.css?v=1`
and `js/main.js?v=1`. Bump the number when you change either file, so
browsers pick the new version up instead of a cached one.

## Deploy

The folder is fully static — drop it on GitHub Pages, Netlify, Vercel, Cloudflare
Pages, or any web host. There are no external assets: no web fonts, no CDNs, no
analytics. The only network request the page ever makes is the one a visitor
clicks.

## Notes

- **Design language** follows the app: brand teal `#06B6D4` (the app icon hue),
  light/dark surfaces, hairline separators, generous radii, calm motion.
- **Support**: a slim strip above the nav links to Ko-fi. The nav itself has no
  room for the full label at laptop widths, so the strip carries it.
- **Theme**: follows the OS by default; the sun/moon button in the nav pins
  light or dark and remembers the choice in `localStorage`.
- **The hero window** is a live HTML mock of the app — click a package in the
  list to change the detail pane. It auto-rotates every few seconds and pauses
  when the tab is hidden.
- **The nav logo** is the real app icon: `AppIcon.icon` (Icon Composer)
  exported to `img/app-icon.png` with `ictool`. Re-export after icon changes:

  ```sh
  ictool AppIcon.icon --export-image --output-file img/app-icon.png \
    --platform macOS --rendition Default --width 64 --height 64 --scale 2
  ```

- **Icons**: the package managers use Font Awesome Free 7.3.1 (CC BY 4.0) —
  the `npm`, `python`, `swift` and `rust` brand marks, `mug-hot` for Homebrew
  and `bolt` for Bun. The artwork is inlined as SVG (no web font, no CDN) in
  `js/main.js` (`ICONS`) and in the app mock's sidebar in `index.html`.

- **Ask AI panel** is a scripted demo with a typing animation and verdict cards.
- **Motion** respects `prefers-reduced-motion`; the page renders fully with
  JavaScript disabled.

## Links used

- Repo: https://github.com/jwhijazi/packagehunter
- Releases: https://github.com/jwhijazi/packagehunter/releases/latest
- Installer: `curl -fsSL https://raw.githubusercontent.com/jwhijazi/packagehunter/main/install.sh | bash`
- Support: https://ko-fi.com/jwhijazi

Update the version string, release URL and download size in `index.html` when
cutting a new release.
