"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { useRef, useState } from "react";
import { useListings } from "@/components/listings";
import { AnimatedNumber, Icon, MagneticButton, SectionHeading } from "@/components/ui";
import { fadeUp, inView } from "@/lib/animations";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import type { BrokerageFact, LeadIntent, PillarPhotos, ServicePillar } from "@/types";

interface AboutWynnProps {
  facts: BrokerageFact[];
  pillars: ServicePillar[];
  /** Two-digit section number in the heading. */
  index?: string;
  /** Photos behind the service panels. The live homepage passes none. */
  photos?: PillarPhotos;
}

/**
 * Words wrapped in asterisks are set in the serif gold accent. Every claim
 * here comes from the broker's own intake answers.
 */
const MANIFESTO =
  "Buying or selling a home is personal. Irina Wynn has lived here for more than twenty years and raised her family here. She knows the neighborhoods and the people in them, and works the way a good neighbor would: *patient* with your questions, *honest* about the numbers, and *tough* at the negotiating table.";

/**
 * The firm: a manifesto that illuminates word by word as it scrolls, the
 * brokerage's credentials, and the Buy / Sell / Invest pillars as an
 * expanding triptych.
 */
export function AboutWynn({ facts, pillars, index = "03", photos }: AboutWynnProps) {
  const manifesto = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(MOTION_OK, () => {
        gsap.fromTo(
          "[data-word]",
          { opacity: 0.14 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.06,
            scrollTrigger: {
              trigger: manifesto.current,
              start: "top 85%",
              end: "bottom 50%",
              scrub: 0.4,
            },
          },
        );
      });
    },
    { scope: manifesto },
  );

  return (
    <section
      id="about"
      className="relative isolate overflow-hidden border-t border-white/10 bg-obsidian py-24 text-alabaster md:py-36"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(40%_30%_at_50%_0%,rgb(245_183_0/0.08),transparent_70%)]"
      />

      <div className="mx-auto max-w-[1680px] gutter">
        <SectionHeading
          index={index}
          eyebrow="About Wynn Real Estate"
          title={"Straight answers.\nStrong *negotiation.*"}
        />

        {/* Scroll-scrubbed manifesto */}
        <p
          ref={manifesto}
          className="mt-12 max-w-[22ch] font-display text-[clamp(1.75rem,4.3vw,4.25rem)] font-medium leading-[1.1] tracking-[-0.035em] sm:max-w-none lg:max-w-[1300px]"
        >
          <span className="sr-only">{MANIFESTO.replace(/\*/g, "")}</span>
          <span aria-hidden>
            {MANIFESTO.split(" ").map((raw, index) => {
              const accent = raw.startsWith("*");
              return (
                <span
                  key={index}
                  data-word
                  className={cn(
                    "inline-block",
                    accent && "pr-[0.06em] font-serif font-normal italic text-gradient-gold",
                  )}
                >
                  {raw.replace(/\*/g, "")}
                  {" "}
                </span>
              );
            })}
          </span>
        </p>

        {/* Credentials: one counted figure, the rest short text. */}
        <dl className="mt-20 grid grid-cols-2 gap-x-6 gap-y-12 md:mt-28 lg:grid-cols-4 lg:gap-x-10">
          {facts.map((fact, index) => (
            <motion.div
              key={fact.id}
              variants={fadeUp}
              custom={index * 0.08}
              initial="hidden"
              whileInView="visible"
              viewport={inView}
              className="relative min-w-0 pt-7"
            >
              <span aria-hidden className="hairline-gold absolute inset-x-0 top-0 h-px" />
              <dt className="text-[11px] font-bold uppercase tracking-[0.24em] text-alabaster/55">
                {fact.label}
              </dt>
              <dd className="mt-4">
                {/* Sized per column count so the widest unbreakable fact (REALTOR®) always fits. */}
                <span className="block font-display text-[clamp(1.4rem,6.6vw,3rem)] font-semibold leading-[1.05] tracking-[-0.04em] text-gradient-gold lg:text-[clamp(2rem,3.4vw,3.75rem)]">
                  {fact.value !== undefined ? (
                    <AnimatedNumber
                      value={fact.value}
                      decimals={fact.decimals}
                      prefix={fact.prefix}
                      suffix={fact.suffix}
                      duration={2.2}
                    />
                  ) : (
                    fact.text
                  )}
                </span>
                <p className="mt-4 max-w-[26ch] text-sm leading-relaxed text-alabaster/50">
                  {fact.description}
                </p>
              </dd>
            </motion.div>
          ))}
        </dl>

        <ServiceTriptych pillars={pillars} photos={photos} />
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */

