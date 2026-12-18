export type ProductCategory =
  | 'all'
  | 'broilers'
  | 'local'
  | 'pullets'
  | 'crates';

export interface SupplyProductLine {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'all'>;
  categoryLabel: string;
  description: string;
  packFormat: string;
  stockStatus: string;
}

export interface BentoFeature {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProductCategory, 'all'>;
  imageSrc: string;
  imageAlt: string;
}

export type HotelSector = 'all' | 'five-star' | 'boutique' | 'dining';

export interface HotelPartner {
  id: string;
  name: string;
  district: string;
  sector: Exclude<HotelSector, 'all'>;
  sectorLabel: string;
  supplyScope: string;
  cadence: string;
  notes: string;
}

export interface PartnerTestimonial {
  quote: string;
  person: string;
  role: string;
  organization: string;
  outcome: string;
}

export interface DeliveryZone {
  zone: string;
  coverage: string;
  window: string;
}

export const HERO_IMAGE = {
  src: '/src/assets/images/kigali_live_poultry_hero_1797587266254.jpg',
  alt: 'Inkoko Supply open-sided Kigali poultry pavilion with healthy live white broilers and brown chickens overlooking terraced green hills',
};

export const WAREHOUSE_IMAGE = {
  src: '/src/assets/images/kigali_poultry_farm_overview_1797587268598.jpg',
  alt: 'Inkoko Supply ventilated poultry farm houses nestled on green hills near Kigali with biosecurity entry station',
};

export const CATEGORY_TABS: { id: ProductCategory; label: string }[] = [
  { id: 'all', label: 'All Live Flocks' },
  { id: 'broilers', label: 'Live Broilers' },
  { id: 'local', label: 'Local Free-Range' },
  { id: 'pullets', label: 'Pullets & Chicks' },
  { id: 'crates', label: 'Hotel & Event Crates' },
];

export const BENTO_FEATURES: BentoFeature[] = [
  {
    id: 'live-broiler-bento',
    title: 'Market-Ready Live Broilers',
    subtitle: 'Healthy, active 1.6 kg – 2.4 kg live broilers raised in airy, clean Kigali barns and weighed live at dispatch.',
    category: 'broilers',
    imageSrc: '/src/assets/images/live_broiler_flock_1797587266763.jpg',
    imageAlt: 'Healthy live white broiler chickens resting and feeding on clean golden straw in a sunlit Kigali barn',
  },
  {
    id: 'live-local-bento',
    title: 'Free-Range Local Chickens',
    subtitle: 'Hardy speckled and russet Rwandan pasture birds raised outdoors for households, ceremonies, and hotel menus.',
    category: 'local',
    imageSrc: '/src/assets/images/live_local_chickens_1797587267151.jpg',
    imageAlt: 'Colorful russet and speckled free-range local Rwandan live chickens walking on green hillside grass in Kigali',
  },
  {
    id: 'live-crate-bento',
    title: 'Ventilated Live Crate Dispatch',
    subtitle: 'Sanitized, breathable transport crates loaded at dawn for low-stress live bird delivery across Kigali.',
    category: 'crates',
    imageSrc: '/src/assets/images/live_crate_dispatch_1797587268889.jpg',
    imageAlt: 'Ventilated yellow and blue live poultry crates stacked beside a clean Kigali farm delivery truck at sunrise',
  },
];

