import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Church, Mail, MapPin, Phone } from "lucide-react";
import PhotoHero from "../../../components/PhotoHero";
import Reveal from "../../../components/Reveal";
import AboutNav from "../../AboutNav";
import { categoryLabels, getPastor, pastors } from "../../../data/pastors";

// =============================================================================
// INDIVIDUAL PASTOR PAGE  ->  /about/leadership/<id>
// -----------------------------------------------------------------------------
// One page per pastor in app/data/pastors.ts, for headquarters, zonal, branch
// and past pastors alike. Nothing needs to be done here to add a page: add the
// pastor to the data file and their page appears on the next deploy.
//
// In this version of Next.js, `params` arrives as a Promise, so it is awaited
// before reading the id.
// =============================================================================

type PageProps = { params: Promise<{ id: string }> };

// -----------------------------------------------------------------------------
// Build every pastor's page ahead of time, so the pages load instantly.
// -----------------------------------------------------------------------------
export function generateStaticParams() {
  return pastors.map((p) => ({ id: p.id }));
}

// Any address that is not a pastor in the list shows the 404 page.
export const dynamicParams = false;

// -----------------------------------------------------------------------------
// Browser tab title and search description for each pastor.
// -----------------------------------------------------------------------------
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const pastor = getPastor(id);
  if (!pastor) return {};

  const names = pastor.spouse ? `${pastor.name} and ${pastor.spouse}` : pastor.name;
  return {
    title: `${names} | RCCG The Praise Parish`,
    description: `${names}, ${pastor.role}, ${pastor.zone ?? pastor.parish}. Lagos Province 132.`,
  };
}

export default async function PastorPage({ params }: PageProps) {
  const { id } = await params;
  const pastor = getPastor(id);
  if (!pastor) notFound();

  // Extra photos (one of each spouse, for example) shown under the bio.
  const photos = pastor.photos ?? [];

  return (
    <>
      {/* -----------------------------------------------------------------
          HEADER: the pastor's photo full width, with their names on top.
          ----------------------------------------------------------------- */}
      <PhotoHero
        image={pastor.image}
        position={pastor.imagePosition ?? "center 25%"}
        kicker={`${categoryLabels[pastor.category]} · ${pastor.role}`}
        title={pastor.name}
        titleSize="long"
        bottom={<AboutNav />}
      >
        {pastor.spouse && <span className="display text-[22px] text-white sm:text-[26px]">and {pastor.spouse}</span>}
      </PhotoHero>

      {/* -----------------------------------------------------------------
          BODY: details on the left, bio and photos on the right.
          ----------------------------------------------------------------- */}
      <section className="wrap py-20 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-20">
          {/* Left column: quick facts and contact buttons */}
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <div className="card p-7">
              {pastor.known && (
                <p className="mb-5">
                  <span className="display text-[40px] leading-none text-plum">{pastor.known}</span>
                  <span className="mt-1 block text-[13px] text-ink-3">What the parish calls him</span>
                </p>
              )}

              <ul className="space-y-3 text-[15px] text-ink-2">
                {pastor.zone && (
                  <li className="flex items-center gap-2.5">
                    <MapPin size={16} strokeWidth={1.75} className="shrink-0 text-ink-3" aria-hidden="true" />
                    {pastor.zone}
                  </li>
                )}
                <li className="flex items-center gap-2.5">
                  <Church size={16} strokeWidth={1.75} className="shrink-0 text-ink-3" aria-hidden="true" />
                  {pastor.parish}
                </li>
                {pastor.location && (
                  <li className="flex items-center gap-2.5">
                    <MapPin size={16} strokeWidth={1.75} className="shrink-0 text-ink-3" aria-hidden="true" />
                    {pastor.location}
                  </li>
                )}
                {pastor.years && (
                  <li className="flex items-center gap-2.5">
                    <Calendar size={16} strokeWidth={1.75} className="shrink-0 text-ink-3" aria-hidden="true" />
                    {pastor.years}
                  </li>
                )}
              </ul>

              {/* Call or email the pastor if their details are listed,
                  otherwise point to the parish contact page. */}
              <div className="mt-7 flex flex-wrap gap-3 border-t border-line pt-6">
                {pastor.phone ? (
                  <a href={`tel:${pastor.phone.replace(/\s/g, "")}`} className="btn btn-sm btn-primary">
                    <Phone size={15} strokeWidth={2} aria-hidden="true" />
                    Call
                  </a>
                ) : (
                  <Link href="/contact" className="btn btn-sm btn-primary">
                    <Mail size={15} strokeWidth={2} aria-hidden="true" />
                    Contact the parish
                  </Link>
                )}
                {pastor.email && (
                  <a href={`mailto:${pastor.email}`} className="btn btn-sm btn-secondary">
                    Email
                  </a>
                )}
              </div>
            </div>

            <Link href="/about/leadership" className="text-link mt-6">
              <ArrowLeft size={15} strokeWidth={2} aria-hidden="true" /> All pastors
            </Link>
          </Reveal>

          {/* Right column: bio, focus areas, photos */}
          <div>
            <Reveal>
              <p className="eyebrow mb-5">About</p>
              <div className="space-y-5 text-[18px] leading-8 text-ink">
                {pastor.bio.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            {pastor.focus && pastor.focus.length > 0 && (
              <Reveal delay={100} className="mt-10">
                <p className="mb-4 text-sm text-ink-3">Areas of ministry</p>
                <div className="flex flex-wrap gap-2">
                  {pastor.focus.map((f) => (
                    <span key={f} className="rounded-full border border-line-strong px-4 py-2 text-[14px] text-ink">
                      {f}
                    </span>
                  ))}
                </div>
              </Reveal>
            )}

            {photos.length > 0 && (
              <div className="mt-14 grid gap-5 sm:grid-cols-2">
                {photos.map((photo, i) => (
                  <Reveal key={photo.src} delay={i * 100}>
                    <figure>
                      <div className="zoom aspect-[4/5] rounded-[28px] bg-raised">
                        <img src={photo.src} alt={photo.caption} className="h-full w-full object-cover object-top" />
                      </div>
                      <figcaption className="mt-3 text-[14px] text-ink-2">{photo.caption}</figcaption>
                    </figure>
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
