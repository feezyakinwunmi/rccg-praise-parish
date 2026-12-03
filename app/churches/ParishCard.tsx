import Link from "next/link";
import { ArrowUpRight, Crown, Globe, MapPin } from "lucide-react";
import { isAreaHq, parishHref, parishInitials, type Parish } from "../data/parishes";

// =============================================================================
// PARISH CARD
// -----------------------------------------------------------------------------
// One church in the directory. The whole card opens the parish's own page.
//
// Why the link is a "stretched" overlay and not a wrapper: a parish with its
// own website gets a second link ("Website") inside the card, and a link
// cannot sit inside another link in valid HTML. So the main link covers the
// card from behind (absolute, inset-0) and the website link sits above it.
//
// Cards without a photo get a branded cover: navy to plum, a dot texture and
// the parish's initials, so every card looks finished.
// =============================================================================

export function ParishCover({ parish, className = "" }: { parish: Parish; className?: string }) {
  if (parish.image) {
    return (
      <img
        src={parish.image}
        alt=""
        loading="lazy"
        style={{ objectPosition: parish.imagePosition ?? "center" }}
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }

  // Branded cover for parishes without a photo.
  return (
    <div className={`relative h-full w-full overflow-hidden bg-navy ${className}`}>
      {/* Plum glow from the corner */}
      <div className="absolute -right-1/4 -top-1/3 h-[140%] w-[90%] rounded-full bg-plum/70 blur-3xl" />
      {/* Fine dot texture */}
      <div className="absolute inset-0 opacity-[0.18] [background-image:radial-gradient(rgba(255,255,255,0.9)_1px,transparent_1px)] [background-size:14px_14px]" />
      {/* Big initials as a watermark */}
      <span className="display absolute -bottom-[0.18em] -left-[0.04em] select-none text-[150px] leading-none tracking-[-0.06em] text-white/12">
        {parishInitials(parish)}
      </span>
    </div>
  );
}

export default function ParishCard({ parish }: { parish: Parish }) {
  const areaHq = isAreaHq(parish);

  return (
    <article className="group card card-hover relative flex h-full flex-col overflow-hidden">
      {/* -------------------------------------------------------------------
          Cover photo with badges
          ------------------------------------------------------------------- */}
      <div className="zoom relative aspect-[16/10] bg-raised">
        <ParishCover parish={parish} />

        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {parish.isProvinceHq && (
            <span className="inline-flex items-center gap-1 rounded-full bg-sun px-2.5 py-1 text-[11px] font-medium text-ink">
              <Crown size={11} strokeWidth={2} aria-hidden="true" /> Province HQ
            </span>
          )}
          {areaHq && (
            <span className="rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-medium text-ink backdrop-blur-sm">
              Area HQ
            </span>
          )}
          {parish.sample && (
            <span className="rounded-full border border-white/40 bg-black/25 px-2.5 py-1 text-[11px] text-white backdrop-blur-sm">
              Sample
            </span>
          )}
        </div>

        {/* Arrow that turns and fills on hover */}
        <span className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink transition-[transform,background-color] duration-300 group-hover:rotate-45 group-hover:bg-sun">
          <ArrowUpRight size={17} strokeWidth={1.75} aria-hidden="true" />
        </span>
      </div>

      {/* -------------------------------------------------------------------
          Text
          ------------------------------------------------------------------- */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="display text-[20px] leading-tight text-ink transition-colors duration-300 group-hover:text-plum">
          {/* The stretched link: covers the whole card */}
          <Link href={parishHref(parish)} className="after:absolute after:inset-0 after:content-['']">
            {parish.name}
          </Link>
        </h3>
        {parish.pastor && <p className="mt-1 text-[14px] text-ink-2">{parish.pastor}</p>}

        <p className="mt-auto flex items-start gap-1.5 pt-4 text-[13px] leading-5 text-ink-3">
          <MapPin size={13} strokeWidth={1.75} className="mt-[3px] shrink-0" aria-hidden="true" />
          {parish.address}
        </p>

        {/* Their own website, sitting above the stretched link */}
        {parish.website && (
          <a
            href={parish.website}
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-10 mt-3 inline-flex w-fit items-center gap-1.5 rounded-full border border-line-strong px-3 py-1.5 text-[12px] font-medium text-ink transition-colors hover:border-plum hover:bg-plum hover:text-white"
          >
            <Globe size={12} strokeWidth={2} aria-hidden="true" />
            Website
          </a>
        )}
      </div>
    </article>
  );
}
