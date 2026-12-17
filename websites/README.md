# Pre-launch website drafts (UAT)

Two drafts for user acceptance testing on Vercel before any domain is registered.

| Folder | What it is |
| --- | --- |
| `auditrax/` | AUDITRAX, a B2B IT consulting and software house in Ho Chi Minh City. Built from the Figma file "AUDITRAX – Website UI Journey v1" with Next.js 16 and next-intl: 7 pages in English (`/en/...`) and Vietnamese (`/vi/...`), exported as static HTML. |
| `limitless-path/` | Limitless Path, a clothing and apparel brand. Plain HTML, CSS and JavaScript, no build step. Lookbook, product viewer, kit builder and bag. |

Both sites send `noindex` (meta tag, `X-Robots-Tag` header and `robots.txt`) so search engines don't list a draft.

## Run locally

```sh
# AUDITRAX (needs Node.js 20.9 or later)
cd websites/auditrax
npm install
npm run dev            # http://localhost:3000/en/
npm run build          # static site in out/

# Limitless Path
cd websites/limitless-path
python3 -m http.server 8000   # http://localhost:8000
```

AUDITRAX settings live in `auditrax/src/site.config.ts`: the site address, contact email, the UAT switch
(red draft strip and `noindex`), and the company registration (ERC) details, which stay hidden in the footer
until `registration.issued` is set to `true`. All page text is in `auditrax/messages/en.json` and `vi.json`.

## UAT links

| Site | URL | Vercel project |
| --- | --- | --- |
| AUDITRAX | https://auditrax-uat.vercel.app | `auditrax-uat` |
| Limitless Path, second draft (this folder) | https://limitless-path-v2-uat.vercel.app | `limitless-path-v2-uat` |
| Limitless Path, first draft (earlier prototype, not in this repo) | https://limitless-path-uat.vercel.app | `limitless-path-uat` |

## Deploy to Vercel

Each folder is its own Vercel project with the framework preset set to "Other".
AUDITRAX builds with `npm run build` and serves `out/` (set in `auditrax/vercel.json`);
Limitless Path has no build step. With the Vercel CLI: `cd websites/auditrax && vercel --prod`.

The current UAT deployments were made without the CLI. Each deployment uploads only a `vercel.json`
whose build command downloads this repository at a fixed commit from GitHub, then builds (AUDITRAX)
or serves (Limitless Path) the site folder. To publish a newer commit that way, change the commit hash
in that build command.
Simpler long term: install the Vercel GitHub app on this repository so each push deploys on its own.

## What is placeholder content

### AUDITRAX
- Headings, offers, steps, navigation and the Vietnamese strings shown in the Figma file are used word for word.
  Text the Figma file did not include is draft copy to confirm: the card summaries, the supporting-capability
  descriptions on the Services page, page intros, the CTA band sentence, and most of the Vietnamese translation
  (needs a native speaker's review).
- `hello@auditrax.vn` comes from the Figma file; it will not receive mail until the domain is registered.
- The contact form validates input but sends nothing. Connect it to an email service or CRM before launch.
- Privacy Policy and Terms of Use are placeholders marked "Draft for legal review".
- Icons are from the Lucide set, matching the icon names in the Figma components (Database, Shield Check, Users, Zap, Chart).
- No tracking, analytics or cookie banner, as the journey's guardrails specify.

### Limitless Path
- Products, prices, sizes and stock are sample data in `limitless-path/data.js`. Edit that one file to change the catalogue.
- Garments are SVG illustrations drawn in `garments.js`, standing in for product photography.
- Checkout is disabled; the bag is stored in the visitor's browser only. The newsletter form sends nothing.
- Product claims (materials, repairs for life, 60-day returns) are draft copy for the brand owner to confirm.

## UAT checklist

AUDITRAX
- [ ] `/` opens the English home page (or Vietnamese if the browser language is Vietnamese)
- [ ] EN | VI switch keeps you on the same page in the other language
- [ ] Every page has the header, the "Request consultation" button and the footer with Privacy Policy, Terms of Use and hello@auditrax.vn
- [ ] Contact form: empty submit shows an error on each required field; the consent box starts unticked; a valid submit shows "Request received"
- [ ] Mobile menu opens and closes (also with Escape)

Limitless Path
- [ ] Hero wordmark stretches once on load and fills the width
- [ ] Lookbook: scrolling walks along the trail; km and altitude readout follows the figures
- [ ] "Lay out this kit" loads that look into the kit builder
- [ ] Product viewer: arrows, thumbnails and (on phones) swiping change product; colours and sizes update; sold-out sizes can't be picked
- [ ] Add to bag without a size shows "Choose a size first"
- [ ] Bag: change size and quantity, remove items, subtotal updates, Escape closes it
