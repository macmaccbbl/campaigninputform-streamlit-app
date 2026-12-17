# Pre-launch website drafts (UAT)

Two static drafts for user acceptance testing on Vercel before any domain is registered.
No build step: each folder is plain HTML, CSS and JavaScript and can be deployed as is.

| Folder | What it is |
| --- | --- |
| `auditrax/` | AUDITRAX, a software house being set up in Vietnam. English and Vietnamese (EN/VI toggle, or add `?lang=vi` to the URL). |
| `limitless-path/` | Limitless Path, a clothing and apparel brand. Lookbook, product viewer, kit builder and bag. |

Both sites send `noindex` (meta tag, `X-Robots-Tag` header and `robots.txt`) so search engines don't list a draft.

## Run locally

```sh
cd websites/auditrax        # or websites/limitless-path
python3 -m http.server 8000 # then open http://localhost:8000
```

## UAT links

| Site | URL | Vercel project |
| --- | --- | --- |
| AUDITRAX | https://auditrax-uat.vercel.app | `auditrax-uat` |
| Limitless Path, second draft (this folder) | https://limitless-path-v2-uat.vercel.app | `limitless-path-v2-uat` |
| Limitless Path, first draft (earlier prototype, not in this repo) | https://limitless-path-uat.vercel.app | `limitless-path-uat` |

## Deploy to Vercel

Each folder is its own Vercel project with no framework and no build command.
With the Vercel CLI: `cd websites/auditrax && vercel --prod`.

The current UAT deployments were made without the CLI. Each deployment uploads only a `vercel.json`
whose build command downloads this repository at a fixed commit from GitHub and serves the site folder
unchanged. To publish a newer commit that way, change the commit hash in that build command.
Simpler long term: install the Vercel GitHub app on this repository so each push deploys on its own.

## What is placeholder content

### AUDITRAX
- No address, email or Zalo yet: the contact section says they appear once the company and domain are registered.
- The contact form validates input but sends nothing. Connect it to an email service or CRM before launch.
- Service timelines and engagement terms are suggested wording for the founders to confirm.
- No client names, testimonials or statistics have been invented. Add real ones when they exist.

### Limitless Path
- Products, prices, sizes and stock are sample data in `limitless-path/data.js`. Edit that one file to change the catalogue.
- Garments are SVG illustrations drawn in `garments.js`, standing in for product photography.
- Checkout is disabled; the bag is stored in the visitor's browser only. The newsletter form sends nothing.
- Product claims (materials, repairs for life, 60-day returns) are draft copy for the brand owner to confirm.

## UAT checklist

AUDITRAX
- [ ] Hero trace record plays once and ends with the red "Accepted" seal
- [ ] EN/VI toggle switches every piece of text, and the choice is remembered on reload
- [ ] Contact form: empty submit shows errors; valid submit shows the "Request received" seal
- [ ] Mobile menu opens, links jump to sections and the menu closes

Limitless Path
- [ ] Hero wordmark stretches once on load and fills the width
- [ ] Lookbook: scrolling walks along the trail; km and altitude readout follows the figures
- [ ] "Lay out this kit" loads that look into the kit builder
- [ ] Product viewer: arrows, thumbnails and (on phones) swiping change product; colours and sizes update; sold-out sizes can't be picked
- [ ] Add to bag without a size shows "Choose a size first"
- [ ] Bag: change size and quantity, remove items, subtotal updates, Escape closes it
