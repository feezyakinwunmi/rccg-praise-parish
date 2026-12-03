import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Crown,
  Globe,
  Mail,
  MapPin,
  Navigation,
  Phone,
  User,
} from "lucide-react";
import Reveal from "../../components/Reveal";
import {
  getArea,
  getParish,
  isAreaHq,
  parishes,
  parishesInArea,
  parishMapsUrl,
  provinceHq,
  type Parish,
} from "../../data/parishes";
import ParishCard, { ParishCover } from "../ParishCard";

// =============================================================================
// PARISH MINI LANDING PAGE  ->  /churches/<id>
// -----------------------------------------------------------------------------
// One page per parish in app/data/parishes.ts. Sections:
//   1. Header: photo (or branded cover), name, area, and buttons for
//      directions, their own website and a phone call
//   2. Quick facts strip: pastor, area, established, address
//   3. About the parish + order of service (with the site's dotted leaders)
//   4. Visit and contact cards
//   5. Other parishes in the same area
//
// Pages are built ahead of time for every parish (generateStaticParams), and
// any other address under /churches/ shows the 404 page.
// In this version of Next.js `params` is a Promise, so it is awaited.
// =============================================================================

type PageProps = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return parishes.map((p) => ({ id: p.id }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const parish = getParish(id);
  if (!parish) return {};
  return {
    title: `${parish.name} | RCCG Lagos Province 132`,
    description: parish.tagline ?? parish.about[0],
  };
}

/** The headline area label, e.g. "Area 1 · Area HQ" or "Province headquarters". */
function placeLabel(parish: Parish) {
  if (parish.isProvinceHq) return "Lagos Province 132 · Province headquarters";
  const area = getArea(parish.areaId);
  const parts = [area?.name, area?.label, isAreaHq(parish) ? "Area HQ" : undefined].filter(Boolean);
  return parts.join(" · ");
}

export default async function ParishPage({ params }: PageProps) {
  const { id } = await params;
  const parish = getParish(id);
  if (!parish) notFound();

  const area = getArea(parish.areaId);

  // "Other parishes": the rest of the same area, or for the province HQ,
  // the headquarters of each area.
  const others: Parish[] = parish.isProvinceHq
    ? parishes.filter((p) => isAreaHq(p))
    : area
      ? parishesInArea(area).filter((p) => p.id !== parish.id)
      : [];

  const facts = [
    parish.pastor && { icon: User, label: "Pastor", value: parish.pastor },
    { icon: Crown, label: parish.isProvinceHq ? "Province" : "Area", value: parish.isProvinceHq ? "LP132 headquarters" : [area?.name, area?.label].filter(Boolean).join(", ") },
    parish.established && { icon: CalendarDays, label: "Established", value: parish.established },
    { icon: MapPin, label: "Address", value: parish.address },
  ].filter(Boolean) as { icon: typeof User; label: string; value: string }[];

  return (
    <>
      {/* ===================================================================
          1. HEADER
          Sits under the transparent navbar, like the other photo headers.
          =================================================================== */}
      <section className="relative -mt-[72px] flex min-h-[600px] flex-col overflow-hidden bg-navy-deep text-white lg:min-h-[78svh]">
        <div className="drift absolute inset-0">
          <ParishCover parish={parish} />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(8,16,24,0.94)_0%,rgba(8,16,24,0.55)_50%,rgba(8,16,24,0.3)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(8,16,24,0.6)_0%,rgba(8,16,24,0)_65%)]" />

        <div className="wrap relative flex flex-1 flex-col justify-end pb-12 pt-40">
          <Link
            href="/churches"
            className="rise mb-8 inline-flex w-fit items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[13px] text-white/90 backdrop-blur-sm transition-colors hover:bg-white hover:text-ink"
          >
            <ArrowLeft size={14} strokeWidth={2} aria-hidden="true" /> All churches
          </Link>

          <p className="eyebrow rise mb-5 text-sun">
            {placeLabel(parish)}
            {parish.sample && <span className="rounded-full border border-white/30 px-2 py-0.5 text-[11px] font-normal text-white/70">Sample</span>}
          </p>
          <h1 className="display rise-2 max-w-4xl text-[44px] leading-[0.98] tracking-[-0.04em] sm:text-[72px] lg:text-[88px]">
            {parish.name}
          </h1>
          {parish.tagline && <p className="rise-3 mt-5 max-w-xl text-lg leading-8 text-white/80">{parish.tagline}</p>}

          <div className="rise-4 mt-9 flex flex-wrap gap-3">
            <a href={parishMapsUrl(parish)} target="_blank" rel="noopener noreferrer" className="btn btn-light">
              <Navigation size={16} strokeWidth={2} aria-hidden="true" /> Get directions
            </a>
            {parish.website && (
              <a href={parish.website} target="_blank" rel="noopener noreferrer" className="btn btn-accent">
                <Globe size={16} strokeWidth={2} aria-hidden="true" /> Visit our website
              </a>
            )}
            {parish.phone && (
              <a href={`tel:${parish.phone.replace(/\s/g, "")}`} className="btn btn-ghost-light">
                <Phone size={16} strokeWidth={2} aria-hidden="true" /> Call
              </a>
            )}
          </div>
        </div>
      </section>

      {/* ===================================================================
          2. QUICK FACTS
          =================================================================== */}
      <section className="border-b border-line bg-card">
        <dl className="wrap grid gap-px sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((f, i) => (
            <Reveal key={f.label} delay={i * 80} className="flex items-start gap-4 py-7 lg:pr-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-plum-soft text-plum">
                <f.icon size={18} strokeWidth={1.75} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <dt className="text-[13px] text-ink-3">{f.label}</dt>
                <dd className="mt-0.5 text-[15px] font-medium leading-6 text-ink">{f.value}</dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </section>

      {/* ===================================================================
          3. ABOUT + ORDER OF SERVICE
          =================================================================== */}
      <section className="wrap py-20 sm:py-28">
        <div className="grid gap-14 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow mb-5">About the parish</p>
            <h2 className="display text-[36px] leading-[1.02] tracking-[-0.04em] text-ink sm:text-[52px]">
              Welcome to {parish.name.replace(/^RCCG\s+/i, "")}
            </h2>
            <div className="mt-7 space-y-5 text-[17px] leading-8 text-ink-2">
              {parish.about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            {parish.isProvinceHq && (
              <Link href="/" className="btn btn-primary mt-9">
                Visit The Praise Parish home page <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
              </Link>
            )}
          </Reveal>

          {parish.services && parish.services.length > 0 && (
            <Reveal delay={120} className="self-start rounded-[28px] bg-navy p-7 text-white sm:p-9">
              <h2 className="display text-[26px]">Order of service</h2>
              <p className="mt-1 text-[14px] text-white/55">Everyone is welcome at every service.</p>
              <ul className="mt-7 space-y-4">
                {parish.services.map((s) => (
                  <li key={s.name} className="flex items-baseline text-[15px]">
                    <span className="text-white/90">{s.name}</span>
                    <span aria-hidden="true" className="leader" />
                    <span className="whitespace-nowrap tabular-nums text-sun">{s.time}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
        </div>
      </section>

      {/* ===================================================================
          4. VISIT AND CONTACT
          =================================================================== */}
      <section className="wrap pb-20 sm:pb-28">
        <div className="grid gap-5 md:grid-cols-2">
          <Reveal>
            <a
              href={parishMapsUrl(parish)}
              target="_blank"
              rel="noopener noreferrer"
              className="group card card-hover flex h-full flex-col p-7 sm:p-9"
            >
              <span className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-plum-soft text-plum transition-colors duration-300 group-hover:bg-plum group-hover:text-white">
                  <MapPin size={20} strokeWidth={1.75} aria-hidden="true" />
                </span>
                <ArrowUpRight size={20} strokeWidth={1.75} className="text-ink-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
              <h2 className="display mt-8 text-[26px] text-ink">Visit us</h2>
              <p className="mt-2 text-[16px] leading-7 text-ink-2">{parish.address}</p>
              <span className="mt-6 text-sm font-medium text-plum">Open in Google Maps</span>
            </a>
          </Reveal>

          <Reveal delay={100} className="card flex h-full flex-col p-7 sm:p-9">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-plum-soft text-plum">
              <Phone size={20} strokeWidth={1.75} aria-hidden="true" />
            </span>
            <h2 className="display mt-8 text-[26px] text-ink">Get in touch</h2>
            <ul className="mt-3 space-y-2 text-[16px] text-ink-2">
              {parish.phone && (
                <li>
                  <a href={`tel:${parish.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-2 tabular-nums transition-colors hover:text-plum">
                    <Phone size={15} strokeWidth={1.75} aria-hidden="true" /> {parish.phone}
                  </a>
                </li>
              )}
              {parish.email && (
                <li>
                  <a href={`mailto:${parish.email}`} className="inline-flex items-center gap-2 break-all transition-colors hover:text-plum">
                    <Mail size={15} strokeWidth={1.75} aria-hidden="true" /> {parish.email}
                  </a>
                </li>
              )}
              {parish.website && (
                <li>
                  <a href={parish.website} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 break-all transition-colors hover:text-plum">
                    <Globe size={15} strokeWidth={1.75} aria-hidden="true" /> {parish.website.replace(/^https?:\/\//, "")}
                  </a>
                </li>
              )}
              {/* No direct contact listed: point to the province office. */}
              {!parish.phone && !parish.email && !parish.website && (
                <li>
                  Reach this parish through the{" "}
                  <Link href="/contact" className="text-link">
                    province office
                  </Link>
                  .
                </li>
              )}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ===================================================================
          5. OTHER PARISHES
          =================================================================== */}
      {others.length > 0 && (
        <section className="bg-raised/60 py-20 sm:py-28">
          <div className="wrap">
            <Reveal className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <p className="eyebrow mb-5">{parish.isProvinceHq ? "Across the province" : `More in ${area?.name ?? "this area"}`}</p>
                <h2 className="display text-[36px] leading-[1.02] tracking-[-0.04em] text-ink sm:text-[52px]">
                  {parish.isProvinceHq ? "Area headquarters" : "Other parishes nearby"}
                </h2>
              </div>
              <Link href={area ? `/churches#${area.id}` : "/churches"} className="btn btn-secondary shrink-0">
                See all churches <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
              </Link>
            </Reveal>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {others.slice(0, 3).map((p, i) => (
                <Reveal key={p.id} delay={i * 90}>
                  <ParishCard parish={p} />
                </Reveal>
              ))}
            </div>
            {!parish.isProvinceHq && (
              <p className="mt-10 text-[15px] text-ink-2">
                Part of RCCG Lagos Province 132, with headquarters at{" "}
                <Link href={`/churches/${provinceHq.id}`} className="text-link">
                  {provinceHq.name}
                </Link>
                .
              </p>
            )}
          </div>
        </section>
      )}
    </>
  );
}
