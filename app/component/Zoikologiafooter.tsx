"use client";

import Image from "next/image";
import Link from "next/link";
import { Globe, ChevronDown, Layers, ShieldCheck, ClipboardCheck, Users, MapPin } from "lucide-react";

// Social SVG Icons
function LinkedInIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function XIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function YouTubeIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

function InstagramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

function FacebookIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

const GOLD = "#f5b301";
const SIGN_IN_URL = "https://app.zoikologia.com/login";

type Column = { heading: string; links: { label: string; href: string }[] };

const FEATURES = [
  { Icon: Layers, label: "Source-backed\nintelligence" },
  { Icon: ShieldCheck, label: "AI\ngovernance" },
  { Icon: ClipboardCheck, label: "Evidence-ready\nworkflows" },
  { Icon: Users, label: "Human\noversight" },
];

const ROW_ONE: Column[] = [
  {
    heading: "Platform",
    links: [
      { label: "Platform Overview", href: "/platform" },
      { label: "Source Library", href: "/sourced-governed-intelligence" },
      { label: "Knowledge Graph", href: "/accounting-firms" },
      { label: "Platform Architecture", href: "/platform-overview" },
      { label: "Integrations", href: "/enterprise-integrations" },
    ],
  },
  {
    heading: "AI Advisor",
    links: [
      { label: "Meet the AI Advisor", href: "/kriton-ai" },
      { label: "Ask & Research", href: "/ask-accounting-questions" },
      { label: "Learning & Practice", href: "/learning-and-practice-mode" },
      { label: "Workflow Mode", href: "/workflow-mode" },
      { label: "Review Mode", href: "/review-mode" },
    ],
  },
  {
    heading: "Accounting & Finance",
    links: [
      { label: "Technical Accounting", href: "/governed-ai-accounting" },
      { label: "Financial Statements", href: "/enterprise-finance-team" },
      { label: "Corporate Finance", href: "/cto-finance-leaders" },
      { label: "Financial Analysis", href: "/enterprise-finance-team" },
      { label: "Management Reporting", href: "/enterprise-finance-team" },
    ],
  },
  {
    heading: "Tax, Audit & Compliance",
    links: [
      { label: "Tax Intelligence", href: "/tax-professionals" },
      { label: "Audit & Assurance", href: "/audit-tax-compliance" },
      { label: "Payroll Intelligence", href: "/payroll-compliance" },
      { label: "Regulatory Intelligence", href: "/compliance" },
      { label: "Evidence Management", href: "/audit-&-assurance-terms" },
    ],
  },
  {
    heading: "Who We Serve",
    links: [
      { label: "Accounting Firms", href: "/accounting-firms" },
      { label: "Tax Professionals", href: "/tax-professionals" },
      { label: "Audit Firms", href: "/audit-tax-compliance" },
      { label: "Enterprise Finance Teams", href: "/enterprise-finance-team" },
      { label: "Business Leaders", href: "/cto-finance-leaders" },
    ],
  },
  {
    heading: "Education & Learning",
    links: [
      { label: "Students", href: "/accounting-education" },
      { label: "Educators", href: "/educators" },
      { label: "Universities & Colleges", href: "/accounting-education" },
      { label: "Learning Center", href: "/learning-and-practice-mode" },
      { label: "Accounting Glossary", href: "/glossary" },
    ],
  },
];

