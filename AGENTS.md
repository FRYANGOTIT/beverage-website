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
- Until the domain is ready, the site is also published on GitHub Pages at
  https://fryangotit.github.io/beverage-website/ by `.github/workflows/pages.yml`, which also runs
  on every push to `main`. Never edit, move or delete that workflow either.
- Make each change on its own branch and open a pull request. The owner merges it to publish.
  To undo a change, revert its pull request.
- Files whose names start with a dot, `*.md` files and `*.ps1` files are never published.

## Technical rules

1. Only HTML, CSS, plain JavaScript, images and fonts. No frameworks or tools that need a build step
   (no React, Next.js, Vite, Tailwind CLI, npm packages) and no server-side code.
2. `index.html` stays at the root. Other pages are `.html` files at the root, with no subfolders
   for pages; the server serves `about.html` at `about`, so link to `about` (not `about.html`).
   Link to the home page with `./`.
3. Structure: `css/style.css`, `js/main.js`, `images/` for every photo and logo. One shared
   stylesheet and script for all pages; the same header, navigation and footer on every page.
   Always use relative addresses without a leading slash (`images/logo.png`, not
   `/images/logo.png`): the GitHub Pages preview lives under `/beverage-website/`, and a leading
   slash breaks every image, style and link there.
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

Confirmed by the owner on 2027-01-02 unless marked "to confirm".

- Company name: Hormuz Beverages. Brand on the bottles: HORMUZ / هرمز
- Arabic company name (to confirm exact wording): بوابة هرمز للغذاء والأعمال
- Website address: (not chosen yet)
- Based in: Oman (city: to confirm). Made in Oman.
- Why buyers choose us: tasty and refreshing drinks, made in Oman for the Omani and regional market,
  Halal certified, produced according to the Oman Ministry of Health food safety regulations.
- Markets now: Oman, UAE (Dubai), Yemen, Somalia.
- Target markets: Africa, the Gulf (GCC) and the Arab countries.
- Certifications: Halal certificate. Works according to the Oman Ministry of Health food safety
  regulations. Nothing else may be claimed.
- Minimum order: discussed on contact (don't show a number).
- WhatsApp: (to confirm)
- Phone: (to confirm)
- Email: (to confirm)
- Address / Google Maps link: (to confirm)
- Instagram: https://www.instagram.com/hormuz.bevoman

## Products

"Carbonated flavored drink" (Arabic on the label: مشروب غازي منكه), 275 ml glass bottles.

Flavors:
1. Sparkling water (unflavored)
2. Pomegranate (رمان)
3. Blackcurrant (توت بري)
4. Blue Hawaii (confirmed name; the label art shows a surfing octopus)
5. Pink Mojito (موهيتو وردي)
6. Lebanese Lemonade (ليموناضة لبنانية)
7. Coffee Cola (no photo yet)
8. Mango Peach (no photo yet)

Packs: 6-bottle pack or 12-bottle pack; cartons of 12 bottles.

## Brand look

- Logo: `images/logo-mark.png` is the round logo (teal circle, orange Arabic calligraphy "هرمز")
  cut out on a transparent background, 512 px. Use this one everywhere.
  `images/logo-hormuz.png` is the original artwork (with pale background swirls and the words
  "CARBONATED WATER"); keep it as the source, don't use it on pages.
  Also made from it: `favicon.png`, `apple-touch-icon.png`, and `og-image.jpg` (1200x630 picture
  shown when the site is shared on WhatsApp and social media).
- Colors from the logo: teal `#179486`, orange `#F3941F`, pale teal for backgrounds (about
  `#E8F4F2`), lots of white. Each flavor has its own label color (pomegranate red, blackcurrant
  purple, blue, pink, lemonade green), which suits product cards.
- Style the owner wants: light colors, playful and interactive, like the Lebanese carbonated
  drinks brand Freez (F-R-E-E-Z). Take inspiration only; don't copy its text, images or layout.
  The labels have cartoon mascots (parrot, octopus, lemon, strawberry, DJ berry).

## How the current site is built

- One page, `index.html`, with sections: hero (flavor switcher with an animated bottle and rising
  bubbles), Our drinks (8 flavor cards), Hormuz moments (photo carousel), Why Hormuz, Markets
  (Oman, UAE, Yemen, Somalia on a sketch map), Wholesale (pack builder and specs), Become a
  distributor (enquiry builder), footer.
- The 8 flavor cards in "Our drinks" are the only place flavors are defined (name, Arabic name,
  description, `data-color`, `data-soft`, `data-icon`, `data-short`). The hero switcher, the pack
  builder and the enquiry form all read them. To add, rename or recolor a flavor, edit its card.
  Arabic names are shown only for the flavors whose Arabic name appears on the label.
- The bottles are drawn in code (`bottleSVG` in `js/main.js`), not photos. If the owner sends
  product photos on a white background, they can replace or sit next to the drawings.
- Contact buttons: `CONTACT` at the top of `js/main.js`. When the owner confirms a WhatsApp number
  or email, fill it in there and the "Send on WhatsApp" / "Send by email" buttons appear in the
  enquiry form. Also add them to the footer.
- At launch on the real domain: remove `<meta name="robots" content="noindex">` and change the
  `og:image` address from the GitHub Pages preview to `https://<domain>/images/og-image.jpg`.
- Animations respect the visitor's "reduce motion" setting; keep that when adding new ones.

## Photos in `images/`

| File | Shows |
|---|---|
| `blue-hawaii-beach.jpg` | Blue bottle on a beach bag in the sand, sunglasses |
| `four-flavors-on-cooler.jpg` | Lemonade, blue, pink mojito and blackcurrant bottles on a cooler lid |
| `pink-mojito-and-blue-hawaii-cheers.jpg` | Two hands toasting pink and blue bottles, palm tree |
| `pomegranate-palm-sky.jpg` | Pomegranate bottle held up against the sky and a palm tree |
| `lebanese-lemonade-hand.jpg` | Lebanese Lemonade bottle held out toward the camera |
| `cooler-with-ice.jpg` | Red cooler full of ice and bottles, picnic blanket |
| `lineup-four-flavors-indoor.jpg` | Eight bottles in a row indoors (phone photo: use small or not at all) |

All photos are portrait, 1066x1600 or 1200x1600, under 200 KB.
