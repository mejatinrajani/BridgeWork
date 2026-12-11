import React, { useState, useEffect, useRef } from "react";
import {
  BrainCircuit,
  Smartphone,
  Workflow,
  Globe,
  Sparkles,
  Rocket,
  ShieldCheck,
  Star,
  ArrowUpRight,
} from "lucide-react";

const SATELLITE_CAPABILITIES = [
  {
    id: "ai-ml",
    position: "top-left",
    title: "AI & Machine Learning",
    metric: "Custom LLMs",
    subtext: "RAG, Vision & Predictive Models",
    icon: BrainCircuit,
    iconBg: "from-orange-100 to-amber-50 text-[#EA580C]",
    badgeDot: "bg-[#FF5A36]",
  },
  {
    id: "web-saas",
    position: "top-right",
    title: "Full-Stack Web & SaaS",
    metric: "Sub-0.5s",
    subtext: "React, Next.js & Edge APIs",
    icon: Globe,
    iconBg: "from-rose-100 to-orange-50 text-[#F43F5E]",
    badgeDot: "bg-[#F43F5E]",
  },
  {
    id: "mobile-apps",
    position: "bottom-left",
    title: "iOS & Android Apps",
    metric: "60 FPS Native",
    subtext: "Cross-Platform Mobile Systems",
    icon: Smartphone,
    iconBg: "from-stone-900 to-stone-800 text-[#FF5A36]",
    badgeDot: "bg-stone-900",
  },
  {
    id: "automation",
    position: "bottom-right",
    title: "Autonomous Workflows",
    metric: "85% Time Saved",
    subtext: "AI Agents, CRM & n8n Pipelines",
    icon: Workflow,
    iconBg: "from-[#FF5A36] to-[#C2410C] text-white",
    badgeDot: "bg-[#EA580C]",
  },
];

