/* Limitless Path — placeholder catalogue for the v1 UAT draft.
   Names, prices, sizes, colours and copy all live here; every page reads from this file. */

export type GarmentType = 'shell' | 'hoodie' | 'tee' | 'cargo' | 'short' | 'shoe' | 'cap' | 'sling';
export type Slot = 'layer' | 'top' | 'bottom' | 'shoes' | 'cap' | 'bag';
export type CategoryKey = 'layers' | 'tops' | 'bottoms' | 'footwear' | 'accessories';

export type Colorway = {name: string; base: string; accent: string; sole?: string};

export type Product = {
  id: string;
  type: GarmentType;
  slot: Slot;
  name: string;
  price: number;
  summary: string;
  desc: string;
  sizes: string[];
  soldOut: string[];
  sizeNote?: string;
  sizeChart: 'tops' | 'bottoms' | 'footwear' | null;
  colors: Colorway[];
  fit: string;
  materials: string[];
  care: string[];
  pairs: string[];
};

export const currency = 'USD';

export const categories: {key: CategoryKey; label: string; slots: Slot[]}[] = [
  {key: 'layers', label: 'Layers', slots: ['layer']},
  {key: 'tops', label: 'Tops', slots: ['top']},
  {key: 'bottoms', label: 'Bottoms', slots: ['bottom']},
  {key: 'footwear', label: 'Footwear', slots: ['shoes']},
  {key: 'accessories', label: 'Accessories', slots: ['cap', 'bag']}
];

