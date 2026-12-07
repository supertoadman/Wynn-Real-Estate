import { AboutWynn, ContactCTA, Hero, HomesForSale } from "@/components/sections";
import { Marquee } from "@/components/ui";
import { brokerageFacts, marqueePhrases, servicePillars } from "@/data";

/**
 * The live homepage. It has no house photos or listings until the broker's
 * real Bright MLS listings are connected; `/demo` shows the full layout with
 * sample listings. Add, remove or reorder sections here without touching
 * their internals.
 */
export default function HomePage() {
  return (
    <>
      <Hero />

      <div className="border-t border-white/10 bg-obsidian pb-16 pt-8 md:pb-20 md:pt-10">
        <Marquee items={marqueePhrases} />
      </div>

      <AboutWynn index="01" facts={brokerageFacts} pillars={servicePillars} />
      <HomesForSale index="02" />
      <ContactCTA index="03" />
    </>
  );
}
