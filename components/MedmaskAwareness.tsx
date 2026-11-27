"use client";

import React, { useState } from "react";
import Image from "next/image";

type SectionKey = "Overview" | "Privacy" | "Guides" | "Clinicians";

const NAV_ITEMS: SectionKey[] = ["Overview", "Privacy", "Guides", "Clinicians"];

const BAR_HEIGHTS = [24, 30, 36, 44, 52, 62, 74, 86, 94, 82, 70, 58, 48, 38, 30, 22];

interface GuideItem {
  id: string;
  category: string;
  title: string;
  readTime: string;
  summary: string;
  takeaways: string[];
}

const GUIDES: GuideItem[] = [
  {
    id: "sti-timing",
    category: "STIs & Testing",
    title: "When to Get Tested After Exposure",
    readTime: "3 min read",
    summary:
      "Understanding window periods helps ensure accurate NAAT and blood screening results without false negatives.",
    takeaways: [
      "Bacterial STIs (chlamydia/gonorrhea): test 7–14 days after exposure.",
      "Blood screenings (HIV/syphilis): follow 4-week and 12-week window checks.",
      "If symptoms appear earlier, consult a clinician right away.",
    ],
  },
  {
    id: "symptoms",
    category: "Symptoms",
    title: "Recognizing Common Irritations vs. Infections",
    readTime: "4 min read",
    summary:
      "Mild irritation, itching, or discomfort can stem from many non-infectious causes — learn what signals need a clinical look.",
    takeaways: [
      "Friction, soaps, and contact dermatitis frequently mimic infection.",
      "Persistent burning, unusual discharge, or sores warrant screening.",
      "Avoid self-medicating before getting an objective clinical opinion.",
    ],
  },
  {
    id: "sexual-health",
    category: "Sexual Health",
    title: "Preventive Care: PrEP, PEP & Routine Checkups",
    readTime: "3 min read",
    summary:
      "Proactive prevention removes anxiety and keeps you in full control of your long-term sexual wellness.",
    takeaways: [
      "PEP is most effective when started within 72 hours of potential exposure.",
      "Routine 3–6 month checkups are standard, judgment-free healthcare.",
      "Discreet home test kits and walk-in clinics offer confidential options.",
    ],
  },
  {
    id: "consent",
    category: "Relationships",
    title: "Talking About Testing Without Awkwardness",
    readTime: "2 min read",
    summary:
      "Simple, calm conversation starters that normalize routine health checkups with partners.",
    takeaways: [
      "Frame testing as routine self-care, like a dental or annual checkup.",
      "Share your own status first to build mutual trust and openness.",
      "Healthy boundaries protect both partners' peace of mind.",
    ],
  },
];

const PRIVACY_PILLARS = [
  {
    badge: "Identity",
    title: "Anonymous Tickets",
    metric: "#anon-8291",
    desc: "Every consultation is assigned a random anonymous ID. No real name, email, or phone number is ever required.",
  },
  {
    badge: "Security",
    title: "End-to-End TLS 1.3",
    metric: "256-bit",
    desc: "All questions and verified clinical guidance travel over encrypted channels isolated to your private session.",
  },
  {
    badge: "Data",
    title: "Zero Tracking",
    metric: "0 Logs",
    desc: "No ad pixels, no cross-site tracking, no biometric profiling, and zero monetization of health queries.",
  },
  {
    badge: "Comfort",
    title: "Discreet Mode",
    metric: "Light / Dark",
    desc: "Hide sensitive notification previews on your lock screen and browse comfortably in Light or Dark mode.",
  },
];

