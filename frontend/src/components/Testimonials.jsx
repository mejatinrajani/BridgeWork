import React, { useState, useRef } from "react";
import { ChevronLeft, ChevronRight, Star, Sparkles } from "lucide-react";

const TESTIMONIALS = [
  {
    id: 1,
    name: "Kabir Malhotra",
    role: "SaaS Founder • Series A",
    tenure: "Partner since 2025",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=160&h=160&fit=crop&crop=face",
    quote:
      "Bridgework rebuilt our entire web platform on React and edge APIs. Page loads dropped under 0.4s and qualified product demos jumped 2.4x in the first month.",
    rating: "5.0",
    focus: "Full-Stack SaaS & Speed",
  },
  {
    id: 2,
    name: "Meera Krishnan",
    role: "Head of Operations • D2C Brand",
    tenure: "14-month partnership",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=160&h=160&fit=crop&crop=face",
    quote:
      "Their engineering team deployed a 24/7 WhatsApp AI agent wired straight into our CRM and billing. Support feels deeply personal while running completely on autopilot.",
    rating: "5.0",
    focus: "WhatsApp AI & Automation",
  },
  {
    id: 3,
    name: "Siddharth Rao",
    role: "FinTech Product Lead",
    tenure: "18-month partnership",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=160&h=160&fit=crop&crop=face",
    quote:
      "Clean architecture, bulletproof row-level security, and zero downtime through our highest traffic launches. Easily the sharpest technical studio we have partnered with.",
    rating: "5.0",
    focus: "Cloud Security & APIs",
  },
  {
    id: 4,
    name: "Ananya Deshpande",
    role: "Founder • Digital Commerce",
    tenure: "Client since 2024",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=160&h=160&fit=crop&crop=face",
    quote:
      "Where engineering meets visual craft. Shipping our iOS and Android apps with Bridgework felt intentional and collaborative—lifting both onboarding conversion and retention.",
    rating: "4.9",
    focus: "iOS & Android Mobile Apps",
  },
  {
    id: 5,
    name: "Devansh Kulkarni",
    role: "CTO • Logistics Platform",
    tenure: "10-month partnership",
    avatar:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=160&h=160&fit=crop&crop=face",
    quote:
      "Our n8n and custom Python pipelines eliminated over 30 hours of manual dispatch work every single week. Everything shipped on schedule with transparent weekly staging links.",
    rating: "5.0",
    focus: "n8n & Workflow Pipelines",
  },
  {
    id: 6,
    name: "Rhea Sengupta",
    role: "Design Director • HealthTech",
    tenure: "Client since 2025",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=160&h=160&fit=crop&crop=face",
    quote:
      "Our brand system and interactive onboarding funnel finally look world-class. Clients constantly mention how fluid and responsive the entire product feels on mobile.",
    rating: "4.9",
    focus: "Design System & UI/UX",
  },
  {
    id: 7,
    name: "Arjun Oberoi",
    role: "VP of Growth • B2B AI",
    tenure: "Client since 2025",
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=160&h=160&fit=crop&crop=face",
    quote:
      "Bridgework turned our internal docs into a custom RAG copilot in three weeks flat. Our sales and onboarding teams now get verified answers in seconds instead of hours.",
    rating: "5.0",
    focus: "Custom LLM & RAG Agents",
  },
];

