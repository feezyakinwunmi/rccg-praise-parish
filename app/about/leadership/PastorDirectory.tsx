"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Church, MapPin, Search } from "lucide-react";
import {
  categoryIntro,
  categoryLabels,
  categoryOrder,
  pastorHref,
  pastors,
  type Pastor,
  type PastorCategory,
} from "../../data/pastors";
import Reveal from "../../components/Reveal";

// =============================================================================
// PASTOR DIRECTORY (Leadership page)
// -----------------------------------------------------------------------------
// Lists every pastor from app/data/pastors.ts, grouped by category
// (Headquarters, Zonal pastors, Branch pastors, Past pastors), with a search
// box and filter tabs.
//
// Each card is a link to that pastor's own page at /about/leadership/<id>,
// which is built in app/about/leadership/[id]/page.tsx.
// =============================================================================

type Filter = "all" | PastorCategory;

/** One pastor's card: photo, role, names, and their parish or zone. */
function PastorCard({ pastor }: { pastor: Pastor }) {
  return (
    <Link
      href={pastorHref(pastor)}
      aria-label={`View the page of ${pastor.name}`}
      className="group card card-hover flex h-full w-full flex-col overflow-hidden text-left"
    >
      <div className="zoom relative aspect-[4/5] bg-raised">
        <img
          src={pastor.image}
          alt=""
          style={{ objectPosition: pastor.imagePosition ?? "center top" }}
          className="h-full w-full object-cover"
        />

        {/* Past pastors get a small "Served ..." label on the photo. */}
        {pastor.category === "past" && (
          <span className="absolute left-3 top-3 rounded-full bg-ink/70 px-2.5 py-1 text-[11px] text-white backdrop-blur-sm">
            Served {pastor.years ?? "previously"}
          </span>
        )}

        {/* Arrow that slides in on hover, hinting the card opens a page. */}
        <span className="absolute bottom-3 right-3 flex h-9 w-9 translate-y-2 items-center justify-center rounded-full bg-white text-ink opacity-0 transition-[opacity,transform] duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-[12px] text-plum">{pastor.role}</p>
        <h3 className="display mt-1 text-[18px] leading-tight text-ink">{pastor.name}</h3>
        {pastor.spouse && <p className="mt-0.5 text-[13px] text-ink-2">and {pastor.spouse}</p>}

        {/* Zonal pastors show their zone; everyone else shows their parish. */}
        <p className="mt-auto flex items-center gap-1.5 pt-3 text-[12px] text-ink-3">
          {pastor.zone ? (
            <MapPin size={12} strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <Church size={12} strokeWidth={1.75} aria-hidden="true" />
          )}
          <span className="truncate">{pastor.zone ?? pastor.parish}</span>
        </p>
      </div>
    </Link>
  );
}

export default function PastorDirectory() {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");

  // ---------------------------------------------------------------------------
  // Search: matches names, spouse, parish, zone, location and nickname.
  // ---------------------------------------------------------------------------
  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return pastors;
    return pastors.filter((p) =>
      [p.name, p.spouse, p.parish, p.zone, p.location, p.known].some((v) => v?.toLowerCase().includes(q))
    );
  }, [query]);

  // How many pastors are in each category, for the counts on the tabs.
  const counts = Object.fromEntries(
    categoryOrder.map((c) => [c, pastors.filter((p) => p.category === c).length])
  ) as Record<PastorCategory, number>;

  // The groups to show: every category on "All", or just the chosen one.
  const groups = (filter === "all" ? categoryOrder : [filter]).map((c) => ({
    category: c,
    items: matches.filter((p) => p.category === c),
  }));

  const tabs: { key: Filter; label: string; count: number }[] = [
    { key: "all", label: "All", count: pastors.length },
    ...categoryOrder.map((c) => ({ key: c as Filter, label: categoryLabels[c], count: counts[c] })),
  ];

  return (
    <section className="wrap py-20 sm:py-28">
      {/* Heading and search box */}
      <Reveal className="mb-12 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="eyebrow mb-5">Pastors across the province</p>
          <h2 className="display text-[40px] leading-[1] tracking-[-0.04em] text-ink sm:text-[56px]">
            Meet the pastors
          </h2>
          <p className="mt-5 text-[17px] leading-7 text-ink-2">
            The Praise Parish is the headquarters of Lagos Province 132. Select a pastor to open their
            page and read more about them.
          </p>
        </div>
        <label className="relative block w-full lg:w-80">
          <span className="sr-only">Search pastors</span>
          <Search size={17} strokeWidth={1.75} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-3" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, parish or zone"
            className="field rounded-full pl-11"
          />
        </label>
      </Reveal>

      {/* Filter tabs */}
      <div role="tablist" aria-label="Filter pastors" className="-mx-1 mb-12 flex gap-2 overflow-x-auto px-1 pb-1">
        {tabs.map((t) => (
          <button
            key={t.key}
            role="tab"
            aria-selected={filter === t.key}
            onClick={() => setFilter(t.key)}
            className={`inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-full px-5 text-sm transition-colors duration-200 ${
              filter === t.key ? "bg-navy text-white" : "border border-line-strong text-ink-2 hover:border-ink hover:text-ink"
            }`}
          >
            {t.label}
            <span
              className={`rounded-full px-2 py-0.5 text-[11px] tabular-nums ${
                filter === t.key ? "bg-white/15 text-white" : "bg-raised text-ink-3"
              }`}
            >
              {t.count}
            </span>
          </button>
        ))}
      </div>

      {/* One block per category */}
      <div className="space-y-16">
        {groups.map((g) => (
          <div key={g.category}>
            <div className="mb-6 flex flex-col gap-1 border-b border-line pb-4 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="display text-[26px] text-ink">{categoryLabels[g.category]}</h3>
              <p className="text-sm text-ink-3">{categoryIntro[g.category]}</p>
            </div>
            {g.items.length === 0 ? (
              <p className="rounded-3xl border border-dashed border-line-strong px-6 py-10 text-center text-[15px] text-ink-3">
                {query ? "No pastors match your search." : "Profiles will be added here soon."}
              </p>
            ) : (
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                {g.items.map((p, i) => (
                  <Reveal key={p.id} delay={(i % 5) * 60}>
                    <PastorCard pastor={p} />
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
