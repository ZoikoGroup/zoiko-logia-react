"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { inter } from "../fonts/fonts";
import {
  Clock, FileText, ShieldCheck, Check, ArrowRight, CalendarDays, ChevronDown,
  Layers, FileCheck, Users,
} from "lucide-react";

// ─── TOKENS ─────────────────────────────────────────────────────────────────────
// #F7F5F0 page · #FFFFFF card · #D6DAE0 border · #0C2440 heading/label
// #3A4654 body · #8A94A0 placeholder · #F39A1E amber

// ─── DATA ──────────────────────────────────────────────────────────────────────
const COUNTRIES = [
  "United States", "United Kingdom", "Canada", "Australia", "India", "South Africa",
  "Ireland", "Germany", "France", "Netherlands", "Singapore", "United Arab Emirates",
  "New Zealand", "Nigeria", "Kenya", "Other",
];

const TEAM_SIZES = ["1–10", "11–50", "51–200", "201–1,000", "1,000+"];

const USE_CASES = [
  "Accounting firm workflows",
  "Enterprise finance",
  "Tax research & review",
  "Audit & assurance",
  "Payroll & compliance",
  "Accounting education",
  "Security / governance review",
  "Other",
];

const EXPECT = [
  { icon: Clock, text: "30-minute personalized walkthrough" },
  { icon: FileText, text: "Source-backed research and review workflows" },
  { icon: ShieldCheck, text: "Discuss privacy, governance and enterprise needs" },
];

const FEATURES = [
  { icon: Layers, text: "Source-backed\nintelligence" },
  { icon: FileCheck, text: "Evidence-ready\nworkflows" },
  { icon: Users, text: "Human oversight" },
];

// ─── STYLES ────────────────────────────────────────────────────────────────────
const AMBER = "#F39A1E";
const label = "block text-sm font-semibold leading-5 text-[#0C2440]";
const field =
  "mt-2 h-11 w-full min-w-0 rounded-md border border-[#C9CED6] bg-white px-4 text-base text-[#0C2440] sm:h-10 sm:text-sm placeholder:text-[#8A94A0] focus:border-[#F39A1E] focus:outline-none focus:ring-1 focus:ring-[#F39A1E]";

function Req() {
  return <span style={{ color: AMBER }}> *</span>;
}

