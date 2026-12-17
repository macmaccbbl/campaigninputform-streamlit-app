# Limitless Path: shopper journey v1

A plan for the website, set out so it can be rebuilt as frames in the Figma file
**Limitless Path – Website draft v1**. It follows the same layout as the AUDITRAX UI journey:
entry points, then steps, then lanes for each step.

The UAT site follows this plan page by page. Testers can open it at `/journey/`, where each
step links to the page that does it. The data for that page is in `src/lib/journey.ts`;
change both files together.

## 1. Entry points

| Entry | Example | Lands on |
|---|---|---|
| Social reel | Instagram or TikTok video of the floating kit | Home hero `/` |
| Search | "waterproof hiking shell", "trail runner 4 mm lugs" | Product page `/shop/ridge-shell/` |
| Friend's link | A shared product or a laid-out kit | Kit, pre-filled `/kit/?look=3` |
| Newsletter | Chapter drop email to the list | Lookbook `/lookbook/` |
| Direct | Typed the name, or saw it on a tag | Home `/` |

## 2. Steps

Each step has five lanes: **page**, **shopper wants to**, **key moments**, **next step** and **guardrails**.

| # | Step | Page | Shopper wants to | Key moments | Next step | Guardrails |
|---|---|---|---|---|---|---|
| 01 | Arrive | Home `/` | Understand what Limitless Path is in five seconds | Wordmark stretches open; floating outfit with shoppable pins; whole chapter in one floating viewer | Shop the chapter, or walk the lookbook | UAT strip on every page; motion stops for reduced-motion users |
| 02 | Explore | Lookbook `/lookbook/` | See the clothes worn along a real route | Scrolling moves you along a 21 km elevation profile; live km and metre readout; every piece links to its product | Lay out one of the six looks as a kit | Sideways scroller with snap points on phones |
| 03 | Browse | Shop `/shop/` | Compare the eight pieces and narrow down | Category chips with counts; colour dots swap the art in place; sort by price | Open a product page | Filter kept in the URL; sold-out sizes flagged on the card |
| 04 | Decide | Product `/shop/[id]/` | Pick a colour and a size with confidence | Floating piece tilts toward the pointer; fit, materials, care, repairs; seen on the trail; wear it with | Add to bag | Size required before adding; sold-out sizes visible but disabled; size guide one tap away |
| 05 | Build | Kit `/kit/` | Put a whole outfit together and see the total | Flat-lay board redraws as you swap; start from any lookbook look; add the whole kit at once | Review the bag | Default sizes stated before adding; sizes can be changed in the bag |
| 06 | Review | Bag drawer and `/bag/` | Check sizes, quantities and the total | Change size or quantity in place; free-delivery threshold shown | Check out | Bag saved in this browser only; quantity capped at 5 per line |
| 07 | Check out | `/checkout/` | Enter delivery details and choose a speed | Four numbered steps; delivery price follows the method; error summary links to each field | Place test order | Payments off, so no card details are asked for; nothing typed is sent or stored |
| 08 | Confirm | `/checkout/confirmed/` | Know the order went through and what happens next | Order number and summary; packed, shipped, 60 days, repairs for life | Join the list for Chapter 02 | Clearly marked as a test order; bag emptied after the order |

**Support, at any step:** Size guide `/sizing/`, Repairs and returns `/repairs/`, Help and FAQ `/help/`,
Our story `/about/`, Privacy `/privacy/`, Terms `/terms/`. All of them are linked from the footer.

## 3. Personas

| Persona | Who | Needs |
|---|---|---|
| Weekend switchbacker | Works in the city and hikes at weekends. Found us on a reel; browses on a phone. | One kit that works in town and on the trail, and to see it worn. |
| Gift finder | Buying for a partner who hikes. Unsure about sizes and fit. | A clear size guide, fit notes and easy returns. |
| Repair-first buyer | Buys less and keeps it longer. Reads materials before buying, often on a laptop. | Materials, care, and proof that the repair promise is real. |

## 4. Frames to draw in Figma

Draw each frame at desktop width (1440) and phone width (390).

1. **Home**: hero (wordmark, floating outfit, three pins, chapter facts) → "Eight pieces. One kit." viewer → lookbook strip → kit teaser → repair promise → footer with the sign-up band
2. **Lookbook**: sticky trail with the km and metre readout → grid of six looks
3. **Shop**: page head → category chips and sort → 4-column card grid → three cross-links
4. **Product**: breadcrumb → info, stage and buy panel → previous and next piece → details accordion → seen on the trail → wear it with
5. **Build a kit**: slot list with arrows → flat-lay board → total and actions
6. **Bag**: lines with size and quantity → summary card; also the **bag drawer** and the **"Added" toast**
7. **Checkout**: error summary → contact → delivery address → delivery method → payment (off) → sticky order summary
8. **Confirmation**: four next steps → order card
9. **Support**: size guide (tables), repairs (four steps), help (FAQ accordion), story, privacy, terms, 404

## 5. Design tokens

| Token | Value | Use |
|---|---|---|
| `fog` | `#E8EAE7` | Page background |
| `studio` | `#EEF0ED` | Product stages, card art |
| `paper` | `#F7F8F6` | Cards, panels |
| `basalt` | `#1B2124` | Text, primary buttons, footer |
| `stone` | `#5F676C` | Secondary text (4.7:1 on fog) |
| `line` | `#CDD1CD` | Dividers, borders |
| `ultra` | `#2E3CF0` | The path: links, accents, the sign-up band (6.9:1 with white) |
| `error` | `#B4301A` | Form errors |

**Type**
- Display face: Anybody, a variable font with a width axis.
  - Wordmark: "limitless" at 150% width and "path" at 50%.
  - Page titles: 62% width, weight 850.
  - Section titles: 120% width, weight 800.
- Body face: Hanken Grotesk, 400 to 700, at 17 px.

**Shape**
- Buttons and chips: pill shape.
- Cards: 14 px radius.
- Inputs: 8 px radius, at least 48 px tall.

**Motion**
- Floating: a 6 s float loop.
- Product swaps: blur and slide.
- Kit board: pieces settle into place.
- Bag count: pops when something is added.
- All of this is turned off for people who ask for reduced motion.

## 6. Components

Header (with mobile menu), bag button with count, bag drawer, toast, product card, colour swatch,
size grid, stage, thumbnail rail, trail look, kit slot, page head, details accordion, order totals,
form field with error, radio card, notice, sign-up form, footer.

## 7. Open questions for the business

- Prices, sizes, stock and colours are placeholders (`src/lib/catalog.ts`).
- Size charts are placeholder measurements. They need the pattern maker's grading.
- The delivery rates ($8 standard, free over $150, $18 express) and the delivery times need confirming.
- The repair turnaround (10 working days), what repairs cover, and the 60-day returns need confirming.
- The brand story on `/about/` is draft copy for the founders to replace.
- The contact email is `hello@limitlesspath.example`, a placeholder that cannot receive mail.
- Payments, tax, and the markets the shop will ship to are still to be decided.
