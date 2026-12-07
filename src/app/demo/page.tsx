import type { Metadata } from "next";
import {
  AboutWynn,
  ContactCTA,
  FeaturedListings,
  Hero,
  MarketExplorer,
} from "@/components/sections";
import { PropertyQuickViewModal } from "@/components/listings";
import { Marquee } from "@/components/ui";
import {
  brokerageFacts,
  demoPillarPhotos,
  marqueePhrases,
  servicePillars,
} from "@/data";
import { getNeighborhoods, getProperties } from "@/lib/api/listings";

export const metadata: Metadata = {
  title: "Demo",
  description:
    "How the Wynn Real Estate site looks once listings and photos are added. Every listing, figure and photo on this page is a sample.",
  // A preview for the broker, not a page for the public or for search engines.
  robots: { index: false, follow: false },
};

/**
 * The full homepage layout, with the sample listings, neighborhoods and
 * stock photos the live homepage leaves out. The navbar adds a "Demo" strip
 * here. Not linked from the site: share the address directly. Once real
 * listings are connected, move these sections back to `app/page.tsx` and
 * delete this route.
 */
export default async function DemoPage() {
  const [properties, neighborhoods] = await Promise.all([
    getProperties(),
    getNeighborhoods(),
  ]);

  return (
    <>
      <Hero listings={{ properties, neighborhoods }} />

      <div className="border-t border-white/10 bg-obsidian pb-16 pt-8 md:pb-20 md:pt-10">
        <Marquee items={marqueePhrases} />
      </div>

      <FeaturedListings properties={properties} neighborhoods={neighborhoods} />
      <MarketExplorer properties={properties} neighborhoods={neighborhoods} />
      <AboutWynn
        index="03"
        facts={brokerageFacts}
        pillars={servicePillars}
        photos={demoPillarPhotos}
      />
      <ContactCTA index="04" />

      {/* Listing quick view: only this page has listings to open. */}
      <PropertyQuickViewModal />
    </>
  );
}
