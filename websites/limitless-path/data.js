/* Limitless Path — placeholder catalogue for the UAT draft.
   Edit names, prices, sizes and colours here; the whole site reads from this file. */
window.LP_DATA = {
  currency: "USD",
  products: [
    {
      id: "ridge-shell", type: "shell", slot: "layer", name: "Ridge Shell", price: 189,
      desc: "Three-layer recycled nylon with taped seams and pit zips. The hood fits over a cap and cinches with one hand.",
      sizes: ["XS", "S", "M", "L", "XL", "XXL"], soldOut: ["XS"],
      colors: [
        { name: "Glacier", base: "#A9C7CF", accent: "#27324A" },
        { name: "Basalt", base: "#30373B", accent: "#2E3CF0" },
        { name: "Moss", base: "#56603F", accent: "#E2D9C2" }
      ]
    },
    {
      id: "switchback-hoodie", type: "hoodie", slot: "layer", name: "Switchback Hoodie", price: 98,
      desc: "Brushed-back fleece that stays warm when it's damp and dries overnight on a hostel bunk.",
      sizes: ["XS", "S", "M", "L", "XL", "XXL"], soldOut: ["XXL"],
      colors: [
        { name: "Ember", base: "#C8542E", accent: "#F1EEE6" },
        { name: "Fog", base: "#D9DAD5", accent: "#C8542E" },
        { name: "Ink", base: "#27324A", accent: "#A9C7CF" }
      ]
    },
    {
      id: "base-tee", type: "tee", slot: "top", name: "Base Tee", price: 38,
      desc: "Merino-blend jersey you can wear three days running. Flatlock seams, nothing to rub under a pack.",
      sizes: ["XS", "S", "M", "L", "XL", "XXL"], soldOut: [],
      colors: [
        { name: "Chalk", base: "#EFEDE6", accent: "#2E3CF0" },
        { name: "Basalt", base: "#30373B", accent: "#CDB894" },
        { name: "Lichen", base: "#A4AE73", accent: "#30373B" }
      ]
    },
    {
      id: "contour-cargo", type: "cargo", slot: "bottom", name: "Contour Cargo", price: 124,
      desc: "Four-way stretch with shaped knees and zip thigh pockets that hold a phone on a run.",
      sizes: ["28", "30", "32", "34", "36"], soldOut: ["36"],
      colors: [
        { name: "Moss", base: "#56603F", accent: "#E0663A" },
        { name: "Sand", base: "#CDB894", accent: "#2E3CF0" },
        { name: "Basalt", base: "#30373B", accent: "#E0663A" }
      ]
    },
    {
      id: "trailhead-short", type: "short", slot: "bottom", name: "Trailhead Short", price: 68,
      desc: "A 7-inch short with a hidden key loop and a waistband that stays put on a scramble.",
      sizes: ["28", "30", "32", "34", "36"], soldOut: [],
      colors: [
        { name: "Sand", base: "#CDB894", accent: "#2E3CF0" },
        { name: "Ink", base: "#27324A", accent: "#E0663A" },
        { name: "Lichen", base: "#A4AE73", accent: "#30373B" }
      ]
    },
    {
      id: "waypoint-runner", type: "shoe", slot: "shoes", name: "Waypoint Runner", price: 149,
      desc: "Road-to-trail runner with 4 mm lugs, a rock plate, and foam that keeps its bounce past 800 km.",
      sizes: ["38", "39", "40", "41", "42", "43", "44", "45", "46"], soldOut: ["38", "45"], sizeNote: "EU sizes",
      colors: [
        { name: "Fog and Ultramarine", base: "#E4E5E0", accent: "#2E3CF0", sole: "#F4F2EC" },
        { name: "Basalt and Ember", base: "#30373B", accent: "#E0663A", sole: "#D9D6CC" },
        { name: "Sand and Moss", base: "#CDB894", accent: "#56603F", sole: "#F1EEE6" }
      ]
    },
    {
      id: "summit-cap", type: "cap", slot: "cap", name: "Summit Cap", price: 36,
      desc: "Five-panel ripstop cap with a soft brim that survives the bottom of a bag.",
      sizes: ["One size"], soldOut: [],
      colors: [
        { name: "Ultramarine", base: "#2E3CF0", accent: "#F1EEE6" },
        { name: "Ember", base: "#C8542E", accent: "#F1EEE6" },
        { name: "Basalt", base: "#30373B", accent: "#CDB894" }
      ]
    },
    {
      id: "cairn-sling", type: "sling", slot: "bag", name: "Cairn Sling", price: 58,
      desc: "Four-litre sling with a padded phone sleeve. Wear it on the chest or across the back.",
      sizes: ["One size"], soldOut: [],
      colors: [
        { name: "Basalt", base: "#30373B", accent: "#E0663A" },
        { name: "Glacier", base: "#A9C7CF", accent: "#27324A" },
        { name: "Moss", base: "#56603F", accent: "#E2D9C2" }
      ]
    }
  ],

  /* Six looks placed along one route: distance in km, elevation in metres. */
  looks: [
    { name: "Trailhead", km: 0, elev: 320, note: "Coffee first, then the climb.", top: ["base-tee", 0], bottom: ["trailhead-short", 0], shoes: ["waypoint-runner", 0] },
    { name: "Switchback", km: 3.4, elev: 780, note: "Add a layer where the trees thin out.", top: ["switchback-hoodie", 0], bottom: ["contour-cargo", 2], shoes: ["waypoint-runner", 1] },
    { name: "Ridge", km: 7.9, elev: 1460, note: "Wind from the west. Hood up.", top: ["ridge-shell", 0], bottom: ["contour-cargo", 0], shoes: ["waypoint-runner", 2] },
    { name: "Saddle", km: 11.2, elev: 1180, note: "Lunch out of the wind.", top: ["switchback-hoodie", 2], bottom: ["trailhead-short", 1], shoes: ["waypoint-runner", 0] },
    { name: "Summit", km: 14.6, elev: 2040, note: "Cold at the top, every time.", top: ["ridge-shell", 1], bottom: ["contour-cargo", 1], shoes: ["waypoint-runner", 1] },
    { name: "Back in town", km: 21, elev: 60, note: "Same clothes, dinner booked.", top: ["base-tee", 1], bottom: ["contour-cargo", 1], shoes: ["waypoint-runner", 0] }
  ]
};
