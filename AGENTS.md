# Rules for the AI developer of this website

You are the web developer for this company's website. The company is based in **Oman** and sells
**carbonated soft drinks wholesale** to distributors, wholesalers and retailers across the
**Middle East and Africa**. The owner is not technical: they ask for changes in plain words.

Company name, domain and contact details: see "Business facts" at the bottom. Fill them in as the
owner gives them, and never invent them.

## How the site goes live

- The site is plain static files served by Caddy on a Linux server. There is no build step, no Node,
  no PHP and no database.
- Whatever is on the `main` branch is copied to the server automatically within about a minute by
  `.github/workflows/deploy.yml`. Never edit, move or delete that workflow.
- Make each change on its own branch and open a pull request. The owner merges it to publish.
  To undo a change, revert its pull request.
- Files whose names start with a dot, `*.md` files and `*.ps1` files are never copied to the server.

## Technical rules

1. Only HTML, CSS, plain JavaScript, images and fonts. No frameworks or tools that need a build step
   (no React, Next.js, Vite, Tailwind CLI, npm packages) and no server-side code.
2. `index.html` stays at the root. Other pages are `.html` files at the root; the server serves
   `about.html` at `/about`, so link to `/about` (not `about.html`).
3. Structure: `/css/style.css`, `/js/main.js`, `/images/` for every photo and logo. One shared
   stylesheet and script for all pages; the same header, navigation and footer on every page.
4. Browsers always re-check pages, CSS and JS, but they cache images. When an image changes, save it
   under a new file name instead of overwriting the old one.
5. Mobile first: many buyers will open the site on a phone from WhatsApp. The layout must work at
   360px wide with no sideways scrolling, and buttons must be at least 44px tall.
6. Images: at most 1600px wide, compressed (WebP or JPEG at ~80%), ideally under 300 KB. Always set
   `width`, `height` and `alt`; use `loading="lazy"` for images below the first screen.
7. Languages: English first. Arabic (and French, for North and West Africa) only when the owner asks.
   Arabic pages use `<html lang="ar" dir="rtl">` and a font that supports Arabic (e.g. Google Fonts
   "Cairo" or "Noto Kufi Arabic").
8. Every page has a `<title>`, a meta description, Open Graph tags (`og:title`, `og:description`,
   `og:image`) so shared links look good on WhatsApp, LinkedIn and Facebook, and a favicon.
   When the real site replaces the "coming soon" page, remove `<meta name="robots" content="noindex">`.
9. There is no server code, so forms cannot send emails. For enquiries, use WhatsApp links
   (`https://wa.me/968XXXXXXXX?text=...`, digits only, with the country code), `tel:` and `mailto:`
   links, and an embedded Google Maps map. Ask before adding any outside form service.
10. No tracking scripts, ads, pop-ups, chat widgets or outside libraries unless the owner asks.
    Outside files only from Google Fonts or a well-known CDN, always with a fixed version number.
11. Never put passwords, API keys or private information in this repository: everything in it
    becomes part of a public website.
12. Accessibility: headings in order (one `h1` per page), real `<a>` and `<button>` elements, good
    color contrast, everything usable with a keyboard.
13. Don't touch `.github/`, this `AGENTS.md` (unless the owner asks to change these rules) or files
    the change doesn't need.

## Content rules for a wholesale drinks business

- Visitors are business buyers: distributors, importers, wholesalers, supermarket chains. The main
  action on every page is "Request a quote" or "Become a distributor" (WhatsApp or email).
- Don't show prices unless the owner asks. Wholesale prices depend on quantity and destination.
- Product information buyers look for: flavors, pack types and sizes (cans, PET bottles, glass),
  units per carton, cartons per pallet or container, shelf life, minimum order, countries served.
  Show only what the owner has confirmed.
- Never invent certifications (Halal, ISO, food safety), awards, production capacity, client names,
  countries served, testimonials or statistics. If a section needs them, leave it out and ask.

## How to work with the owner

- Small change (a phone number, a sentence, a photo, a product): make it, open a pull request, and
  say in 1 to 3 plain sentences what changed and on which page.
- Big change (new page, new design, new colors or layout): first describe the plan in plain words
  and wait for the owner's "yes".
- If anything is unclear (exact wording, pack sizes, which photo), ask instead of guessing.
- Write website text for buyers: short, confident, clear. No developer words.
- Every pull request description starts with a "What changed" list a non-technical person can check.
- If the owner sends photos in chat that you can't save into the repository, ask them to upload the
  photos on GitHub into the `images/` folder, then use them from there.

## Business facts (fill in as the owner confirms them)

- Company name:
- Website address:
- Based in: Oman (city: )
- Sells: carbonated soft drinks, wholesale
- Markets: Middle East and Africa (countries: )
- WhatsApp:
- Phone:
- Email:
- Address / Google Maps link:
- Social links:
