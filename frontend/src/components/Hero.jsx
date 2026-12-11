import React, { useState } from "react";
import {
  MessageSquare,
  ArrowUpRight,
  User,
  Menu,
  X,
  Gauge,
  Smartphone,
  Sparkles,
  Lock,
  Layers,
  Zap,
  Globe,
  Bot,
  Cpu,
  Workflow,
  Code2,
  Database,
} from "lucide-react";

const NAV_LINKS = [
  "Websites",
  "Mobile Apps",
  "Services",
  "AI Automation",
  "Store",
  "About",
  "Contact",
];

export default function Hero() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="relative">
      {/* Sticky Bridgework Navbar wrapped inside Hero */}
      <header className="sticky top-0 z-40 border-b border-orange-100/80 bg-[#FFFCFA]/85 backdrop-blur-lg">
        <div className="mx-auto flex h-[76px] max-w-[1320px] items-center justify-between px-6 lg:px-10">
          {/* Bridgework Brand Logo */}
          <a href="#" className="group flex items-center gap-2.5">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-[#FF5A36] via-[#EA580C] to-[#9A3412] text-white shadow-xs shadow-orange-600/20 transition-transform duration-200 group-hover:scale-105">
              <span className="h-2.5 w-2.5 rounded-xs border-2 border-white" />
            </span>
            <span className="text-lg font-extrabold tracking-tight text-stone-950">
              BRIDGEWORK
            </span>
          </a>

          {/* Center Navigation Links */}
          <nav className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                className="relative py-1 text-[13.5px] font-medium text-stone-600 hover:text-[#EA580C] transition-colors after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:rounded-full after:bg-gradient-to-r after:from-[#FF5A36] after:to-[#C2410C] hover:after:w-full after:transition-all after:duration-300"
              >
                {item}
              </a>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <button
              aria-label="Bridgework Account"
              className="flex h-9 w-9 items-center justify-center rounded-full text-stone-600 hover:bg-orange-50 hover:text-[#EA580C] transition-colors cursor-pointer"
            >
              <User className="h-4 w-4" />
            </button>

            <a
              href="#book-call"
              className="hidden sm:inline-flex group items-center gap-1.5 rounded-full bg-gradient-to-r from-[#1C1917] to-[#292524] px-5 py-2.5 text-xs font-semibold text-white shadow-xs hover:from-[#FF5A36] hover:to-[#C2410C] hover:shadow-md hover:shadow-orange-600/20 transition-all duration-300"
            >
              Book A Free Call
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              className="md:hidden flex h-9 w-9 items-center justify-center rounded-full text-stone-700 hover:bg-orange-50 transition cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-orange-100 bg-[#FFFCFA]/95 backdrop-blur-lg px-6 py-4 space-y-3">
            <div className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-stone-700 hover:bg-orange-50 hover:text-[#EA580C] transition"
                >
                  {item}
                </a>
              ))}
            </div>
            <a
              href="#book-call"
              onClick={() => setMobileMenuOpen(false)}
              className="flex w-full items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#FF5A36] to-[#C2410C] px-5 py-2.5 text-xs font-semibold text-white shadow-sm"
            >
              Book A Free Call
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        )}
      </header>

      {/* Main Hero Section — Full-Viewport Floating Card Matrix */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FFF9F6] via-[#FFFCFA] to-[#FFF3ED] min-h-[calc(100vh-76px)] flex items-center py-16">
        {/* Architectural Grid with Radial Fade Mask */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(244, 63, 94, 0.055) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(244, 63, 94, 0.055) 1px, transparent 1px)
            `,
            backgroundSize: "52px 52px",
            maskImage:
              "radial-gradient(ellipse 90% 85% at 50% 50%, #000 60%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 90% 85% at 50% 50%, #000 60%, transparent 100%)",
          }}
        />

        {/* Sunlit Peach & Coral Ambient Gradient Orbs */}
        <div className="pointer-events-none absolute -top-28 left-1/4 h-[460px] w-[460px] rounded-full bg-gradient-to-tr from-orange-300/30 via-amber-200/30 to-rose-200/25 blur-3xl" />
        <div className="pointer-events-none absolute top-1/4 right-[-40px] h-[520px] w-[520px] rounded-full bg-gradient-to-bl from-[#FF5A36]/20 via-orange-300/25 to-amber-100/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-12 h-[380px] w-[380px] rounded-full bg-gradient-to-tr from-amber-200/35 via-orange-100/25 to-rose-100/20 blur-3xl" />

        {/* FULL-SCREEN WIDE TILTED CARD MATRIX (Background & Interactive Layer) */}
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
          <div className="grid grid-cols-6 gap-5 -rotate-[14deg] scale-110 min-w-[1560px] px-8">
            {/* COLUMN 1 (Far Left Ambient Stack) */}
            <div className="space-y-5 translate-y-16 animate-float-slow">
              <div className="w-52 rounded-2xl border border-orange-200/60 bg-white/80 p-4 shadow-sm opacity-35 hover:opacity-100 hover:-translate-y-2 hover:scale-[1.03] hover:shadow-xl hover:border-orange-300 transition-all duration-300 cursor-pointer">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[9px] font-bold tracking-wider uppercase text-stone-400">
                    ARCHITECTURE
                  </span>
                  <Code2 className="h-3.5 w-3.5 text-[#FF5A36]" />
                </div>
                <div className="text-xl font-extrabold text-stone-800">
                  Next.js
                </div>
                <div className="text-[11px] font-medium text-stone-500">
                  Full-Stack Web Apps
                </div>
              </div>

              <div className="w-52 rounded-2xl border border-orange-200/60 bg-gradient-to-br from-orange-50/80 to-white p-4 shadow-sm opacity-35 hover:opacity-100 hover:-translate-y-2 hover:scale-[1.03] hover:shadow-xl hover:border-orange-300 transition-all duration-300 cursor-pointer">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[9px] font-bold tracking-wider uppercase text-[#EA580C]">
                    AI PIPELINES
                  </span>
                  <Cpu className="h-3.5 w-3.5 text-[#EA580C]" />
                </div>
                <div className="text-xl font-extrabold text-stone-900">
                  LLM Agents
                </div>
                <div className="text-[11px] font-medium text-stone-500">
                  Custom RAG &amp; Voice
                </div>
              </div>

              <div className="w-52 rounded-2xl border border-stone-200/70 bg-white/85 p-4 shadow-sm opacity-35 hover:opacity-100 hover:-translate-y-2 hover:scale-[1.03] hover:shadow-xl hover:border-orange-200 transition-all duration-300 cursor-pointer">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[9px] font-bold tracking-wider uppercase text-stone-400">
                    DATABASE
                  </span>
                  <Database className="h-3.5 w-3.5 text-amber-500" />
                </div>
                <div className="text-xl font-extrabold text-stone-800">
                  Realtime
                </div>
                <div className="text-[11px] font-medium text-stone-500">
                  Cloud Sync &amp; Edge
                </div>
              </div>
            </div>

            {/* COLUMN 2 (Left-Center Subtle Stack behind Copy) */}
            <div className="space-y-5 -translate-y-6 animate-float-reverse">
              <div className="w-52 rounded-2xl border border-orange-200/60 bg-white/75 p-4 shadow-sm opacity-30 hover:opacity-100 hover:-translate-y-2 hover:scale-[1.03] hover:shadow-xl hover:border-orange-300 transition-all duration-300 cursor-pointer">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[9px] font-bold tracking-wider uppercase text-stone-400">
                    PERFORMANCE
                  </span>
                  <Gauge className="h-3.5 w-3.5 text-[#FF5A36]" />
                </div>
                <div className="text-xl font-extrabold text-stone-800">100</div>
                <div className="text-[11px] font-medium text-stone-500">
                  Core Web Vitals
                </div>
              </div>

              <div className="w-52 rounded-2xl border border-orange-200/70 bg-gradient-to-br from-orange-50/75 to-white p-4 shadow-sm opacity-30 hover:opacity-100 hover:-translate-y-2 hover:scale-[1.03] hover:shadow-xl hover:border-orange-300 transition-all duration-300 cursor-pointer">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[9px] font-bold tracking-wider uppercase text-[#EA580C]">
                    AI AGENT
                  </span>
                  <Bot className="h-3.5 w-3.5 text-[#EA580C]" />
                </div>
                <div className="text-xl font-extrabold text-[#EA580C]">24/7</div>
                <div className="text-[11px] font-medium text-stone-700">
                  WhatsApp &amp; CRM Bot
                </div>
              </div>

              <div className="w-52 rounded-2xl border border-stone-200/70 bg-white/80 p-4 shadow-sm opacity-35 hover:opacity-100 hover:-translate-y-2 hover:scale-[1.03] hover:shadow-xl hover:border-orange-200 transition-all duration-300 cursor-pointer">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[9px] font-bold tracking-wider uppercase text-stone-400">
                    AUTOMATION
                  </span>
                  <Workflow className="h-3.5 w-3.5 text-amber-500" />
                </div>
                <div className="text-xl font-extrabold text-stone-800">
                  80% Saved
                </div>
                <div className="text-[11px] font-medium text-stone-500">
                  n8n &amp; Make Workflows
                </div>
              </div>
            </div>

            {/* COLUMN 3 (Center Transition Stack) */}
            <div className="space-y-5 translate-y-10 animate-float-slow">
              <div className="w-52 rounded-2xl border border-orange-200/70 bg-white/85 p-4 shadow-md opacity-45 hover:opacity-100 hover:-translate-y-2 hover:scale-[1.03] hover:shadow-xl hover:border-orange-300 transition-all duration-300 cursor-pointer">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[9px] font-bold tracking-wider uppercase text-stone-400">
                    API ENGINE
                  </span>
                  <Zap className="h-3.5 w-3.5 text-[#FF5A36]" />
                </div>
                <div className="text-xl font-extrabold text-stone-800">
                  &lt; 50ms
                </div>
                <div className="text-[11px] font-medium text-stone-500">
                  Microservices &amp; Webhooks
                </div>
              </div>

              <div className="w-52 rounded-2xl border border-orange-200/80 bg-gradient-to-br from-orange-50/90 via-amber-50/70 to-white p-4 shadow-md opacity-55 hover:opacity-100 hover:-translate-y-2 hover:scale-[1.03] hover:shadow-xl hover:border-orange-300 transition-all duration-300 cursor-pointer">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[9px] font-bold tracking-wider uppercase text-[#EA580C]">
                    AI COPILOT
                  </span>
                  <Bot className="h-3.5 w-3.5 text-[#EA580C]" />
                </div>
                <div className="text-xl font-extrabold text-[#EA580C]">24/7</div>
                <div className="text-[11px] font-medium text-stone-700">
                  Autonomous Ops
                </div>
                <div className="text-[9px] text-stone-400 mt-0.5">
                  Auto Lead Qualification
                </div>
              </div>

              <div className="w-52 rounded-2xl border border-stone-200/80 bg-gradient-to-br from-white to-orange-50/50 p-4 shadow-md opacity-60 hover:opacity-100 hover:-translate-y-2 hover:scale-[1.03] hover:shadow-xl hover:border-orange-200 transition-all duration-300 cursor-pointer">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[9px] font-bold tracking-wider uppercase text-stone-400">
                    WORKFLOW
                  </span>
                  <Zap className="h-3.5 w-3.5 text-amber-500" />
                </div>
                <div className="text-xl font-extrabold text-stone-800">
                  10x Faster
                </div>
                <div className="text-[11px] font-medium text-stone-500">
                  Zero Manual Ops
                </div>
              </div>
            </div>

            {/* COLUMN 4 (Prominent Right-Center Stack) */}
            <div className="space-y-5 -translate-y-4 animate-float-reverse">
              {/* SaaS Build Warm Charcoal Card */}
              <div className="group w-52 rounded-2xl bg-gradient-to-br from-[#292524] via-[#1C1917] to-[#12100E] p-4 text-white shadow-xl border border-white/10 hover:-translate-y-2 hover:scale-[1.03] hover:shadow-2xl hover:shadow-orange-950/25 transition-all duration-300 cursor-pointer">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-[9px] font-bold tracking-wider uppercase text-stone-400">
                    SAAS BUILD
                  </span>
                  <span className="h-5 w-5 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-orange-500/20 transition-colors">
                    <Zap className="h-3 w-3 text-[#FF5A36]" />
                  </span>
                </div>
                <div className="text-2xl font-extrabold">0.4s</div>
                <div className="text-xs font-semibold text-stone-200 mt-0.5">
                  Full-Stack App
                </div>
                <div className="text-[10px] text-stone-400">Edge Response</div>
                <div className="flex items-center gap-1.5 mt-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF5A36]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                  <span className="h-1.5 w-1.5 rounded-full bg-stone-500" />
                </div>
              </div>

              {/* AI Automation Card */}
              <div className="group w-52 rounded-2xl border border-orange-200/80 bg-gradient-to-br from-white via-white to-orange-50/70 p-4 shadow-lg hover:-translate-y-2 hover:scale-[1.03] hover:border-orange-300 hover:shadow-2xl hover:shadow-orange-500/10 transition-all duration-300 cursor-pointer">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[9px] font-bold tracking-wider uppercase text-[#EA580C]">
                    AI SYSTEMS
                  </span>
                  <Cpu className="h-3.5 w-3.5 text-[#FF5A36] transition-transform group-hover:scale-110" />
                </div>
                <div className="text-2xl font-extrabold text-stone-900">
                  Custom AI
                </div>
                <div className="text-xs font-semibold text-stone-700 mt-0.5">
                  Agents &amp; Copilots
                </div>
                <div className="text-[10px] text-stone-400">
                  OpenAI • Anthropic • n8n
                </div>
                <div className="mt-3 h-1.5 w-full rounded-full bg-orange-100 overflow-hidden">
                  <div className="h-full w-3/4 group-hover:w-full transition-all duration-500 rounded-full bg-gradient-to-r from-[#FF5A36] to-[#EA580C]" />
                </div>
              </div>

              {/* Reliability Sunset Coral Gradient Card */}
              <div className="group w-52 rounded-2xl bg-gradient-to-br from-[#FF5A36] via-[#EA580C] to-[#9A3412] p-4 text-white shadow-xl shadow-orange-700/20 hover:-translate-y-2 hover:scale-[1.03] hover:shadow-2xl hover:shadow-orange-700/35 transition-all duration-300 cursor-pointer">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[9px] font-bold tracking-wider uppercase text-orange-100">
                    RELIABILITY
                  </span>
                  <Sparkles className="h-3.5 w-3.5 text-orange-100 group-hover:rotate-12 transition-transform" />
                </div>
                <div className="text-2xl font-extrabold">99.9%</div>
                <div className="text-xs font-semibold text-white mt-0.5">
                  Cloud Uptime
                </div>
                <div className="text-[10px] text-orange-100">
                  Active SLA Monitor
                </div>
                <div className="flex items-center gap-1.5 mt-3 text-[10px] font-medium text-orange-50">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-300 animate-ping" />
                  <span className="h-1.5 w-1.5 -ml-3 rounded-full bg-emerald-300" />
                  Live &amp; Synced
                </div>
              </div>

              {/* Security Card */}
              <div className="group w-52 rounded-2xl border border-orange-200/70 bg-gradient-to-br from-white to-amber-50/50 p-4 shadow-md hover:-translate-y-2 hover:scale-[1.03] hover:border-orange-300 hover:shadow-xl transition-all duration-300 cursor-pointer">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[9px] font-bold tracking-wider uppercase text-stone-400">
                    SECURITY
                  </span>
                  <Lock className="h-3.5 w-3.5 text-[#EA580C]" />
                </div>
                <div className="text-xl font-extrabold text-stone-900">
                  256-Bit
                </div>
                <div className="text-xs font-semibold text-stone-700">
                  Enterprise RLS
                </div>
                <div className="text-[10px] text-stone-400">
                  SSL &amp; Auth Policies
                </div>
              </div>
            </div>

            {/* COLUMN 5 (Prominent Right Stack) */}
            <div className="space-y-5 -translate-y-12 animate-float-slow">
              {/* +180% Conversion Lift Coral-Vermilion Card */}
              <div className="group w-52 rounded-2xl bg-gradient-to-br from-[#FF6B4A] via-[#F43F5E] to-[#B91C1C] p-4 text-white shadow-xl shadow-orange-600/20 hover:-translate-y-2 hover:scale-[1.03] hover:shadow-2xl transition-all duration-300 cursor-pointer">
                <div className="text-2xl font-extrabold">+180%</div>
                <div className="text-xs font-semibold text-white mt-0.5">
                  Conversion Lift
                </div>
                <div className="text-[10px] text-orange-100">Client Revenue</div>
                <div className="flex items-end gap-1 mt-3 h-4">
                  <span className="w-1 h-1.5 group-hover:h-2.5 transition-all duration-300 bg-white/50 rounded-xs" />
                  <span className="w-1 h-2 group-hover:h-3 transition-all duration-300 bg-white/65 rounded-xs" />
                  <span className="w-1 h-2.5 group-hover:h-3.5 transition-all duration-300 bg-white/80 rounded-xs" />
                  <span className="w-1 h-3.5 group-hover:h-4 transition-all duration-300 bg-white/90 rounded-xs" />
                  <span className="w-1 h-4 bg-white rounded-xs" />
                </div>
              </div>

              {/* Mobile App 60 FPS Warm Charcoal Card */}
              <div className="group w-52 rounded-2xl bg-gradient-to-br from-[#292524] via-[#1C1917] to-[#0C0A09] p-4 text-white shadow-xl border border-white/10 hover:-translate-y-2 hover:scale-[1.03] hover:shadow-2xl transition-all duration-300 cursor-pointer">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[9px] font-bold tracking-wider uppercase text-stone-400">
                    MOBILE APP
                  </span>
                  <Smartphone className="h-3.5 w-3.5 text-stone-300 group-hover:text-[#FF5A36] transition-colors" />
                </div>
                <div className="text-2xl font-extrabold">60 FPS</div>
                <div className="text-xs font-semibold text-stone-200 mt-0.5">
                  iOS &amp; Android
                </div>
                <div className="text-[10px] text-stone-400">
                  React Native &amp; Flutter
                </div>
                <div className="flex items-center gap-1.5 mt-3 text-[10px] font-medium text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Live &amp; Synced
                </div>
              </div>

              {/* SEO Rank #1 Spot */}
              <div className="group w-52 rounded-2xl border border-orange-200/80 bg-gradient-to-br from-white via-white to-orange-50/70 p-4 shadow-lg hover:-translate-y-2 hover:scale-[1.03] hover:border-orange-300 hover:shadow-2xl transition-all duration-300 cursor-pointer">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[9px] font-bold tracking-wider uppercase text-[#EA580C]">
                    SEO RANK
                  </span>
                  <Globe className="h-3.5 w-3.5 text-[#FF5A36] group-hover:rotate-12 transition-transform" />
                </div>
                <div className="text-2xl font-extrabold text-stone-900">
                  #1 Spot
                </div>
                <div className="text-xs font-semibold text-stone-700 mt-0.5">
                  Organic Traffic
                </div>
                <div className="text-[10px] text-stone-400">
                  Schema &amp; SSR Ready
                </div>
                <div className="flex items-end gap-1 mt-3 h-3.5">
                  <span className="w-1 h-1.5 bg-orange-200 rounded-xs" />
                  <span className="w-1 h-2 bg-orange-300 rounded-xs" />
                  <span className="w-1 h-2.5 bg-orange-400 rounded-xs" />
                  <span className="w-1 h-3 bg-[#FF5A36] rounded-xs" />
                  <span className="w-1 h-3.5 bg-[#C2410C] rounded-xs" />
                </div>
              </div>

              {/* Design Kit Figma */}
              <div className="group w-52 rounded-2xl border border-orange-200/70 bg-gradient-to-br from-white to-orange-50/50 p-4 shadow-md hover:-translate-y-2 hover:scale-[1.03] hover:border-orange-300 hover:shadow-xl transition-all duration-300 cursor-pointer">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[9px] font-bold tracking-wider uppercase text-stone-400">
                    DESIGN KIT
                  </span>
                  <Layers className="h-3.5 w-3.5 text-[#EA580C]" />
                </div>
                <div className="text-xl font-extrabold text-stone-900">
                  Figma
                </div>
                <div className="text-xs font-semibold text-stone-700">
                  Brand System
                </div>
                <div className="text-[10px] text-stone-400">
                  Custom UI Tokens
                </div>
                <div className="flex items-center gap-1.5 mt-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF5A36]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-stone-800" />
                  <span className="h-1.5 w-1.5 rounded-full bg-orange-200" />
                </div>
              </div>
            </div>

            {/* COLUMN 6 (Far Right Bleed Stack) */}
            <div className="space-y-5 translate-y-6 animate-float-reverse">
              <div className="group w-52 rounded-2xl border border-orange-200/80 bg-gradient-to-br from-white to-orange-50/60 p-4 shadow-lg opacity-80 hover:opacity-100 hover:-translate-y-2 hover:scale-[1.03] hover:shadow-xl transition-all duration-300 cursor-pointer">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[9px] font-bold tracking-wider uppercase text-[#EA580C]">
                    WEB PLATFORMS
                  </span>
                  <Globe className="h-3.5 w-3.5 text-[#FF5A36]" />
                </div>
                <div className="text-xl font-extrabold text-stone-900">
                  React &amp; Vite
                </div>
                <div className="text-[11px] font-medium text-stone-500">
                  Sub-Second Loads
                </div>
              </div>

              <div className="group w-52 rounded-2xl bg-gradient-to-br from-[#292524] to-[#1C1917] p-4 text-white shadow-xl opacity-85 hover:opacity-100 hover:-translate-y-2 hover:scale-[1.03] hover:shadow-2xl transition-all duration-300 cursor-pointer">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[9px] font-bold tracking-wider uppercase text-stone-400">
                    VOICE &amp; CHAT
                  </span>
                  <Bot className="h-3.5 w-3.5 text-[#FF5A36]" />
                </div>
                <div className="text-xl font-extrabold">AI Support</div>
                <div className="text-[11px] text-stone-300">
                  Instant Resolution
                </div>
              </div>

              <div className="group w-52 rounded-2xl border border-orange-200/70 bg-white/90 p-4 shadow-md opacity-80 hover:opacity-100 hover:-translate-y-2 hover:scale-[1.03] hover:shadow-xl transition-all duration-300 cursor-pointer">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[9px] font-bold tracking-wider uppercase text-stone-400">
                    DEPLOYMENT
                  </span>
                  <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                </div>
                <div className="text-xl font-extrabold text-stone-900">
                  CI / CD
                </div>
                <div className="text-[11px] font-medium text-stone-500">
                  Zero-Downtime Ship
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Soft Legibility Veil on the Left & Top/Bottom Fades (pointer-events-none so background cards stay interactive!) */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-full lg:w-[58%] bg-gradient-to-r from-[#FFF9F6] via-[#FFF9F6]/90 to-transparent z-10" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#FFF9F6] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#FFF3ED] to-transparent z-10" />

        {/* Foreground Content Container */}
        <div className="relative z-20 mx-auto w-full max-w-[1320px] px-6 lg:px-10 pointer-events-none">
          <div className="max-w-[600px] space-y-6 pointer-events-auto">
            {/* Eyebrow Pill */}
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-200/90 bg-gradient-to-r from-white via-orange-50/80 to-white px-4 py-1.5 shadow-xs backdrop-blur-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF5A36] animate-pulse" />
              <span className="text-[11px] font-bold tracking-[0.14em] text-[#EA580C] uppercase">
                WEB • MOBILE APPS • AI &amp; AUTOMATION
              </span>
            </div>

            {/* Tailored Bridgework Headline */}
            <h1 className="text-4xl sm:text-5xl xl:text-[56px] font-extrabold tracking-tight text-stone-950 leading-[1.08]">
              Engineering Web, Apps
              <br />
              &amp; Intelligent AI.
              <span
                className="block mt-1 font-normal italic bg-gradient-to-r from-[#FF5A36] via-[#EA580C] to-[#9A3412] bg-clip-text text-transparent text-5xl sm:text-6xl xl:text-[62px] pr-2"
                style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
              >
                Built to scale on autopilot.
              </span>
            </h1>

            {/* Tailored Bridgework Subtext */}
            <p className="max-w-[490px] text-[15.5px] leading-relaxed text-stone-600">
              Bridgework designs and ships custom web applications, native
              mobile experiences, and autonomous AI workflows that eliminate
              manual work and accelerate your growth.
            </p>

            {/* Single Primary WhatsApp CTA */}
            <div className="pt-2">
              <a
                href="#whatsapp"
                className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#FF5A36] via-[#F43F5E] to-[#C2410C] px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-orange-600/25 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-orange-600/35 active:translate-y-0 transition-all duration-200"
              >
                <MessageSquare className="h-4 w-4 fill-white/15 transition-transform duration-200 group-hover:scale-110" />
                Connect on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}