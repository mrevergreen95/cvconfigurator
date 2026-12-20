export const company = {
  name: 'CV Configurator',
  clientId: 'cvconfigurator',
  domain: 'https://cvconfigurator.nl',
  skin: 1 as const,
  mapSide: 'left' as const,
  phone: '+31 85 130 5005',
  phoneLink: 'tel:+31851305005',
  whatsapp: 'https://wa.me/31851305005',
  email: 'info@cvconfigurator.nl',
  leadEmail: 'info@cvconfigurator.nl',
  telegramChatId: '',
  reviewUrl: '',
  portalUrl: 'https://cvconfigurator.leadswebdashagency.nl/api/leads',
  webhook: 'https://webdash-lead-router.little-king-94cc.workers.dev',
  address: 'Ampèrestraat 18',
  postalCode: '3542 AB',
  city: 'Utrecht',
  region: 'Midden-Nederland',
  showConfiguratorPrices: false,
  geo: { lat: 52.1008, lng: 5.0446 },
  kvk: '',
  openingHours: [
    { day: 'Maandag', hours: '07:30 - 18:00' },
    { day: 'Dinsdag', hours: '07:30 - 18:00' },
    { day: 'Woensdag', hours: '07:30 - 18:00' },
    { day: 'Donderdag', hours: '07:30 - 18:00' },
    { day: 'Vrijdag', hours: '07:30 - 18:00' },
    { day: 'Zaterdag', hours: '08:30 - 16:00' },
    { day: 'Zondag', hours: 'Online samenstellen' },
  ],
  // Modulaire configurator-instellingen
  enableHybrid: true,
  enableUrgentCallback: true,
  enableMaintenance: true,
  enableSmartThermostat: true,
  enableBrandPreference: true,
  demoMode: true,
  brands: [
    'Intergas',
    'Remeha',
    'Nefit Bosch',
    'Vaillant',
    'ATAG',
  ],
  // Geverifieerde bedrijfsclaims (koppel alleen waarden die de installateur bevestigd heeft)
  claims: {
    yearsExperience: 15,
    installationsPerYear: 400,
    rating: '9,4',
    reviewCount: 260,
  },
  defaultKeywords:
    'cv-ketel vervangen, hybride warmtepomp adviseur, cv-ketel configurator, nieuwe cv-ketel plaatsen, cv-ketel offerteaanvraag, warmtepomp vergelijken, cv-onderhoudscontract',
};

export interface Service {
  slug: string;
  name: string;
  icon: string;
  shortDesc?: string;
}

export const services: Service[] = [
  { slug: 'nieuwe-cv-ketel-plaatsen', name: 'Nieuwe cv-ketel plaatsen', icon: 'flame', shortDesc: 'HR combiketel inclusief montage' },
  { slug: 'hybride-warmtepomp-advies', name: 'Cv-ketel & hybride vergelijken', icon: 'wind', shortDesc: 'Combinate met warmtepomp' },
  { slug: 'cv-ketel-vervangen-voordeel', name: 'Cv-ketel vervangen', icon: 'wrench', shortDesc: 'Snel vervangen door onze monteur' },
  { slug: 'slimme-thermostaat-plaatsen', name: 'Slimme thermostaat plaatsen', icon: 'thermometer', shortDesc: 'Regel alles via uw smartphone' },
  { slug: 'cv-onderhoudscontract', name: 'Cv-onderhoudscontract', icon: 'shield', shortDesc: 'Periodiek onderhoud & zekerheid' },
  { slug: 'persoonlijk-installatieadvies', name: 'Persoonlijk installatieadvies', icon: 'user', shortDesc: 'Advies op maat voor uw woning' },
];

