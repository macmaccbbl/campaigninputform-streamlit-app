# Pre-launch website drafts (UAT)

Two drafts for user acceptance testing on Vercel before any domain is registered.

| Folder | What it is |
| --- | --- |
| `auditrax/` | AUDITRAX, a B2B IT consulting and software house in Ho Chi Minh City. Built from the Figma file "AUDITRAX – Website UI Journey v1" with Next.js 16 and next-intl: 7 pages in English (`/en/...`) and Vietnamese (`/vi/...`), exported as static HTML. |
| `limitless-path/` | Limitless Path, a clothing and apparel brand. v1 draft built from a new shopper journey (`limitless-path/JOURNEY.md`) with Next.js 16, English only: home, shop, 8 product pages, lookbook, kit builder, bag, test checkout and confirmation, plus size guide, repairs, story, help, legal and a UAT journey map. Exported as static HTML. |

Both sites send `noindex` (meta tag, `X-Robots-Tag` header and `robots.txt`) so search engines don't list a draft.

## Run locally

```sh
# Both sites need Node.js 20.9 or later
cd websites/auditrax           # or websites/limitless-path
npm install
npm run dev            # http://localhost:3000 (AUDITRAX opens at /en/)
npm run build          # static site in out/
```

AUDITRAX settings live in `auditrax/src/site.config.ts`: the site address, contact email, the UAT switch
(red draft strip and `noindex`), and the company registration (ERC) details, which stay hidden in the footer
until `registration.issued` is set to `true`. All page text is in `auditrax/messages/en.json` and `vi.json`.

Limitless Path settings live in `limitless-path/src/site.config.ts` (site address, contact email, UAT switch,
chapter name). The catalogue (products, colours, sizes, sold-out sizes, looks, size charts, delivery rates) is
`limitless-path/src/lib/catalog.ts`; the garment drawings are `limitless-path/src/lib/garments.ts`.

## UAT links

| Site | URL | Vercel project |
| --- | --- | --- |
| AUDITRAX | https://auditrax-uat.vercel.app | `auditrax-uat` |
| Limitless Path, v1 journey draft (this folder) | https://limitless-path-v2-uat.vercel.app | `limitless-path-v2-uat` |
| Limitless Path, UAT journey map | https://limitless-path-v2-uat.vercel.app/journey/ | `limitless-path-v2-uat` |
| Limitless Path, first draft (earlier prototype, not in this repo) | https://limitless-path-uat.vercel.app | `limitless-path-uat` |

## Deploy to Vercel

Each folder is its own Vercel project with the framework preset set to "Other".
Both build with `npm run build` and serve `out/` (set in each folder's `vercel.json`).
With the Vercel CLI: `cd websites/auditrax && vercel --prod` (or `websites/limitless-path`).

The current UAT deployments were made without the CLI. Each deployment uploads only a `vercel.json`
whose build command downloads this repository at a fixed commit from GitHub, then builds the site
folder. To publish a newer commit that way, change the commit hash in that build command.
The earlier plain-HTML second draft of Limitless Path is still reachable from that project's deployment
history in Vercel.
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
- The Figma file "Limitless Path – Website draft v1" was empty, so the journey was planned here first.
  `limitless-path/JOURNEY.md` has the entry points, eight steps, personas, frames to draw, tokens and components,
  ready to rebuild in Figma.
- Products, prices, sizes, stock, size charts and delivery rates are sample data in `src/lib/catalog.ts`.
- Garments are SVG illustrations, standing in for product photography.
- Checkout runs through every step but takes no payment and asks for no card details; nothing typed is sent
  or stored. The bag is kept in the visitor's browser; the test order summary lasts for the browser session.
  The newsletter form sends nothing.
- Product claims (materials, repairs for life, 60-day returns, repair times) and the brand story are draft copy
  for the brand owner to confirm.
- `hello@limitlesspath.example` is a placeholder address that cannot receive mail.

## UAT checklist

AUDITRAX
- [ ] `/` opens the English home page (or Vietnamese if the browser language is Vietnamese)
- [ ] EN | VI switch keeps you on the same page in the other language
- [ ] Every page has the header, the "Request consultation" button and the footer with Privacy Policy, Terms of Use and hello@auditrax.vn
- [ ] Contact form: empty submit shows an error on each required field; the consent box starts unticked; a valid submit shows "Request received"
- [ ] Mobile menu opens and closes (also with Escape)

Limitless Path (the steps are also listed, with links, at `/journey/`)
- [ ] Home: the wordmark stretches once on load and fills the width; the three pins on the figure open those products
- [ ] Home viewer: arrows, thumbnails and (on phones) swiping change product; colours and sizes update
- [ ] Shop: category chips filter the grid and the choice stays in the address bar; colour dots change the card art
- [ ] Product page: sold-out sizes can't be picked; Add to bag without a size shows "Choose a size first"
- [ ] Lookbook: scrolling walks along the trail; km and altitude readout follows the figures
- [ ] "Lay out this kit" loads that look into the kit builder; "Add kit to bag" adds every piece
- [ ] Bag drawer and `/bag/`: change size and quantity, remove items, totals update, Escape closes the drawer
- [ ] Checkout: empty submit lists every missing field; Express adds $18; "Place test order" shows the confirmation and empties the bag
- [ ] Mobile menu opens and closes (also with Escape)