export function MedmaskAwareness() {
  const [activeSection, setActiveSection] = useState<SectionKey>("Overview");
  const [isDark, setIsDark] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [guideFilter, setGuideFilter] = useState("All");
  const [selectedGuide, setSelectedGuide] = useState<GuideItem | null>(null);
  const [showAppModal, setShowAppModal] = useState(false);

  const filteredGuides = GUIDES.filter((g) => {
    const matchesCat = guideFilter === "All" || g.category === guideFilter;
    const matchesSearch =
      !searchQuery.trim() ||
      g.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      g.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  // Reusable theme classes
  const pageBg = isDark ? "bg-[#0B1218] text-[#F1F6FA]" : "bg-[#F5F7FA] text-[#141C2F]";
  const cardCls = isDark
    ? "bg-[#131F2A] border-white/[0.08] shadow-[0_12px_30px_rgba(0,0,0,0.32)]"
    : "bg-white border-[#EDF1F5] shadow-[0_8px_28px_rgba(20,28,47,0.04)]";
  const subtleSurface = isDark ? "bg-[#1A2938]" : "bg-[#F5F7FA]";
  const headingText = isDark ? "text-[#F1F6FA]" : "text-[#141C2F]";
  const subHeadingText = isDark ? "text-[#94A8B8]" : "text-[#3E4C5E]";
  const mutedText = isDark ? "text-[#7C93A6]" : "text-[#7A8799]";
  const bodyText = isDark ? "text-[#B4C4D2]" : "text-[#5A6E82]";
  const iconBtnCls = isDark
    ? "bg-[#131F2A] text-[#F1F6FA] border-white/[0.09] hover:bg-[#1B2C3B]"
    : "bg-white text-[#2A318A] border-[#EDF1F5] shadow-[0_4px_12px_rgba(20,28,47,0.05)] hover:bg-[#E8F8F5] hover:text-[#0FA794]";

  return (
    <div
      className={`min-h-screen xl:h-screen w-full xl:overflow-hidden transition-colors duration-300 flex flex-col ${pageBg}`}
    >
      <div className="mx-auto w-full max-w-[1440px] flex-1 min-h-0 flex flex-col px-4 sm:px-8 xl:px-10">
        {/* PERSISTENT RESPONSIVE TOP NAVIGATION BAR */}
        <header className="shrink-0 w-full pt-4 sm:pt-5 pb-3 flex flex-wrap items-center justify-between gap-3">
          {/* Brand Left */}
          <button
            type="button"
            onClick={() => setActiveSection("Overview")}
            className="flex items-center gap-2.5 cursor-pointer group order-1"
          >
            <div
              className={`flex h-9 w-9 items-center justify-center rounded-xl border transition group-hover:scale-105 ${
                isDark
                  ? "bg-[#131F2A] border-white/10"
                  : "bg-white border-[#E7ECF2] shadow-[0_4px_14px_rgba(42,49,138,0.08)]"
              }`}
            >
              <Image
                src="/medmask-spark.png"
                alt="Medmask"
                width={22}
                height={22}
                className="object-contain"
              />
            </div>
            <span
              className={`text-[18px] sm:text-[19px] font-extrabold tracking-tight ${
                isDark ? "text-white" : "text-[#2A318A]"
              }`}
            >
              Med<span className="text-[#12B5A6]">mask</span>
            </span>
          </button>

          {/* Center Segmented Pill Nav (wraps neatly below logo on tiny mobile) */}
          <nav
            aria-label="Primary sections"
            className="order-3 md:order-2 w-full md:w-auto flex items-center justify-start md:justify-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar py-0.5"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setActiveSection(item)}
                  className={`shrink-0 rounded-full px-4 sm:px-5 py-2 text-[13px] sm:text-[13.5px] font-semibold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? isDark
                        ? "bg-[#1A2A39] text-white border border-[#18C4B4]/40 shadow-[0_6px_18px_rgba(0,0,0,0.3)]"
                        : "bg-white text-[#141C2F] shadow-[0_6px_20px_rgba(20,28,47,0.08)]"
                      : isDark
                        ? "bg-[#131F2A] text-[#8DA2B5] hover:bg-[#192836] hover:text-white"
                        : "bg-[#EAEFF4]/85 text-[#6B7A8C] hover:bg-[#E2E8F0] hover:text-[#141C2F]"
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Dark Theme Toggle + Privacy + Open App */}
          <div className="order-2 md:order-3 flex items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={() => setIsDark((prev) => !prev)}
              aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
              title={isDark ? "Light theme" : "Dark theme"}
              className={`flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border transition cursor-pointer ${iconBtnCls}`}
            >
              {isDark ? (
                <svg className="h-[18px] w-[18px] text-[#FBBF24]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" strokeLinecap="round" />
                </svg>
              ) : (
                <svg className="h-[17px] w-[17px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </button>

            <button
              type="button"
              onClick={() => setActiveSection("Privacy")}
              title="Privacy Center"
              className={`hidden sm:flex h-10 w-10 items-center justify-center rounded-full border transition cursor-pointer ${iconBtnCls}`}
            >
              <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <path d="M9 12l2 2 4-4" />
              </svg>
            </button>

            <button
              type="button"
              onClick={() => setShowAppModal(true)}
              title="Get Medmask App"
              className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#2A318A] to-[#0FA794] text-white shadow-[0_6px_16px_rgba(15,167,148,0.28)] transition hover:scale-105 cursor-pointer"
            >
              <svg className="h-[17px] w-[17px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3">
                <path d="M12 5v14M5 12h14" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </header>

        {/* DYNAMIC FULL-VIEWPORT STAGE (ZERO SCROLL ON DESKTOP xl+) */}
        <main className="flex-1 min-h-0 w-full pb-5 sm:pb-6 pt-1 sm:pt-2 flex flex-col">
          {/* ================= SECTION 1: OVERVIEW ================= */}
          {activeSection === "Overview" && (
            <div
              key="overview"
              className="animate-section-enter flex-1 min-h-0 flex flex-col gap-4 xl:gap-5"
            >
              {/* Sub-Header Row */}
              <div className="shrink-0 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex items-center justify-between sm:justify-start gap-5">
                  <div className="max-w-[520px]">
                    <div className="leading-[1.06]">
                      <h1
                        className={`text-[24px] sm:text-[30px] xl:text-[34px] font-extrabold tracking-tight ${headingText}`}
                      >
                        Anonymous Healthcare
                      </h1>
                      <p
                        className={`text-[18px] sm:text-[22px] xl:text-[24px] font-light tracking-tight ${subHeadingText}`}
                      >
                        For the questions you&apos;re afraid to ask.
                      </p>
                    </div>
                    <p className={`mt-1.5 text-[12.5px] sm:text-[13.5px] leading-snug ${bodyText}`}>
                      Ask sensitive sexual &amp; personal health questions privately and receive clear, judgment-free guidance from verified clinicians — no real name required.
                    </p>
                  </div>

                  {/* Circular 100% Privacy Ring */}
                  <div className="relative flex h-[64px] w-[64px] sm:h-[72px] sm:w-[72px] shrink-0 items-center justify-center">
                    <svg className="h-full w-full -rotate-90" viewBox="0 0 72 72">
                      <circle
                        cx="36"
                        cy="36"
                        r="28"
                        fill="none"
                        stroke={isDark ? "#1E2E3E" : "#E6EBF2"}
                        strokeWidth="7"
                      />
                      <circle
                        cx="36"
                        cy="36"
                        r="28"
                        fill="none"
                        stroke="#12B5A6"
                        strokeWidth="7"
                        strokeLinecap="round"
                        strokeDasharray="176"
                        strokeDashoffset="24"
                      />
                    </svg>
                    <span className={`absolute text-[13.5px] sm:text-[15px] font-bold ${headingText}`}>
                      100<span className="text-[9.5px] align-top">%</span>
                    </span>
                  </div>
                </div>

                {/* Right Pill Search + Primary Consultation CTA */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <div
                    className={`flex items-center justify-between gap-2.5 rounded-full pl-4 sm:pl-5 pr-2 py-1.5 border ${cardCls}`}
                  >
                    <span className={`text-[13px] font-bold shrink-0 ${headingText}`}>
                      Topics
                    </span>
                    <div
                      className={`flex flex-1 sm:flex-none items-center gap-2 rounded-full px-3 py-1.5 ${subtleSurface}`}
                    >
                      <svg className="h-3.5 w-3.5 text-[#8A97A8] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                        <circle cx="11" cy="11" r="7" />
                        <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
                      </svg>
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") setActiveSection("Guides");
                        }}
                        placeholder="Search guides..."
                        className={`w-full sm:w-[140px] bg-transparent text-[13px] outline-none ${
                          isDark
                            ? "text-white placeholder:text-[#6E8394]"
                            : "text-[#141C2F] placeholder:text-[#9AA6B5]"
                        }`}
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveSection("Guides")}
                      aria-label="Search health guides"
                      className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full bg-[#2A318A] text-white transition hover:bg-[#3F4BB5] cursor-pointer"
                    >
                      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                        <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowAppModal(true)}
                    className="flex items-center justify-center gap-2.5 rounded-full bg-[#0FA794] px-6 sm:px-7 py-3 text-[14px] font-bold text-white shadow-[0_10px_26px_rgba(15,167,148,0.32)] transition hover:bg-[#12B5A6] active:scale-[0.98] cursor-pointer"
                  >
                    <span>Consultation</span>
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                      <path d="M7 17L17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Main Split Spatial Grid */}
              <div className="flex-1 min-h-0 grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
                {/* LEFT 5 COLS: 3D MEDICAL GLASS SHIELD-HEART STAGE */}
                <div className="xl:col-span-5 relative flex items-center justify-center h-[310px] sm:h-[360px] xl:h-full min-h-0">
                  {/* Left Vertical Ruler Scale */}
                  <div className="hidden sm:flex absolute left-0 inset-y-6 flex-col justify-between items-start pointer-events-none">
                    {Array.from({ length: 17 }).map((_, idx) => {
                      const isMajor = idx === 7;
                      return (
                        <div key={idx} className="flex items-center gap-2">
                          <span
                            className={`block rounded-full ${
                              isMajor
                                ? "h-[2.5px] w-7 bg-[#12B5A6]"
                                : idx % 4 === 0
                                  ? `h-[1.5px] w-4 ${isDark ? "bg-white/25" : "bg-[#CBD5E1]"}`
                                  : `h-[1px] w-2.5 ${isDark ? "bg-white/12" : "bg-[#DCE3EC]"}`
                            }`}
                          />
                          {isMajor && (
                            <span className="text-[11px] font-bold text-[#12B5A6]">
                              100%
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Centerpiece Stage */}
                  <div className="relative h-full w-full max-w-[360px] sm:max-w-[400px] flex items-center justify-center">
                    <div
                      className={`relative flex items-center justify-center transition-all duration-300 ${
                        isDark
                          ? "h-[240px] w-[240px] sm:h-[290px] sm:w-[290px] xl:h-[320px] xl:w-[320px] rounded-full bg-[#EAF4F6] p-4 shadow-[0_0_70px_rgba(18,181,166,0.22)] ring-1 ring-white/20 overflow-hidden"
                          : "h-full w-full"
                      }`}
                    >
                      <Image
                        src="/medmask-3d-hero.jpg"
                        alt="Medmask 3D crystalline medical shield and heart"
                        fill
                        priority
                        className="object-contain mix-blend-multiply p-2"
                      />
                    </div>

                    {/* Floating Top-Left Chip ("Zero Stigma") */}
                    <button
                      type="button"
                      onClick={() => setActiveSection("Privacy")}
                      className={`absolute top-[10%] left-1 sm:left-[6%] flex items-center gap-2 rounded-full backdrop-blur-md px-3.5 py-2 border transition hover:scale-105 cursor-pointer ${
                        isDark
                          ? "bg-[#131F2A]/90 border-white/15 shadow-[0_12px_28px_rgba(0,0,0,0.45)]"
                          : "bg-white/92 border-white shadow-[0_10px_28px_rgba(20,28,47,0.10)]"
                      }`}
                    >
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#2A318A] text-white text-[10px] font-bold">
                        ✓
                      </span>
                      <span className={`text-[12px] font-bold ${headingText}`}>
                        Zero Stigma
                      </span>
                    </button>

                    {/* Floating Mid-Right Frosted Dark Card */}
                    <button
                      type="button"
                      onClick={() => setActiveSection("Clinicians")}
                      className="absolute right-1 sm:right-0 top-[36%] rounded-2xl bg-[#1A2540]/85 backdrop-blur-xl px-3.5 sm:px-4 py-3 text-left text-white shadow-[0_18px_36px_rgba(0,0,0,0.3)] border border-white/20 transition hover:scale-105 cursor-pointer min-w-[132px] sm:min-w-[146px]"
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-[10px] font-semibold text-white/75">
                          24/7 Care
                        </span>
                        <span className="h-2 w-2 rounded-full bg-[#1AC0B0]" />
                      </div>
                      <div className="text-[14px] sm:text-[15px] font-extrabold leading-tight">
                        Anonymous
                        <br />
                        Triage
                      </div>
                      <div className="mt-1 text-[10px] text-white/70">
                        Verified Clinicians
                      </div>
                    </button>

                    {/* Floating Bottom-Left Privacy Sparkline Card */}
                    <div
                      className={`absolute bottom-[8%] left-1 sm:left-[4%] rounded-2xl backdrop-blur-md px-3.5 sm:px-4 py-2.5 sm:py-3 border min-w-[134px] sm:min-w-[148px] ${
                        isDark
                          ? "bg-[#131F2A]/92 border-white/15 shadow-[0_14px_30px_rgba(0,0,0,0.45)]"
                          : "bg-white/92 border-white shadow-[0_14px_30px_rgba(20,28,47,0.10)]"
                      }`}
                    >
                      <div className={`flex items-center gap-1.5 text-[10px] font-semibold ${mutedText}`}>
                        <span className="h-1.5 w-1.5 rounded-full bg-[#12B5A6]" />
                        <span>Privacy Index</span>
                      </div>
                      <div className={`text-[17px] font-extrabold mb-0.5 ${headingText}`}>
                        100%
                      </div>
                      <svg className="h-5 w-full" viewBox="0 0 120 28" fill="none">
                        <path
                          d="M2 22 C18 22, 22 10, 34 14 C46 18, 54 6, 68 10 C82 14, 92 4, 118 6"
                          stroke="#12B5A6"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                        />
                      </svg>
                    </div>
                  </div>

                  {/* Right Floating Mini Controls */}
                  <div className="hidden sm:flex absolute right-0 top-[24%] flex-col gap-2">
                    {[
                      { label: "Privacy", target: "Privacy" as SectionKey, icon: "🔒" },
                      { label: "Guides", target: "Guides" as SectionKey, icon: "↗" },
                      { label: "Clinicians", target: "Clinicians" as SectionKey, icon: "+" },
                    ].map((ctrl) => (
                      <button
                        key={ctrl.label}
                        type="button"
                        onClick={() => setActiveSection(ctrl.target)}
                        title={ctrl.label}
                        className={`flex h-8 w-8 items-center justify-center rounded-full border text-[12px] font-bold transition cursor-pointer ${iconBtnCls}`}
                      >
                        {ctrl.icon}
                      </button>
                    ))}
                  </div>
                </div>

                {/* RIGHT 7 COLS: ASYMMETRIC 4-CARD BENTO GRID */}
                <div className="xl:col-span-7 flex flex-col gap-4 xl:gap-5 min-h-0">
                  {/* Top Bento Row */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 xl:gap-5 flex-1 min-h-0">
                    {/* Wide What Is Medmask + Equalizer Card */}
                    <div
                      className={`md:col-span-8 rounded-[26px] border p-5 flex flex-col justify-between ${cardCls}`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                              isDark
                                ? "bg-[#2A318A]/35 text-[#8B97FF]"
                                : "bg-[#EEF0FB] text-[#2A318A]"
                            }`}
                          >
                            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                            </svg>
                          </div>
                          <div>
                            <div className={`text-[11.5px] font-bold uppercase tracking-wider text-[#12B5A6]`}>
                              What Medmask Does
                            </div>
                            <div className={`text-[18px] sm:text-[19px] font-extrabold leading-tight ${headingText}`}>
                              Private Sexual &amp; Personal Health Q&amp;A
                            </div>
                          </div>
                        </div>
                        <span
                          className={`shrink-0 rounded-full px-3 py-1 text-[11.5px] font-bold ${
                            isDark
                              ? "bg-[#12B5A6]/18 text-[#2DD4BF]"
                              : "bg-[#E8F8F5] text-[#0B7C6E]"
                          }`}
                        >
                          Encrypted
                        </span>
                      </div>

                      <p className={`mt-2.5 text-[13px] leading-relaxed ${bodyText}`}>
                        Share symptoms, STI or testing questions under an anonymous ID (<span className="font-bold">#anon-XXXX</span>) and receive compassionate clinical advice.
                      </p>

                      <div
                        className={`mt-3 flex items-end justify-between gap-3 rounded-2xl px-4 py-2.5 ${subtleSurface}`}
                      >
                        <div className="flex items-end gap-1 sm:gap-1.5 h-[42px] overflow-hidden">
                          {BAR_HEIGHTS.map((h, i) => (
                            <span
                              key={i}
                              className={`w-1.5 rounded-full ${
                                i === 8
                                  ? "bg-[#12B5A6]"
                                  : i === 7 || i === 9
                                    ? isDark
                                      ? "bg-[#6E7BF2]/65"
                                      : "bg-[#2A318A]/45"
                                    : isDark
                                      ? "bg-white/15"
                                      : "bg-[#D8E0EA]"
                              }`}
                              style={{ height: `${Math.round((h / 100) * 38)}px` }}
                            />
                          ))}
                        </div>
                        <div className="text-right shrink-0">
                          <div className={`text-[19px] font-extrabold leading-none ${headingText}`}>
                            &lt; 2 min
                          </div>
                          <div className={`text-[10.5px] font-semibold mt-1 ${mutedText}`}>
                            To ask privately
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Compact Clinicians Card */}
                    <button
                      type="button"
                      onClick={() => setActiveSection("Clinicians")}
                      className={`md:col-span-4 rounded-[26px] border p-5 flex flex-col justify-between text-left transition hover:border-[#12B5A6]/50 cursor-pointer group ${cardCls}`}
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <div className={`text-[12.5px] font-semibold ${mutedText}`}>
                            Verified
                          </div>
                          <div className={`text-[15px] font-bold ${headingText}`}>
                            Clinicians
                          </div>
                        </div>
                        <span className="text-[#12B5A6] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                          ↗
                        </span>
                      </div>

                      <div className="mt-4 md:mt-0">
                        <div
                          className={`text-[28px] font-extrabold tracking-tight ${
                            isDark ? "text-white" : "text-[#2A318A]"
                          }`}
                        >
                          100%
                          <span className="text-[11px] font-bold text-[#12B5A6] align-top ml-1">
                            MD
                          </span>
                        </div>
                        <div className={`text-[11.5px] font-medium ${mutedText}`}>
                          Vetted specialists
                        </div>
                      </div>
                    </button>
                  </div>

                  {/* Bottom Bento Row */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 xl:gap-5 flex-1 min-h-0">
                    {/* How Medmask Works Card */}
                    <div
                      className={`md:col-span-6 rounded-[26px] border p-5 flex flex-col justify-between relative min-h-[180px] ${cardCls}`}
                    >
                      <div className="flex items-center justify-between mb-2.5">
                        <div className="flex items-center gap-2.5">
                          <div
                            className={`flex h-8 w-8 items-center justify-center rounded-full ${
                              isDark ? "bg-[#1A2938]" : "bg-[#EEF0FB]"
                            }`}
                          >
                            <Image
                              src="/medmask-spark.png"
                              alt="How Medmask works"
                              width={18}
                              height={18}
                            />
                          </div>
                          <span className={`text-[14.5px] font-extrabold ${headingText}`}>
                            How It Works
                          </span>
                        </div>
                        <span
                          className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${subtleSurface} ${mutedText}`}
                        >
                          3 Steps
                        </span>
                      </div>

                      <div className="space-y-2 pr-8">
                        {[
                          { n: "1", t: "Ask anonymously", d: "No real name or account needed" },
                          { n: "2", t: "Clinician review", d: "Evaluated by verified providers" },
                          { n: "3", t: "Clear next steps", d: "Actionable testing & care advice" },
                        ].map((s) => (
                          <div key={s.n} className="flex items-start gap-2.5">
                            <span
                              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10.5px] font-extrabold ${
                                isDark
                                  ? "bg-[#12B5A6]/20 text-[#2DD4BF]"
                                  : "bg-[#E8F8F5] text-[#0B7C6E]"
                              }`}
                            >
                              {s.n}
                            </span>
                            <div className="leading-tight">
                              <span className={`text-[13px] font-bold ${headingText}`}>
                                {s.t}
                              </span>
                              <span className={`block text-[11.5px] ${mutedText}`}>
                                {s.d}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => setActiveSection("Privacy")}
                        aria-label="Explore privacy architecture"
                        className="absolute bottom-5 right-5 flex h-10 w-10 items-center justify-center rounded-full bg-[#0FA794] text-white shadow-[0_8px_18px_rgba(15,167,148,0.34)] transition hover:bg-[#12B5A6] cursor-pointer"
                      >
                        ↗
                      </button>
                    </div>

                    {/* Dark Frosted Mission Card */}
                    <div className="md:col-span-6 relative overflow-hidden rounded-[26px] bg-[#162038] p-5 text-white flex flex-col justify-between min-h-[180px] shadow-[0_14px_34px_rgba(0,0,0,0.2)] border border-white/10">
                      <Image
                        src="/hero-backdrop.jpg"
                        alt="Medmask private care"
                        fill
                        className="object-cover opacity-45"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0D1526]/95 via-[#182442]/60 to-[#2A318A]/35" />

                      <div className="relative z-10 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-[13px]">
                            🔒
                          </span>
                          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0FA794]/30 backdrop-blur-md border border-[#1AC0B0]/40 text-[13px]">
                            +
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setActiveSection("Guides")}
                          className="rounded-full bg-white/15 backdrop-blur-md px-3 py-1 text-[11px] font-semibold text-white/90 border border-white/20 hover:bg-white/25 cursor-pointer"
                        >
                          Health Library
                        </button>
                      </div>

                      <div className="relative z-10 flex items-end justify-between gap-3">
                        <div>
                          <span className="inline-block rounded-full bg-white/15 backdrop-blur-md px-3 py-1 text-[11px] font-semibold text-[#7CEEE1] mb-2">
                            Why Medmask Exists
                          </span>
                          <h3 className="text-[20px] sm:text-[22px] font-extrabold leading-tight tracking-tight">
                            Fear shouldn&apos;t block care.
                          </h3>
                          <p className="mt-1 text-[12px] text-white/75">
                            Free anonymous Q&amp;A &amp; verified guides.
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => setShowAppModal(true)}
                          aria-label="Open Medmask App"
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#141C2F] shadow-lg transition hover:scale-105 cursor-pointer"
                        >
                          ↗
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ================= SECTION 2: PRIVACY ================= */}
          {activeSection === "Privacy" && (
            <div
              key="privacy"
              className="animate-section-enter flex-1 min-h-0 flex flex-col gap-5"
            >
              <div className="shrink-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="leading-[1.08]">
                  <h1 className={`text-[28px] sm:text-[34px] font-extrabold tracking-tight ${headingText}`}>
                    Privacy
                  </h1>
                  <p className={`text-[22px] sm:text-[28px] font-light tracking-tight ${subHeadingText}`}>
                    Zero Identity Tracking
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAppModal(true)}
                  className="self-start sm:self-auto flex items-center gap-2 rounded-full bg-[#2A318A] px-6 py-3 text-[14px] font-bold text-white shadow-[0_10px_24px_rgba(42,49,138,0.28)] transition hover:bg-[#3F4BB5] cursor-pointer"
                >
                  <span>Start Anonymously</span>
                  <span>↗</span>
                </button>
              </div>

              <div className="flex-1 min-h-0 grid grid-cols-1 xl:grid-cols-12 gap-5">
                <div className="xl:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {PRIVACY_PILLARS.map((pillar) => (
                    <div
                      key={pillar.title}
                      className={`rounded-[26px] border p-5 sm:p-6 flex flex-col justify-between ${cardCls}`}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`rounded-full px-3 py-1 text-[11.5px] font-bold ${
                            isDark
                              ? "bg-[#2A318A]/35 text-[#9AA5FF]"
                              : "bg-[#EEF0FB] text-[#2A318A]"
                          }`}
                        >
                          {pillar.badge}
                        </span>
                        <span className="text-[14px] font-extrabold text-[#12B5A6]">
                          {pillar.metric}
                        </span>
                      </div>
                      <div className="mt-4">
                        <h3 className={`text-[19px] font-extrabold mb-1.5 ${headingText}`}>
                          {pillar.title}
                        </h3>
                        <p className={`text-[13.5px] leading-relaxed ${bodyText}`}>
                          {pillar.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="xl:col-span-4 relative overflow-hidden rounded-[26px] bg-[#141E36] p-6 sm:p-7 text-white flex flex-col justify-between shadow-[0_16px_38px_rgba(0,0,0,0.22)] border border-white/10">
                  <Image
                    src="/hero-backdrop.jpg"
                    alt="Encrypted healthcare"
                    fill
                    className="object-cover opacity-35"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D1526] via-[#141E36]/75 to-[#2A318A]/30" />

                  <div className="relative z-10">
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-md border border-white/20">
                      <Image
                        src="/medmask-spark.png"
                        alt="Medmask"
                        width={26}
                        height={26}
                      />
                    </div>
                    <span className="inline-block rounded-full bg-[#0FA794]/25 px-3 py-1 text-[11px] font-bold text-[#7CEEE1] mb-3">
                      Our Commitment
                    </span>
                    <h2 className="text-[24px] sm:text-[26px] font-extrabold leading-tight mb-3">
                      Fear should never block healthcare.
                    </h2>
                    <p className="text-[14px] leading-relaxed text-white/75">
                      Medmask never sells data, never tracks you across the web,
                      and never attaches personal identity to sensitive questions.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveSection("Overview")}
                    className="relative z-10 mt-6 flex items-center justify-between rounded-full bg-white/15 backdrop-blur-md border border-white/20 px-5 py-3 text-[13.5px] font-bold text-white transition hover:bg-white/25 cursor-pointer"
                  >
                    <span>Back to Overview</span>
                    <span>←</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ================= SECTION 3: GUIDES ================= */}
          {activeSection === "Guides" && (
            <div
              key="guides"
              className="animate-section-enter flex-1 min-h-0 flex flex-col gap-5"
            >
              <div className="shrink-0 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="leading-[1.08]">
                  <h1 className={`text-[28px] sm:text-[34px] font-extrabold tracking-tight ${headingText}`}>
                    Guides
                  </h1>
                  <p className={`text-[22px] sm:text-[28px] font-light tracking-tight ${subHeadingText}`}>
                    Health Library
                  </p>
                </div>

                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
                  {["All", "STIs & Testing", "Symptoms", "Sexual Health", "Relationships"].map(
                    (cat) => {
                      const active = guideFilter === cat;
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setGuideFilter(cat)}
                          className={`shrink-0 rounded-full px-4 py-2 text-[12.5px] font-bold transition cursor-pointer ${
                            active
                              ? "bg-[#0FA794] text-white shadow-[0_6px_16px_rgba(15,167,148,0.3)]"
                              : isDark
                                ? "bg-[#131F2A] text-[#94A8B8] border border-white/[0.08] hover:text-white"
                                : "bg-white text-[#5A6E82] border border-[#E7ECF2] hover:text-[#141C2F]"
                          }`}
                        >
                          {cat}
                        </button>
                      );
                    }
                  )}
                </div>
              </div>

              <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-2 gap-5">
                {filteredGuides.map((guide) => (
                  <button
                    key={guide.id}
                    type="button"
                    onClick={() => setSelectedGuide(guide)}
                    className={`rounded-[26px] border p-5 sm:p-6 flex flex-col justify-between text-left transition hover:border-[#12B5A6]/50 hover:-translate-y-0.5 cursor-pointer group ${cardCls}`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span
                          className={`rounded-full px-3 py-1 text-[11.5px] font-bold ${
                            isDark
                              ? "bg-[#12B5A6]/18 text-[#2DD4BF]"
                              : "bg-[#E8F8F5] text-[#0B7C6E]"
                          }`}
                        >
                          {guide.category}
                        </span>
                        <span className={`text-[12px] font-semibold ${mutedText}`}>
                          {guide.readTime}
                        </span>
                      </div>
                      <h3
                        className={`text-[19px] sm:text-[20px] font-extrabold mb-2 transition ${headingText}`}
                      >
                        {guide.title}
                      </h3>
                      <p className={`text-[13.5px] leading-relaxed ${bodyText}`}>
                        {guide.summary}
                      </p>
                    </div>

                    <div
                      className={`mt-4 flex items-center justify-between pt-3 border-t ${
                        isDark ? "border-white/[0.07]" : "border-[#F1F5F9]"
                      }`}
                    >
                      <span className="text-[12.5px] font-bold text-[#12B5A6]">
                        Read key takeaways
                      </span>
                      <span
                        className={`flex h-8 w-8 items-center justify-center rounded-full transition group-hover:bg-[#0FA794] group-hover:text-white ${subtleSurface} ${headingText}`}
                      >
                        ↗
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* ================= SECTION 4: CLINICIANS ================= */}
          {activeSection === "Clinicians" && (
            <div
              key="clinicians"
              className="animate-section-enter flex-1 min-h-0 flex flex-col gap-5"
            >
              <div className="shrink-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="leading-[1.08]">
                  <h1 className={`text-[28px] sm:text-[34px] font-extrabold tracking-tight ${headingText}`}>
                    Clinicians
                  </h1>
                  <p className={`text-[22px] sm:text-[28px] font-light tracking-tight ${subHeadingText}`}>
                    Verified Care Portal
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setShowAppModal(true)}
                  className="self-start sm:self-auto flex items-center gap-2 rounded-full bg-[#0FA794] px-6 py-3 text-[14px] font-bold text-white shadow-[0_10px_24px_rgba(15,167,148,0.3)] transition hover:bg-[#12B5A6] cursor-pointer"
                >
                  <span>Open Provider Portal</span>
                  <span>↗</span>
                </button>
              </div>

              <div className="flex-1 min-h-0 grid grid-cols-1 xl:grid-cols-12 gap-5">
                <div className="xl:col-span-7 flex flex-col gap-4 justify-between">
                  {[
                    {
                      step: "01",
                      title: "Structured Anonymous Intake",
                      desc: "Review incoming patient concerns, symptom tags, and category summaries with zero personal identifiers.",
                    },
                    {
                      step: "02",
                      title: "Compassionate Clinical Guidance",
                      desc: "Respond with medically sound, non-judgmental guidance using structured templates or custom notes.",
                    },
                    {
                      step: "03",
                      title: "Actionable Next Steps",
                      desc: "Highlight testing windows, home-screening options, or in-person clinic recommendations clearly.",
                    },
                  ].map((item) => (
                    <div
                      key={item.step}
                      className={`flex-1 rounded-[24px] border p-5 flex items-center gap-4 sm:gap-5 ${cardCls}`}
                    >
                      <div
                        className={`flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-2xl text-[15px] font-extrabold ${
                          isDark
                            ? "bg-[#2A318A]/35 text-[#9AA5FF]"
                            : "bg-[#EEF0FB] text-[#2A318A]"
                        }`}
                      >
                        {item.step}
                      </div>
                      <div>
                        <h3 className={`text-[17px] sm:text-[18px] font-extrabold mb-1 ${headingText}`}>
                          {item.title}
                        </h3>
                        <p className={`text-[13.5px] leading-relaxed ${bodyText}`}>
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="xl:col-span-5 relative overflow-hidden rounded-[26px] bg-[#141E36] p-6 sm:p-7 text-white flex flex-col justify-between shadow-[0_16px_38px_rgba(0,0,0,0.22)] border border-white/10">
                  <Image
                    src="/hero-backdrop.jpg"
                    alt="Clinician portal"
                    fill
                    className="object-cover opacity-35"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D1526] via-[#141E36]/75 to-[#2A318A]/35" />

                  <div className="relative z-10">
                    <span className="inline-block rounded-full bg-[#0FA794]/25 px-3.5 py-1 text-[11.5px] font-bold text-[#7CEEE1] mb-4">
                      Verified Healthcare Professionals
                    </span>
                    <h2 className="text-[24px] sm:text-[28px] font-extrabold leading-tight mb-3">
                      Role-based login built right into Medmask.
                    </h2>
                    <p className="text-[14px] leading-relaxed text-white/75">
                      Sign in directly as a Healthcare Provider in the Medmask app
                      to manage pending inquiries, filter by status, and deliver
                      clear clinical replies.
                    </p>
                  </div>

                  <div className="relative z-10 grid grid-cols-2 gap-3 pt-6">
                    <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-4">
                      <div className="text-[22px] font-extrabold text-[#1AC0B0]">
                        2-Tap
                      </div>
                      <div className="text-[11.5px] text-white/75">Role Entry</div>
                    </div>
                    <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-4">
                      <div className="text-[22px] font-extrabold text-white">
                        100%
                      </div>
                      <div className="text-[11.5px] text-white/75">
                        Anonymous Queue
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* GUIDE DETAIL MODAL */}
      {selectedGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#060B12]/65 backdrop-blur-sm p-4"
          onClick={() => setSelectedGuide(null)}
        >
          <div
            className={`w-full max-w-[440px] rounded-[28px] p-7 border shadow-2xl ${cardCls}`}
            onClick={(e) => e.stopPropagation()}
          >
            <span
              className={`inline-block rounded-full px-3 py-1 text-[11.5px] font-bold mb-3 ${
                isDark
                  ? "bg-[#12B5A6]/18 text-[#2DD4BF]"
                  : "bg-[#E8F8F5] text-[#0B7C6E]"
              }`}
            >
              {selectedGuide.category} • {selectedGuide.readTime}
            </span>
            <h2 className={`text-[21px] font-extrabold mb-2 ${headingText}`}>
              {selectedGuide.title}
            </h2>
            <p className={`text-[14px] leading-relaxed mb-5 ${bodyText}`}>
              {selectedGuide.summary}
            </p>
            <ul className="space-y-2.5 mb-6">
              {selectedGuide.takeaways.map((t) => (
                <li key={t} className={`flex items-start gap-2.5 text-[13.5px] ${bodyText}`}>
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#12B5A6]" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => setSelectedGuide(null)}
              className="w-full rounded-full bg-[#0FA794] py-3 text-[14px] font-bold text-white shadow-[0_8px_20px_rgba(15,167,148,0.28)] transition hover:bg-[#12B5A6] cursor-pointer"
            >
              Done Reading
            </button>
          </div>
        </div>
      )}

      {/* GET MEDMASK APP MODAL */}
      {showAppModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#060B12]/65 backdrop-blur-sm p-4"
          onClick={() => setShowAppModal(false)}
        >
          <div
            className={`w-full max-w-[420px] rounded-[28px] p-7 border shadow-2xl text-center ${cardCls}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className={`mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl ${
                isDark ? "bg-[#12B5A6]/18" : "bg-[#E8F8F5]"
              }`}
            >
              <Image
                src="/medmask-spark.png"
                alt="Medmask"
                width={32}
                height={32}
              />
            </div>
            <h2 className={`text-[22px] font-extrabold mb-2 ${headingText}`}>
              Open Medmask Mobile
            </h2>
            <p className={`text-[14px] leading-relaxed mb-6 ${bodyText}`}>
              Start an anonymous consultation as a Patient or sign in as a
              Healthcare Provider directly in the Medmask mobile app — 100% free
              and encrypted.
            </p>
            <button
              type="button"
              onClick={() => setShowAppModal(false)}
              className="w-full rounded-full bg-[#2A318A] py-3 text-[14px] font-bold text-white shadow-[0_8px_20px_rgba(42,49,138,0.28)] transition hover:bg-[#3F4BB5] cursor-pointer"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
