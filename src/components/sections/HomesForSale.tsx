"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { useListings } from "@/components/listings";
import { GlassCard, Icon, MagneticButton, SectionHeading } from "@/components/ui";
import { EASE, fadeUp, inView } from "@/lib/animations";
import { basePath, siteConfig } from "@/lib/site";

/**
 * Stand-in for the listings grid on the live homepage while the broker's
 * Bright MLS listings and photos are not connected: no pictures, just her
 * card and a direct way to ask for the current list. `/demo` shows the grid.
 */
export function HomesForSale({ index = "02" }: { index?: string }) {
  const { setInquiry } = useListings();
  const firstName = siteConfig.broker.name.split(" ")[0];

  return (
    <section
      id="listings"
      className="relative isolate overflow-hidden border-t border-white/10 bg-carbon py-24 text-alabaster md:py-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(45%_60%_at_100%_100%,rgb(200_16_46/0.16),transparent_70%),radial-gradient(40%_50%_at_0%_0%,rgb(245_183_0/0.08),transparent_70%)]"
      />

      <div className="gutter mx-auto grid max-w-[1680px] gap-14 lg:grid-cols-12 lg:items-center lg:gap-10">
        <div className="lg:col-span-7">
          <SectionHeading
            index={index}
            eyebrow="Homes for sale"
            title={"Looking for\na *home?*"}
            description={`Call or text ${firstName} for her current listings, or tell us what you are looking for and we will keep an eye out for it.`}
          />

          <motion.div
            variants={fadeUp}
            custom={0.2}
            initial="hidden"
            whileInView="visible"
            viewport={inView}
            className="mt-9"
          >
            <MagneticButton
              href="#contact"
              size="lg"
              variant="outline"
              onClick={() => setInquiry({ intent: "buy" })}
            >
              Tell us what you need
            </MagneticButton>
          </motion.div>

          <motion.p
            variants={fadeUp}
            custom={0.3}
            initial="hidden"
            whileInView="visible"
            viewport={inView}
            className="mt-14 hidden max-w-xl border-t border-white/10 pt-9 font-serif text-2xl italic leading-snug text-alabaster/85 lg:block xl:text-3xl"
          >
            {REFERRALS}
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 48 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={inView}
          transition={{ duration: 1.1, ease: EASE.outExpo }}
          className="lg:col-span-5"
        >
          <BrokerCard />
        </motion.div>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={inView}
          className="border-t border-white/10 pt-9 font-serif text-2xl italic leading-snug text-alabaster/85 lg:hidden"
        >
          {REFERRALS}
        </motion.p>
      </div>
    </section>
  );
}

const REFERRALS = "Most of our business comes from past clients and the people they send us.";

/* -------------------------------------------------------------------------- */

/**
 * The broker's calling card: who she is, how to reach her, and one tap to
 * call, text, or save her to the phone's contacts. Everything on it comes
 * from `siteConfig`.
 */
function BrokerCard() {
  const { broker, contact } = siteConfig;
  const [firstName] = broker.name.split(" ");
  const initials = broker.name
    .split(" ")
    .map((part) => part[0])
    .join("");

  return (
    <GlassCard
      id="broker-card"
      className="border-gradient-brand mx-auto w-full max-w-md overflow-hidden rounded-3xl p-6 sm:p-8 lg:ml-auto lg:mr-0"
    >
      {/* A slow pass of light, as if the card were turned in the hand. */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 -z-10 w-1/3 animate-glint bg-linear-to-r from-transparent via-white/[0.07] to-transparent"
      />

      <div className="flex items-center gap-4">
        <span
          aria-hidden
          className="grid size-16 shrink-0 place-items-center rounded-full border border-gold/50 bg-gold/[0.07] pr-0.5 font-serif text-2xl italic text-gradient-gold"
        >
          {initials}
        </span>
        <div className="min-w-0">
          <h3 className="text-2xl font-semibold tracking-[-0.03em]">{broker.name}</h3>
          <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.22em] text-alabaster/60">
            {broker.title}
            {broker.realtor && (
              <>
                <span className="px-2 text-gold">·</span>REALTOR®
              </>
            )}
          </p>
        </div>
      </div>

      <div className="mt-8">
        <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-alabaster/55">
          Direct line, call or text
        </p>
        <a
          href={broker.mobileHref}
          className="mt-2 block font-display text-[clamp(1.75rem,8.4vw,2.5rem)] font-semibold leading-none tracking-[-0.04em] tabular-nums text-gradient-gold"
        >
          {broker.mobile}
        </a>
      </div>

      <dl className="mt-7 divide-y divide-white/10 border-y border-white/10 text-sm">
        <CardRow label="Office">
          <a href={contact.phoneHref} className="tabular-nums hover:text-gold-bright">
            {contact.phone}
          </a>
        </CardRow>
        <CardRow label="Email">
          <a href={`mailto:${contact.email}`} className="break-all hover:text-gold-bright">
            {contact.email}
          </a>
        </CardRow>
        <CardRow label="Speaks">{broker.languages.join(" and ")}</CardRow>
        <CardRow label="License">
          {broker.licenseState} {broker.licenseNumber}
        </CardRow>
      </dl>

      <div className="mt-7 grid grid-cols-2 gap-3">
        <CardAction href={broker.mobileHref} primary icon={<Icon.Phone />}>
          Call {firstName}
        </CardAction>
        <CardAction href={broker.smsHref} icon={<Icon.Message />}>
          Text {firstName}
        </CardAction>
      </div>
      <a
        href={`${basePath}/irina-wynn.vcf`}
        download
        className="mt-3 flex h-12 items-center justify-center gap-2.5 rounded-full text-[13px] font-semibold text-alabaster/75 transition-colors hover:text-gold-bright active:bg-white/5"
      >
        <Icon.ContactCard className="text-lg text-gold" />
        Save to your contacts
      </a>
    </GlassCard>
  );
}

function CardRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-6 py-3">
      <dt className="shrink-0 text-[10px] font-bold uppercase tracking-[0.22em] text-alabaster/50">
        {label}
      </dt>
      <dd className="min-w-0 text-right text-alabaster/85">{children}</dd>
    </div>
  );
}

function CardAction({
  href,
  icon,
  primary = false,
  children,
}: {
  href: string;
  icon: ReactNode;
  primary?: boolean;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      className={
        primary
          ? "flex h-13 items-center justify-center gap-2.5 rounded-full bg-crimson text-sm font-semibold text-white shadow-glow-crimson transition-colors hover:bg-scarlet active:bg-crimson-deep"
          : "flex h-13 items-center justify-center gap-2.5 rounded-full border border-white/20 bg-white/[0.04] text-sm font-semibold text-alabaster transition-colors hover:border-gold/70 hover:text-gold-bright active:bg-white/10"
      }
    >
      <span className="text-lg">{icon}</span>
      {children}
    </a>
  );
}
