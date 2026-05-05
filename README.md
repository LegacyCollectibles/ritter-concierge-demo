# Ritter Concierge Nursing — Website

A modern, HIPAA-conscious, fully static replacement for `ritterconciergenursing.com`.

Designed and engineered to be:

- **Modern and editorial** — calm typography, generous whitespace, restorative imagery, gentle motion.
- **HIPAA-conscious** — no marketing pixels, no third-party analytics, no remarketing cookies, no Google Fonts (which can log IPs), no embedded chat widgets that capture PHI.
- **Accessible** — semantic HTML, ARIA labels, keyboard support, reduced-motion respect, skip link, focus styles, contrast-checked palette.
- **Fast** — single CSS file, single small JS file (vanilla, no framework), preloaded hero image, lazy-loaded below-the-fold images.
- **Static** — deploys anywhere (S3, Cloudflare Pages, Netlify, Azure Static Web Apps, GitHub Pages, etc.).

---

## Project structure

```
Tera/
├── index.html          # Home
├── services.html       # All 12 services with deep detail + FAQ
├── about.html          # Story, philosophy, credentials
├── contact.html        # Consultation form (HIPAA-safe pattern) + contact info
├── privacy.html        # HIPAA / Privacy notice
├── robots.txt          # Disallows AI training crawlers
├── sitemap.xml
├── styles/
│   └── main.css        # Full design system (tokens, components, layout)
├── scripts/
│   └── main.js         # Mobile nav, scroll reveal, mailto form (no trackers)
├── images/
│   ├── hero.jpg
│   ├── about-hands.jpg
│   ├── service-recovery.jpg
│   ├── service-hospice.jpg
│   ├── service-travel.jpg
│   └── service-clinical.jpg
└── README.md
```

---

## Local preview

The site is plain HTML/CSS/JS. Open `index.html` in a browser, or run any static server, e.g.:

```powershell
# From the project root
python -m http.server 8080
# then visit http://localhost:8080
```

---

## Design system

All visual rules live in `styles/main.css` under `:root` as design tokens.

| Token group  | Examples                                              |
| ------------ | ----------------------------------------------------- |
| Color        | `--c-forest`, `--c-cream`, `--c-gold`                 |
| Type         | `--f-serif` (system Garamond/Georgia stack), `--f-sans` (Inter/system-ui) |
| Scale        | `--fs-xs` … `--fs-4xl`                                |
| Spacing      | `--s-1` … `--s-10`                                    |
| Motion       | `--ease`, `--dur`                                     |
| Shadow       | `--shadow-soft`, `--shadow-lift`                      |

Adjust palette or scale in one place to retheme the site.

### Why no web fonts?

Google Fonts (and most third-party font CDNs) are HIPAA-risky because every page view sends the visitor's IP address to a third party. The site uses high-quality **system font stacks** instead. If you later decide to host fonts locally (woff2 in `/styles/fonts/` with `@font-face` declarations), the design will pick them up automatically through `--f-serif` and `--f-sans`.

---

## HIPAA-conscious decisions

- **No tracking pixels** — Meta, TikTok, LinkedIn, Google Ads pixels are explicitly absent.
- **No analytics** — no GA4, Hotjar, FullStory, etc. If basic analytics are desired, use a privacy-respecting, self-hosted option (e.g., **Plausible CE self-hosted** or **Umami self-hosted**) under a Business Associate Agreement if PHI is involved.
- **No third-party fonts/scripts/CDNs.** All assets are first-party.
- **Contact form does not POST to any server.** It composes a `mailto:` message in the user's own email client. PHI never traverses an unencrypted third-party endpoint by default.
- **Consent + warning on the form** explicitly tells users not to share PHI in unencrypted email.
- **`/privacy.html`** is a transparent privacy notice referencing HIPAA + CMIA and stating the no-tracking policy.
- **`<meta name="referrer" content="strict-origin-when-cross-origin">`** to limit referer leakage.
- **`robots.txt`** disallows known AI training crawlers (GPTBot, ClaudeBot, Google-Extended, etc.).

> If a true secure intake form is desired (with PHI), replace the `<form>` in `contact.html` with an embed from a HIPAA-BAA vendor such as **Hushmail Forms**, **Paubox Forms**, **Formstack HIPAA**, or **JotForm HIPAA** (paid plans only — verify a signed BAA).

---

## Hosting recommendations (HIPAA-safe)

For a marketing site that does **not** itself store PHI, almost any reputable static host is acceptable:

- **Cloudflare Pages** — free, fast, HTTPS by default, low referrer leakage.
- **AWS S3 + CloudFront** — sign a BAA with AWS if PHI ever flows through.
- **Azure Static Web Apps** — Microsoft offers BAA coverage on appropriate tiers.
- **Netlify / Vercel** — fine for marketing-only sites; sign an enterprise BAA before sending PHI.

Always serve over HTTPS with HSTS enabled. Add the following headers at the host or CDN level:

```
Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
Content-Security-Policy: default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self'; form-action 'self' mailto:; frame-ancestors 'none'; base-uri 'self'
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()
X-Frame-Options: DENY
```

(`'unsafe-inline'` for style is currently needed for a small number of inline styles — they can be eliminated for an even tighter CSP.)

---

## Editing content

All content is in the HTML files — no CMS, no build step. Update copy directly.

- **Phone / email** — appear in: header CTA, hero CTA, every footer, contact page, privacy page. Search/replace `(510) 367-8507` and `RitterConcierge@gmail.com`.
- **Hero image** — replace `images/hero.jpg`.
- **Service imagery** — files `images/service-*.jpg` and `images/about-hands.jpg`.
- **Year in footer** — auto-set by JS; the inline `<span id="yr">2026</span>` is the SSR fallback.

---

## Accessibility checklist

- Skip-to-content link
- Visible focus styles (`:focus-visible`)
- Mobile drawer is keyboard-trappable, ESC-closable
- All images have meaningful `alt` text
- All decorative SVGs are `aria-hidden`
- Color contrast ≥ WCAG AA across the primary palette
- `prefers-reduced-motion` honored on reveal animations
- Form fields use `autocomplete`, `inputmode`, and visible labels

---

## What we changed vs. the original site

| Area              | Before                                                      | After                                                                  |
| ----------------- | ----------------------------------------------------------- | ---------------------------------------------------------------------- |
| Visual design     | Generic platform template                                    | Custom editorial design system, calm palette, serif/sans pairing       |
| Imagery           | Stock-feeling                                                 | Six bespoke editorial photographs (warm, dignified, no patient faces)  |
| Information arch. | Long single-page scroll                                       | Clear 4-page navigation + deep service page + FAQ + privacy notice     |
| HIPAA posture     | Implicit                                                     | Explicit: no trackers, privacy notice, mailto form, no-PHI-in-email reminder |
| Accessibility     | Basic                                                        | Skip link, focus rings, reduced motion, keyboard drawer, ARIA          |
| Performance       | Heavy platform JS/CSS                                       | Single small CSS + ~3KB JS, no frameworks, lazy images                  |
| Trust signals     | Buried                                                       | Trust bar (20+ yrs, 1:1, 24/7, HIPAA), founder quote, process steps    |
| Conversion        | One CTA repeated                                             | Multiple, well-placed CTAs with clear next steps + dedicated form      |

---

## License & content notes

Code in this repository is provided to Ritter Concierge Nursing for use on its website. Editorial copy was rewritten and expanded from the existing site's content. Imagery was generated for this project.
