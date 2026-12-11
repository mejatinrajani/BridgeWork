import React, { useState } from "react";
import {
  ArrowRight,
  ArrowLeft,
  Check,
  Sparkles,
  Globe,
  Smartphone,
  BrainCircuit,
  Workflow,
  Layers,
  MessageSquare,
  PhoneCall,
  Mail,
  Video,
  CheckCircle2,
  RotateCcw,
} from "lucide-react";

const STEPS = [
  {
    id: "requirement",
    eyebrow: "STEP 01 OF 04 • SCOPE",
    question: "What are we building together?",
    helper: "Select one or more capabilities you need from Bridgework.",
    multiSelect: true,
    options: [
      {
        id: "web",
        label: "Web Platform / SaaS",
        sub: "React, Next.js & high-converting sites",
        icon: Globe,
      },
      {
        id: "mobile",
        label: "iOS & Android App",
        sub: "60 FPS cross-platform mobile apps",
        icon: Smartphone,
      },
      {
        id: "ai",
        label: "AI & Machine Learning",
        sub: "Custom LLM agents, RAG & vision",
        icon: BrainCircuit,
      },
      {
        id: "automation",
        label: "Workflow Automation",
        sub: "n8n, CRM & zero-manual-ops pipelines",
        icon: Workflow,
      },
      {
        id: "design",
        label: "Product Design & UI",
        sub: "Design systems & interactive prototypes",
        icon: Layers,
      },
    ],
  },
  {
    id: "timeline",
    eyebrow: "STEP 02 OF 04 • VELOCITY",
    question: "What is your target launch window?",
    helper: "Helps us allocate the right engineering pod for your sprint.",
    multiSelect: false,
    options: [
      {
        id: "asap",
        label: "Immediate Sprint (2–4 Weeks)",
        sub: "Rapid MVP or high-priority launch",
      },
      {
        id: "1-2m",
        label: "Standard Build (1–2 Months)",
        sub: "Full-stack product with custom integrations",
      },
      {
        id: "3m+",
        label: "Long-Term Partnership (3+ Months)",
        sub: "Ongoing product scaling & AI retainers",
      },
      {
        id: "exploring",
        label: "Just Exploring & Scoping",
        sub: "Looking for architecture advice & estimates",
      },
    ],
  },
  {
    id: "channel",
    eyebrow: "STEP 03 OF 04 • CONNECTION",
    question: "How would you prefer we reach out?",
    helper: "Pick the channel that fits your workflow best.",
    multiSelect: false,
    options: [
      {
        id: "whatsapp",
        label: "WhatsApp Chat",
        sub: "Fastest async updates & voice notes",
        icon: MessageSquare,
      },
      {
        id: "call",
        label: "Direct Phone Call",
        sub: "15-minute discovery conversation",
        icon: PhoneCall,
      },
      {
        id: "meet",
        label: "Google Meet / Video",
        sub: "Screen-share architecture walkthrough",
        icon: Video,
      },
      {
        id: "email",
        label: "Detailed Email Proposal",
        sub: "Written scope, timeline & milestones",
        icon: Mail,
      },
    ],
  },
  {
    id: "details",
    eyebrow: "STEP 04 OF 04 • FINALIZE",
    question: "Where should we send your blueprint?",
    helper: "Drop your name and contact handle—no spam, ever.",
    isInputStep: true,
  },
];

const STUDIO_FACTS = [
  { label: "CURRENT STATUS", value: "Available for Projects", isLive: true },
  { label: "RESPONSE TIME", value: "< 2 hours" },
  { label: "TIMEZONE", value: "IST • UTC +5:30" },
  { label: "PREFERRED", value: "WhatsApp / Call / Email" },
  { label: "ENGAGEMENT", value: "Fixed Sprint / Retainer" },
];

