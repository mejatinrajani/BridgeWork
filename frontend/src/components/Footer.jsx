import React from "react";
import {
  ArrowUpRight,
  ArrowUp,
  MessageSquare,
  Globe,
} from "lucide-react";

const FOOTER_COLUMNS = [
  {
    title: "CAPABILITIES",
    links: [
      { label: "Web Development", href: "#services" },
      { label: "iOS & Android Apps", href: "#services" },
      { label: "AI & Machine Learning", href: "#services" },
      { label: "Workflow Automation", href: "#services" },
      { label: "Product Design & UI", href: "#services" },
    ],
  },
  {
    title: "STUDIO",
    links: [
      { label: "Engineering Core", href: "#ecosystem" },
      { label: "Case Studies", href: "#services" },
      { label: "Digital Products", href: "#store" },
      { label: "Configure a Build", href: "#contact" },
      { label: "Client Portal", href: "#account" },
    ],
  },
  {
    title: "CONNECT",
    links: [
      { label: "WhatsApp Priority", href: "#whatsapp" },
      { label: "Book a Strategy Call", href: "#book-call" },
      {
        label: "hello@bridgework.studio",
        href: "mailto:hello@bridgework.studio",
      },
      { label: "Careers & Pods", href: "#careers" },
    ],
  },
];

const SOCIAL_LINKS = [
  {
    name: "LinkedIn",
    href: "#",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
      </svg>
    ),
  },
  {
    name: "X / Twitter",
    href: "#",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: "GitHub",
    href: "#",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
        />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "#",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-[#FFF3ED] via-[#FFF8F4] to-[#FFFCFA] border-t border-orange-200/80 text-stone-900 pt-20 pb-10">
      {/* Subtle Ambient Sunset Coral Glows */}
      <div className="pointer-events-none absolute -top-24 left-1/3 h-[380px] w-[480px] rounded-full bg-gradient-to-tr from-orange-200/35 via-amber-100/25 to-transparent blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-10 h-[320px] w-[320px] rounded-full bg-gradient-to-tl from-rose-200/25 via-orange-100/30 to-transparent blur-3xl" />

      <div className="relative z-10 mx-auto max-w-[1240px] px-6 lg:px-10">
        {/* TOP CONVERSION BANNER */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 rounded-3xl border border-orange-200/80 bg-white/85 p-8 sm:p-10 shadow-[0_16px_45px_rgba(234,88,12,0.06)] backdrop-blur-md">
          <div className="max-w-xl space-y-2.5">
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-200/80 bg-orange-50/80 px-3.5 py-1 text-[10.5px] font-bold tracking-[0.15em] uppercase text-[#EA580C]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF5A36] animate-pulse" />
              READY WHEN YOU ARE
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-stone-950 leading-tight">
              Have an ambitious product in mind?{" "}
              <span
                className="font-normal italic bg-gradient-to-r from-[#FF5A36] via-[#EA580C] to-[#9A3412] bg-clip-text text-transparent pr-1"
                style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
              >
                Let&apos;s ship it.
              </span>
            </h2>
            <p className="text-xs sm:text-sm text-stone-500 leading-relaxed">
              From zero-to-one MVPs to autonomous AI workflows—talk directly with
              a Bridgework engineering lead today.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <a
              href="#whatsapp"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FF5A36] via-[#F43F5E] to-[#C2410C] px-6 py-3.5 text-xs sm:text-sm font-semibold text-white shadow-lg shadow-orange-600/20 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-orange-600/30 transition-all duration-200"
            >
              <MessageSquare className="h-4 w-4 fill-white/15 transition-transform duration-200 group-hover:scale-110" />
              Chat on WhatsApp
            </a>

            <a
              href="#contact"
              className="group inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-white px-6 py-3.5 text-xs sm:text-sm font-semibold text-stone-800 hover:border-orange-300 hover:bg-orange-50/70 hover:-translate-y-0.5 transition-all duration-200"
            >
              Start Brief
              <ArrowUpRight className="h-4 w-4 text-[#EA580C] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        {/* MIDDLE 12-COLUMN DIRECTORY */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-orange-200/70">
          {/* Brand & Live Status Column (5 Cols) */}
          <div className="md:col-span-5 space-y-5">
            <a href="#" className="group inline-flex items-center gap-2.5">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-[#FF5A36] via-[#EA580C] to-[#9A3412] text-white shadow-xs shadow-orange-600/20 transition-transform duration-200 group-hover:scale-105">
                <span className="h-2.5 w-2.5 rounded-xs border-2 border-white" />
              </span>
              <span className="text-lg font-extrabold tracking-tight text-stone-950">
                BRIDGEWORK
              </span>
            </a>

            <p className="max-w-sm text-sm leading-relaxed text-stone-500">
              Engineering fast, modern web applications, native mobile
              experiences, and intelligent AI automation systems built to scale
              on autopilot.
            </p>

            {/* Live Operational Badge */}
            <div className="inline-flex items-center gap-2.5 rounded-2xl border border-orange-200/80 bg-white/90 px-4 py-2.5 shadow-xs">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              <span className="text-xs font-semibold text-stone-700">
                All Systems Operational • Booking Sprints
              </span>
            </div>

            {/* Social Icon Buttons */}
            <div className="flex items-center gap-2.5 pt-1">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  aria-label={item.name}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-orange-200/80 bg-white text-stone-600 hover:border-[#FF5A36] hover:bg-gradient-to-br hover:from-[#FF5A36] hover:to-[#EA580C] hover:text-white hover:-translate-y-0.5 transition-all duration-200"
                >
                  {item.svg}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Columns (7 Cols) */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="text-[11px] font-bold tracking-[0.18em] uppercase text-stone-400 mb-4">
                  {col.title}
                </h3>
                <ul className="space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="group inline-flex items-center gap-1 text-[13.5px] font-medium text-stone-600 hover:text-[#EA580C] transition-colors"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight className="h-3 w-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 text-[#FF5A36]" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* BOTTOM LEGAL BAR & BACK-TO-TOP */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-6 gap-y-2">
            <span>
              © {new Date().getFullYear()} Bridgework Studio. All rights
              reserved.
            </span>
            <a
              href="#privacy"
              className="hover:text-[#EA580C] transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#terms"
              className="hover:text-[#EA580C] transition-colors"
            >
              Terms of Service
            </a>
          </div>

          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-stone-400">
              <Globe className="h-3.5 w-3.5 text-[#FF5A36]" />
              Global Remote • IST (UTC+5:30)
            </span>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="group inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-stone-700 hover:border-[#FF5A36] hover:text-[#EA580C] shadow-xs transition-all cursor-pointer"
            >
              Top
              <ArrowUp className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>

        {/* OVERSIZED ARCHITECTURAL BRAND WATERMARK */}
        <div className="mt-10 select-none pointer-events-none overflow-hidden text-center">
          <div className="text-[13vw] xl:text-[168px] font-black uppercase tracking-tighter leading-[0.82] bg-gradient-to-b from-orange-200/75 via-orange-200/35 to-transparent bg-clip-text text-transparent">
            BRIDGEWORK
          </div>
        </div>
      </div>
    </footer>
  );
}