export const PRODUCT_LINES: SupplyProductLine[] = [
  {
    id: 'standard-live-broiler',
    name: 'Standard Live Broilers (6-Week Flock)',
    category: 'broilers',
    categoryLabel: 'Live Broilers',
    description: 'Clean, vigorous white broilers raised on balanced grain feed and weighed live in front of the buyer at pickup or drop-off.',
    packFormat: '1.6 kg – 1.9 kg live weight · 1 bird or 15-bird crate',
    stockStatus: 'Available daily · Gasabo Farm',
  },
  {
    id: 'heavy-live-broiler',
    name: 'Heavy Banquet Live Broilers',
    category: 'broilers',
    categoryLabel: 'Live Broilers',
    description: 'Larger live birds selected specifically for hotels, event caterers, and weekend family gatherings.',
    packFormat: '2.0 kg – 2.5 kg live weight · 12-bird crate',
    stockStatus: 'Available daily · Gasabo Farm',
  },
  {
    id: 'local-kinyarwanda',
    name: 'Pasture-Raised Local Chickens (Inkoko y’Inyarwanda)',
    category: 'local',
    categoryLabel: 'Local Free-Range',
    description: 'Traditional free-range birds prized across Kigali for firm texture and rich taste—selected live by age and size.',
    packFormat: '1.4 kg – 2.0 kg live weight · Single bird or 10-bird crate',
    stockStatus: 'Fresh hillside batch · Kigali Counter',
  },
  {
    id: 'local-cockerels',
    name: 'Mature Free-Range Roosters & Hens',
    category: 'local',
    categoryLabel: 'Local Free-Range',
    description: 'Selected mature birds raised outdoors on natural forage and grain for traditional celebrations and specialty menus.',
    packFormat: '1.8 kg – 2.6 kg live weight · Individual selection',
    stockStatus: 'Available daily · Kimihurura Pickup',
  },
  {
    id: 'point-of-lay-pullets',
    name: 'Vaccinated Point-of-Lay Pullets (18 Weeks)',
    category: 'pullets',
    categoryLabel: 'Pullets & Chicks',
    description: 'Healthy brown layer hens ready to start laying, complete with full veterinary vaccination logs for urban coops and farms.',
    packFormat: '10 birds to 500+ flock delivery',
    stockStatus: 'Scheduled weekly batch · Veterinary certified',
  },
  {
    id: 'brooded-chicks',
    name: '3-Week Brooded & Day-Old Chicks',
    category: 'pullets',
    categoryLabel: 'Pullets & Chicks',
    description: 'Hardy Sasso dual-purpose and broiler chicks started cleanly under brooding warmth for Kigali backyard growers.',
    packFormat: 'Boxes of 25, 50, or 100 live chicks',
    stockStatus: 'Weekly hatch · Advance booking',
  },
  {
    id: 'hotel-live-crates',
    name: 'Standing Hotel & Catering Live Crate Program',
    category: 'crates',
    categoryLabel: 'Hotel & Event Crates',
    description: 'Pre-weighed ventilated crates of live broilers and local chickens delivered weekly to hotel holding pens or partner prep facilities.',
    packFormat: '30 – 200+ live birds per dispatch',
    stockStatus: 'Dawn farm-truck route',
  },
  {
    id: 'ceremony-event-flocks',
    name: 'Weekend Event & Ceremony Live Lots',
    category: 'crates',
    categoryLabel: 'Hotel & Event Crates',
    description: 'Matched live local and broiler chickens reserved for weddings, conferences, and community gatherings across Kigali.',
    packFormat: '15 – 100+ live birds in airy crates',
    stockStatus: 'Same-day Kigali delivery',
  },
];

export const HOTEL_SECTOR_TABS: { id: HotelSector; label: string }[] = [
  { id: 'all', label: 'All Partners' },
  { id: 'five-star', label: 'Five-Star & Convention' },
  { id: 'boutique', label: 'Boutique & City Hotels' },
  { id: 'dining', label: 'Restaurants & Lodges' },
];