export default function ProjectConfigurator() {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedRequirements, setSelectedRequirements] = useState(["web"]);
  const [selectedTimeline, setSelectedTimeline] = useState("1-2m");
  const [selectedChannel, setSelectedChannel] = useState("whatsapp");
  const [contactInfo, setContactInfo] = useState({
    name: "",
    handle: "",
    note: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const totalSteps = STEPS.length;
  const activeStepData = STEPS[currentStep];

  // Calculate smooth progress percentage
  const progressPercent = submitted
    ? 100
    : Math.round(((currentStep + 1) / totalSteps) * 100);

  const toggleRequirement = (id) => {
    setSelectedRequirements((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((item) => item !== id)
          : prev
        : [...prev, id]
    );
  };

  const canProceed = () => {
    if (currentStep === 0) return selectedRequirements.length > 0;
    if (currentStep === 1) return Boolean(selectedTimeline);
    if (currentStep === 2) return Boolean(selectedChannel);
    if (currentStep === 3)
      return (
        contactInfo.name.trim().length > 0 &&
        contactInfo.handle.trim().length > 0
      );
    return true;
  };

  const handleNext = () => {
    if (!canProceed()) return;
    if (currentStep < totalSteps - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setCurrentStep(0);
    setContactInfo({ name: "", handle: "", note: "" });
  };

  const contactPlaceholder =
    selectedChannel === "email"
      ? "you@company.com"
      : "+91 98765 43210 (WhatsApp / Phone)";

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-gradient-to-b from-[#FFF9F6] via-[#FFFCFA] to-[#FFF3ED] py-24 lg:py-32 border-t border-orange-100/80 text-stone-900"
    >
      {/* Subtle Ambient Sunset Coral Glows */}
      <div className="pointer-events-none absolute -top-24 right-1/4 h-[420px] w-[420px] rounded-full bg-gradient-to-bl from-orange-200/35 via-amber-100/30 to-transparent blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-10 h-[380px] w-[380px] rounded-full bg-gradient-to-tr from-rose-200/25 via-orange-100/30 to-transparent blur-3xl" />

      <div className="relative z-10 mx-auto max-w-[1240px] px-6 lg:px-10">
        {/* Top Minimalist Divider Header ("START A PROJECT" style from reference) */}
        <div className="flex items-center gap-6 mb-14 lg:mb-20">
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-orange-200/80 to-orange-200/80" />
          <span className="text-[11px] font-bold tracking-[0.22em] text-stone-400 uppercase">
            CONFIGURE YOUR BUILD
          </span>
          <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-orange-200/80 to-orange-200/80" />
        </div>

        {/* Main 12-Column Architectural Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-start">
          {/* LEFT COLUMN (7 Cols): Option-Wise Interactive Form with Top Progress Bar */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-orange-200/80 bg-white/90 shadow-[0_20px_50px_rgba(234,88,12,0.06)] backdrop-blur-md overflow-hidden">
              {/* TOP COMPLETION BAR */}
              <div className="bg-orange-50/70 px-6 sm:px-8 pt-5 pb-4 border-b border-orange-100/80">
                <div className="flex items-center justify-between text-[11px] font-bold tracking-wider uppercase mb-2.5">
                  <span className="text-[#EA580C]">
                    {submitted
                      ? "BLUEPRINT READY"
                      : activeStepData.eyebrow}
                  </span>
                  <span className="text-stone-500 tabular-nums">
                    {progressPercent}% Completed
                  </span>
                </div>

                {/* Progress Track */}
                <div className="h-1.5 w-full rounded-full bg-orange-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#FF5A36] via-[#F43F5E] to-[#C2410C] transition-all duration-500 ease-out"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              {/* FORM BODY */}
              <div className="p-6 sm:p-8 lg:p-10">
                {!submitted ? (
                  <>
                    {/* Question Title & Helper */}
                    <div>
                      <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-stone-950">
                        {activeStepData.question}
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm text-stone-500">
                        {activeStepData.helper}
                      </p>
                    </div>

                    {/* Step 1, 2, 3: Minimalist Selectable Option Cards */}
                    {!activeStepData.isInputStep ? (
                      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {activeStepData.options.map((opt) => {
                          const Icon = opt.icon;
                          const isSelected =
                            currentStep === 0
                              ? selectedRequirements.includes(opt.id)
                              : currentStep === 1
                              ? selectedTimeline === opt.id
                              : selectedChannel === opt.id;

                          const handleSelect = () => {
                            if (currentStep === 0) {
                              toggleRequirement(opt.id);
                            } else if (currentStep === 1) {
                              setSelectedTimeline(opt.id);
                            } else if (currentStep === 2) {
                              setSelectedChannel(opt.id);
                            }
                          };

                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={handleSelect}
                              className={`group relative flex items-start justify-between gap-3 rounded-2xl border p-4 text-left transition-all duration-200 cursor-pointer ${
                                isSelected
                                  ? "border-[#FF5A36] bg-gradient-to-br from-orange-50/90 via-white to-amber-50/50 shadow-sm shadow-orange-500/10"
                                  : "border-stone-200/80 bg-white hover:border-orange-300 hover:bg-orange-50/30"
                              }`}
                            >
                              <div className="flex items-start gap-3 min-w-0">
                                {Icon && (
                                  <div
                                    className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
                                      isSelected
                                        ? "bg-gradient-to-br from-[#FF5A36] to-[#EA580C] text-white"
                                        : "bg-orange-50 text-stone-600 group-hover:text-[#EA580C]"
                                    }`}
                                  >
                                    <Icon className="h-4 w-4" />
                                  </div>
                                )}
                                <div className="min-w-0">
                                  <div
                                    className={`text-sm font-bold ${
                                      isSelected
                                        ? "text-stone-950"
                                        : "text-stone-800"
                                    }`}
                                  >
                                    {opt.label}
                                  </div>
                                  <div className="mt-0.5 text-[11.5px] text-stone-500 leading-snug">
                                    {opt.sub}
                                  </div>
                                </div>
                              </div>

                              {/* Selection Radio / Checkbox Indicator */}
                              <span
                                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-all ${
                                  isSelected
                                    ? "border-[#FF5A36] bg-[#FF5A36] text-white"
                                    : "border-stone-300 bg-white group-hover:border-orange-300"
                                }`}
                              >
                                {isSelected && <Check className="h-3 w-3" />}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    ) : (
                      /* Step 4: Architectural Underline Inputs (inspired by reference screenshot) */
                      <div className="mt-7 space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-[10.5px] font-bold tracking-[0.16em] uppercase text-stone-400 mb-2">
                              YOUR NAME *
                            </label>
                            <input
                              type="text"
                              value={contactInfo.name}
                              onChange={(e) =>
                                setContactInfo({
                                  ...contactInfo,
                                  name: e.target.value,
                                })
                              }
                              placeholder="Aarav Sharma"
                              className="w-full border-b border-stone-200 bg-transparent py-2.5 text-sm font-medium text-stone-900 placeholder:text-stone-300 focus:border-[#FF5A36] focus:outline-none transition-colors"
                            />
                          </div>

                          <div>
                            <label className="block text-[10.5px] font-bold tracking-[0.16em] uppercase text-stone-400 mb-2">
                              {selectedChannel === "email"
                                ? "EMAIL ADDRESS *"
                                : "PHONE / WHATSAPP NUMBER *"}
                            </label>
                            <input
                              type="text"
                              value={contactInfo.handle}
                              onChange={(e) =>
                                setContactInfo({
                                  ...contactInfo,
                                  handle: e.target.value,
                                })
                              }
                              placeholder={contactPlaceholder}
                              className="w-full border-b border-stone-200 bg-transparent py-2.5 text-sm font-medium text-stone-900 placeholder:text-stone-300 focus:border-[#FF5A36] focus:outline-none transition-colors"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[10.5px] font-bold tracking-[0.16em] uppercase text-stone-400 mb-2">
                            BRIEF PROJECT NOTE (OPTIONAL)
                          </label>
                          <input
                            type="text"
                            value={contactInfo.note}
                            onChange={(e) =>
                              setContactInfo({
                                ...contactInfo,
                                note: e.target.value,
                              })
                            }
                            placeholder="Tell us a line about your product, AI workflow, or goals..."
                            className="w-full border-b border-stone-200 bg-transparent py-2.5 text-sm font-medium text-stone-900 placeholder:text-stone-300 focus:border-[#FF5A36] focus:outline-none transition-colors"
                          />
                        </div>
                      </div>
                    )}

                    {/* Step Navigation Footer */}
                    <div className="mt-8 pt-6 border-t border-orange-100/80 flex items-center justify-between gap-4">
                      {currentStep > 0 ? (
                        <button
                          type="button"
                          onClick={() => setCurrentStep((prev) => prev - 1)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-4 py-2.5 text-xs font-semibold text-stone-600 hover:border-orange-300 hover:text-stone-950 transition cursor-pointer"
                        >
                          <ArrowLeft className="h-3.5 w-3.5" />
                          Back
                        </button>
                      ) : (
                        <span className="text-[10.5px] font-semibold tracking-[0.14em] uppercase text-stone-400">
                          TAKES 30 SECONDS
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={handleNext}
                        disabled={!canProceed()}
                        className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FF5A36] via-[#F43F5E] to-[#C2410C] px-6 py-3 text-xs font-semibold text-white shadow-md shadow-orange-600/20 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-orange-600/30 disabled:opacity-45 disabled:pointer-events-none transition-all duration-200 cursor-pointer"
                      >
                        {currentStep === totalSteps - 1
                          ? "Send Project Brief"
                          : "Continue"}
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </button>
                    </div>

                    <p className="mt-4 text-[10px] font-semibold tracking-[0.16em] uppercase text-stone-400">
                      YOUR INFORMATION IS SAFE AND WILL NEVER BE SHARED WITH
                      THIRD PARTIES.
                    </p>
                  </>
                ) : (
                  /* Confirmation State */
                  <div className="py-8 text-center space-y-4">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-100 to-amber-50 text-[#EA580C]">
                      <CheckCircle2 className="h-7 w-7" />
                    </div>
                    <h3 className="text-2xl font-extrabold text-stone-950">
                      Brief Received, {contactInfo.name}!
                    </h3>
                    <p className="mx-auto max-w-md text-sm text-stone-500 leading-relaxed">
                      Our Bridgework engineering lead will reach out via{" "}
                      <span className="font-semibold text-stone-800 capitalize">
                        {selectedChannel}
                      </span>{" "}
                      at{" "}
                      <span className="font-semibold text-[#EA580C]">
                        {contactInfo.handle}
                      </span>{" "}
                      within 2 hours.
                    </p>
                    <div className="pt-3">
                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-orange-50/60 px-5 py-2.5 text-xs font-semibold text-[#EA580C] hover:bg-orange-100/70 transition cursor-pointer"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Configure Another Project
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN (5 Cols): Architectural Studio Rows + Oversized "LET'S BUILD TOGETHER" Watermark */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full">
            {/* Clean Key-Value Metadata Rows (inspired directly by reference screenshot) */}
            <div className="divide-y divide-orange-200/70 border-b border-orange-200/70">
              {STUDIO_FACTS.map((fact) => (
                <div
                  key={fact.label}
                  className="flex items-center justify-between py-4 text-xs"
                >
                  <span className="font-bold tracking-[0.16em] uppercase text-stone-400">
                    {fact.label}
                  </span>
                  <span className="inline-flex items-center gap-2 font-bold text-stone-900">
                    {fact.isLive && (
                      <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                    )}
                    {fact.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Oversized Architectural Watermark Typography */}
            <div className="mt-12 lg:mt-16 select-none pointer-events-none">
              <div className="text-[52px] sm:text-[68px] xl:text-[74px] font-black uppercase leading-[0.92] tracking-tight bg-gradient-to-b from-orange-200/85 via-orange-200/55 to-orange-100/25 bg-clip-text text-transparent">
                LET&apos;S
                <br />
                BUILD
                <br />
                TOGETHER
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}