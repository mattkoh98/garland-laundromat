export type MarketKey = "san-antonio" | "garland";

type Bilingual = { en: string; es: string };

export type MarketConfig = {
  key: MarketKey;
  name: string;
  cityState: string;
  addressLine1: string;
  addressLine2: string;
  fullAddress: string;
  phoneDisplay: string;
  phoneHref: string;
  mapQuery: string;
  /** Last wash start, shown to customers and used for the open/closed badge. */
  lastWash: string;
  lastWashMinutes: number;
  promo: Bilingual;
  promoLabel: Bilingual;
  promoNote: Bilingual;
};

export const OPEN_MINUTES = 7 * 60;
export const CLOSE_MINUTES = 23 * 60;

export const markets: Record<MarketKey, MarketConfig> = {
  "san-antonio": {
    key: "san-antonio",
    name: "San Antonio",
    cityState: "San Antonio, TX",
    addressLine1: "107 Latch Dr #110",
    addressLine2: "San Antonio, TX 78213",
    fullAddress: "107 Latch Dr #110, San Antonio, TX 78213",
    phoneDisplay: "(210) 257-9402",
    phoneHref: "+12102579402",
    mapQuery: "107+Latch+Dr+%23110,+San+Antonio,+TX+78213",
    lastWash: "9:30 PM",
    lastWashMinutes: 21 * 60 + 30,
    promo: { en: "Free dry for wash customers", es: "Secado gratis para clientes de lavado" },
    promoLabel: { en: "Opening special", es: "Especial de apertura" },
    promoNote: {
      en: "Grand-opening special. Ask the attendant for details; some restrictions apply.",
      es: "Especial de gran apertura. Pregunte al encargado; aplican algunas restricciones.",
    },
  },
  garland: {
    key: "garland",
    name: "Garland",
    cityState: "Garland, TX",
    addressLine1: "2006 W Buckingham Rd",
    addressLine2: "Garland, TX 75042",
    fullAddress: "2006 W Buckingham Rd, Garland, TX 75042",
    phoneDisplay: "(469) 304-0278",
    phoneHref: "+14693040278",
    mapQuery: "2006+W+Buckingham+Rd,+Garland,+TX+75042",
    lastWash: "10:00 PM",
    lastWashMinutes: 22 * 60,
    promo: { en: "Free dry with every wash", es: "Secado gratis con cada lavado" },
    promoLabel: { en: "Garland only", es: "Solo en Garland" },
    promoNote: {
      en: "Every self-service wash includes a free dryer cycle. No coupon needed.",
      es: "Cada lavado de autoservicio incluye un ciclo de secado gratis. Sin cupón.",
    },
  },
};

export const getMarketConfig = (market?: string): MarketConfig => {
  if (market === "garland") return markets.garland;
  return markets["san-antonio"];
};

export const directionsUrl = (m: MarketConfig) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(m.fullAddress)}`;

export const mapEmbedUrl = (m: MarketConfig) =>
  `https://maps.google.com/maps?q=${encodeURIComponent(m.fullAddress)}&z=15&output=embed`;
