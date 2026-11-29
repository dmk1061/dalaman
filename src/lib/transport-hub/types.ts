export type LocaleCode = 'ru' | 'en' | 'de' | 'tr';

export type LocalizedText = Record<LocaleCode, string>;

export type TransitNodeCategory = 'otogar' | 'ferry' | 'airport';

export type TransitZoneSide = 'west' | 'center' | 'east';

export interface TransitMapNode {
  id: string;
  number: number;
  category: TransitNodeCategory;
  zoneSide: TransitZoneSide;
  coordinates: [number, number]; // [lng, lat]
  name: LocalizedText;
  subtitle: LocalizedText;
  landmark: LocalizedText;
  keyLines: LocalizedText;
  paymentNote: LocalizedText;
  resortSlug?: string;
}

export interface VisualVehicleCard {
  id: 'shuttle' | 'dolmus' | 'taxi' | 'ferry';
  image: string;
  imageAlt: LocalizedText;
  photoCredit: string;
  photoSourceUrl: string;
  badge: LocalizedText;
  title: LocalizedText;
  visualSigns: LocalizedText[];
  paymentSummary: LocalizedText;
}

export type DolmusClusterId = 'fethiye' | 'marmaris' | 'dalaman';

export interface DolmusClusterRoute {
  id: string;
  cluster: DolmusClusterId;
  routeTitle: LocalizedText;
  duration: LocalizedText;
  frequency: LocalizedText;
  fareNote: LocalizedText;
  tip: LocalizedText;
}

export interface MuglaFareRow {
  id: string;
  route: LocalizedText;
  muglaKartTry: string;
  disposable2RideTry?: string;
  notes: LocalizedText;
}

export interface FerryLine2026 {
  id: string;
  mapNodeId: string;
  from: LocalizedText;
  to: LocalizedText;
  portName: LocalizedText;
  duration: LocalizedText;
  seasonality: LocalizedText;
  priceBenchmark: LocalizedText;
  passportNote: LocalizedText;
  gps: string;
  scheduleUrl: string;
}

export interface WaterTaxiLine {
  id: string;
  route: LocalizedText;
  duration: LocalizedText;
  notes: LocalizedText;
}

export interface TransportPhrase {
  id: string;
  turkish: string;
  pronunciation: string;
  meaning: LocalizedText;
}

export interface TransportFaq {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}

export type OverlandRouteStatus = 'open' | 'via_georgia' | 'restricted';
export type OverlandRegionId = 'all' | 'caucasus' | 'europe' | 'cyprus' | 'middle_east';

export interface OverlandHubStep {
  id: 'ankara' | 'istanbul' | 'tasucu';
  hubName: LocalizedText;
  fromRegion: LocalizedText;
  duration: LocalizedText;
  priceTry: string;
  priceEurApprox: string;
  carriers: string;
  onwardRole: LocalizedText;
  bookingUrl: string;
}

export interface InternationalOverlandRoute {
  id: string;
  region: Exclude<OverlandRegionId, 'all'>;
  status: OverlandRouteStatus;
  countryFlag: string;
  title: LocalizedText;
  hubUsed: LocalizedText;
  borderOrPort: LocalizedText;
  leg1Summary: LocalizedText;
  leg2Summary: LocalizedText;
  totalDuration: LocalizedText;
  totalPriceEstimate: LocalizedText;
  operators: string;
  practicalNote: LocalizedText;
  bookingLabel: LocalizedText;
  bookingUrl: string;
}
