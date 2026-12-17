"use client";

import Link from "next/link";
import { useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  BellRing,
  Briefcase,
  Camera,
  CheckCircle2,
  Code,
  Hand,
  Heart,
  HandHeart,
  Leaf,
  Mic,
  Music,
  Palette,
  Shield,
  Truck,
  User,
  Users,
} from "lucide-react";
import { PageIntro } from "../components/ui";
import Reveal from "../components/Reveal";
import { church } from "../data/church";
import { titleCase } from "../lib/titleCase";

// =============================================================================
// JOIN PAGE  ->  /join
// -----------------------------------------------------------------------------
// Sections, top to bottom:
//   1. Three option cards: Become a member, Join the workforce team,
//      Be the first to know
//   2. The workforce application form
//      (the membership application has been taken off for now)
//   3. Departments: names only, no descriptions or links
//   4. Training groups: names and descriptions, no links
//
// There are no WhatsApp links on this page any more.
// =============================================================================

// -----------------------------------------------------------------------------
// DEPARTMENTS
// Names only. To add one, add a line with a name and an icon from lucide-react.
// -----------------------------------------------------------------------------
const departments = [
  { name: "Choir and worship", icon: Music },
  { name: "Technical team", icon: Camera },
  { name: "Ushering", icon: Hand },
  { name: "Children's ministry", icon: Heart },
  { name: "Prayer warriors", icon: Shield },
  { name: "Evangelism", icon: Users },
  { name: "Welfare and sanitation", icon: HandHeart },
  { name: "Protocol", icon: Briefcase },
];

// -----------------------------------------------------------------------------
// TRAINING GROUPS (skills and careers)
// Titles are written in sentence case and shown in Title Case on the page.
// -----------------------------------------------------------------------------
const careers = [
  { title: "Web development and tech", description: "Full-stack web development, UI design and modern frameworks.", icon: Code },
  { title: "Business and entrepreneurship", description: "Start and grow a business: marketing, sales and leadership.", icon: Briefcase },
  { title: "Agriculture and agribusiness", description: "Modern farming, poultry, fish farming and agro-processing.", icon: Leaf },
  { title: "Creative arts and media", description: "Graphic design, video editing, photography and content.", icon: Palette },
  { title: "Music and production", description: "Music production, sound engineering and instrument training.", icon: Mic },
  { title: "Logistics and transport", description: "Supply chain, delivery services and the transport business.", icon: Truck },
];

// -----------------------------------------------------------------------------
// OPTION CARDS at the top of the page. Each one is a link:
//   - Become a member      -> contact page, to reach the church admin
//   - Join the workforce   -> the form further down this page
//   - Be the first to know -> upcoming events
// -----------------------------------------------------------------------------
const options = [
  {
    title: "Become a member",
    text: "Contact the church admin.",
    href: "/contact",
    icon: User,
    highlight: false,
  },
  {
    title: "Join the workforce team",
    text: "Fill in the workforce form below.",
    href: "#workforce-form",
    icon: Briefcase,
    // Shown in navy, because its form is the one on this page.
    highlight: true,
  },
  {
    title: "Be the first to know",
    text: "Keep up with news from The Praise Parish.",
    href: "/events",
    icon: BellRing,
    highlight: false,
  },
];

// Empty workforce form, used at the start and to clear it after sending.
const emptyForm = {
  fullName: "",
  email: "",
  phone: "",
  department: "",
  skills: "",
  availability: "",
  whyJoin: "",
};

/** A labelled form field. Adds a red star when the field is required. */
function Field({ label, required, children, className = "" }: { label: string; required?: boolean; children: ReactNode; className?: string }) {
  return (
    <label className={`block ${className}`}>
      <span className="field-label">
        {label}
        {required && <span className="text-plum"> *</span>}
      </span>
      {children}
    </label>
  );
}

