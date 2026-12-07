import Link from "next/link";

/**
 * Strip above the navbar on `/demo`, so nobody mistakes the sample listings,
 * figures and photos for the broker's real ones. Kept to one line on phones,
 * where a taller strip would push the navbar over the hero copy.
 */
export function DemoNotice() {
  return (
    <p className="flex items-center justify-center gap-3 bg-gold px-4 py-1.5 text-center text-[11px] font-medium leading-snug whitespace-nowrap text-obsidian sm:text-[12px]">
      <span className="text-[10px] font-extrabold uppercase tracking-[0.24em]">Demo</span>
      <span className="sm:hidden">Sample listings and photos</span>
      <span className="hidden sm:inline">
        Sample listings, figures and photos, shown to preview the layout.
      </span>
      <Link href="/" className="font-bold underline underline-offset-2 hover:no-underline">
        <span className="sm:hidden">Live site</span>
        <span className="hidden sm:inline">See the live site</span>
      </Link>
    </p>
  );
}
