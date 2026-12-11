import React, { useState } from "react";
import { Plus, MessageSquare, ArrowUpRight, ShieldCheck } from "lucide-react";

const FAQ_ITEMS = [
  {
    category: "OWNERSHIP",
    question:
      "Do we own 100% of the source code, AI workflows, and intellectual property?",
    answer:
      "Yes—completely. Upon final milestone sign-off, Bridgework transfers full ownership of every Git repository, Figma design system, custom AI prompt/pipeline, and cloud infrastructure configuration directly to your organization.",
  },
  {
    category: "TIMELINE",
    question: "How fast can Bridgework take a product from concept to launch?",
    answer:
      "Focused landing systems and AI automation pipelines typically ship in 1–2 weeks. Full-stack web platforms, SaaS MVPs, and cross-platform mobile apps launch within 3–6 weeks, with working staging links delivered every single week.",
  },
  {
    category: "AI & AUTOMATION",
    question:
      "Can you integrate custom AI agents and n8n pipelines into our existing stack?",
    answer:
      "Absolutely. We build bespoke LLM copilots, WhatsApp/CRM lead bots, RAG document engines, and webhook workflows that connect seamlessly with HubSpot, Zoho, Supabase, Stripe, Shopify, Slack, and internal databases without disrupting your current ops.",
  },
  {
    category: "PRICING",
    question: "How are pricing and payment milestones structured?",
    answer:
      "We offer both fixed-scope sprint packages (ideal for MVPs and defined builds) and dedicated monthly engineering pods (ideal for continuous scaling). Payments are tied directly to transparent milestones—architecture sign-off, staging preview, and production handover.",
  },
  {
    category: "SECURITY",
    question: "Will you sign an NDA before we discuss our architecture?",
    answer:
      "Yes. We routinely sign mutual NDAs before discovery calls and follow enterprise-grade security practices including 256-bit SSL, row-level database security (RLS), and isolated staging environments.",
  },
  {
    category: "POST-LAUNCH",
    question: "What happens after launch—do you handle scaling and updates?",
    answer:
      "Every build includes a complimentary post-launch stabilization window covering bug fixes, analytics verification, and team walkthroughs. If you want ongoing feature velocity, you can transition smoothly into a flexible monthly retainer.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleItem = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-gradient-to-b from-[#FFF4EE] via-[#FFFCFA] to-[#FFF9F6] py-24 lg:py-32 border-t border-orange-100/80 text-stone-900"
    >
      {/* Subtle Ambient Warm Glow */}
      <div className="pointer-events-none absolute top-1/3 right-0 h-[360px] w-[360px] rounded-full bg-gradient-to-bl from-orange-200/30 via-amber-100/20 to-transparent blur-3xl" />

      <div className="relative z-10 mx-auto max-w-[1240px] px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* LEFT COLUMN (5 Cols): Sticky Heading & Quick Direct Ask Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-200/90 bg-white/90 px-4 py-1.5 shadow-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF5A36]" />
              <span className="text-[11px] font-bold tracking-[0.14em] text-[#EA580C] uppercase">
                FREQUENTLY ASKED
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-stone-950 leading-[1.1]">
              Clear answers,{" "}
              <span
                className="block font-normal italic bg-gradient-to-r from-[#FF5A36] via-[#EA580C] to-[#9A3412] bg-clip-text text-transparent pr-1"
                style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
              >
                zero fine print.
              </span>
            </h2>

            <p className="text-sm leading-relaxed text-stone-500 max-w-md">
              Everything founders and product teams usually ask about timelines,
              IP ownership, and AI integration before kicking off a sprint.
            </p>

            {/* Minimalist Direct Question Card */}
            <div className="rounded-3xl border border-orange-200/80 bg-white/90 p-6 shadow-[0_14px_35px_rgba(234,88,12,0.05)] backdrop-blur-sm space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-orange-100 to-amber-50 text-[#EA580C]">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-stone-950">
                    Have a specific technical question?
                  </div>
                  <div className="text-xs text-stone-500">
                    Talk straight to an engineer—under 2 hrs reply.
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#whatsapp"
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FF5A36] via-[#F43F5E] to-[#C2410C] px-5 py-2.5 text-xs font-semibold text-white shadow-sm shadow-orange-600/20 hover:-translate-y-0.5 hover:shadow-md transition-all"
                >
                  <MessageSquare className="h-3.5 w-3.5 fill-white/15" />
                  Ask on WhatsApp
                </a>
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-1 text-xs font-semibold text-stone-700 hover:text-[#EA580C] transition-colors px-2 py-2"
                >
                  Configure a Brief
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN (7 Cols): Minimalist Hairline Accordion */}
          <div className="lg:col-span-7 divide-y divide-orange-200/75 border-y border-orange-200/75">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;

              return (
                <div key={idx} className="py-5 sm:py-6">
                  <button
                    type="button"
                    onClick={() => toggleItem(idx)}
                    aria-expanded={isOpen}
                    className="group flex w-full items-start justify-between gap-5 text-left cursor-pointer"
                  >
                    <div className="space-y-1.5 pr-2">
                      <span
                        className={`block text-[10px] font-bold tracking-[0.16em] uppercase transition-colors ${
                          isOpen ? "text-[#EA580C]" : "text-stone-400"
                        }`}
                      >
                        0{idx + 1} • {item.category}
                      </span>
                      <h3
                        className={`text-base sm:text-lg font-bold tracking-tight transition-colors ${
                          isOpen
                            ? "text-stone-950"
                            : "text-stone-800 group-hover:text-[#EA580C]"
                        }`}
                      >
                        {item.question}
                      </h3>
                    </div>

                    {/* Rotating Plus -> Close Icon */}
                    <span
                      className={`mt-2 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isOpen
                          ? "border-[#FF5A36] bg-gradient-to-br from-[#FF5A36] to-[#EA580C] text-white rotate-45 shadow-sm shadow-orange-600/20"
                          : "border-orange-200 bg-white text-stone-500 group-hover:border-orange-300 group-hover:text-[#EA580C]"
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>

                  {/* Smooth CSS Grid-Row Height Transition */}
                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100 mt-3.5"
                        : "grid-rows-[0fr] opacity-0 mt-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="text-sm leading-relaxed text-stone-600 pr-10">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}