function ServiceTriptych({
  pillars,
  photos,
}: {
  pillars: ServicePillar[];
  photos?: PillarPhotos;
}) {
  const { setInquiry } = useListings();
  const [active, setActive] = useState<LeadIntent>(pillars[0]?.intent ?? "buy");

  return (
    <div id="services" className="mt-24 scroll-mt-28 md:mt-32">
      <motion.p
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={inView}
        className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.3em] text-alabaster/70"
      >
        <span className="h-px w-10 bg-white/25" />
        Three ways we work with you
      </motion.p>

      <div className="mt-8 flex flex-col gap-3 lg:h-[600px] lg:flex-row">
        {pillars.map((pillar, index) => {
          const open = pillar.intent === active;
          const panelId = `pillar-${pillar.intent}`;
          const photo = photos?.[pillar.intent];

          return (
            <motion.article
              key={pillar.intent}
              variants={fadeUp}
              custom={index * 0.1}
              initial="hidden"
              whileInView="visible"
              viewport={inView}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") setActive(pillar.intent);
              }}
              className={cn(
                "group relative isolate flex min-w-0 flex-col overflow-hidden rounded-2xl border transition-[flex-grow,border-color] duration-[900ms] ease-out-expo lg:basis-0",
                open ? "border-gold/40 lg:grow-[2.6]" : "border-white/10 lg:grow",
              )}
            >
              {photo ? (
                <Image
                  src={photo.url}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  className={cn(
                    "-z-20 object-cover transition-[opacity,scale,filter] duration-[1400ms] ease-out-expo",
                    open ? "scale-100 opacity-55" : "scale-110 opacity-20 grayscale",
                  )}
                />
              ) : (
                // Brand glow in place of a photo; it warms up as the panel opens.
                <div
                  aria-hidden
                  className={cn(
                    "absolute inset-0 -z-20 bg-[radial-gradient(70%_60%_at_100%_0%,rgb(200_16_46/0.32),transparent_70%),radial-gradient(60%_50%_at_0%_100%,rgb(245_183_0/0.16),transparent_70%)] transition-opacity duration-[1400ms] ease-out-expo",
                    open ? "opacity-100" : "opacity-30",
                  )}
                />
              )}
              <div
                aria-hidden
                className="absolute inset-0 -z-10 bg-linear-to-t from-obsidian via-obsidian/75 to-obsidian/30"
              />

              <button
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setActive(pillar.intent)}
                onFocus={() => setActive(pillar.intent)}
                className="flex w-full flex-1 flex-col justify-between gap-10 p-6 text-left md:p-9 lg:gap-0"
              >
                <span className="flex w-full items-center justify-between">
                  <span
                    className={cn(
                      "text-xs font-semibold tabular-nums transition-colors duration-500",
                      open ? "text-gold" : "text-alabaster/45",
                    )}
                  >
                    0{index + 1}
                  </span>
                  <span
                    className={cn(
                      "grid size-10 place-items-center rounded-full border text-lg transition-[background-color,border-color,color,rotate] duration-700 ease-out-expo",
                      open
                        ? "rotate-0 border-gold bg-gold text-obsidian"
                        : "-rotate-90 border-white/20 text-alabaster/60",
                    )}
                  >
                    <Icon.ArrowDown />
                  </span>
                </span>

                <span className="block">
                  <span
                    className={cn(
                      "block font-display text-[clamp(2.75rem,5vw,5rem)] font-semibold leading-none tracking-[-0.05em] transition-colors duration-700",
                      open ? "text-alabaster" : "text-alabaster/55",
                    )}
                  >
                    {pillar.title}
                  </span>
                  <span
                    className={cn(
                      "mt-3 block text-sm font-medium transition-colors duration-700",
                      open ? "text-gold-bright" : "text-alabaster/40",
                    )}
                  >
                    {pillar.summary}
                  </span>
                </span>
              </button>

              {/* Detail: collapses to zero height when the pillar is closed. */}
              <div
                id={panelId}
                inert={!open}
                className={cn(
                  "grid transition-[grid-template-rows,opacity] duration-[900ms] ease-out-expo",
                  open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                )}
              >
                <div className="overflow-hidden">
                  {/* Fixed width on desktop so copy doesn't reflow while the panel grows. */}
                  <div className="px-6 pb-6 md:px-9 md:pb-9 lg:w-[min(36rem,46vw)]">
                    <p className="text-[15px] leading-relaxed text-alabaster/75">
                      {pillar.description}
                    </p>
                    <ul className="mt-5 space-y-2.5">
                      {pillar.points.map((point) => (
                        <li key={point} className="flex items-start gap-2.5 text-sm text-alabaster/85">
                          <Icon.Check className="mt-0.5 shrink-0 text-base text-gold" />
                          {point}
                        </li>
                      ))}
                    </ul>
                    <MagneticButton
                      href={pillar.cta.href}
                      variant="gold"
                      strength={0.2}
                      onClick={() => setInquiry({ intent: pillar.intent })}
                      className="mt-7"
                    >
                      {pillar.cta.label}
                    </MagneticButton>
                  </div>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