export const products: Product[] = [
  {
    id: 'ridge-shell', type: 'shell', slot: 'layer', name: 'Ridge Shell', price: 189,
    summary: 'Waterproof three-layer shell',
    desc: 'Three-layer recycled nylon with taped seams and pit zips. The hood fits over a cap and cinches with one hand.',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'], soldOut: ['XS'], sizeChart: 'tops',
    colors: [
      {name: 'Glacier', base: '#A9C7CF', accent: '#27324A'},
      {name: 'Basalt', base: '#30373B', accent: '#2E3CF0'},
      {name: 'Moss', base: '#56603F', accent: '#E2D9C2'}
    ],
    fit: 'Regular fit with room for a fleece underneath. Sleeves are cut long so cuffs stay over your wrists with your arms up.',
    materials: ['Shell: 100% recycled nylon, 3-layer', 'Membrane: PFC-free waterproof, breathable', 'Zips: water-resistant, two-way main zip'],
    care: ['Machine wash cold, gentle cycle', 'Tumble dry low to refresh the water repellency', 'No fabric softener'],
    pairs: ['contour-cargo', 'base-tee', 'waypoint-runner']
  },
  {
    id: 'switchback-hoodie', type: 'hoodie', slot: 'layer', name: 'Switchback Hoodie', price: 98,
    summary: 'Brushed fleece mid-layer',
    desc: "Brushed-back fleece that stays warm when it's damp and dries overnight on a hostel bunk.",
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'], soldOut: ['XXL'], sizeChart: 'tops',
    colors: [
      {name: 'Ember', base: '#C8542E', accent: '#F1EEE6'},
      {name: 'Fog', base: '#D9DAD5', accent: '#C8542E'},
      {name: 'Ink', base: '#27324A', accent: '#A9C7CF'}
    ],
    fit: 'Relaxed fit. Size down if you want it close under a shell.',
    materials: ['Body: 88% recycled polyester, 12% elastane fleece', 'Rib: recycled polyester'],
    care: ['Machine wash cold, inside out', 'Line dry', 'Do not iron the print'],
    pairs: ['ridge-shell', 'trailhead-short', 'summit-cap']
  },
  {
    id: 'base-tee', type: 'tee', slot: 'top', name: 'Base Tee', price: 38,
    summary: 'Merino-blend everyday tee',
    desc: 'Merino-blend jersey you can wear three days running. Flatlock seams, nothing to rub under a pack.',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'], soldOut: [], sizeChart: 'tops',
    colors: [
      {name: 'Chalk', base: '#EFEDE6', accent: '#2E3CF0'},
      {name: 'Basalt', base: '#30373B', accent: '#CDB894'},
      {name: 'Lichen', base: '#A4AE73', accent: '#30373B'}
    ],
    fit: 'Slim through the body, a little longer at the back so it stays tucked under a hip belt.',
    materials: ['52% merino wool, 48% recycled polyester', 'Flatlock seams throughout'],
    care: ['Machine wash cold, wool cycle', 'Dry flat'],
    pairs: ['contour-cargo', 'switchback-hoodie', 'cairn-sling']
  },
  {
    id: 'contour-cargo', type: 'cargo', slot: 'bottom', name: 'Contour Cargo', price: 124,
    summary: 'Four-way stretch trail pant',
    desc: 'Four-way stretch with shaped knees and zip thigh pockets that hold a phone on a run.',
    sizes: ['28', '30', '32', '34', '36'], soldOut: ['36'], sizeNote: 'Waist, inches', sizeChart: 'bottoms',
    colors: [
      {name: 'Moss', base: '#56603F', accent: '#E0663A'},
      {name: 'Sand', base: '#CDB894', accent: '#2E3CF0'},
      {name: 'Basalt', base: '#30373B', accent: '#E0663A'}
    ],
    fit: 'Tapered leg with a 31-inch inseam. Hems have a drawcord so you can roll them up.',
    materials: ['90% recycled nylon, 10% elastane', 'DWR finish, PFC-free'],
    care: ['Machine wash cold', 'Tumble dry low'],
    pairs: ['ridge-shell', 'base-tee', 'waypoint-runner']
  },
  {
    id: 'trailhead-short', type: 'short', slot: 'bottom', name: 'Trailhead Short', price: 68,
    summary: '7-inch scramble short',
    desc: 'A 7-inch short with a hidden key loop and a waistband that stays put on a scramble.',
    sizes: ['28', '30', '32', '34', '36'], soldOut: [], sizeNote: 'Waist, inches', sizeChart: 'bottoms',
    colors: [
      {name: 'Sand', base: '#CDB894', accent: '#2E3CF0'},
      {name: 'Ink', base: '#27324A', accent: '#E0663A'},
      {name: 'Lichen', base: '#A4AE73', accent: '#30373B'}
    ],
    fit: 'Regular fit, 7-inch inseam, no liner.',
    materials: ['88% recycled nylon, 12% elastane', 'Mesh pocket bags'],
    care: ['Machine wash cold', 'Line dry'],
    pairs: ['base-tee', 'switchback-hoodie', 'waypoint-runner']
  },
  {
    id: 'waypoint-runner', type: 'shoe', slot: 'shoes', name: 'Waypoint Runner', price: 149,
    summary: 'Road-to-trail runner',
    desc: 'Road-to-trail runner with 4 mm lugs, a rock plate, and foam that keeps its bounce past 800 km.',
    sizes: ['38', '39', '40', '41', '42', '43', '44', '45', '46'], soldOut: ['38', '45'], sizeNote: 'EU sizes', sizeChart: 'footwear',
    colors: [
      {name: 'Fog and Ultramarine', base: '#E4E5E0', accent: '#2E3CF0', sole: '#F4F2EC'},
      {name: 'Basalt and Ember', base: '#30373B', accent: '#E0663A', sole: '#D9D6CC'},
      {name: 'Sand and Moss', base: '#CDB894', accent: '#56603F', sole: '#F1EEE6'}
    ],
    fit: 'True to size with a roomy toe box. Between sizes, go up half a size for long days.',
    materials: ['Upper: recycled polyester mesh', 'Midsole: bio-based foam', 'Outsole: 4 mm lugs, rubber'],
    care: ['Hand wash with a soft brush', 'Air dry away from direct heat'],
    pairs: ['contour-cargo', 'trailhead-short', 'base-tee']
  },
  {
    id: 'summit-cap', type: 'cap', slot: 'cap', name: 'Summit Cap', price: 36,
    summary: 'Packable ripstop cap',
    desc: 'Five-panel ripstop cap with a soft brim that survives the bottom of a bag.',
    sizes: ['One size'], soldOut: [], sizeChart: null,
    colors: [
      {name: 'Ultramarine', base: '#2E3CF0', accent: '#F1EEE6'},
      {name: 'Ember', base: '#C8542E', accent: '#F1EEE6'},
      {name: 'Basalt', base: '#30373B', accent: '#CDB894'}
    ],
    fit: 'Adjustable strap at the back fits most heads.',
    materials: ['100% recycled nylon ripstop', 'Soft, packable brim'],
    care: ['Hand wash cold', 'Air dry'],
    pairs: ['switchback-hoodie', 'cairn-sling', 'trailhead-short']
  },
  {
    id: 'cairn-sling', type: 'sling', slot: 'bag', name: 'Cairn Sling', price: 58,
    summary: 'Four-litre sling bag',
    desc: 'Four-litre sling with a padded phone sleeve. Wear it on the chest or across the back.',
    sizes: ['One size'], soldOut: [], sizeChart: null,
    colors: [
      {name: 'Basalt', base: '#30373B', accent: '#E0663A'},
      {name: 'Glacier', base: '#A9C7CF', accent: '#27324A'},
      {name: 'Moss', base: '#56603F', accent: '#E2D9C2'}
    ],
    fit: '4 litres. Strap adjusts from 70 to 130 cm.',
    materials: ['Body: recycled nylon ripstop', 'Lining: recycled polyester'],
    care: ['Wipe clean', 'Hand wash if needed, air dry'],
    pairs: ['base-tee', 'summit-cap', 'contour-cargo']
  }
];