const ROW_TWO: Column[] = [
  {
    heading: "Enterprise",
    links: [
      { label: "Enterprise Solutions", href: "/enterprise-finance-team" },
      { label: "Implementation", href: "/enterprise-integrations" },
      { label: "Request Pilot", href: "/request-pilot" },
      { label: "Enterprise Briefing", href: "/request-enterprise-briefing" },
      { label: "Procurement Support", href: "/procurement-support" },
    ],
  },
  {
    heading: "Trust & Governance",
    links: [
      { label: "Trust Center", href: "/trust-center" },
      { label: "Responsible AI", href: "/responsible-ai" },
      { label: "Privacy & Security", href: "/privacy-security" },
      { label: "Jurisdictional Coverage", href: "/governance" },
      { label: "Provider Due Diligence", href: "/provider-due-diligence" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Resource Center", href: "/resources" },
      { label: "Articles & Insights", href: "/blog" },
      { label: "Research Reports", href: "/white-papers" },
      { label: "Webinars & Events", href: "/webinars" },
      { label: "Product Updates", href: "/release-notes" },
    ],
  },
  {
    heading: "Support & Developers",
    links: [
      { label: "Help Center", href: "/contact-us" },
      { label: "Getting Started", href: "/guides" },
      { label: "Documentation", href: "/documentation" },
      { label: "API Reference", href: "/api-reference" },
      { label: "System Status", href: "/compliance" },
    ],
  },
  {
    heading: "Plans & Access",
    links: [
      { label: "Plans & Pricing", href: "/pricing" },
      { label: "Compare Plans", href: "/pricing" },
      { label: "Book a Demo", href: "/book-a-demo" },
      { label: "Contact Sales", href: "/contact-sales" },
      { label: "Sign In", href: SIGN_IN_URL },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Leadership", href: "/leadership" },
      { label: "Careers", href: "/about" },
      { label: "Partnerships", href: "/partners" },
      { label: "Contact Us", href: "/contact-us" },
    ],
  },
];

const HEADQUARTERS = [
  { title: "Global Headquarters", lines: ["1401 21st Street, Suite R", "Sacramento, CA 95811", "United States"] },
  { title: "European Headquarters", lines: ["167–169 Great Portland Street", "5th Floor, London W1W 5PF", "United Kingdom"] },
  {
    title: "Pan African Headquarters",
    lines: ["9th Floor, 5th Street", "Sandhurst, Sandton", "Johannesburg, Gauteng 2196", "South Africa"],
  },
  {
    title: "Pan Asian Headquarters",
    lines: ["17, 2nd Floor, 7th Main Road", "II Stage, Hoysala Nagar, Indiranagar", "Bengaluru North, Bengaluru", "Karnataka 560038, India"],
  },
];

const LEGAL_LINKS = [
  { label: "Terms of Service", href: "/legal" },
  { label: "Privacy Notice", href: "/privacy-security" },
  { label: "Cookie Policy", href: "/cookie-preferences" },
  { label: "Cookie Preferences", href: "/cookie-preferences" },
  { label: "Accessibility", href: "/accessibility" },
  { label: "Legal Notices", href: "/legal" },
];

const SOCIALS = [
  { label: "LinkedIn", href: "https://linkedin.com", Icon: LinkedInIcon },
  { label: "X (Twitter)", href: "https://x.com", Icon: XIcon },
  { label: "YouTube", href: "https://youtube.com", Icon: YouTubeIcon },
  { label: "Instagram", href: "https://instagram.com", Icon: InstagramIcon },
  { label: "Facebook", href: "https://facebook.com", Icon: FacebookIcon },
];

function LinkGrid({ columns }: { columns: Column[] }) {
  return (
    <div className="grid grid-cols-2 gap-x-6 gap-y-9 sm:grid-cols-3 lg:grid-cols-6">
      {columns.map((col) => (
        <div key={col.heading}>
          <p className="mb-3 text-[14px] font-bold uppercase tracking-wide" style={{ color: GOLD }}>
            {col.heading}
          </p>
          <ul className="space-y-1.5">
            {col.links.map((l) => (
              <li key={`${col.heading}-${l.label}`}>
                <Link href={l.href} className="text-[14.5px] text-white/90 transition-colors hover:text-[#f5b301]">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default function ZoikoLogiaFooter() {
  return (
    <footer className="bg-[#071a30] text-white antialiased">
      <div className="mx-auto max-w-7xl px-6">
        {/* ─── CTA band ─────────────────────────────────────────────────────── */}
        <div className="flex flex-col gap-6 border-b border-[#2b5a8a]/60 py-10 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-[26px] font-bold leading-tight tracking-tight sm:text-[32px]">
              Explore <span style={{ color: GOLD }}>governed accounting and financial intelligence.</span>
            </p>
            <p className="mt-1.5 text-[17px] text-white/85 sm:text-[19px]">
              See how ZoikoLogia can support your professional workflows.
            </p>
          </div>
          <div className="flex shrink-0 gap-3">
            <Link
              href="/book-a-demo"
              className="rounded-lg px-6 py-3 text-[16px] font-semibold text-[#0b1f3a] shadow-sm transition hover:brightness-105"
              style={{ backgroundColor: GOLD }}
            >
              Book a Demo
            </Link>
            <Link
              href="/request-pilot"
              className="rounded-lg border-2 border-white px-6 py-2.5 text-[16px] font-semibold text-white transition-colors hover:bg-white/10"
            >
              Request Pilot
            </Link>
          </div>
        </div>

        {/* ─── Brand + pillars ─────────────────────────────────────────────── */}
        <div className="flex flex-col gap-6 border-b border-[#2b5a8a]/60 py-6 lg:flex-row lg:items-center">
          <div className="flex items-center gap-6 lg:border-r lg:border-[#2b5a8a]/60 lg:pr-8">
            <Link href="/" className="shrink-0 rounded-xl bg-white px-6 py-4 shadow-sm">
              <Image src="/images/zoikologia-logo.png" alt="ZoikoLogia" width={216} height={39} className="h-9 w-auto" />
            </Link>
            <p className="hidden max-w-[260px] text-[18px] font-medium leading-snug text-white/95 sm:block">
              Governed AI accounting and financial intelligence.
            </p>
          </div>
          <ul className="grid flex-1 grid-cols-2 gap-5 sm:grid-cols-4 lg:divide-x lg:divide-[#2b5a8a]/60">
            {FEATURES.map(({ Icon, label }) => (
              <li key={label} className="flex items-center gap-3 lg:justify-center lg:px-3">
                <Icon size={34} strokeWidth={1.8} style={{ color: GOLD }} className="shrink-0" />
                <span className="whitespace-pre-line text-[16px] font-medium leading-tight">{label}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* ─── Link grid ───────────────────────────────────────────────────── */}
        <nav aria-label="Footer Navigation">
          <div className="border-b border-[#2b5a8a]/60 py-8">
            <LinkGrid columns={ROW_ONE} />
          </div>
          <div className="border-b border-[#2b5a8a]/60 py-8">
            <LinkGrid columns={ROW_TWO} />
          </div>
        </nav>

        {/* ─── Headquarters ────────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 gap-8 border-b border-[#2b5a8a]/60 py-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#2b5a8a]/60">
          {HEADQUARTERS.map((hq) => (
            <address key={hq.title} className="flex gap-3 not-italic lg:px-6 lg:first:pl-0">
              <MapPin size={24} className="mt-0.5 shrink-0" style={{ color: GOLD }} fill={GOLD} stroke="#071a30" />
              <div>
                <p className="text-[15px] font-bold uppercase tracking-wide" style={{ color: GOLD }}>
                  {hq.title}
                </p>
                {hq.lines.map((line) => (
                  <p key={line} className="text-[15px] leading-relaxed text-white/90">
                    {line}
                  </p>
                ))}
              </div>
            </address>
          ))}
        </div>

        {/* ─── Legal bar ───────────────────────────────────────────────────── */}
        <div className="border-b border-[#2b5a8a]/60 py-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-y-2 text-[14.5px] text-white/90">
              {LEGAL_LINKS.map((item, i) => (
                <span key={item.label} className="flex items-center">
                  {i > 0 && <span aria-hidden className="mx-5 h-5 w-px bg-[#2b5a8a]" />}
                  <Link href={item.href} className="transition-colors hover:text-[#f5b301]">
                    {item.label}
                  </Link>
                </span>
              ))}
            </div>
            <button
              suppressHydrationWarning
              type="button"
              className="inline-flex items-center gap-2.5 text-[15px] font-medium text-white/90 transition-colors hover:text-white lg:border-l lg:border-[#2b5a8a] lg:pl-8"
            >
              <Globe size={20} />
              Global — English
              <ChevronDown size={16} />
            </button>
          </div>
          <p className="mt-5 text-[14.5px] text-white/85">
            ZoikoLogia supports professional judgment and does not replace required human review.
          </p>
        </div>

        {/* ─── Copyright + socials ─────────────────────────────────────────── */}
        <div className="flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
          <p className="text-[15px] text-white/90">© 2026 Zoiko Tech Inc. All rights reserved.</p>
          <div className="flex items-center gap-5 text-white">
            {SOCIALS.map(({ label, href, Icon }) => (
              <Link
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="transition-colors hover:text-[#f5b301]"
              >
                <Icon className="h-6 w-6" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

export { ZoikoLogiaFooter };