export const HOTEL_PARTNERS: HotelPartner[] = [
  {
    id: 'marriott-kigali',
    name: 'Kigali Marriott Hotel',
    district: 'KN 3 Ave, Nyarugenge',
    sector: 'five-star',
    sectorLabel: 'Five-Star & Convention',
    supplyScope: 'Scheduled live broiler crates & certified farm-traceable batches',
    cadence: 'Morning weekly farm dispatch',
    notes: 'Vet-cleared live poultry lots supplied via approved hotel culinary receiving partners.',
  },
  {
    id: 'serena-kigali',
    name: 'Kigali Serena Hotel',
    district: 'KN 3 Ave, Kiyovu',
    sector: 'five-star',
    sectorLabel: 'Five-Star & Convention',
    supplyScope: 'Uniform heavy live broilers & pasture-raised local chickens',
    cadence: 'Twice-weekly standing crate route',
    notes: 'Consistent live weight grading and documented vaccination records on every crate.',
  },
  {
    id: 'radisson-kcc',
    name: 'Radisson Blu & Convention Centre',
    district: 'KG 2 Roundabout, Kimihurura',
    sector: 'five-star',
    sectorLabel: 'Five-Star & Convention',
    supplyScope: 'High-volume banquet live broiler allocations & local birds',
    cadence: 'Event-backed & weekly route',
    notes: 'Pre-booked flock reservations scaled for major Kigali Convention Centre gatherings.',
  },
  {
    id: 'heaven-boutique',
    name: 'Heaven Boutique Hotel',
    district: 'KN 29 St, Kiyovu',
    sector: 'boutique',
    sectorLabel: 'Boutique & City Hotels',
    supplyScope: 'Free-range Rwandan local chickens (Inkoko y’Inyarwanda)',
    cadence: 'Twice-weekly Kigali delivery',
    notes: 'Hillside pasture-fed live birds selected specifically for traditional Rwandan dishes.',
  },
  {
    id: 'the-retreat',
    name: 'The Retreat by Heaven',
    district: 'KN 29 St, Kiyovu',
    sector: 'boutique',
    sectorLabel: 'Boutique & City Hotels',
    supplyScope: 'Organic-fed free-range live chickens & young cockerels',
    cadence: 'Scheduled morning crate drop',
    notes: 'Traceable single-farm flocks with full feed and health logs.',
  },
  {
    id: 'mille-collines',
    name: 'Hôtel des Mille Collines',
    district: 'KN 6 Ave, Kiyovu',
    sector: 'boutique',
    sectorLabel: 'Boutique & City Hotels',
    supplyScope: 'Live broiler crates & weekend specialty free-range lots',
    cadence: 'Weekly standing route',
    notes: 'Delivered at dawn in sanitized ventilated crates directly from our Gasabo barns.',
  },
  {
    id: 'nyarutarama-dining',
    name: 'Kimihurura & Nyarutarama Kitchens',
    district: 'KG 9 Ave & KG 14 Ave',
    sector: 'dining',
    sectorLabel: 'Restaurants & Lodges',
    supplyScope: 'Live local chickens & 15-bird broiler crates',
    cadence: 'Same-day Kigali van',
    notes: 'Supplying neighborhood grills, rotisseries, and catering kitchens across Gasabo.',
  },
  {
    id: 'upcountry-lodges',
    name: 'Musanze & Akagera Partner Lodges',
    district: 'Kigali Farm Hub',
    sector: 'dining',
    sectorLabel: 'Restaurants & Lodges',
    supplyScope: 'Live layer pullets & free-range flocks for lodge coops',
    cadence: 'Weekly Kigali handoff',
    notes: 'Healthy live birds prepared in ventilated crates for lodge vehicles heading upcountry.',
  },
];

export const TESTIMONIALS: PartnerTestimonial[] = [
  {
    quote:
      'Before working with Inkoko Supply, sourcing uniform live chickens meant visiting multiple open markets with no health records. Now every crate arrives at dawn with consistent live weights and full veterinary clearance.',
    person: 'Jean-Claude Mugisha',
    role: 'Purchasing Manager',
    organization: 'Kiyovu City Hospitality Group',
    outcome: 'Standardized live bird weights and single-farm traceability across weekly hotel orders',
  },
  {
    quote:
      'Whether we need 40 free-range local chickens for a weekend cultural dinner or vaccinated pullets for our partner lodge coop, Inkoko Supply delivers healthy birds on time without stress.',
    person: 'Claire Uwase',
    role: 'Procurement Lead',
    organization: 'Kimihurura Boutique Suites',
    outcome: 'Zero late deliveries across 14 months of standing Kigali orders',
  },
];

export const KIGALI_DELIVERY_ZONES: DeliveryZone[] = [
  {
    zone: 'Kimihurura, Kiyovu & Nyarugenge CBD',
    coverage: 'Ventilated live-crate van · Pickup available at KG 14 Ave',
    window: 'Same day (2–3 hrs)',
  },
  {
    zone: 'Nyarutarama, Kacyiru & Remera',
    coverage: 'Morning & late-afternoon shaded crate loops',
    window: 'Same day (3–4 hrs)',
  },
  {
    zone: 'Gikondo, Kicukiro & Masoro',
    coverage: 'Bulk hotel & event crate dispatches',
    window: 'Dawn dispatch (06:00–09:30)',
  },
  {
    zone: 'Musanze, Rubavu & Eastern Lodges',
    coverage: 'Pre-crated live flocks handed off at Kigali hub',
    window: 'Scheduled morning handoff',
  },
];
