import React, { useEffect, useRef } from "react";
import { ArrowRight, Sparkles, ChevronLeft, ChevronRight } from "lucide-react";

const BRIDGEWORK_SERVICES = [
  {
    index: "01",
    badge: "01 • BRIDGEWORK SERVICE",
    title: "Web Development",
    subtitle:
      "High-speed React & Next.js platforms, SaaS dashboards, and conversion-engineered landing experiences.",
    primaryBtn: "Explore All Websites",
    secondaryBtn: "Architecture & Pricing",
    theme: "dark", // Obsidian Charcoal panel
    projects: [
      {
        title: "Verve Commerce Storefront",
        tag: "E-Commerce • Headless",
        image:
          "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "PulseMetrics SaaS OS",
        tag: "Analytics • Real-Time",
        image:
          "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Kinetix Studio Platform",
        tag: "Booking • Web App",
        image:
          "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Savora Culinary Hub",
        tag: "Hospitality • Ordering",
        image:
          "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Atelier Living Showcase",
        tag: "3D Catalog • Retail",
        image:
          "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Lumina FinTech Portal",
        tag: "Payments • Enterprise",
        image:
          "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80",
      },
    ],
  },
  {
    index: "02",
    badge: "02 • BRIDGEWORK SERVICE",
    title: "App Development",
    subtitle:
      "Fluid cross-platform mobile apps for iOS & Android with 60 FPS animations and resilient cloud backends.",
    primaryBtn: "Explore Mobile Apps",
    secondaryBtn: "Architecture & Pricing",
    theme: "light", // Warm Sunlit Peach-Ivory panel
    projects: [
      {
        title: "Aura Health Companion",
        tag: "iOS & Android • Wellness",
        image:
          "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "VaultPay Mobile Wallet",
        tag: "FinTech • Biometric",
        image:
          "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "NomadFleet Logistics",
        tag: "GPS • Live Tracking",
        image:
          "https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "CoinTrack Expense AI",
        tag: "Personal Finance • Sync",
        image:
          "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Cartly Instant Delivery",
        tag: "On-Demand • Consumer",
        image:
          "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "NutriPlan AI Coach",
        tag: "Vision Scan • Fitness",
        image:
          "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=800&q=80",
      },
    ],
  },
  {
    index: "03",
    badge: "03 • BRIDGEWORK SERVICE",
    title: "AI & ML Systems",
    subtitle:
      "Custom LLM agents, RAG knowledge engines, and predictive machine learning models trained on your data.",
    primaryBtn: "Explore AI Solutions",
    secondaryBtn: "Architecture & Pricing",
    theme: "dark",
    projects: [
      {
        title: "Autonomous Support Copilot",
        tag: "Omnichannel • RAG LLM",
        image:
          "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Predictive Demand Engine",
        tag: "Machine Learning • Forecasting",
        image:
          "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Voice Receptionist Agent",
        tag: "Real-Time Audio • CRM",
        image:
          "https://images.unsplash.com/photo-1589254065878-42c9da997008?auto=format&fit=crop&w=800&q=80",
      },
    ],
  },
  {
    index: "04",
    badge: "04 • BRIDGEWORK SERVICE",
    title: "Workflow Automation",
    subtitle:
      "End-to-end n8n, Make, and custom API pipelines that connect your CRM, billing, and ops on autopilot.",
    primaryBtn: "Explore Automations",
    secondaryBtn: "Architecture & Pricing",
    theme: "light",
    projects: [
      {
        title: "Lead-to-Invoice Autopilot",
        tag: "n8n • Stripe & HubSpot",
        image:
          "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "AI Document Triage Bot",
        tag: "OCR • Instant Extraction",
        image:
          "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Multi-Channel WhatsApp Sync",
        tag: "Webhooks • 24/7 Routing",
        image:
          "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Automated QA & Release Ops",
        tag: "CI/CD • Zero-Touch",
        image:
          "https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Executive KPI Digest",
        tag: "Slack & Email • Daily AI",
        image:
          "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Inventory & Supplier Sync",
        tag: "ERP • Real-Time Alerts",
        image:
          "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80",
      },
    ],
  },
  {
    index: "05",
    badge: "05 • BRIDGEWORK SERVICE",
    title: "Product Design & UI",
    subtitle:
      "Design systems, interactive prototypes, and high-craft digital interfaces built for clarity and conversion.",
    primaryBtn: "Explore Design Systems",
    secondaryBtn: "Architecture & Pricing",
    theme: "dark",
    projects: [
      {
        title: "Bridgework Token Library",
        tag: "Figma • Multi-Brand UI",
        image:
          "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Spatial Motion Prototypes",
        tag: "Micro-Interactions • 3D",
        image:
          "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "B2B Dashboard Redesign",
        tag: "UX Audit • +42% Activation",
        image:
          "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Mobile Checkout Flow",
        tag: "Conversion • 1-Tap UX",
        image:
          "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Brand Identity & Visuals",
        tag: "Typography • Art Direction",
        image:
          "https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Interactive Product Tours",
        tag: "Onboarding • WebGL",
        image:
          "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80",
      },
    ],
  },
];

