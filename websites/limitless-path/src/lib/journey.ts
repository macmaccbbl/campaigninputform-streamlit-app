/* Limitless Path shopper journey v1. The /journey/ page and JOURNEY.md both follow this map. */

export const entryPoints = [
  {name: 'Social reel', detail: 'Instagram or TikTok video of the floating kit', lands: '/', landsLabel: 'Home hero'},
  {name: 'Search', detail: '"waterproof hiking shell", "trail runner 4 mm lugs"', lands: '/shop/ridge-shell/', landsLabel: 'Product page'},
  {name: 'Friend’s link', detail: 'A shared product or a laid-out kit', lands: '/kit/?look=3', landsLabel: 'Kit (pre-filled)'},
  {name: 'Newsletter', detail: 'Chapter drop email to the list', lands: '/lookbook/', landsLabel: 'Lookbook'},
  {name: 'Direct', detail: 'Typed the name or saw it on a tag', lands: '/', landsLabel: 'Home'}
];

export const personas = [
  {name: 'Weekend switchbacker', who: 'Works in the city, hikes at weekends. Found us on a reel, browses on a phone.', needs: 'One kit that works in town and on the trail; wants to see it worn.'},
  {name: 'Gift finder', who: 'Buying for a partner who hikes. Unsure about sizes and fit.', needs: 'Clear size guide, fit notes and easy returns.'},
  {name: 'Repair-first buyer', who: 'Buys less, keeps it longer. Reads materials before buying, often on a laptop.', needs: 'Materials, care, and proof the repair promise is real.'}
];

export type Stage = {
  n: string;
  name: string;
  path: string;
  page: string;
  goal: string;
  moments: string[];
  next: string;
  guardrails: string[];
};

export const stages: Stage[] = [
  {
    n: '01', name: 'Arrive', path: '/', page: 'Home',
    goal: 'Understand what Limitless Path is in five seconds.',
    moments: ['Stretched wordmark opens up', 'Floating outfit with shoppable pins', 'Whole chapter in one floating viewer'],
    next: 'Shop the chapter, or walk the lookbook',
    guardrails: ['UAT strip on every page', 'Motion stops for reduced-motion users']
  },
  {
    n: '02', name: 'Explore', path: '/lookbook/', page: 'Lookbook',
    goal: 'See the clothes worn along a real route.',
    moments: ['Scroll moves you along a 21 km elevation profile', 'Live km and metre readout', 'Every piece links to its product page'],
    next: 'Lay out one of the six looks as a kit',
    guardrails: ['Sideways scroller with snap points on phones', 'Each look is an article with a heading']
  },
  {
    n: '03', name: 'Browse', path: '/shop/', page: 'Shop',
    goal: 'Compare the eight pieces and narrow down.',
    moments: ['Category chips with counts', 'Colour dots swap the art in place', 'Sort by price'],
    next: 'Open a product page',
    guardrails: ['Filter kept in the URL so it can be shared', 'Sold-out sizes flagged on the card']
  },
  {
    n: '04', name: 'Decide', path: '/shop/ridge-shell/', page: 'Product',
    goal: 'Pick a colour and a size with confidence.',
    moments: ['Floating piece tilts toward the pointer', 'Fit, materials, care, repairs', 'Seen on the trail, and wear it with'],
    next: 'Add to bag',
    guardrails: ['Size required before adding', 'Sold-out sizes visible but disabled', 'Size guide one tap away']
  },
  {
    n: '05', name: 'Build', path: '/kit/', page: 'Build a kit',
    goal: 'Put a whole outfit together and see the total.',
    moments: ['Flat-lay board redraws as you swap', 'Start from any lookbook look', 'Add the whole kit at once'],
    next: 'Review the bag',
    guardrails: ['Default sizes stated before adding', 'Sizes can be changed in the bag']
  },
  {
    n: '06', name: 'Review', path: '/bag/', page: 'Bag',
    goal: 'Check sizes, quantities and the total.',
    moments: ['Drawer from any page, full page at /bag/', 'Change size or quantity in place', 'Free-delivery threshold shown'],
    next: 'Check out',
    guardrails: ['Bag saved in this browser only', 'Quantity capped at 5 per line']
  },
  {
    n: '07', name: 'Check out', path: '/checkout/', page: 'Checkout',
    goal: 'Enter delivery details and choose a speed.',
    moments: ['Four short numbered steps', 'Delivery price updates with the method', 'Error summary links to each field'],
    next: 'Place test order',
    guardrails: ['Payments off: no card details asked for', 'Nothing typed is sent or stored']
  },
  {
    n: '08', name: 'Confirm', path: '/checkout/confirmed/', page: 'Confirmation',
    goal: 'Know the order went through and what happens next.',
    moments: ['Order number and summary', 'Packed, shipped, 60 days, repairs for life', 'Back to the lookbook'],
    next: 'Join the list for Chapter 02',
    guardrails: ['Clearly marked as a test order', 'Bag emptied after the order']
  }
];

export const support = [
  {name: 'Size guide', path: '/sizing/'},
  {name: 'Repairs and returns', path: '/repairs/'},
  {name: 'Help and FAQ', path: '/help/'},
  {name: 'Our story', path: '/about/'},
  {name: 'Privacy', path: '/privacy/'},
  {name: 'Terms', path: '/terms/'}
];
