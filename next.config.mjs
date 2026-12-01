/** @type {import('next').NextConfig} */

// Постоянные 301-редиректы со старых дублирующих статей на канонические интерактивные хабы
const LEGACY_ARTICLE_REDIRECT_MAP = {
  beaches: '/beaches',
  'islands-bays': '/islands-bays',
  'natural-attractions-canyons-rivers-lakes': '/canyons-rivers',
  'national-parks-and-nature-reserves': '/nature-parks',
  'ancient-cities': '/ancient-cities',
  paragliding: '/paragliding',
  trekking: '/routes/trekking',
  'trekking-routes-lycian-coast': '/routes/trekking',
  diving: '/diving-fishing',
  'diving-and-tuna-fishing': '/diving-fishing',
  yachting: '/yachting',
  gastronomy: '/gastronomy',
  'markets-shopping': '/markets-crafts',
  'suveniry-i-remesla': '/markets-crafts',
  'events-festivals': '/nightlife',
  'events-and-festivals-calendar': '/nightlife',
  'nightlife-clubs-and-bars': '/nightlife',
  'family-vacation-kids-entertainment': '/family',
  accommodation: '/services/hotels',
  'vehicle-rental-cars-scooters-bikes': '/services/car-rental',
  'turkish-bath-hammam-and-spa': '/thermal-spa',
  kitesurfing: '/kitesurfing',
  'main-resorts': '/city-guide',
  'small-towns-and-villages-overview': '/city-guide',
  'day-trips-and-itineraries': '/routes',
  'real-estate': '/services/real-estate',
};

const legacyArticleRedirects = Object.entries(LEGACY_ARTICLE_REDIRECT_MAP).flatMap(
  ([slug, dest]) => [
    {
      source: `/:locale(ru|en|de|tr)/articles/${slug}`,
      destination: `/:locale${dest}`,
      permanent: true,
    },
    {
      source: `/articles/${slug}`,
      destination: `/ru${dest}`,
      permanent: true,
    },
  ]
);

const nextConfig = {
  output: 'standalone',
  poweredByHeader: false,
  experimental: {
    optimizePackageImports: ['react-icons', 'lucide-react', 'framer-motion'],
  },
  async redirects() {
    return [
      {
        source: '/:locale(ru|en|de|tr)/city-guide/small-towns',
        destination: '/:locale/city-guide#satellites',
        permanent: true,
      },
      {
        source: '/city-guide/small-towns',
        destination: '/ru/city-guide#satellites',
        permanent: true,
      },
      {
        source: '/:locale(ru|en|de|tr)/dalaman-guide',
        destination: '/:locale/dalaman',
        permanent: true,
      },
      {
        source: '/dalaman-guide',
        destination: '/ru/dalaman',
        permanent: true,
      },
      ...legacyArticleRedirects,
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(self)' },
        ],
      },
    ];
  },
};

export default nextConfig;