export default function ServiceShowcase() {
  const wrapperRef = useRef(null);
  const panelRefs = useRef([]);

  // 60fps GPU-accelerated scroll-linked horizontal slide controller
  useEffect(() => {
    let ticking = false;

    const updatePanels = () => {
      const wrapper = wrapperRef.current;
      if (!wrapper) return;

      const rect = wrapper.getBoundingClientRect();
      const totalScrollable = wrapper.offsetHeight - window.innerHeight;
      if (totalScrollable <= 0) return;

      // Normalized progress from 0 to 1 across the sticky scroll track
      const rawProgress = Math.min(
        Math.max(-rect.top / totalScrollable, 0),
        1
      );

      const transitionsCount = BRIDGEWORK_SERVICES.length - 1; // 4 transitions for 5 panels
      const scaled = rawProgress * transitionsCount;

      BRIDGEWORK_SERVICES.forEach((_, idx) => {
        const el = panelRefs.current[idx];
        if (!el) return;

        if (idx === 0) {
          // Base panel stays anchored at 0% and subtly scales back as panel 1 covers it
          const coverProgress = Math.min(Math.max(scaled, 0), 1);
          const scale = 1 - coverProgress * 0.025;
          el.style.transform = `translate3d(0%, 0, 0) scale(${scale})`;
          return;
        }

        // Each subsequent panel slides in from 100% -> 0% during its segment [idx - 1, idx]
        const segmentProgress = Math.min(
          Math.max(scaled - (idx - 1), 0),
          1
        );

        // Smooth cubic ease-in-out curve for ultra-fluid motion
        const eased =
          segmentProgress < 0.5
            ? 4 * segmentProgress * segmentProgress * segmentProgress
            : 1 - Math.pow(-2 * segmentProgress + 2, 3) / 2;

        const translateX = (1 - eased) * 100;

        // Subtle depth scale when the *next* panel slides over this one
        const nextCover =
          idx < transitionsCount
            ? Math.min(Math.max(scaled - idx, 0), 1)
            : 0;
        const scale = 1 - nextCover * 0.025;

        el.style.transform = `translate3d(${translateX}%, 0, 0) scale(${scale})`;
      });

      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updatePanels);
        ticking = true;
      }
    };

    updatePanels();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updatePanels);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updatePanels);
    };
  }, []);

  // Smooth jump to a specific service panel when clicking bottom category pills
  const scrollToService = (index) => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;
    const totalScrollable = wrapper.offsetHeight - window.innerHeight;
    const targetProgress = index / (BRIDGEWORK_SERVICES.length - 1);
    const targetY =
      wrapper.getBoundingClientRect().top +
      window.scrollY +
      targetProgress * totalScrollable;

    window.scrollTo({
      top: targetY,
      behavior: "smooth",
    });
  };

  return (
    <div id="services" className="relative bg-[#110F0E]">
      {/* SCROLL-DRIVEN HORIZONTAL STACKING TRACK */}
      <section
        ref={wrapperRef}
        className="relative"
        style={{ height: `${BRIDGEWORK_SERVICES.length * 100}vh` }}
      >
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          {BRIDGEWORK_SERVICES.map((service, idx) => {
            const isDark = service.theme === "dark";

            return (
              <div
                key={service.index}
                ref={(el) => (panelRefs.current[idx] = el)}
                style={{
                  zIndex: idx + 1,
                  transform:
                    idx === 0
                      ? "translate3d(0%, 0, 0)"
                      : "translate3d(100%, 0, 0)",
                }}
                className={`absolute inset-0 flex flex-col justify-center will-change-transform transition-shadow ${
                  isDark
                    ? "bg-[#110F0E] text-white"
                    : "bg-gradient-to-b from-[#FFF9F6] via-[#FFFCFA] to-[#FFF4EE] text-stone-950"
                } ${
                  idx > 0
                    ? "rounded-l-[36px] sm:rounded-l-[48px] shadow-[-28px_0_70px_rgba(0,0,0,0.28)] border-l " +
                      (isDark ? "border-white/10" : "border-orange-200/80")
                    : ""
                }`}
              >
                {/* Vertical Edge Swipe-Handle Pill (matches the video's curved tab on each incoming panel) */}
                {idx > 0 && (
                  <div
                    className={`hidden sm:flex flex-col items-center justify-center gap-0.5 absolute left-3 top-1/2 -translate-y-1/2 h-14 w-5 rounded-full border shadow-md z-30 ${
                      isDark
                        ? "bg-[#1C1917] border-white/15 text-orange-400"
                        : "bg-white border-orange-200 text-[#EA580C]"
                    }`}
                  >
                    <ChevronLeft className="h-3 w-3" />
                    <ChevronRight className="h-3 w-3 -mt-1" />
                  </div>
                )}

                {/* Subtle Ambient Glow per Panel */}
                <div
                  className={`pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-80 w-[560px] rounded-full blur-3xl ${
                    isDark ? "bg-[#FF5A36]/10" : "bg-orange-200/35"
                  }`}
                />

                {/* Panel Content Container */}
                <div className="relative z-10 mx-auto w-full max-w-[1180px] px-6 sm:px-10 lg:px-14 py-8">
                  {/* Centered Service Header */}
                  <div className="text-center max-w-2xl mx-auto">
                    {/* Numbered Pill */}
                    <div
                      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-[10.5px] font-bold tracking-[0.14em] uppercase ${
                        isDark
                          ? "border-orange-500/30 bg-orange-500/10 text-[#FF7A59]"
                          : "border-orange-200 bg-orange-50/90 text-[#EA580C]"
                      }`}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#FF5A36]" />
                      {service.badge}
                    </div>

                    {/* Service Title */}
                    <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight leading-tight">
                      {service.title}
                    </h2>

                    {/* Service Subtitle */}
                    <p
                      className={`mt-2 text-xs sm:text-sm leading-relaxed ${
                        isDark ? "text-stone-400" : "text-stone-500"
                      }`}
                    >
                      {service.subtitle}
                    </p>

                    {/* Dual Action Pills */}
                    <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                      <a
                        href={`#${service.title
                          .toLowerCase()
                          .replace(/\s+/g, "-")}`}
                        className="group inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#FF5A36] via-[#F43F5E] to-[#C2410C] px-5 py-2.5 text-xs font-semibold text-white shadow-md shadow-orange-600/25 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-orange-600/35 transition-all duration-200"
                      >
                        {service.primaryBtn}
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </a>

                      <a
                        href="#pricing"
                        className={`inline-flex items-center gap-1.5 rounded-full border px-5 py-2.5 text-xs font-semibold transition-all duration-200 hover:-translate-y-0.5 ${
                          isDark
                            ? "border-white/15 bg-white/5 text-stone-200 hover:bg-white/10 hover:border-orange-400/40"
                            : "border-orange-200 bg-white text-stone-800 hover:bg-orange-50/70 hover:border-orange-300 shadow-xs"
                        }`}
                      >
                        {service.secondaryBtn}
                      </a>
                    </div>
                  </div>

                  {/* 3-Column Showcase Card Grid */}
                  <div
                    className={`mt-7 grid gap-4 ${
                      service.projects.length === 3
                        ? "grid-cols-1 sm:grid-cols-3 max-w-4xl mx-auto"
                        : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                    }`}
                  >
                    {service.projects.map((project, pIdx) => (
                      <div
                        key={pIdx}
                        className={`group relative overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-1.5 cursor-pointer ${
                          isDark
                            ? "border-white/10 bg-[#1A1715] hover:border-orange-500/40 hover:shadow-xl hover:shadow-orange-950/30"
                            : "border-orange-200/80 bg-white hover:border-orange-300 hover:shadow-xl hover:shadow-orange-500/10"
                        }`}
                      >
                        {/* Preview Image */}
                        <div className="relative h-32 sm:h-36 w-full overflow-hidden">
                          <img
                            src={project.image}
                            alt={project.title}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <div
                            className={`absolute inset-0 bg-gradient-to-t ${
                              isDark
                                ? "from-[#1A1715] via-transparent to-black/20"
                                : "from-black/35 via-transparent to-transparent"
                            }`}
                          />
                        </div>

                        {/* Card Footer */}
                        <div className="flex items-center justify-between gap-2 px-4 py-3">
                          <div className="min-w-0">
                            <h3
                              className={`text-xs sm:text-[13px] font-bold truncate ${
                                isDark ? "text-stone-100" : "text-stone-900"
                              }`}
                            >
                              {project.title}
                            </h3>
                            <p
                              className={`text-[10.5px] truncate mt-0.5 ${
                                isDark ? "text-stone-400" : "text-stone-500"
                              }`}
                            >
                              {project.tag}
                            </p>
                          </div>

                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[10.5px] font-semibold shrink-0 transition-all duration-200 ${
                              isDark
                                ? "bg-white/10 text-white group-hover:bg-[#FF5A36] group-hover:text-white"
                                : "bg-stone-900 text-white group-hover:bg-gradient-to-r group-hover:from-[#FF5A36] group-hover:to-[#EA580C]"
                            }`}
                          >
                            View
                            <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5" />
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* BOTTOM STATEMENT MANIFESTO & INTERACTIVE SERVICE PILLS */}
      <section className="relative overflow-hidden bg-[#110F0E] text-white py-28 lg:py-36 border-t border-white/10">
        {/* Ambient Sunset Coral Glow */}
        <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[620px] rounded-full bg-gradient-to-r from-[#FF5A36]/15 via-[#EA580C]/10 to-rose-500/15 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-[10.5px] font-bold tracking-[0.15em] uppercase text-stone-300">
            <Sparkles className="h-3.5 w-3.5 text-[#FF5A36]" />
            YOUR ENGINEERING PARTNER
          </div>

          {/* Large Editorial Statement */}
          <h2 className="mt-7 text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.12] text-white">
            We engineer{" "}
            <span className="text-stone-400">high-converting</span>
            <br className="hidden sm:block" /> websites,{" "}
            <span className="text-stone-400">mobile apps,</span> and
            <br className="hidden sm:block" /> intelligent AI workflows built to
            <br className="hidden sm:block" /> help ambitious brands{" "}
            <span className="bg-gradient-to-r from-[#FF5A36] via-[#FF7A59] to-[#F43F5E] bg-clip-text text-transparent">
              scale faster.
            </span>
          </h2>

          {/* Interactive Service Quick-Jump Pills */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
            {BRIDGEWORK_SERVICES.map((service, idx) => (
              <button
                key={service.index}
                onClick={() => scrollToService(idx)}
                className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-stone-300 hover:border-orange-400/50 hover:bg-white/10 hover:text-white transition-all duration-200 cursor-pointer"
              >
                {service.title}
              </button>
            ))}

            <a
              href="#portfolio"
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#FF5A36] via-[#F43F5E] to-[#C2410C] px-5 py-2 text-xs font-semibold text-white shadow-md shadow-orange-600/25 hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200"
            >
              All Bridgework Work
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}