// Computes symmetric circular offset in [-3, -2, -1, 0, 1, 2, 3] for seamless infinite looping
function getCircularOffset(index, activeIndex, total) {
  let diff = (index - activeIndex + total) % total;
  if (diff > Math.floor(total / 2)) {
    diff -= total;
  }
  return diff;
}

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef(null);
  const total = TESTIMONIALS.length;

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (delta < -45) handleNext();
    if (delta > 45) handlePrev();
    touchStartX.current = null;
  };

  const progressWidth = ((activeIndex + 1) / total) * 100;

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-gradient-to-b from-[#FFF4EE] via-[#FFFCFA] to-[#FFF9F6] py-24 lg:py-32 border-t border-orange-100/80 text-stone-900 select-none"
    >
      {/* Subtle Ambient Warm Glow */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[720px] rounded-full bg-gradient-to-r from-orange-200/30 via-amber-100/25 to-rose-200/25 blur-3xl" />

      {/* Centered Section Header */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-orange-200/90 bg-white/95 px-4 py-1.5 shadow-xs">
          <Sparkles className="h-3.5 w-3.5 text-[#FF5A36]" />
          <span className="text-[11px] font-bold tracking-[0.15em] text-[#EA580C] uppercase">
            CLIENT STORIES • 4.9/5.0 RATING
          </span>
        </div>

        <h2 className="mt-5 text-3xl sm:text-5xl lg:text-[50px] font-extrabold tracking-tight text-stone-950 leading-[1.12]">
          Trusted by Founders.{" "}
          <span
            className="font-normal italic bg-gradient-to-r from-[#FF5A36] via-[#EA580C] to-[#9A3412] bg-clip-text text-transparent pr-1"
            style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
          >
            Real results, zero fluff.
          </span>
        </h2>
      </div>

      {/* CURVED ARCED CAROUSEL STAGE */}
      <div
        className="relative z-10 mt-14 sm:mt-16 h-[340px] sm:h-[360px] w-full flex items-center justify-center overflow-hidden"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Left & Right Soft Edge Fade Veils */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-32 lg:w-44 bg-gradient-to-r from-[#FFF9F6] via-[#FFF9F6]/80 to-transparent z-30" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-32 lg:w-44 bg-gradient-to-l from-[#FFF9F6] via-[#FFF9F6]/80 to-transparent z-30" />

        {/* Arced Card Track */}
        <div className="relative w-full h-full flex items-center justify-center">
          {TESTIMONIALS.map((item, idx) => {
            const offset = getCircularOffset(idx, activeIndex, total);
            const absOffset = Math.abs(offset);

            // Geometric arc positioning matching the tilted 3-card + peeking edge showcase
            let transform = "";
            let opacity = 0;
            let zIndex = 0;
            let pointerEvents = "none";

            if (offset === 0) {
              transform = "translate3d(0%, -14px, 0) rotate(0deg) scale(1)";
              opacity = 1;
              zIndex = 30;
              pointerEvents = "auto";
            } else if (offset === -1) {
              transform =
                "translate3d(-105%, 16px, 0) rotate(-3.5deg) scale(0.95)";
              opacity = 0.92;
              zIndex = 20;
              pointerEvents = "auto";
            } else if (offset === 1) {
              transform =
                "translate3d(105%, 16px, 0) rotate(3.5deg) scale(0.95)";
              opacity = 0.92;
              zIndex = 20;
              pointerEvents = "auto";
            } else if (offset === -2) {
              transform =
                "translate3d(-206%, 64px, 0) rotate(-7deg) scale(0.88)";
              opacity = 0.45;
              zIndex = 10;
              pointerEvents = "auto";
            } else if (offset === 2) {
              transform = "translate3d(206%, 64px, 0) rotate(7deg) scale(0.88)";
              opacity = 0.45;
              zIndex = 10;
              pointerEvents = "auto";
            } else {
              // Staging offscreen on far left/right so wrap-around is invisible
              const sign = offset < 0 ? -1 : 1;
              transform = `translate3d(${sign * 305}%, 110px, 0) rotate(${
                sign * 10
              }deg) scale(0.82)`;
              opacity = 0;
              zIndex = 0;
              pointerEvents = "none";
            }

            const isCenter = offset === 0;

            return (
              <article
                key={item.id}
                onClick={() => {
                  if (offset !== 0) setActiveIndex(idx);
                }}
                style={{
                  transform,
                  opacity,
                  zIndex,
                  pointerEvents,
                }}
                className={`absolute w-[88vw] max-w-[400px] sm:w-[410px] rounded-3xl border bg-white p-6 sm:p-7 will-change-transform transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isCenter
                    ? "border-orange-200/90 shadow-[0_24px_60px_rgba(234,88,12,0.11)] cursor-default"
                    : "border-orange-100/90 shadow-[0_14px_35px_rgba(28,25,23,0.06)] hover:border-orange-300/80 cursor-pointer"
                } ${absOffset === 3 ? "invisible" : "visible"}`}
              >
                {/* Card Header: Avatar + Founder Info */}
                <div className="flex items-center gap-3.5">
                  <img
                    src={item.avatar}
                    alt={item.name}
                    loading="lazy"
                    className="h-12 w-12 rounded-2xl object-cover border border-orange-100 shadow-xs shrink-0"
                  />
                  <div className="min-w-0">
                    <h3 className="text-base sm:text-[17px] font-extrabold tracking-tight text-stone-950 truncate">
                      {item.name}
                    </h3>
                    <p className="text-xs font-medium text-stone-500 truncate">
                      {item.role}
                    </p>
                    <p className="text-[11px] text-stone-400 mt-0.5">
                      {item.tenure}
                    </p>
                  </div>
                </div>

                {/* Quote Body */}
                <p className="mt-5 text-[13.5px] sm:text-sm leading-relaxed text-stone-700 min-h-[96px]">
                  <span className="font-extrabold text-[#FF5A36] mr-1 tracking-tighter">
                    //
                  </span>
                  {item.quote}
                  <span className="font-extrabold text-[#FF5A36] ml-1 tracking-tighter">
                    //
                  </span>
                </p>

                {/* Card Footer: Star Rating & Focus Tag */}
                <div className="mt-5 pt-4 border-t border-orange-100/90 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5 shrink-0">
                    <div className="flex items-center gap-0.5 text-amber-400">
                      {[...Array(5)].map((_, sIdx) => (
                        <Star
                          key={sIdx}
                          className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                        />
                      ))}
                    </div>
                    <span className="text-xs font-extrabold text-stone-900 tabular-nums">
                      {item.rating}
                    </span>
                  </div>

                  <div className="text-right truncate">
                    <span className="text-[10px] font-bold tracking-[0.12em] uppercase text-stone-400 mr-1.5">
                      FOCUS:
                    </span>
                    <span className="text-[11px] font-bold text-[#EA580C]">
                      {item.focus}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* BOTTOM NAVIGATION CONTROLS & SLIDING PROGRESS TRACK */}
      <div className="relative z-20 mx-auto mt-6 max-w-[1160px] px-6 lg:px-10">
        <div className="flex items-center justify-between gap-6">
          {/* Previous Circular Button */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous testimonial"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-orange-200/90 bg-white text-stone-600 shadow-xs hover:border-[#FF5A36] hover:text-[#EA580C] hover:-translate-x-0.5 active:scale-95 transition-all duration-200 cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          {/* Center Minimalist Progress Line + Clickable Step Dots */}
          <div className="flex-1 max-w-md mx-auto flex flex-col items-center gap-2.5">
            <div className="relative h-[3px] w-full rounded-full bg-orange-200/70 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#FF5A36] via-[#F43F5E] to-[#C2410C] transition-all duration-500 ease-out"
                style={{ width: `${progressWidth}%` }}
              />
            </div>

            <div className="flex items-center gap-1.5">
              {TESTIMONIALS.map((story, idx) => (
                <button
                  key={story.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View testimonial from ${story.name}`}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === activeIndex
                      ? "w-5 bg-[#FF5A36]"
                      : "w-1.5 bg-orange-200 hover:bg-orange-300"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Next Prominent Coral Circular Button */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonial"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#FF5A36] via-[#F43F5E] to-[#C2410C] text-white shadow-lg shadow-orange-600/25 hover:brightness-105 hover:translate-x-0.5 hover:shadow-xl hover:shadow-orange-600/35 active:scale-95 transition-all duration-200 cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}