export type LookPiece = [productId: string, colorIndex: number];
export type Look = {name: string; km: number; elev: number; note: string; top: LookPiece; bottom: LookPiece; shoes: LookPiece};

/* Six looks placed along one route: distance in km, elevation in metres. */
export const looks: Look[] = [
  {name: 'Trailhead', km: 0, elev: 320, note: 'Coffee first, then the climb.', top: ['base-tee', 0], bottom: ['trailhead-short', 0], shoes: ['waypoint-runner', 0]},
  {name: 'Switchback', km: 3.4, elev: 780, note: 'Add a layer where the trees thin out.', top: ['switchback-hoodie', 0], bottom: ['contour-cargo', 2], shoes: ['waypoint-runner', 1]},
  {name: 'Ridge', km: 7.9, elev: 1460, note: 'Wind from the west. Hood up.', top: ['ridge-shell', 0], bottom: ['contour-cargo', 0], shoes: ['waypoint-runner', 2]},
  {name: 'Saddle', km: 11.2, elev: 1180, note: 'Lunch out of the wind.', top: ['switchback-hoodie', 2], bottom: ['trailhead-short', 1], shoes: ['waypoint-runner', 0]},
  {name: 'Summit', km: 14.6, elev: 2040, note: 'Cold at the top, every time.', top: ['ridge-shell', 1], bottom: ['contour-cargo', 1], shoes: ['waypoint-runner', 1]},
  {name: 'Back in town', km: 21, elev: 60, note: 'Same clothes, dinner booked.', top: ['base-tee', 1], bottom: ['contour-cargo', 1], shoes: ['waypoint-runner', 0]}
];

/* Size guide (body measurements, cm). Placeholder until pattern grading is final. */
export const sizeCharts = {
  tops: {
    note: 'Body measurements in centimetres. Layers are cut with room for a fleece underneath.',
    head: ['Size', 'Chest', 'Waist', 'Sleeve'],
    rows: [['XS', '84–88', '70–74', '82'], ['S', '89–94', '75–80', '84'], ['M', '95–100', '81–86', '86'], ['L', '101–107', '87–93', '88'], ['XL', '108–114', '94–100', '90'], ['XXL', '115–121', '101–107', '92']]
  },
  bottoms: {
    note: 'Waist sizes are in inches. Measurements are in centimetres. The Contour Cargo inseam is 79 cm; the Trailhead Short inseam is 18 cm.',
    head: ['Size', 'Waist', 'Hip'],
    rows: [['28', '71–74', '88–91'], ['30', '76–79', '93–96'], ['32', '81–84', '98–101'], ['34', '86–89', '103–106'], ['36', '91–94', '108–111']]
  },
  footwear: {
    note: 'Measure your foot from heel to longest toe, standing, at the end of the day.',
    head: ['EU', 'UK', 'US men', 'US women', 'Foot length'],
    rows: [['38', '5', '5.5', '7', '23.8 cm'], ['39', '6', '6.5', '8', '24.6 cm'], ['40', '6.5', '7', '8.5', '25.0 cm'], ['41', '7.5', '8', '9.5', '25.8 cm'], ['42', '8', '8.5', '10', '26.3 cm'], ['43', '9', '9.5', '11', '27.1 cm'], ['44', '9.5', '10', '11.5', '27.5 cm'], ['45', '10.5', '11', '12.5', '28.4 cm'], ['46', '11', '11.5', '13', '28.8 cm']]
  }
} as const;

export const shipping = {freeOver: 150, standard: 8, express: 18};

const byIdMap = new Map(products.map((p) => [p.id, p]));

export function getProduct(id: string): Product | undefined {
  return byIdMap.get(id);
}

export function product(id: string): Product {
  const p = byIdMap.get(id);
  if (!p) throw new Error(`Unknown product: ${id}`);
  return p;
}

export function categoryOf(p: Product) {
  return categories.find((c) => c.slots.includes(p.slot))!;
}

export function money(n: number) {
  return '$' + n.toLocaleString('en-US');
}

export function pad2(n: number) {
  return String(n).padStart(2, '0');
}

export function looksWith(productId: string) {
  return looks
    .map((look, index) => ({look, index}))
    .filter(({look}) => [look.top, look.bottom, look.shoes].some(([id]) => id === productId));
}

export function lookTotal(look: Look) {
  return [look.top, look.bottom, look.shoes].reduce((sum, [id]) => sum + product(id).price, 0);
}
