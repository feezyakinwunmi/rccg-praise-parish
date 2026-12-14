"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { motion, MotionConfig } from "framer-motion";
import { ArrowDown, ArrowUpRight, Crown } from "lucide-react";
import { areas, parishesInArea, provinceHq } from "../data/parishes";
import { ParishCover } from "./ParishCard";

// =============================================================================
// PROVINCE TREE
// -----------------------------------------------------------------------------
// A small diagram of how the province is organised:
//
//                   [ The Praise Parish: Province HQ ]
//                                  |
//            ---------------------------------------------
//            |                     |                     |
//        [ Zone 1 ]            [ Zone 2 ]            [ Zone 3 ]
//        [ Zone 4 ]            [ Zone 5 ]            [ Zone 6 ] ...
//
// The connecting lines "draw" themselves when the diagram scrolls into view
// (scaleY / scaleX from 0 to 1), then the area nodes rise in one by one.
// Each area node jumps down to that area's section of the directory.
//
// On phones the branches stack into a vertical list with a rail on the left.
// MotionConfig reducedMotion="user" turns the animation off for visitors who
// have asked their device for less motion.
// =============================================================================

// Shared easing for every part of the diagram (the site's "soft" curve).
const ease = [0.22, 1, 0.36, 1] as const;

export default function ProvinceTree() {
  // Columns of zone boxes from tablet up: three, or fewer if there are fewer zones.
  const cols = Math.min(areas.length, 3);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative">
        {/* -----------------------------------------------------------------
            1. HQ node
            ----------------------------------------------------------------- */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease }}
          className="relative z-10 mx-auto max-w-2xl"
        >
          <Link
            href="/"
            className="group flex items-center gap-5 overflow-hidden rounded-[28px] bg-navy p-3 pr-6 text-white shadow-[0_32px_64px_-32px_rgba(18,38,58,0.7)] transition-transform duration-500 [transition-timing-function:var(--ease-soft)] hover:-translate-y-1"
          >
            <div className="zoom h-24 w-24 shrink-0 overflow-hidden rounded-[20px] sm:h-28 sm:w-36">
              <ParishCover parish={provinceHq} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="inline-flex items-center gap-1.5 text-[12px] font-medium uppercase tracking-[0.08em] text-sun">
                <Crown size={13} strokeWidth={2} aria-hidden="true" /> Province headquarters
              </p>
              <p className="display mt-1 text-[22px] leading-tight sm:text-[28px]">{provinceHq.name}</p>
              <p className="mt-1 truncate text-[13px] text-white/60">{provinceHq.address}</p>
            </div>
            <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 transition-[transform,background-color,color] duration-300 group-hover:rotate-45 group-hover:bg-sun group-hover:text-ink sm:flex">
              <ArrowUpRight size={18} strokeWidth={1.75} aria-hidden="true" />
            </span>
          </Link>
        </motion.div>

        {/* -----------------------------------------------------------------
            2. Connectors (desktop and tablet only)
            A vertical stem from the HQ, then a horizontal bar across the
            middle of every area column.
            ----------------------------------------------------------------- */}
        <div aria-hidden="true" className="relative hidden h-14 md:block">
          <motion.span
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease, delay: 0.3 }}
            className="absolute left-1/2 top-0 h-7 w-px origin-top bg-line-strong"
          />
          <motion.span
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease, delay: 0.7 }}
            // The bar runs from the centre of the first column to the centre of
            // the last, which is (100 / number of columns / 2)% in from each side.
            style={{ left: `${50 / cols}%`, right: `${50 / cols}%` }}
            className="absolute top-7 h-px origin-center bg-line-strong"
          />
        </div>

        {/* -----------------------------------------------------------------
            3. Area nodes
            ----------------------------------------------------------------- */}
        {/* One column on phones; up to three columns from tablet up, so
            nine zones sit in three rows. The column count is passed in as a
            CSS variable. */}
        <ol
          className="relative mt-6 grid grid-cols-1 gap-4 border-l border-line-strong pl-6 md:mt-0 md:border-l-0 md:pl-0 md:[grid-template-columns:repeat(var(--area-cols),minmax(0,1fr))]"
          style={{ "--area-cols": cols } as CSSProperties}
        >
          {areas.map((area, i) => {
            const count = parishesInArea(area).length;
            return (
              <motion.li
                key={area.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.7, ease, delay: 0.9 + i * 0.12 }}
                className="relative"
              >
                {/* Short drop from the bar into each node of the first row (desktop) */}
                {i < cols && (
                  <span aria-hidden="true" className="absolute -top-7 left-1/2 hidden h-7 w-px bg-line-strong md:block" />
                )}
                {/* Tick from the rail into each node (phone) */}
                <span aria-hidden="true" className="absolute -left-6 top-1/2 h-px w-6 bg-line-strong md:hidden" />

                <a
                  href={`#${area.id}`}
                  className="group card card-hover flex h-full flex-col p-5 text-left md:items-center md:text-center"
                >
                  <span className="display text-[13px] font-medium uppercase tracking-[0.08em] text-plum">{area.name}</span>
                  {area.label && <span className="display mt-1.5 text-[20px] leading-tight text-ink">{area.label}</span>}
                  <span className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-raised px-3 py-1 text-[12px] tabular-nums text-ink-2 transition-colors duration-300 group-hover:bg-plum group-hover:text-white">
                    {count} {count === 1 ? "parish" : "parishes"}
                    <ArrowDown size={12} strokeWidth={2} className="transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden="true" />
                  </span>
                </a>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </MotionConfig>
  );
}
