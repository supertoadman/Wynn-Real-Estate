"use client";

import { motion, useTransform } from "motion/react";
import { useEffect, useRef } from "react";
import { HeroCanvas } from "@/components/canvas/HeroCanvas";
import type { HeroStage } from "@/components/canvas/HeroScene";
import { PropertyFilterBar } from "@/components/listings";
import { Icon, MagneticButton, RevealText } from "@/components/ui";
import { MEDIA, useMediaQuery, useMousePosition, useScrollProgress } from "@/hooks";
import { EASE } from "@/lib/animations";
import { siteConfig } from "@/lib/site";
import type { Neighborhood, Property } from "@/types";

interface HeroProps {
  /**
   * Listings to search. Without them (the live homepage, until real listings
   * are connected) the search bar is left out and the CTAs point to the broker.
   */
  listings?: { properties: Property[]; neighborhoods: Neighborhood[] };
}

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1.1, ease: EASE.outExpo, delay },
});

/**
 * Full-viewport opening: the WebGL residence study, kinetic type, a pair of
 * CTAs and, when listings are passed, the floating glass search bar.
 *
 * On wide screens the model sits beside the headline and the copy lifts away
 * as the visitor scrolls. On phones the two are stacked: the model is framed
 * in the space above the copy, measured here and handed to the scene, so
 * neither covers the other whatever the size of the phone.
 */