export default function JoinPage() {
  const [form, setForm] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);

  const update = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  // ---------------------------------------------------------------------------
  // Sending the form opens the visitor's email app with everything filled in,
  // addressed to the parish. Connect a form backend later to send directly.
  // ---------------------------------------------------------------------------
  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);
    try {
      const subject = "New workforce application";
      const body = Object.entries(form)
        .filter(([, v]) => v)
        .map(([k, v]) => `${k}: ${v}`)
        .join("\n");
      window.location.href = `mailto:${church.emails.general}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus({ type: "success", message: "Your email app should open with the application filled in. Press send to finish." });
      setForm(emptyForm);
    } catch {
      setStatus({ type: "error", message: "Something went wrong. Please try again, or email us directly." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <PageIntro kicker="Join the parish" title="There is a place for you here">
        Whether you are new to faith or ready to serve, start here. Pick what suits you and we will
        be in touch.
      </PageIntro>

      {/* =================================================================
          1. OPTION CARDS
          ================================================================= */}
      <section className="wrap pb-20">
        <div className="grid gap-4 md:grid-cols-3">
          {options.map((o, i) => (
            <Reveal key={o.title} delay={i * 90}>
              <Link
                href={o.href}
                className={`group relative block h-full rounded-3xl border p-7 text-left transition-[background-color,border-color,transform,box-shadow] duration-300 ${
                  o.highlight
                    ? "border-navy bg-navy shadow-[0_24px_48px_-24px_rgba(18,38,58,0.6)]"
                    : "border-line bg-card hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgba(18,38,58,0.28)]"
                }`}
              >
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-colors duration-300 ${
                    o.highlight ? "bg-white/15 text-sun" : "bg-plum-soft text-plum group-hover:bg-plum group-hover:text-white"
                  }`}
                >
                  <o.icon size={20} strokeWidth={1.75} aria-hidden="true" />
                </span>
                <span className={`display title-case mt-8 block text-[24px] ${o.highlight ? "text-white" : "text-ink"}`}>{o.title}</span>
                <span className={`mt-1 block text-[15px] ${o.highlight ? "text-white/70" : "text-ink-2"}`}>{o.text}</span>
                <ArrowUpRight
                  size={18}
                  strokeWidth={1.75}
                  className={`absolute right-6 top-6 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${
                    o.highlight ? "text-white/60" : "text-ink-3"
                  }`}
                  aria-hidden="true"
                />
              </Link>
            </Reveal>
          ))}
        </div>

        {/* =================================================================
            2. WORKFORCE APPLICATION FORM
            ================================================================= */}
        <Reveal className="card mt-6 scroll-mt-28 p-6 sm:p-10">
          <div id="workforce-form" className="scroll-mt-28" />
          <div className="mb-8 flex flex-col gap-2 border-b border-line pb-6 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="display text-[32px] text-ink">Workforce application</h2>
            <p className="text-sm text-ink-3">Fields marked * are required</p>
          </div>

          <form onSubmit={submit} className="grid gap-5 md:grid-cols-2">
            <Field label="Full name" required>
              <input className="field" name="fullName" required value={form.fullName} onChange={update} autoComplete="name" />
            </Field>
            <Field label="Email" required>
              <input className="field" type="email" name="email" required value={form.email} onChange={update} autoComplete="email" />
            </Field>
            <Field label="Phone number" required>
              <input className="field" type="tel" name="phone" required value={form.phone} onChange={update} autoComplete="tel" />
            </Field>
            <Field label="Department" required>
              <select className="field" name="department" required value={form.department} onChange={update}>
                <option value="">Choose a department</option>
                {departments.map((d) => (
                  <option key={d.name}>{d.name}</option>
                ))}
              </select>
            </Field>
            <Field label="Skills and experience" className="md:col-span-2">
              <textarea className="field" name="skills" rows={3} value={form.skills} onChange={update} />
            </Field>
            <Field label="When you can serve" className="md:col-span-2">
              <input className="field" name="availability" value={form.availability} onChange={update} placeholder="For example, Sundays and Wednesdays" />
            </Field>
            <Field label="Why you want to serve" className="md:col-span-2">
              <textarea className="field" name="whyJoin" rows={3} value={form.whyJoin} onChange={update} />
            </Field>

            {status && (
              <div
                role="status"
                className={`flex items-start gap-2.5 rounded-xl px-4 py-3 text-[15px] md:col-span-2 ${
                  status.type === "success" ? "bg-[#e7f4ec] text-[#16794a]" : "bg-[#fdecea] text-[#b42318]"
                }`}
              >
                {status.type === "success" ? <CheckCircle2 size={18} strokeWidth={1.75} className="mt-0.5 shrink-0" /> : <AlertCircle size={18} strokeWidth={1.75} className="mt-0.5 shrink-0" />}
                {status.message}
              </div>
            )}

            <div className="md:col-span-2">
              <button type="submit" disabled={submitting} className="btn btn-accent w-full disabled:opacity-60 sm:w-auto">
                {submitting ? "Preparing…" : "Send application"}
                <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
              </button>
            </div>
          </form>
        </Reveal>
      </section>

      {/* =================================================================
          3. DEPARTMENTS: names only
          ================================================================= */}
      <section className="bg-raised/60 py-20 sm:py-28">
        <div className="wrap">
          <Reveal className="mb-12 max-w-2xl">
            <p className="eyebrow mb-5">Departments</p>
            <h2 className="display text-[36px] leading-[1.04] text-ink sm:text-[52px] tracking-[-0.04em]">Find your place to serve</h2>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {departments.map((d, i) => (
              <Reveal key={d.name} delay={(i % 4) * 70}>
                <div className="card card-hover group flex h-full items-center gap-4 p-6">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-plum-soft text-plum transition-colors duration-300 group-hover:bg-plum group-hover:text-white">
                    <d.icon size={19} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <h3 className="display text-[20px] leading-tight text-ink">{d.name}</h3>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          4. TRAINING GROUPS: no links, see the administrator to join
          ================================================================= */}
      <section id="careers" className="wrap scroll-mt-24 py-20 sm:py-28">
        <Reveal className="mb-12 max-w-2xl">
          <p className="eyebrow mb-5">Skills and careers</p>
          <h2 className="display text-[36px] leading-[1.04] text-ink sm:text-[52px] tracking-[-0.04em]">Training groups</h2>
          <p className="mt-5 text-[17px] leading-7 text-ink-2">You are invited to join. See the administrator.</p>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {careers.map((c, i) => (
            <Reveal key={c.title} delay={(i % 3) * 80}>
              <div className="card card-hover group flex h-full items-start gap-5 p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-navy text-sun">
                  <c.icon size={19} strokeWidth={1.75} aria-hidden="true" />
                </span>
                <span className="flex-1">
                  <span className="display block text-[20px] text-ink transition-colors group-hover:text-plum">{titleCase(c.title)}</span>
                  <span className="mt-1.5 block text-[15px] leading-6 text-ink-2">{c.description}</span>
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
