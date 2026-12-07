"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Icon } from "@/components/ui";
import { useAnchorClick } from "@/hooks";
import { EASE } from "@/lib/animations";
import { siteConfig } from "@/lib/site";

/** Sections that already put the same actions on screen. */
const YIELD_TO = "#contact, #broker-card, footer";

/**
 * Thumb-height contact bar for phones and tablets: call, text, or jump to
 * the consultation form. It appears once the hero's own buttons have
 * scrolled away, and steps aside wherever the page already offers the same
 * actions, and while the visitor is typing.
 */
export function ActionDock() {
  const pathname = usePathname();
  const handleAnchorClick = useAnchorClick();
  const { scrollY } = useScroll();
  const [pastHero, setPastHero] = useState(false);
  const [yielding, setYielding] = useState(false);
  const [typing, setTyping] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setPastHero(latest > window.innerHeight * 0.75);
  });

  useEffect(() => {
    const onScreen = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) onScreen.add(entry.target);
          else onScreen.delete(entry.target);
        }
        setYielding(onScreen.size > 0);
      },
      // Count a section as on screen once it is a fifth of the way up.
      { rootMargin: "0px 0px -20% 0px" },
    );

    document.querySelectorAll(YIELD_TO).forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    const isField = (target: EventTarget | null) =>
      target instanceof HTMLElement && target.matches("input, textarea, select");
    const onFocusIn = (event: FocusEvent) => setTyping(isField(event.target));
    const onFocusOut = () => setTyping(false);

    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("focusout", onFocusOut);
    return () => {
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("focusout", onFocusOut);
    };
  }, []);

  const { broker } = siteConfig;
  const firstName = broker.name.split(" ")[0];
  const visible = pastHero && !yielding && !typing;

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          aria-label="Quick contact"
          initial={{ y: 96, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 96, opacity: 0 }}
          transition={{ duration: 0.6, ease: EASE.outExpo }}
          className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex justify-center px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden"
        >
          <div className="glass-solid pointer-events-auto flex w-full max-w-md items-center gap-1 rounded-full border p-1.5 shadow-[0_18px_50px_-12px_rgb(0_0_0/0.9)]">
            <a
              href={broker.mobileHref}
              aria-label={`Call ${firstName} at ${broker.mobile}`}
              className="flex h-12 min-w-12 flex-1 items-center justify-center gap-2 rounded-full text-[13px] font-semibold text-alabaster transition-colors active:bg-white/10"
            >
              <Icon.Phone className="text-lg text-gold" />
              <span className="max-[359px]:hidden">Call</span>
            </a>
            <span aria-hidden className="h-6 w-px bg-white/12" />
            <a
              href={broker.smsHref}
              aria-label={`Text ${firstName} at ${broker.mobile}`}
              className="flex h-12 min-w-12 flex-1 items-center justify-center gap-2 rounded-full text-[13px] font-semibold text-alabaster transition-colors active:bg-white/10"
            >
              <Icon.Message className="text-lg text-gold" />
              <span className="max-[359px]:hidden">Text</span>
            </a>
            <Link
              href="#contact"
              onClick={(event) => handleAnchorClick(event, "#contact")}
              className="flex h-12 flex-[2.2] items-center justify-center rounded-full bg-crimson px-4 text-[13px] font-semibold tracking-[0.02em] whitespace-nowrap text-white shadow-glow-crimson transition-colors active:bg-crimson-deep"
            >
              Book a consultation
            </Link>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