export function Hero({ listings }: HeroProps) {
  const section = useRef<HTMLElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const stage = useRef<HeroStage | null>(null);
  const pointer = useMousePosition();
  const { progress, progressRef } = useScrollProgress(section);
  const desktop = useMediaQuery(MEDIA.desktop);

  // Phones scroll the copy away naturally: fading it early would leave the
  // lower half of the hero empty once the model has gone.
  const copyY = useTransform(progress, (value) => (desktop ? value * -150 : 0));
  const copyOpacity = useTransform(progress, (value) =>
    desktop ? Math.max(0, 1 - value / 0.55) : 1,
  );
  const sceneScale = useTransform(progress, [0, 1], [1, 1.07]);

  useEffect(() => {
    const host = section.current;
    const block = copy.current;
    if (!host || !block) return;

    const measure = () => {
      if (desktop) {
        stage.current = null;
        return;
      }
      const height = host.offsetHeight;
      const top = block.getBoundingClientRect().top - host.getBoundingClientRect().top;
      // From just under the logo to the top of the copy.
      stage.current = { top: 60 / height, bottom: top / height };
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(host);
    observer.observe(block);
    return () => observer.disconnect();
  }, [desktop]);

  const firstName = siteConfig.broker.name.split(" ")[0];

  return (
    <section
      ref={section}
      id="top"
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-obsidian"
    >
      {/* Backdrop: crimson and gold atmosphere behind the model. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-30 bg-[radial-gradient(90%_45%_at_50%_22%,rgb(200_16_46/0.22),transparent_70%),radial-gradient(70%_35%_at_85%_12%,rgb(245_183_0/0.12),transparent_70%)] lg:bg-[radial-gradient(55%_60%_at_78%_38%,rgb(200_16_46/0.20),transparent_70%),radial-gradient(40%_45%_at_92%_70%,rgb(245_183_0/0.13),transparent_70%),radial-gradient(60%_50%_at_10%_100%,rgb(200_16_46/0.14),transparent_70%)]"
      />

      <motion.div style={{ scale: sceneScale }} className="absolute inset-0 -z-20">
        <HeroCanvas
          pointer={pointer}
          progress={progressRef}
          stage={stage}
          className="absolute inset-0"
        />
      </motion.div>

      {/* Scrims keep the copy legible wherever the model sits. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-t from-obsidian from-25% via-obsidian/80 via-55% to-transparent to-75% lg:bg-linear-to-r lg:from-obsidian/95 lg:from-0% lg:via-obsidian/35 lg:via-50% lg:to-transparent lg:to-100%"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 hidden h-1/3 bg-linear-to-t from-obsidian to-transparent lg:block"
      />
      <div aria-hidden className="grain pointer-events-none absolute inset-0 -z-10 opacity-[0.07]" />

      <DrawingAnnotations />

      <motion.div
        style={{ y: copyY, opacity: copyOpacity }}
        // Phones keep the top third clear for the model, even when the hero
        // holds more than a screenful (the demo page's search bar).
        className="gutter mx-auto flex w-full max-w-[1680px] flex-1 flex-col pt-[max(calc(88px+env(safe-area-inset-top)),30svh)] lg:pt-[104px]"
      >
        <div className="flex flex-1 flex-col justify-end pb-8 sm:pb-10 lg:justify-center lg:pb-14">
          <div ref={copy}>
            <motion.p
              {...rise(0.2)}
              className="flex items-center gap-3 whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.24em] text-alabaster/75 sm:text-[11px] sm:tracking-[0.32em]"
            >
              <span className="h-px w-7 bg-gold sm:w-10" />
              {/* The full line is wider than a phone, so phones show the town only. */}
              <span className="hidden sm:inline">Real estate brokerage</span>
              <span className="hidden text-gold sm:inline">·</span>
              Huntingdon Valley, PA
            </motion.p>

            <RevealText
              as="h1"
              trigger="mount"
              delay={0.4}
              step={0.11}
              text={"Local knowledge.\nLasting *relationships.*"}
              // Phones: sized so "Local knowledge." holds one line down to 320px.
              className="mt-5 text-[clamp(2rem,10.6vw,3.4rem)] font-semibold leading-[0.95] tracking-[-0.05em] text-alabaster sm:mt-7 sm:text-[clamp(3.4rem,8.4vw,8.5rem)] sm:leading-[0.93]"
            />

            <motion.p
              {...rise(1.05)}
              className="mt-5 max-w-xl text-[15px] leading-relaxed text-alabaster/70 sm:mt-8 sm:text-base md:text-lg"
            >
              <span className="sm:hidden">{siteConfig.lede}</span>
              <span className="hidden sm:inline">{siteConfig.description}</span>
            </motion.p>

            <motion.div
              {...rise(1.2)}
              className="mt-7 flex items-center gap-3 sm:mt-10 sm:flex-wrap sm:gap-4"
            >
              {listings ? (
                <>
                  <MagneticButton href="#listings" size="lg" className="max-sm:flex-1">
                    See our listings
                  </MagneticButton>
                  <MagneticButton
                    href="#contact"
                    size="lg"
                    variant="outline"
                    className="max-sm:hidden"
                  >
                    Book a consultation
                  </MagneticButton>
                </>
              ) : (
                <>
                  <MagneticButton href="#contact" size="lg" className="max-sm:flex-1">
                    Book a consultation
                  </MagneticButton>
                  <MagneticButton
                    href={siteConfig.broker.mobileHref}
                    size="lg"
                    variant="outline"
                    icon={<Icon.Phone />}
                    className="max-sm:hidden"
                  >
                    Call or text {firstName}
                  </MagneticButton>
                </>
              )}

              {/* One row on phones: the second action shrinks to a round button. */}
              <a
                href={siteConfig.broker.mobileHref}
                aria-label={`Call or text ${firstName} at ${siteConfig.broker.mobile}`}
                className="grid size-14 shrink-0 place-items-center rounded-full border border-white/20 bg-white/[0.04] text-xl text-gold-bright backdrop-blur-md transition-colors active:border-gold/70 active:bg-white/10 sm:hidden"
              >
                <Icon.Phone />
              </a>
            </motion.div>
          </div>
        </div>

        {listings && (
          <motion.div {...rise(1.45)} className="pb-6 md:pb-9">
            <PropertyFilterBar
              properties={listings.properties}
              neighborhoods={listings.neighborhoods}
            />
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}

/** Title-block notes and a scroll cue, styled after an architect's drawing sheet. */
function DrawingAnnotations() {
  return (
    <motion.div
      aria-hidden
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.6, delay: 1.8 }}
      className="pointer-events-none absolute inset-0 -z-10 hidden lg:block"
    >
      <div className="absolute right-10 top-[108px] border-l border-gold/40 pl-4 text-[10px] font-semibold uppercase leading-[1.9] tracking-[0.28em] text-alabaster/45">
        <p className="text-gold/80">Fig. 01 — Residence study</p>
        <p>Exploded axonometric</p>
        <p className="tabular-nums">Scale 1 : 200</p>
      </div>

      <div className="absolute bottom-[190px] right-10 flex flex-col items-center gap-4">
        <span className="text-[10px] font-semibold uppercase tracking-[0.32em] text-alabaster/50 [writing-mode:vertical-rl]">
          Scroll
        </span>
        <span className="relative block h-16 w-px overflow-hidden bg-white/15">
          <span className="absolute inset-0 animate-scroll-cue bg-gold" />
        </span>
      </div>
    </motion.div>
  );
}