function SelectField({
  id, value, onChange, placeholder, options, required = false,
}: {
  id: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  placeholder: string;
  options: string[];
  required?: boolean;
}) {
  return (
    <div className="relative">
      <select
        id={id}
        required={required}
        value={value}
        onChange={onChange}
        className={`${field} appearance-none pr-10 ${value ? "" : "text-[#3A4654]"}`}
      >
        <option value="">{placeholder}</option>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 mt-1 size-4 -translate-y-1/2 text-[#0C2440]" />
    </div>
  );
}

// ─── PAGE ───────────────────────────────────────────────────────────────────────
export default function BookADemoPage() {
  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "", organization: "", country: "",
    role: "", teamSize: "", useCase: "", notes: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const set = (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm({ ...form, [k]: e.target.value });

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);
  const canSubmit =
    form.firstName.trim() && form.lastName.trim() && emailOk && form.organization.trim() &&
    form.country && form.role.trim() && form.useCase;

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (canSubmit) setSubmitted(true);
  };

  return (
    <div className={`${inter.variable} font-[family-name:var(--font-inter)] text-[#0C2440]`}>
      {/* ─── Intro + form ─── */}
      <section className="bg-[#F7F5F0] px-4 py-10 sm:px-6 sm:py-14 lg:py-10">
        <div className="mx-auto grid max-w-xl gap-10 lg:max-w-7xl lg:grid-cols-[minmax(0,1fr)_minmax(0,700px)] lg:gap-12">
          {/* Left column */}
          <div className="lg:pt-0">
            <p className="text-sm font-bold uppercase tracking-[0.2em]" style={{ color: AMBER }}>
              Book a Demo
            </p>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl">
              See governed accounting AI in action.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#3A4654] sm:text-xl">
              Explore ZoikoLogia with a specialist in a personalized 30-minute demonstration tailored to your
              team&apos;s workflows.
            </p>

            <h2 className="mt-10 text-2xl font-bold">What to expect</h2>
            <ul className="mt-5 space-y-5">
              {EXPECT.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-4 text-lg text-[#3A4654]">
                  <Icon className="size-8 shrink-0" strokeWidth={1.5} style={{ color: AMBER }} />
                  {text}
                </li>
              ))}
            </ul>

            <div className="relative mt-8 aspect-556/230 w-full overflow-hidden rounded-xl shadow-md">
              <Image
                src="/images/book-demo-specialists.webp"
                alt="Two finance specialists reviewing a demonstration on a laptop"
                fill
                sizes="(max-width:1024px) 100vw, 560px"
                className="object-cover"
              />
            </div>

            <p className="mt-6 text-base text-[#3A4654]">
              Evaluating for your organization?{" "}
              <Link href="/request-pilot" className="ml-2 inline-flex items-center gap-1 font-bold text-[#0C2440] underline underline-offset-4">
                Request Pilot <ArrowRight className="size-4" />
              </Link>
            </p>
          </div>

          {/* Form card */}
          <div className="self-start rounded-2xl border border-[#E3DED2] bg-white p-5 shadow-sm sm:p-8">
            {submitted ? (
              <div className="py-16 text-center">
                <span className="mx-auto flex size-12 items-center justify-center rounded-full" style={{ backgroundColor: `${AMBER}1A` }}>
                  <Check className="size-6" style={{ color: AMBER }} />
                </span>
                <h2 className="mt-4 text-2xl font-extrabold">Demo request received.</h2>
                <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-[#3A4654]">
                  Thanks, {form.firstName}. We&apos;ll follow up at{" "}
                  <span className="font-semibold text-[#0C2440]">{form.email}</span> to arrange a time, typically
                  within one business day.
                </p>
              </div>
            ) : (
              <>
                <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Request your demo</h2>
                <p className="mt-2 text-base text-[#3A4654] sm:text-lg">
                  Tell us a little about your team. We&apos;ll contact you to arrange a time.
                </p>
                <p className="mt-3 text-sm text-[#5C6672]">Required fields are marked<Req /></p>

                <form onSubmit={onSubmit} noValidate className="mt-6 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
                    <div>
                      <label htmlFor="firstName" className={label}>First name<Req /></label>
                      <input id="firstName" autoComplete="given-name" required className={field} value={form.firstName} onChange={set("firstName")} />
                    </div>
                    <div>
                      <label htmlFor="lastName" className={label}>Last name<Req /></label>
                      <input id="lastName" autoComplete="family-name" required className={field} value={form.lastName} onChange={set("lastName")} />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className={label}>Work email<Req /></label>
                    <input id="email" type="email" autoComplete="email" required className={field} value={form.email} onChange={set("email")} />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
                    <div>
                      <label htmlFor="organization" className={label}>Organization<Req /></label>
                      <input id="organization" autoComplete="organization" required className={field} value={form.organization} onChange={set("organization")} />
                    </div>
                    <div>
                      <label htmlFor="country" className={label}>Country / region<Req /></label>
                      <SelectField id="country" required value={form.country} onChange={set("country")} placeholder="Select country" options={COUNTRIES} />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
                    <div>
                      <label htmlFor="role" className={label}>Role / job title<Req /></label>
                      <input id="role" autoComplete="organization-title" required className={field} value={form.role} onChange={set("role")} />
                    </div>
                    <div>
                      <label htmlFor="teamSize" className={label}>Team size (optional)</label>
                      <SelectField id="teamSize" value={form.teamSize} onChange={set("teamSize")} placeholder="Select" options={TEAM_SIZES} />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="useCase" className={label}>Primary use case<Req /></label>
                    <SelectField id="useCase" required value={form.useCase} onChange={set("useCase")} placeholder="Select your primary use case" options={USE_CASES} />
                  </div>

                  <div>
                    <label htmlFor="notes" className={label}>Anything else? (optional)</label>
                    <textarea
                      id="notes"
                      rows={3}
                      placeholder="Tell us what you’d like to explore."
                      className={`${field} h-auto resize-y py-3`}
                      value={form.notes}
                      onChange={set("notes")}
                    />
                  </div>

                  <div className="space-y-2 pt-1 text-sm text-[#3A4654]">
                    <p>Please do not include confidential client or financial information.</p>
                    <p>
                      We&apos;ll use your details to arrange your demo. See our{" "}
                      <Link href="/privacy-security" className="font-bold text-[#0C2440] underline underline-offset-2">Privacy Notice.</Link>
                    </p>
                  </div>

                  <button
                    type="submit"
                    disabled={!canSubmit}
                    className="flex w-full items-center justify-center gap-3 rounded-md px-5 py-3.5 text-lg font-bold text-[#0C2440] shadow-md transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                    style={{ backgroundColor: AMBER }}
                  >
                    Request My Demo <ArrowRight className="size-5" />
                  </button>

                  <p className="flex items-center justify-center gap-3 text-base text-[#3A4654]">
                    <CalendarDays className="size-5 text-[#0C2440]" strokeWidth={1.5} />
                    Scheduling is confirmed by our team.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </section>

      {/* ─── Feature strip ─── */}
      <section className="border-t border-[#E3DED2] bg-white px-4 py-8 sm:px-6">
        <div className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-3 sm:gap-0">
          {FEATURES.map(({ icon: Icon, text }, i) => (
            <div
              key={text}
              className={`flex items-center gap-5 sm:justify-center sm:px-6 ${i > 0 ? "sm:border-l sm:border-[#E3DED2]" : ""}`}
            >
              <Icon className="size-10 shrink-0" strokeWidth={1.25} style={{ color: AMBER }} />
              <span className="text-xl font-bold leading-snug" style={{ whiteSpace: "pre-line" }}>{text}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