export default function EcosystemOrbit() {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [counts, setCounts] = useState({
    systems: 0,
    models: 0,
    uptime: 0,
  });

  // Trigger smooth counter animation when scrolled into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;

    const duration = 1400;
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);

      setCounts({
        systems: Math.round(eased * 120),
        models: Math.round(eased * 45),
        uptime: Number((eased * 99.9).toFixed(1)),
      });

      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }, [inView]);

  return (
    <section
      ref={sectionRef}
      id="ecosystem"
      className="relative overflow-hidden bg-gradient-to-b from-[#FFF3ED] via-[#FFFAF7] to-[#FFF6F1] py-24 lg:py-32 border-t border-orange-100/70"
    >
      {/* Subtle Ambient Sunset Coral Glows */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[540px] w-[540px] rounded-full bg-gradient-to-tr from-orange-200/35 via-amber-100/30 to-rose-200/25 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-[1200px] px-6">
        {/* Optional Subtle Eyebrow Header */}
        <div className="text-center mb-12 lg:mb-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-orange-200/80 bg-white/90 px-4 py-1.5 shadow-xs">
            <Sparkles className="h-3.5 w-3.5 text-[#FF5A36]" />
            <span className="text-[11px] font-bold tracking-[0.14em] text-[#EA580C] uppercase">
              BRIDGEWORK ENGINEERING CORE
            </span>
          </div>
        </div>

        {/* DESKTOP & TABLET ORBITAL STAGE */}
        <div className="relative mx-auto flex items-center justify-center min-h-[460px] md:min-h-[540px]">
          {/* Outer Rotating Gradient Orbit Ring */}
          <div className="pointer-events-none absolute h-[340px] w-[340px] sm:h-[470px] sm:w-[470px] md:h-[530px] md:w-[530px] rounded-full border border-orange-200/70 animate-orbit-slow">
            {/* Glowing Sunset Coral Arc Segments */}
            <span className="absolute -top-[1.5px] left-1/2 -translate-x-1/2 h-[3px] w-24 rounded-full bg-gradient-to-r from-transparent via-[#FF5A36] to-transparent" />
            <span className="absolute -bottom-[1.5px] left-1/2 -translate-x-1/2 h-[3px] w-24 rounded-full bg-gradient-to-r from-transparent via-[#EA580C] to-transparent" />
            <span className="absolute top-1/2 -left-1.5 -translate-y-1/2 h-2.5 w-2.5 rounded-full bg-[#FF5A36] shadow-sm shadow-orange-500/50" />
            <span className="absolute top-1/2 -right-1.5 -translate-y-1/2 h-2.5 w-2.5 rounded-full bg-[#F43F5E] shadow-sm shadow-rose-500/50" />
          </div>

          {/* Inner Counter-Rotating Orbit Ring */}
          <div className="pointer-events-none absolute h-[250px] w-[250px] sm:h-[340px] sm:w-[340px] md:h-[390px] md:w-[390px] rounded-full border border-dashed border-orange-300/60 animate-orbit-reverse">
            <span className="absolute top-6 right-10 h-2 w-2 rounded-full bg-amber-400" />
            <span className="absolute bottom-6 left-10 h-2 w-2 rounded-full bg-[#FF5A36]" />
          </div>

          {/* CARDINAL RING PILLS (Top, Bottom, Left, Right on the Orbit Perimeter) */}
          {/* Top Pill */}
          <div className="hidden sm:flex items-center gap-2 rounded-full border border-orange-200/90 bg-white/95 px-4 py-1.5 shadow-md shadow-orange-950/5 absolute -top-2 left-1/2 -translate-x-1/2 z-20 hover:-translate-y-1 hover:border-orange-300 transition-all duration-300">
            <span className="h-2 w-2 rounded-full bg-[#FF5A36] animate-pulse" />
            <span className="text-xs font-semibold text-stone-700">
              AI-First Architecture
            </span>
          </div>

          {/* Bottom Pill */}
          <div className="hidden sm:flex items-center gap-2 rounded-full border border-orange-200/90 bg-white/95 px-4 py-1.5 shadow-md shadow-orange-950/5 absolute -bottom-2 left-1/2 -translate-x-1/2 z-20 hover:translate-y-1 hover:border-orange-300 transition-all duration-300">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            <span className="text-xs font-semibold text-stone-700">
              End-to-End Delivery
            </span>
          </div>

          {/* Left Pill */}
          <div className="hidden lg:flex items-center gap-2 rounded-full border border-orange-200/90 bg-white/95 px-4 py-2 shadow-md shadow-orange-950/5 absolute left-[6%] xl:left-[12%] top-1/2 -translate-y-1/2 z-20 hover:-translate-x-1 hover:border-orange-300 transition-all duration-300">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-orange-100 text-[#EA580C]">
              <Rocket className="h-3.5 w-3.5" />
            </span>
            <span className="text-xs font-semibold text-stone-700">
              Rapid MVP Ship
            </span>
          </div>

          {/* Right Pill */}
          <div className="hidden lg:flex items-center gap-2 rounded-full border border-orange-200/90 bg-white/95 px-4 py-2 shadow-md shadow-orange-950/5 absolute right-[6%] xl:right-[12%] top-1/2 -translate-y-1/2 z-20 hover:translate-x-1 hover:border-orange-300 transition-all duration-300">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
              <ShieldCheck className="h-3.5 w-3.5" />
            </span>
            <span className="text-xs font-semibold text-stone-700">
              Enterprise Scale
            </span>
          </div>

          {/* 4 SATELLITE CAPABILITY CARDS (Corners of the Orbit) */}
          {/* Top-Left Card */}
          <div className="hidden md:block absolute top-[10%] left-[8%] lg:left-[15%] z-20">
            <SatelliteCard item={SATELLITE_CAPABILITIES[0]} />
          </div>

          {/* Top-Right Card */}
          <div className="hidden md:block absolute top-[10%] right-[8%] lg:right-[15%] z-20">
            <SatelliteCard item={SATELLITE_CAPABILITIES[1]} />
          </div>

          {/* Bottom-Left Card */}
          <div className="hidden md:block absolute bottom-[10%] left-[8%] lg:left-[15%] z-20">
            <SatelliteCard item={SATELLITE_CAPABILITIES[2]} />
          </div>

          {/* Bottom-Right Card */}
          <div className="hidden md:block absolute bottom-[10%] right-[8%] lg:right-[15%] z-20">
            <SatelliteCard item={SATELLITE_CAPABILITIES[3]} />
          </div>

          {/* CENTER CORE METRICS CLUSTER */}
          <div className="relative z-10 flex flex-col items-center justify-center rounded-full px-6 py-8 text-center">
            <div className="grid grid-cols-3 gap-6 sm:gap-10 md:gap-12 items-center">
              {/* Metric 1 */}
              <div className="group cursor-default">
                <div className="text-3xl sm:text-4xl md:text-[42px] font-extrabold tracking-tight text-stone-950 tabular-nums transition-transform duration-300 group-hover:-translate-y-1">
                  {counts.systems}
                  <span className="text-[#FF5A36]">+</span>
                </div>
                <div className="mt-1 text-xs sm:text-[13px] font-medium text-stone-500">
                  Systems shipped
                </div>
              </div>

              {/* Metric 2 */}
              <div className="group cursor-default border-x border-orange-200/70 px-4 sm:px-8">
                <div className="text-3xl sm:text-4xl md:text-[42px] font-extrabold tracking-tight text-stone-950 tabular-nums transition-transform duration-300 group-hover:-translate-y-1">
                  {counts.models}
                  <span className="text-[#EA580C]">+</span>
                </div>
                <div className="mt-1 text-xs sm:text-[13px] font-medium text-stone-500">
                  AI models deployed
                </div>
              </div>

              {/* Metric 3 */}
              <div className="group cursor-default">
                <div className="text-3xl sm:text-4xl md:text-[42px] font-extrabold tracking-tight text-stone-950 tabular-nums transition-transform duration-300 group-hover:-translate-y-1">
                  {counts.uptime}
                  <span className="text-[#F43F5E]">%</span>
                </div>
                <div className="mt-1 text-xs sm:text-[13px] font-medium text-stone-500">
                  Cloud reliability
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* MOBILE RESPONSIVE GRID FOR SATELLITE CARDS */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 md:hidden">
          {SATELLITE_CAPABILITIES.map((item) => (
            <SatelliteCard key={item.id} item={item} fullWidth />
          ))}
        </div>
      </div>
    </section>
  );
}

function SatelliteCard({ item, fullWidth = false }) {
  const Icon = item.icon;

  return (
    <div
      className={`group relative rounded-2xl border border-orange-200/80 bg-white/95 p-4 shadow-[0_10px_30px_rgba(234,88,12,0.06)] backdrop-blur-md hover:-translate-y-1.5 hover:scale-[1.03] hover:border-orange-300 hover:shadow-xl hover:shadow-orange-600/10 transition-all duration-300 cursor-pointer ${
        fullWidth ? "w-full" : "w-[225px]"
      }`}
    >
      <div className="flex items-center gap-3.5">
        {/* Icon Badge */}
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${item.iconBg} shadow-xs transition-transform duration-300 group-hover:scale-105`}
        >
          <Icon className="h-5 w-5" />
        </div>

        {/* Text Content */}
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-1">
            <span className="text-[11px] font-semibold text-stone-500 truncate">
              {item.title}
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 text-stone-300 group-hover:text-[#FF5A36] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
          </div>

          <div className="mt-0.5 flex items-center gap-1.5">
            <span className="text-[15px] font-extrabold tracking-tight text-stone-950">
              {item.metric}
            </span>
            <span className={`h-1.5 w-1.5 rounded-full ${item.badgeDot}`} />
          </div>

          <p className="text-[10.5px] text-stone-400 truncate mt-0.5">
            {item.subtext}
          </p>
        </div>
      </div>
    </div>
  );
}