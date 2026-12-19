export type ProductCategory = 'all' | 'paint' | 'oil' | 'custom';

export interface ProductItem {
  id: string;
  category: Exclude<ProductCategory, 'all'>;
  kicker: string;
  title: string;
  volumeRange: string;
  description: string;
  image: string;
  imageAlt: string;
  specs: string[];
  featured?: boolean;
}

export interface ContainerSpecPreset {
  id: string;
  label: string;
  category: Exclude<ProductCategory, 'all'>;
  capacity: string;
  diameterMm: string;
  heightMm: string;
  tinplateGauge: string;
  closure: string;
  lining: string;
  shape: 'cylinder' | 'pail' | 'rectangular';
  visualWidth: number;
  visualHeight: number;
  applications: string;
}

export interface ContactDesk {
  id: string;
  label: string;
  phoneDisplay: string;
  phoneHref: string;
  email: string;
  focus: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_tin_can_line_1797522580856.jpg';
export const SEAM_QUALITY_IMAGE = '/src/assets/images/tinplate_seam_quality_1797522580818.jpg';

export const PRODUCT_CATALOG: ProductItem[] = [
  {
    id: 'paint-cans',
    category: 'paint',
    kicker: 'Decorative & Industrial Coatings · 250 ml – 20 L',
    title: 'Precision Tinplate Paint Cans & Pails',
    volumeRange: '250 ml to 20 Liters',
    description:
      'Engineered with triple-tight friction lever lids, reinforced double seams, and corrosion-resistant internal epoxy coatings. Built to endure high-speed filling lines and tinting-machine agitation.',
    image: '/src/assets/images/paint_cans_collection_1797522578291.jpg',
    imageAlt: 'Assorted tinplate paint cans from 250ml to 20 liter industrial pails with bail handles',
    specs: [
      '250 ml, 500 ml, 1 L, 3.6 L, 4 L, 10 L & 20 L sizes',
      'Triple-tight lever ring or lug-cover pail closures',
      'Gold phenolic & clear epoxy-lacquered interior options',
      'Heavy-gauge galvanized wire bail handles on 4 L – 20 L',
    ],
    featured: true,
  },
  {
    id: 'oil-cans',
    category: 'oil',
    kicker: 'Lubricants & Solvents · 500 ml – 5 L',
    title: 'F-Style & Cylindrical Metal Oil Cans',
    volumeRange: '500 ml to 5 Liters',
    description:
      'Heavy-duty rectangular F-style and round tin containers designed for motor oils, gear lubricants, brake fluids, and thinners. Tamper-evident screw necks eliminate transit seepage.',
    image: '/src/assets/images/oil_cans_industrial_1797522579341.jpg',
    imageAlt: 'Heavy-duty rectangular and cylindrical metal oil and lubricant tin cans with screw caps',
    specs: [
      '1 L, 2 L, 4 L & 5 L F-style rectangular and round profiles',
      'Leak-proof welded side seams & precision pour spouts',
      'Tamper-evident pull-up Rieke / screw cap closures',
      'Solvent-resistant exterior glossy varnish finish',
    ],
  },
  {
    id: 'custom-cans',
    category: 'custom',
    kicker: 'Bespoke Tooling & Lithography · Custom Specs',
    title: 'Custom-Size & Offset Printed Containers',
    volumeRange: 'Tailored Diameters & Heights',
    description:
      'Need a proprietary height, specialized neck opening, or vibrant metallic brand lithography? Our in-house tooling and offset tin-printing workflows deliver custom packaging at factory-direct rates.',
    image: '/src/assets/images/custom_printed_cans_1797522579628.jpg',
    imageAlt: 'Custom-sized offset printed metal containers in metallic blue, safety amber, and silver finishes',
    specs: [
      'Custom heights and non-standard tinplate diameters',
      'High-definition 4-color CMYK + Pantone metallic printing',
      'Custom lid embossing & anti-counterfeit marks',
      'Rapid sample prototyping for new product launches',
    ],
  },
];

export const CONTAINER_PRESETS: ContainerSpecPreset[] = [
  {
    id: 'paint-1l',
    label: '1 Liter Paint Tin',
    category: 'paint',
    capacity: '1,000 ml (Quarter)',
    diameterMm: '108 mm',
    heightMm: '124 mm',
    tinplateGauge: '0.21 mm ETP',
    closure: 'Triple-Tight Lever Lid',
    lining: 'Plain / Epoxy-Phenolic',
    shape: 'cylinder',
    visualWidth: 94,
    visualHeight: 112,
    applications: 'Enamels, wood varnishes, primer, metallic basecoats',
  },
  {
    id: 'paint-4l',
    label: '4 Liter Paint Can',
    category: 'paint',
    capacity: '3.64 – 4.0 Liters (Gallon)',
    diameterMm: '165 mm',
    heightMm: '190 mm',
    tinplateGauge: '0.24 mm ETP',
    closure: 'Triple-Tight + Bail Handle',
    lining: 'Gold Epoxy / Water-Base Lacquer',
    shape: 'cylinder',
    visualWidth: 122,
    visualHeight: 146,
    applications: 'Decorative emulsions, weather shields, tinting bases',
  },
  {
    id: 'paint-20l',
    label: '20 Liter Drum Pail',
    category: 'paint',
    capacity: '18 – 20 Liters (Drum)',
    diameterMm: '286 mm',
    heightMm: '355 mm',
    tinplateGauge: '0.32 mm Heavy ETP',
    closure: '16-Lug Crimp Lid / Ring Lock',
    lining: 'Double-Coat Chemical Resistant',
    shape: 'pail',
    visualWidth: 142,
    visualHeight: 176,
    applications: 'Industrial epoxies, road markings, bulk contractor coatings',
  },
  {
    id: 'oil-4l',
    label: '4 Liter Oil F-Style',
    category: 'oil',
    capacity: '4.0 Liters (Rectangular)',
    diameterMm: '175 × 112 mm',
    heightMm: '245 mm',
    tinplateGauge: '0.24 mm ETP',
    closure: '42 mm Tamper-Evident Spout',
    lining: 'Plain Bright Tinplate',
    shape: 'rectangular',
    visualWidth: 116,
    visualHeight: 158,
    applications: 'Synthetic motor oil, diesel 15W-40, gear lubricants',
  },
  {
    id: 'custom-spec',
    label: 'Custom Size Spec',
    category: 'custom',
    capacity: '250 ml – 25 Liters',
    diameterMm: '73 – 300 mm',
    heightMm: '65 – 410 mm',
    tinplateGauge: '0.18 – 0.34 mm',
    closure: 'Lever / Screw / Cone-Top / Lug',
    lining: 'Tailored to Formulation',
    shape: 'cylinder',
    visualWidth: 110,
    visualHeight: 132,
    applications: 'Adhesives, ink pigments, specialty chemicals, OEM export tins',
  },
];

export const KEY_METRICS = [
  {
    value: '150,000+',
    label: 'Daily Can Output',
    detail: 'High-speed automated seaming lines',
  },
  {
    value: '250 ml – 20 L',
    label: 'Standard & Custom Sizes',
    detail: 'Full range for paint, oil & industrial fluids',
  },
  {
    value: '100%',
    label: 'Pressure Seam Tested',
    detail: 'Zero-leakage double-seam quality control',
  },
  {
    value: '12–18%',
    label: 'Unit Cost Advantage',
    detail: 'Direct factory pricing with prime tinplate',
  },
];

export const CAPABILITIES = [
  {
    number: '01.',
    title: 'Prime Electrolytic Tinplate & Seam Integrity',
    description:
      'Every cylinder and rectangular blank is slit from uniform-temper electrolytic tinplate (0.18–0.34 mm), welded on precision copper-wire seamers, and double-seamed to eliminate pinholes during high-speed paint filling and tinting shaker cycles.',
  },
  {
    number: '02.',
    title: 'Superior Quality at Competitive Factory Pricing',
    description:
      'High-yield coil optimization and automated forming lines let us pass direct manufacturing savings to our buyers—delivering tighter lid tolerances and heavier-feel construction at rates that beat legacy packaging suppliers.',
  },
  {
    number: '03.',
    title: 'High-Definition Offset Tin Lithography',
    description:
      'Vibrant multi-pass metal printing with UV-cured protective over-varnish ensures your brand graphics resist solvent drips, abrasion, and warehouse humidity across retail shelves.',
  },
  {
    number: '04.',
    title: 'Just-In-Time (JIT) Plant Dispatch',
    description:
      'Scheduled palletized deliveries keep your filling lines running without tying up warehouse floor space—serving major paint and lubricant facilities across Lahore, Karachi, Islamabad, and industrial estates.',
  },
];

export const TARGET_BRANDS = [
  {
    name: 'Diamond Paints',
    sector: 'Decorative & Architectural Coatings',
    fit: 'High-volume 1 L, 3.64 L, and 16 L–20 L tinting-grade tinplate containers.',
  },
  {
    name: 'Marvel Paints',
    sector: 'Emulsions & Enamel Finishes',
    fit: 'Custom-lithographed lever-lid cans engineered for vibrant retail shelf presence.',
  },
  {
    name: 'Industrial & Refinish Houses',
    sector: 'Automotive, Epoxy & Marine Coatings',
    fit: 'Solvent-resistant lined cans and reinforced 20 L lug pails.',
  },
  {
    name: 'Lubricant & Oil Blenders',
    sector: 'Automotive & Industrial Oils',
    fit: 'Leak-proof F-style rectangular tins and cylindrical screw-cap cans.',
  },
];

export const COMPARISON_ROWS = [
  {
    metric: 'Tinplate Gauge Consistency',
    haider: 'Strict ±0.01 mm micrometer-checked ETP coils',
    standard: 'Variable scrap or mixed-grade sheets',
  },
  {
    metric: 'Pricing Structure',
    haider: 'Factory-direct tiered volume rates (12–18% savings)',
    standard: 'Broker markups & legacy overhead',
  },
  {
    metric: 'Lid Fit & Shaker Durability',
    haider: 'Triple-tight friction seal rated for mechanical tint shakers',
    standard: 'Prone to seepage under agitation',
  },
  {
    metric: 'Custom Size Tooling',
    haider: 'Flexible height & diameter runs with rapid prototyping',
    standard: 'Rigid catalog-only dimensions',
  },
];

export const CONTACT_DESKS: ContactDesk[] = [
  {
    id: 'desk-1',
    label: 'Sales & Orders Desk 01',
    phoneDisplay: '+92 335 6727266',
    phoneHref: 'tel:+923356727266',
    email: 'faiziullah.ashraf@gmail.com',
    focus: 'Paint Can Contracts & Bulk Pricing',
  },
  {
    id: 'desk-2',
    label: 'Sales & Custom Tooling Desk 02',
    phoneDisplay: '+92 322 2212226',
    phoneHref: 'tel:+923222212226',
    email: 'waqarsheikh887@gmail.com',
    focus: 'Oil Cans, Custom Sizes & Sample Dispatch',
  },
];
