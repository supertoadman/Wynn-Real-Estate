import { siteConfig } from "@/lib/site";
import type { BrokerageFact, NavItem, PillarPhotos, ServicePillar } from "@/types";
import { stockPhoto } from "./media";

/** Navigation for the live homepage, which has no listing photos yet. */
export const primaryNav: NavItem[] = [
  {
    label: "About",
    href: "/#about",
    description: "Who we are and how we work",
  },
  {
    label: "Services",
    href: "/#services",
    description: "Buying, selling and investing",
  },
  {
    label: "Homes for sale",
    href: "/#listings",
    description: "Ask for the current list",
  },
  {
    label: "Contact",
    href: "/#contact",
    description: "Start a conversation",
  },
];

/** Navigation for `/demo`, the full layout shown with sample listings. */
export const demoNav: NavItem[] = [
  {
    label: "Listings",
    href: "/demo#listings",
    description: "Homes for sale",
  },
  {
    label: "Neighborhoods",
    href: "/demo#neighborhoods",
    description: "The areas we work in",
  },
  {
    label: "About",
    href: "/demo#about",
    description: "Who we are and how we work",
  },
  {
    label: "Contact",
    href: "/demo#contact",
    description: "Start a conversation",
  },
];

/**
 * Credentials the broker confirmed. Pennsylvania only allows closed sales to
 * be advertised (49 Pa. Code § 35.307), and she chose to show years of
 * experience only, so no sales figures appear here.
 */
export const brokerageFacts: BrokerageFact[] = [
  {
    id: "experience",
    label: "Experience",
    value: 20,
    suffix: "+",
    description: `Years ${siteConfig.broker.name} has held a real estate license.`,
  },
  {
    id: "license",
    label: "License",
    text: "Broker",
    description: `${siteConfig.broker.licenseState} license ${siteConfig.broker.licenseNumber}.`,
  },
  {
    id: "realtor",
    label: "Membership",
    text: "REALTOR®",
    description: "Member of the National Association of REALTORS®.",
  },
  {
    id: "mls",
    label: "Listing service",
    text: "Bright MLS",
    description: "Listings are shared through the region's multiple listing service.",
  },
];

/**
 * Copy is limited to services and claims the broker confirmed in her intake
 * answers. There are no photos here: see `demoPillarPhotos`.
 */
export const servicePillars: ServicePillar[] = [
  {
    intent: "buy",
    title: "Buy",
    summary: "The right home, without the guesswork",
    description:
      "For first-time buyers, growing families, and veterans and military families. We know these neighborhoods, and we tell you what we really think of a house before you commit to it.",
    points: [
      "New construction and work with builders",
      "Help for buyers moving here from elsewhere",
      "Introductions to inspectors, attorneys and lenders",
    ],
    cta: { label: "Start your search", href: "#contact" },
  },
  {
    intent: "sell",
    title: "Sell",
    summary: "Priced honestly, negotiated hard",
    description:
      "From starter homes to luxury properties: a straight opinion on price, a listing on Bright MLS, and a tough negotiator on your side of the table until the day you close.",
    points: [
      "Honest advice on price and preparation",
      "Your home listed on Bright MLS",
      "Patient help with downsizing and retirement moves",
    ],
    cta: { label: "Talk about selling", href: "#contact" },
  },
  {
    intent: "invest",
    title: "Invest",
    summary: "Property that has to earn its keep",
    description:
      "Every property looked at as an investment first: what it costs, what it earns, and what it is worth when you sell.",
    points: [
      "Investment and cash-flow figures prepared for you",
      "Help with 1031 exchanges",
      "Rentals, commercial property and land",
    ],
    cta: { label: "Discuss an investment", href: "#contact" },
  },
];

/**
 * Stock photos behind the service panels. Passed in by the demo page only, so
 * the live homepage never loads, or even mentions, a photo that isn't hers.
 */
export const demoPillarPhotos: PillarPhotos = {
  buy: {
    url: stockPhoto("1594348352429-159508d48c57"),
    alt: "White colonial house with a front lawn",
  },
  sell: {
    url: stockPhoto("1760044280686-c5bf1edf3cbb"),
    alt: "White colonial house with columns",
  },
  invest: {
    url: stockPhoto("1794348729975-bd9ef46fb6cc"),
    alt: "Two-story brick commercial building",
  },
};

export const marqueePhrases = [
  "Buying",
  "Selling",
  "Rentals",
  "Investment property",
  "New construction",
  "Commercial",
  "Land",
  "1031 exchanges",
];
