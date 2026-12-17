import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Globe } from "lucide-react";
import PhotoHero from "../components/PhotoHero";
import Reveal from "../components/Reveal";
import { areas, parishCount } from "../data/parishes";
import ProvinceTree from "./ProvinceTree";
import ChurchDirectory from "./ChurchDirectory";

// =============================================================================
// CHURCHES PAGE  ->  /churches
// -----------------------------------------------------------------------------
//   1. Photo header with the province's numbers along the bottom
//   2. "How the province is organised": HQ -> areas diagram
//   3. The directory: every area as a section, parishes underneath
//   4. A closing call to action for parishes to update their details or
//      link their own website
//
// All content comes from app/data/parishes.ts.
// =============================================================================

export const metadata: Metadata = {
  title: "Churches | RCCG Lagos Province 132",
  description:
    "Find a parish of RCCG Lagos Province 132. The Praise Parish in Ora Estate, Epe is the province headquarters, with parishes across nine zones.",
};

export default function ChurchesPage() {
  // The figures shown along the bottom of the header.
  const stats = [
    { figure: "LP132", label: "RCCG Lagos Province 132" },
    { figure: String(areas.length), label: areas.length === 1 ? "Zone" : "Zones" },
    { figure: String(parishCount), label: "Parishes, HQ included" },
  ];

  return (
    <>
      {/* ===================================================================
          1. HEADER
          =================================================================== */}
      <PhotoHero
        image="/epe4.jpg"
        position="center 35%"
        kicker="Our churches"
        title="One Province, Many Parishes"
        titleSize="long"
        bottom={
          <dl className="grid grid-cols-3 gap-4 sm:max-w-2xl">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col">
                <dt className="order-2 mt-1 text-[13px] text-white/60">{s.label}</dt>
                <dd className="display text-[30px] leading-none tracking-[-0.03em] text-white tabular-nums sm:text-[40px]">
                  {s.figure}
                </dd>
              </div>
            ))}
          </dl>
        }
        actions={
          <a href="#directory" className="btn btn-light">
            Find a parish <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
          </a>
        }
      >
        The Praise Parish is the headquarters of RCCG Lagos Province 132. Find a parish near you,
        zone by zone, and get to know each one.
      </PhotoHero>

      {/* ===================================================================
          2. HOW THE PROVINCE IS ORGANISED
          =================================================================== */}
      <section className="wrap py-20 sm:py-28">
        <Reveal className="mx-auto mb-14 max-w-2xl text-center">
          <p className="eyebrow mb-5 justify-center">How the province is organised</p>
          <h2 className="display text-[36px] leading-[1.02] tracking-[-0.04em] text-ink sm:text-[52px]">
            The headquarters, its zones and their parishes
          </h2>
        </Reveal>
        <ProvinceTree />
      </section>

      {/* ===================================================================
          3. DIRECTORY
          =================================================================== */}
      <section className="wrap pb-24 sm:pb-32">
        <ChurchDirectory />
      </section>

      {/* ===================================================================
          4. CLOSING CALL TO ACTION
          =================================================================== */}
      <section className="wrap pb-24 sm:pb-32">
        <Reveal className="relative overflow-hidden rounded-[36px] bg-navy p-8 text-white sm:p-14">
          {/* Decorative plum glow and dot texture, like the parish covers */}
          <div aria-hidden="true" className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-plum/60 blur-3xl" />
          <div aria-hidden="true" className="absolute inset-0 opacity-[0.12] [background-image:radial-gradient(rgba(255,255,255,0.9)_1px,transparent_1px)] [background-size:16px_16px]" />

          <div className="relative grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <div>
              <h2 className="display text-[36px] leading-[1.02] tracking-[-0.04em] sm:text-[52px]">
                Is your parish listed correctly?
              </h2>
              <p className="mt-5 max-w-xl text-[17px] leading-8 text-white/75">
                Send your parish&apos;s details, photos and service times to the province office.
                If your parish has its own website, we will link to it from your parish&apos;s listing.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Link href="/contact" className="btn btn-light">
                Contact the province office <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
              </Link>
              <span className="inline-flex items-center gap-2 text-[14px] text-white/60">
                <Globe size={15} strokeWidth={1.75} aria-hidden="true" /> Own website? We link to it.
              </span>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