export const specializations = [
  {
    slug: 'nieuwe-cv-ketel-plaatsen',
    name: 'Nieuwe HR combiketel',
    image: '/configurator/cv-zolder.webp',
    imageAlt: 'Compacte wandgemonteerde HR combiketel netjes opgehangen op een lichte zolder',
    desc: 'Een merkneutrale HR combiketel van A-klasse, inclusief ontsmetting van het systeem, afvoer van de oude ketel en vakkundige montage door onze eigen monteur.',
  },
  {
    slug: 'hybride-warmtepomp-advies',
    name: 'Hybride verwarming',
    image: '/configurator/cv-buiten.webp',
    imageAlt: 'Lucht-waterwarmtepomp buitenunit naast een Nederlandse woning op bestrating',
    desc: 'Combineer een nieuwe cv-ketel met een hybride warmtepomp en verbruik tot 70% minder gas. Wij beoordelen de plaatsing, geluidsaspecten en geschiktheid van uw woning.',
  },
  {
    slug: 'slimme-thermostaat-plaatsen',
    name: 'Slimme thermostaat',
    image: '/configurator/cv-comfort.webp',
    imageAlt: 'Moderne slimme thermostaat met digitaal display in een lichte woonkamer',
    desc: 'Regel uw verwarming via uw smartphone, bespaar tot 5% op uw stookkosten en profiteer van een heldere weekplanning met aanwezigheidsdetectie.',
  },
  {
    slug: 'cv-onderhoudscontract',
    name: 'Onderhoudscontract',
    image: '/configurator/cv-berging.webp',
    imageAlt: 'Monteur die de leidingen onder een wandgemonteerde cv-ketel in de bijkeuken controleert',
    desc: 'Jaarlijks onderhoud door onze eigen monteur, voorrang bij storing en behoud van uw fabrikantgarantie. Verlengt de levensduur van uw ketel aantoonbaar.',
  },
];

export const uitvoertermijnen = ['Zo snel mogelijk', 'Binnen een maand', 'Binnen drie maanden', 'Ik ben mij aan het oriënteren'];

export interface RateCard {
  base: number;
  toestel: Record<string, number>;
  rookgas: Record<string, number>;
  thermostaat: number;
  hybride: number;
  onderhoud: number;
  onbekendToeslag: number;
}

export const tarieven: RateCard = {
  base: 950,
  toestel: {
    'HR combiketel': 2100,
    'HR ketel (alleen verwarming)': 1750,
  },
  rookgas: {
    'Schuin dak': 0,
    'Plat dak': 180,
    'Buitenmuur': 120,
    'Onbekend': 0,
  },
  thermostaat: 420,
  hybride: 6900,
  onderhoud: 585,
  onbekendToeslag: 0,
};

export const prestaties = [
  { icon: 'clock', title: 'Binnen 24 uur reageren', subtext: 'Uw aanvraag wordt dezelfde werkdag beoordeeld door een monteur.' },
  { icon: 'shield', title: 'Garantie op hoge werkzaamheden', subtext: 'Minimaal 5 jaar fabrieksgarantie op uw nieuwe ketel.' },
  { icon: 'flame', title: 'Merkneutrale adviseurs', subtext: 'Wij adviseren het merk dat het beste bij uw situatie past.' },
  { icon: 'leaf', title: 'Energiezuinig wonen', subtext: 'Elke nieuwe ketel verbruikt minder gas dan uw oude toestel.' },
];

export const galleryImages = [
  {
    src: '/hero-cv.webp',
    alt: 'Wandgemonteerde HR combiketel netjes geplaatst in een lichte Nederlandse bijkeuken',
    width: 1280,
    height: 720,
  },
  {
    src: '/configurator/cv-zolder.webp',
    alt: 'Cv-ketel op de zolder met netjes afgewerkte leidingen',
    width: 800,
    height: 450,
  },
  {
    src: '/configurator/cv-berging.webp',
    alt: 'Cv-ketel in de bijkeuken met compacte opstelling',
    width: 800,
    height: 450,
  },
  {
    src: '/configurator/cv-buiten.webp',
    alt: 'Buitenunit van een hybride warmtepomp naast de woning op bestrating',
    width: 800,
    height: 450,
  },
];
