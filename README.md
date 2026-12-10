# ismailbalci.dev

Personal site of Ismail Balci — security researcher and computer engineering student.
Static HTML/CSS, no build step, no third-party requests.

## Run locally

```
python3 -m http.server 8766
```

Then open `http://localhost:8766`.

## Structure

```
index.html    one page, five sections
styles.css    light + dark theme, driven by CSS custom properties
script.js     current year, theme toggle (localStorage)
fonts/        self-hosted woff2 subsets
_headers      security headers sent by Cloudflare Pages (CSP, HSTS, frame and
              permissions policy); the CSP pins the one inline script by hash
```

## Fonts

DM Sans, DM Mono and Instrument Serif are served from `fonts/`, split into `latin`
and `latin-ext` subsets and selected with `unicode-range`. Nothing is requested from
Google Fonts or any other third party. The fonts are licensed under the
SIL Open Font License 1.1; the licence texts are in `fonts/`.

## Deploy

Cloudflare Pages, connected to this repository. Framework preset: none,
no build command, output directory `/`.
