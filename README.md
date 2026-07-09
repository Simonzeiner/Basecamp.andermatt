# Basecamp Andermatt

German-first bilingual website for the Basecamp Andermatt Eco Lodge at 1508 m in the Swiss Alps.

## Features

- Responsive German and English pages
- Local, optimized Basecamp photography
- Room, pricing, activity, arrival, gallery, FAQ, and inquiry sections
- Date and minimum-stay validation with a pre-filled email inquiry
- Keyboard-accessible navigation, season tabs, lightbox, and reduced-motion support
- Canonical links, hreflang, Open Graph, sitemap, robots, and LodgingBusiness JSON-LD
- No framework, build step, third-party script, or runtime dependency

## Structure

```text
.
|-- index.html
|-- en/index.html
|-- assets/images/
|-- css/style.css
|-- js/main.js
|-- robots.txt
`-- sitemap.xml
```

## Local preview

```bash
python3 -m http.server 4173
```

Open `http://localhost:4173/`.

## Deployment

The production metadata targets [basecamp-andermatt.com](https://www.basecamp-andermatt.com/). Deploy the repository root as a static site and point the domain to the selected hosting provider.
