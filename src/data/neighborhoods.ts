import type { Neighborhood } from "@/types";
import { stockPhoto } from "./media";

/**
 * SAMPLE NEIGHBORHOODS for the demo page (`/demo`). The towns are real places
 * near the office, chosen as a guess because the broker left "towns you work
 * in" blank. The descriptions are general, but every market figure is made
 * up and the photos are stock images taken elsewhere. Replace with the
 * broker's real service areas and Bright MLS market data.
 */
export const neighborhoods: Neighborhood[] = [
  {
    slug: "huntingdon-valley",
    name: "Huntingdon Valley",
    tagline: "Colonials and split-levels on generous lots",
    description:
      "Home to our office. Stone and brick colonials, mid-century split-levels and larger homes on an acre or more, on wooded streets just over the Philadelphia line.",
    heroImage: {
      url: stockPhoto("1783197677947-12060a1405fe"),
      alt: "Two-story house with a front porch and a wide lawn",
    },
    coordinates: { latitude: 40.1365, longitude: -75.0582 },
    character: ["Larger lots", "Wooded streets", "Near the city line"],
    market: {
      medianSalePrice: 585_000,
      medianPriceChangeYoY: 5.1,
      averageDaysOnMarket: 18,
      pricePerSqFt: 248,
      activeListings: 31,
      saleToListRatio: 100.4,
      trend: [556, 560, 563, 562, 567, 570, 572, 575, 577, 579, 583, 585],
    },
  },
  {
    slug: "abington",
    name: "Abington",
    tagline: "Brick colonials near the train",
    description:
      "Tree-lined streets of brick and stone colonials and twins, with several regional rail stations into Center City.",
    heroImage: {
      url: stockPhoto("1776794613474-5dad28ddd7de"),
      alt: "White colonial house with dark shutters",
    },
    coordinates: { latitude: 40.1209, longitude: -75.1179 },
    character: ["Regional rail", "Colonials and twins", "Established streets"],
    market: {
      medianSalePrice: 455_000,
      medianPriceChangeYoY: 6.3,
      averageDaysOnMarket: 14,
      pricePerSqFt: 236,
      activeListings: 44,
      saleToListRatio: 101.8,
      trend: [428, 431, 433, 437, 436, 441, 444, 446, 449, 450, 453, 455],
    },
  },
  {
    slug: "jenkintown",
    name: "Jenkintown",
    tagline: "A walkable borough",
    description:
      "A small borough with a downtown of its own: shops and restaurants, a train station, and streets of twins, townhouses and older single homes.",
    heroImage: {
      url: stockPhoto("1768790997680-6dc2f933c536"),
      alt: "Row of brick buildings along a small-town street",
    },
    coordinates: { latitude: 40.0959, longitude: -75.1252 },
    character: ["Walkable", "Train station", "Twins and townhouses"],
    market: {
      medianSalePrice: 399_000,
      medianPriceChangeYoY: 4.6,
      averageDaysOnMarket: 16,
      pricePerSqFt: 229,
      activeListings: 9,
      saleToListRatio: 100.9,
      trend: [381, 383, 382, 386, 388, 390, 391, 393, 394, 396, 398, 399],
    },
  },
  {
    slug: "southampton",
    name: "Southampton",
    tagline: "Bucks County, with new construction",
    description:
      "Just over the Bucks County line: ranches, colonials and newer homes on larger lots, with some new construction.",
    heroImage: {
      url: stockPhoto("1761013320045-d29e4f10bcbc"),
      alt: "White house with a wraparound porch on a wide lawn",
    },
    coordinates: { latitude: 40.1734, longitude: -75.0416 },
    character: ["Bucks County", "Larger lots", "New construction"],
    market: {
      medianSalePrice: 515_000,
      medianPriceChangeYoY: 4.2,
      averageDaysOnMarket: 21,
      pricePerSqFt: 241,
      activeListings: 18,
      saleToListRatio: 99.6,
      trend: [494, 497, 499, 498, 502, 504, 506, 507, 509, 511, 513, 515],
    },
  },
];
