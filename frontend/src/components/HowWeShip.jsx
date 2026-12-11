import React, { useState } from "react";
import {
  Compass,
  PenTool,
  Code2,
  Rocket,
  CheckCircle2,
  Clock,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from "lucide-react";

const SPRINT_STEPS = [
  {
    step: "01",
    phase: "DISCOVERY & ARCHITECTURE",
    title: "Blueprint Before Code",
    duration: "Days 1–3",
    summary:
      "We map your product goals, database schema, AI model workflows, and API contracts into a clear engineering roadmap—eliminating scope surprises.",
    icon: Compass,
    deliverables: [
      "System Architecture & Tech Stack Spec",
      "Database Schema & Security Policies (RLS)",
      "AI Pipeline / Automation Flow Diagram",
      "Fixed Milestone Schedule & Sprint Lock",
    ],
    outcome:
      "Zero guesswork—you approve the exact blueprint before a line of code ships.",
    tags: ["Architecture", "ERD & APIs", "Sprint Plan"],
  },
  {
    step: "02",
    phase: "UI/UX & PROTOTYPING",
    title: "High-Craft Design System",
    duration: "Days 4–7",
    summary:
      "We design crisp, conversion-focused interfaces and interactive prototypes with bespoke typography, micro-interactions, and responsive breakpoints.",
    icon: PenTool,
    deliverables: [
      "Interactive Click-Through Prototype",
      "Custom Design Tokens & Component Kit",
      "Mobile & Desktop Responsive Layouts",
      "Motion & Micro-Interaction Direction",
    ],
    outcome:
      "Experience the exact look and feel of your product within the first week.",
    tags: ["Design System", "Prototyping", "UX Flow"],
  },
  {
    step: "03",
    phase: "FULL-STACK & AI BUILD",
    title: "Parallel Engineering Sprints",
    duration: "Weeks 2–4",
    summary:
      "Frontend, backend APIs, mobile screens, and LLM or n8n automation pipelines are engineered in parallel with live staging links dropped every week.",
    icon: Code2,
    deliverables: [
      "Production React / Next.js or Mobile App",
      "FastAPI / Edge Backend & Auth Integrations",
      "Custom AI Agents, RAG & n8n Automations",
      "Weekly Live Staging Preview & Loom Demos",
    ],
    outcome:
      "Test real, working software continuously—never wait weeks in the dark.",
    tags: ["React & Mobile", "LLM & n8n", "Weekly Staging"],
  },
  {
    step: "04",
    phase: "LAUNCH & SCALE",
    title: "Zero-Downtime Ship & Handover",
    duration: "Launch & Beyond",
    summary:
      "We run automated QA, Core Web Vitals tuning, and security audits before deploying to edge infrastructure—followed by full source code and IP transfer.",
    icon: Rocket,
    deliverables: [
      "CI/CD Pipeline & Edge CDN Deployment",
      "256-Bit SSL, Performance & SEO Audit",
      "100% Source Code, Repo & IP Handover",
      "Post-Launch Telemetry & Priority Support",
    ],
    outcome:
      "Live on your domain with sub-second speed and full team ownership.",
    tags: ["CI/CD Edge", "100% IP Ownership", "SLA Ready"],
  },
];

export default function HowWeShip() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = SPRINT_STEPS[activeIndex];
  const ActiveIcon = activeStep.icon;

  // Exact node-to-node scaleY value (0 -> 0.333 -> 0.666 -> 1)
  const railScale = activeIndex / (SPRINT_STEPS.length - 1);

  return (
    <section
      id="process"
      className="relative overflow-x-clip border-t border-orange-100/80 py-24 lg:py-32 text-stone-900"
      style={{
        // Zero-lag radial gradients instead of heavy blur-3xl layers
        background: `
          radial-gradient(600px circle at 25% 12%, rgba(254, 215, 170, 0.35), transparent 70%),
          radial-gradient(520px circle at 82% 88%, rgba(254, 205, 211, 0.28), transparent 70%),
          linear-gradient(to bottom, #FFF9F6, #FFFCFA, #FFF4EE)
        `,
      }}
    >
      <div className="relative z-10 mx-auto max-w-[1240px] px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 lg:mb-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-200/90 bg-white/95 px-4 py-1.5 shadow-xs">
              <Sparkles className="h-3.5 w-3.5 text-[#FF5A36]" />
              <span className="text-[11px] font-bold tracking-[0.14em] text-[#EA580C] uppercase">
                HOW WE SHIP
              </span>
            </div>

            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-tight text-stone-950 leading-[1.1]">
              From raw idea to production in{" "}
              <span
                className="font-normal italic bg-gradient-to-r from-[#FF5A36] via-[#EA580C] to-[#9A3412] bg-clip-text text-transparent pr-1"
                style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
              >
                four crisp sprints.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-stone-500">
            No bloated agency layers or silent months. Every Bridgework build
            follows a transparent, milestone-driven engineering rhythm.
          </p>
        </div>

        {/* 12-Column Interactive Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* LEFT COLUMN (7 Cols): Dedicated Timeline Gutter + Step Cards */}
          <div className="lg:col-span-7 relative">
            {/* GPU-Composited Vertical Progress Rail (centered at x = 12px) */}
            <div className="hidden sm:block pointer-events-none absolute left-[11px] top-10 bottom-10 w-[2px] rounded-full bg-orange-200/80 overflow-hidden">
              <div
                className="h-full w-full origin-top rounded-full bg-gradient-to-b from-[#FF5A36] via-[#F43F5E] to-[#C2410C] will-change-transform transition-transform duration-500 ease-out"
                style={{ transform: `scaleY(${railScale})` }}
              />
            </div>

            <div className="space-y-4">
              {SPRINT_STEPS.map((item, idx) => {
                const Icon = item.icon;
                const isActive = idx === activeIndex;
                const isCompleted = idx < activeIndex;

                return (
                  <div key={item.step} className="relative sm:pl-10">
                    {/* Timeline Node Dot aligned directly on top of the rail */}
                    <span
                      aria-hidden="true"
                      className={`hidden sm:flex absolute left-0 top-8 h-6 w-6 items-center justify-center rounded-full border-2 transition-transform duration-300 ${
                        isActive
                          ? "border-[#FF5A36] bg-[#FF5A36] scale-110 shadow-sm shadow-orange-600/30"
                          : isCompleted
                          ? "border-[#FF5A36] bg-orange-100 scale-100"
                          : "border-orange-200 bg-white scale-95"
                      }`}
                    >
                      <span
                        className={`h-2 w-2 rounded-full transition-colors duration-200 ${
                          isActive
                            ? "bg-white"
                            : isCompleted
                            ? "bg-[#FF5A36]"
                            : "bg-orange-200"
                        }`}
                      />
                    </span>

                    {/* Step Button Card (GPU-only transform + fast border/bg switch) */}
                    <button
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`group w-full text-left flex items-start gap-4 sm:gap-5 rounded-3xl border p-5 sm:p-6 transition-colors duration-200 cursor-pointer ${
                        isActive
                          ? "border-[#FF5A36]/75 bg-white shadow-[0_14px_34px_rgba(234,88,12,0.09)]"
                          : "border-orange-200/65 bg-white/75 hover:bg-white hover:border-orange-300/90"
                      }`}
                    >
                      {/* Step Icon */}
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 ${
                          isActive
                            ? "bg-gradient-to-br from-[#FF5A36] via-[#F43F5E] to-[#C2410C] text-white scale-105 shadow-sm shadow-orange-600/25"
                            : isCompleted
                            ? "bg-orange-100 text-[#EA580C]"
                            : "bg-orange-50 text-stone-500 group-hover:text-[#EA580C]"
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>

                      {/* Step Copy */}
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span
                            className={`text-[10.5px] font-bold tracking-[0.15em] uppercase transition-colors duration-200 ${
                              isActive ? "text-[#EA580C]" : "text-stone-400"
                            }`}
                          >
                            {item.step} • {item.phase}
                          </span>

                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition-colors duration-200 ${
                              isActive
                                ? "bg-orange-50 text-[#EA580C] border border-orange-200/80"
                                : "bg-stone-100 text-stone-500"
                            }`}
                          >
                            <Clock className="h-3 w-3" />
                            {item.duration}
                          </span>
                        </div>

                        <h3
                          className={`mt-1.5 text-lg font-extrabold tracking-tight transition-colors duration-200 ${
                            isActive
                              ? "text-stone-950"
                              : "text-stone-800 group-hover:text-stone-950"
                          }`}
                        >
                          {item.title}
                        </h3>

                        <p className="mt-1.5 text-xs sm:text-[13.5px] leading-relaxed text-stone-500">
                          {item.summary}
                        </p>
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT COLUMN (5 Cols): Sticky Warm-Obsidian Sprint Output Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div
              className="relative overflow-hidden rounded-3xl p-7 sm:p-8 text-white shadow-xl shadow-stone-950/20 border border-white/10 min-h-[468px] flex flex-col justify-between"
              style={{
                background: `
                  radial-gradient(260px circle at 92% 8%, rgba(255, 90, 54, 0.22), transparent 70%),
                  linear-gradient(135deg, #231F1D 0%, #171413 55%, #110F0E 100%)
                `,
              }}
            >
              {/* Animated Content Region keyed by step so each switch glides in at 60fps */}
              <div
                key={activeStep.step}
                className="animate-sprint-enter flex-1 flex flex-col"
              >
                {/* Card Header */}
                <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/10">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#FF5A36] to-[#C2410C] text-white shadow-sm">
                      <ActiveIcon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-bold tracking-[0.16em] uppercase text-[#FF7A59]">
                        SPRINT {activeStep.step} OUTPUT
                      </div>
                      <div className="text-sm font-bold text-white truncate">
                        {activeStep.title}
                      </div>
                    </div>
                  </div>

                  <span className="shrink-0 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-semibold text-stone-300">
                    {activeStep.duration}
                  </span>
                </div>

                {/* Deliverables Checklist */}
                <div className="mt-6">
                  <div className="text-[10.5px] font-bold tracking-[0.16em] uppercase text-stone-400 mb-3.5">
                    KEY DELIVERABLES
                  </div>
                  <ul className="space-y-3">
                    {activeStep.deliverables.map((deliv, dIdx) => (
                      <li
                        key={dIdx}
                        className="flex items-start gap-2.5 text-xs sm:text-[13.5px] text-stone-200"
                      >
                        <CheckCircle2 className="h-4 w-4 text-[#FF5A36] shrink-0 mt-0.5" />
                        <span>{deliv}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Outcome Callout */}
                <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                  <div className="text-[10px] font-bold tracking-[0.15em] uppercase text-orange-300/90 mb-1">
                    EXPECTED OUTCOME
                  </div>
                  <p className="text-xs leading-relaxed text-stone-300">
                    {activeStep.outcome}
                  </p>
                </div>

                {/* Stack / Phase Tags */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {activeStep.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium text-stone-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Footer Controls + CTA (stays anchored while content crossfades) */}
              <div className="mt-7 pt-5 border-t border-white/10 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) =>
                        prev > 0 ? prev - 1 : SPRINT_STEPS.length - 1
                      )
                    }
                    aria-label="Previous sprint"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-stone-300 hover:border-orange-400/50 hover:text-white active:scale-95 transition-transform duration-150 cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) =>
                        prev < SPRINT_STEPS.length - 1 ? prev + 1 : 0
                      )
                    }
                    aria-label="Next sprint"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-stone-300 hover:border-orange-400/50 hover:text-white active:scale-95 transition-transform duration-150 cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                <a
                  href="#contact"
                  className="group inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#FF5A36] via-[#F43F5E] to-[#C2410C] px-5 py-2.5 text-xs font-semibold text-white shadow-md shadow-orange-600/25 hover:brightness-110 transition-opacity"
                >
                  Start Sprint {activeStep.step}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}