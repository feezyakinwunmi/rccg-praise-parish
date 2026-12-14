import { Crown, Globe, MapPin, Navigation, Phone } from "lucide-react";
import { hqBadge, parishInitials, parishMapsUrl, type Parish } from "../data/parishes";

// =============================================================================
// PARISH CARD
// -----------------------------------------------------------------------------
// One church in the directory: photo, name, pastor and address, with Call,
// Directions and Website buttons when those details are known.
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
  const badge = hqBadge(parish);
  const mapsUrl = parishMapsUrl(parish);
  const action =
    "inline-flex items-center gap-1.5 rounded-full border border-line-strong px-3 py-1.5 text-[12px] font-medium text-ink transition-colors hover:border-plum hover:bg-plum hover:text-white";

  return (
    <article className="card flex h-full flex-col overflow-hidden">
      {/* Cover photo with badges */}
      <div className="relative aspect-[16/10] bg-raised">
        <ParishCover parish={parish} />

        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {parish.isProvinceHq && (
            <span className="inline-flex items-center gap-1 rounded-full bg-sun px-2.5 py-1 text-[11px] font-medium text-ink">
              <Crown size={11} strokeWidth={2} aria-hidden="true" /> Province HQ
            </span>
          )}
          {badge && (
            <span className="rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-medium text-ink backdrop-blur-sm">
              {badge}
            </span>
          )}
          {parish.sample && (
            <span className="rounded-full border border-white/40 bg-black/25 px-2.5 py-1 text-[11px] text-white backdrop-blur-sm">
              Sample
            </span>
          )}
        </div>
      </div>

      {/* Text and actions */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="display text-[20px] leading-tight text-ink">{parish.name}</h3>
        {parish.pastor && <p className="mt-1 text-[14px] text-ink-2">{parish.pastor}</p>}

        {parish.address && (
          <p className="mt-4 flex items-start gap-1.5 text-[13px] leading-5 text-ink-3">
            <MapPin size={13} strokeWidth={1.75} className="mt-[3px] shrink-0" aria-hidden="true" />
            {parish.address}
          </p>
        )}

        {(parish.phone || mapsUrl || parish.website) && (
          <div className="mt-auto flex flex-wrap gap-2 pt-5">
            {parish.phone && (
              <a href={`tel:${parish.phone.replace(/\s/g, "")}`} className={`${action} tabular-nums`}>
                <Phone size={12} strokeWidth={2} aria-hidden="true" />
                {parish.phone}
              </a>
            )}
            {mapsUrl && (
              <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className={action}>
                <Navigation size={12} strokeWidth={2} aria-hidden="true" />
                Directions
              </a>
            )}
            {parish.website && (
              <a href={parish.website} target="_blank" rel="noopener noreferrer" className={action}>
                <Globe size={12} strokeWidth={2} aria-hidden="true" />
                Website
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
