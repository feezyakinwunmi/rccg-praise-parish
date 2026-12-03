"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, LayoutGroup, motion, MotionConfig } from "framer-motion";
import { Search, User, X } from "lucide-react";
import { areas, parishesInArea, type Area, type Parish } from "../data/parishes";
import ParishCard from "./ParishCard";

// =============================================================================
// CHURCH DIRECTORY
// -----------------------------------------------------------------------------
// Every area of the province as its own section, with that area's parishes
// listed as cards underneath (area headquarters first).
//
// Above the sections sits a toolbar that sticks under the navbar:
//   - a search box: matches parish name, pastor and address
//   - one chip per area: shows just that area. The plum highlight glides
//     between chips (framer-motion `layoutId`).
//
// Cards animate in and out as the filter changes (AnimatePresence), and the
// grid reflows smoothly (`layout`).
// =============================================================================

type Filter = "all" | string;

const ease = [0.22, 1, 0.36, 1] as const;

/** Does this parish match the search text? */
function matches(parish: Parish, query: string) {
  if (!query) return true;
  const q = query.toLowerCase();
  return [parish.name, parish.pastor, parish.address].some((v) => v?.toLowerCase().includes(q));
}

export default function ChurchDirectory() {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");

  // ---------------------------------------------------------------------------
  // The area boxes in the province diagram link to "#area-1" etc. If a
  // different area is filtered at that moment, that section would not exist,
  // so jumping to an area always resets the filter to "All".
  // ---------------------------------------------------------------------------
  useEffect(() => {
    const onHash = () => {
      if (areas.some((a) => `#${a.id}` === window.location.hash)) setFilter("all");
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  // The sections to show, each with its matching parishes.
  const sections = useMemo(() => {
    const chosen: Area[] = filter === "all" ? areas : areas.filter((a) => a.id === filter);
    return chosen
      .map((area) => ({ area, parishes: parishesInArea(area).filter((p) => matches(p, query.trim())) }))
      .filter((s) => s.parishes.length > 0 || !query.trim());
  }, [filter, query]);

  const chips: { id: Filter; label: string }[] = [
    { id: "all", label: "All areas" },
    ...areas.map((a) => ({ id: a.id, label: a.name })),
  ];

  // Choosing a chip also brings the top of the directory into view.
  const choose = (id: Filter) => {
    setFilter(id);
    document.getElementById("directory")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div id="directory" className="scroll-mt-[72px]">
        {/* ===============================================================
            TOOLBAR (sticks under the 72px navbar)
            =============================================================== */}
        <div className="sticky top-[72px] z-30 -mx-5 border-b border-line bg-paper/90 px-5 py-4 backdrop-blur-md sm:-mx-8 sm:px-8">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            {/* Area chips */}
            <LayoutGroup>
              <div role="tablist" aria-label="Filter by area" className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-0.5">
                {chips.map((chip) => {
                  const active = filter === chip.id;
                  return (
                    <button
                      key={chip.id}
                      role="tab"
                      aria-selected={active}
                      onClick={() => choose(chip.id)}
                      className={`relative h-10 shrink-0 whitespace-nowrap rounded-full px-4 text-sm transition-colors duration-200 ${
                        active ? "text-white" : "text-ink-2 hover:text-ink"
                      }`}
                    >
                      {/* The gliding highlight behind the active chip */}
                      {active && (
                        <motion.span
                          layoutId="area-chip"
                          transition={{ type: "spring", stiffness: 420, damping: 36 }}
                          className="absolute inset-0 rounded-full bg-plum"
                        />
                      )}
                      <span className="relative">{chip.label}</span>
                    </button>
                  );
                })}
              </div>
            </LayoutGroup>

            {/* Search */}
            <label className="relative block w-full lg:w-80">
              <span className="sr-only">Search churches</span>
              <Search size={17} strokeWidth={1.75} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-3" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by parish, pastor or street"
                className="field h-10 rounded-full pl-11 pr-10"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-ink-3 hover:bg-raised hover:text-ink"
                >
                  <X size={15} strokeWidth={2} />
                </button>
              )}
            </label>
          </div>
        </div>

        {/* ===============================================================
            AREA SECTIONS
            =============================================================== */}
        <div className="space-y-20 pt-12 sm:space-y-28 sm:pt-16">
          {sections.length === 0 && (
            <p className="rounded-3xl border border-dashed border-line-strong px-6 py-14 text-center text-[17px] text-ink-2">
              No churches match &ldquo;{query}&rdquo;.{" "}
              <button type="button" onClick={() => setQuery("")} className="text-link">
                Clear the search
              </button>
            </p>
          )}

          {sections.map(({ area, parishes }) => (
            <section key={area.id} id={area.id} aria-labelledby={`${area.id}-title`} className="scroll-mt-[170px]">
              {/* Area header: big area number on the left, details on the right */}
              <motion.header
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, ease }}
                className="mb-8 grid gap-6 border-b border-line pb-8 lg:grid-cols-[1fr_1.2fr] lg:items-end lg:gap-16"
              >
                <div>
                  <p className="eyebrow mb-4">
                    {area.name}
                    {area.sample && <span className="rounded-full border border-line-strong px-2 py-0.5 text-[11px] font-normal text-ink-3">Sample</span>}
                  </p>
                  <h2 id={`${area.id}-title`} className="display text-[40px] leading-[1] tracking-[-0.04em] text-ink sm:text-[56px]">
                    {area.label ?? area.name}
                  </h2>
                </div>
                <div className="flex flex-col gap-4 lg:items-end lg:text-right">
                  {area.description && <p className="max-w-md text-[16px] leading-7 text-ink-2">{area.description}</p>}
                  <div className="flex flex-wrap gap-2 lg:justify-end">
                    {area.pastor && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-card px-3.5 py-1.5 text-[13px] text-ink ring-1 ring-line">
                        <User size={13} strokeWidth={1.75} className="text-plum" aria-hidden="true" />
                        {area.pastor}
                      </span>
                    )}
                    <span className="rounded-full bg-navy px-3.5 py-1.5 text-[13px] tabular-nums text-white">
                      {parishesInArea(area).length} parishes
                    </span>
                  </div>
                </div>
              </motion.header>

              {/* Parish cards */}
              {parishes.length === 0 ? (
                <p className="rounded-3xl border border-dashed border-line-strong px-6 py-10 text-center text-[15px] text-ink-3">
                  Parishes in this area will be listed here soon.
                </p>
              ) : (
                <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  <AnimatePresence mode="popLayout">
                    {parishes.map((parish, i) => (
                      <motion.div
                        key={parish.id}
                        layout
                        initial={{ opacity: 0, y: 24, scale: 0.98 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
                        viewport={{ once: true, margin: "-40px" }}
                        transition={{ duration: 0.6, ease, delay: (i % 3) * 0.08 }}
                      >
                        <ParishCard parish={parish} />
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </motion.div>
              )}
            </section>
          ))}
        </div>
      </div>
    </MotionConfig>
  );
}
