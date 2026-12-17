import React, { useState } from "react";
import {
  Mic, FileCheck2, Sparkles, MessageSquareCode, ArrowRight, ShieldCheck,
  Globe2, CheckCircle2, Cpu, Sun, Moon, ChevronDown, Check
} from "lucide-react";
import { FAQS } from "../data/voxData";

export default function LandingView({ darkMode, onToggleDark, onOpenAuth, onEnterDemo }) {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Public Navbar */}
      <header className="sticky top-0 z-40 bg-white/90 dark:bg-slate-900/90 backdrop-blur border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center">
            <img
              src={darkMode ? "/assets/VoxResume_Logo_Horizontal_Navy.png" : "/assets/VoxResume_Logo_Horizontal_Transparent.png"}
              alt="VoxResume"
              className="h-9 w-auto object-contain rounded-lg"
            />
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300">
            <a href="#features" className="hover:text-indigo-600 dark:hover:text-teal-400 transition">Features</a>
            <a href="#how-it-works" className="hover:text-indigo-600 dark:hover:text-teal-400 transition">How It Works</a>
            <a href="#pricing" className="hover:text-indigo-600 dark:hover:text-teal-400 transition">Pricing</a>
            <a href="#faqs" className="hover:text-indigo-600 dark:hover:text-teal-400 transition">FAQs</a>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              onClick={onToggleDark}
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              title="Toggle light/dark mode"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={() => onOpenAuth("signin")}
              className="hidden sm:inline-flex px-3.5 py-2 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              Sign In
            </button>
            <button
              onClick={() => onOpenAuth("signup")}
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold shadow-sm transition cursor-pointer"
            >
              Get Started Free
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="max-w-7xl mx-auto px-4 sm:px-6 space-y-20 py-10">
        {/* Hero */}
        <section className="relative overflow-hidden rounded-3xl bg-slate-900 dark:bg-slate-900 text-white p-8 md:p-14 border border-slate-800 shadow-xl">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-500/15 border border-teal-400/30 text-teal-300 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                Built for Pakistani CS, SE, IT &amp; Data Science Graduates
              </div>

              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.12]">
                Speak your story in{" "}
                <span className="text-teal-400">Urdu or English.</span>
                <br />
                Get an ATS-Ready Resume &amp; Interview Coach.
              </h1>

              <p className="text-slate-300 text-base md:text-lg max-w-2xl leading-relaxed">
                Describe your Final Year Project, tech stack, and internships naturally in{" "}
                <span className="text-white font-semibold">English, Urdu, or Roman Urdu</span>. VoxResume transforms your voice into verified, ATS-compliant English CVs and prepares you for real technical interviews.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  onClick={() => onOpenAuth("signup")}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-sm transition cursor-pointer"
                >
                  <Mic className="w-4 h-4" /> Create Free Account
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={onEnterDemo}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold text-sm transition cursor-pointer"
                >
                  Launch Instant Demo
                </button>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-800 max-w-lg">
                <div>
                  <div className="text-2xl font-extrabold text-teal-400">&lt;15 min</div>
                  <div className="text-xs text-slate-400">Voice to ATS PDF</div>
                </div>
                <div>
                  <div className="text-2xl font-extrabold text-indigo-300">PKR 500</div>
                  <div className="text-xs text-slate-400">vs. $25+ Global Tools</div>
                </div>
                <div>
                  <div className="text-2xl font-extrabold text-white">100%</div>
                  <div className="text-xs text-slate-400">Fact-Verified Gate</div>
                </div>
              </div>
            </div>

            {/* Product Preview Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-slate-950 border border-slate-800 p-5 shadow-2xl space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <span className="text-xs font-mono text-slate-400">voxresume.pk/studio</span>
                  <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-teal-500/20 text-teal-300 font-semibold">
                    Roman Urdu → English ATS
                  </span>
                </div>

                <div className="rounded-xl bg-slate-900 p-3.5 border border-slate-800 space-y-1.5">
                  <div className="flex items-center justify-between text-xs text-teal-300 font-semibold">
                    <span className="flex items-center gap-1.5"><Mic className="w-3.5 h-3.5" /> Spoken Input</span>
                    <span className="text-slate-400">0:14s</span>
                  </div>
                  <p className="text-xs text-slate-300 italic leading-relaxed">
                    "Mera FYP SmartTraffic AI hai jo humne YOLOv8 aur FastAPI mein banaya. Lahore ke 4 signals ki live feed pe congestion detect karta hai..."
                  </p>
                </div>

                <div className="flex justify-center">
                  <span className="px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-500/30 text-[11px] text-indigo-200 font-medium flex items-center gap-1.5">
                    <Cpu className="w-3 h-3" /> Whisper STT + X-Y-Z AI + Human Verify
                  </span>
                </div>

                <div className="rounded-xl bg-white text-slate-900 p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold">SmartTraffic AI — FYP</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                      ATS Match: 92%
                    </span>
                  </div>
                  <ul className="text-[11px] text-slate-700 space-y-1 list-disc pl-4">
                    <li>Engineered real-time vehicle detection using <b>YOLOv8</b> &amp; <b>OpenCV</b> across 4 Lahore camera feeds.</li>
                    <li>Architected <b>FastAPI</b> WebSocket endpoints streaming telemetry at <b>&lt;180ms</b> latency.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-3xl font-extrabold tracking-tight">Everything Tech Graduates Need to Get Shortlisted</h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Designed specifically around Pakistani university CS/SE/IT hiring realities—from Rozee.pk ATS filters to technical interviews.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: Globe2, title: "Urdu & Roman Urdu Voice", desc: "Speak naturally in Urdu, Roman Urdu, or English. Always outputs polished English CVs." },
              { icon: ShieldCheck, title: "Zero-Hallucination Gate", desc: "Mandatory review screen ensures every metric and project claim is 100% factual." },
              { icon: FileCheck2, title: "ATS Templates & JD Match", desc: "Single-column PDF & Word exports tailored to Systems Ltd, Arbisoft, and 10Pearls JDs." },
              { icon: MessageSquareCode, title: "Resume-Linked Interview Coach", desc: "Practice Technical, HR, and Behavioral questions generated directly from your projects." },
            ].map((f, i) => (
              <div key={i} className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-teal-400 flex items-center justify-center">
                  <f.icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-base">{f.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 md:p-10 space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-2xl md:text-3xl font-extrabold">How VoxResume Works</h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">From spoken FYP story to verified resume and interview readiness in 3 steps.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { step: "01", title: "Speak or Type Your Background", desc: "Use voice or guided forms in English, Urdu, or Roman Urdu—even if you have zero prior internships." },
              { step: "02", title: "Verify & Tailor to Target JD", desc: "Approve AI-structured Google X-Y-Z bullets, pick an ATS template, check keyword gaps, and export PDF/DOCX." },
              { step: "03", title: "Practice Voice Mock Interviews", desc: "Answer Technical, HR, and Behavioral questions generated from your resume with instant bilingual feedback." },
            ].map((s) => (
              <div key={s.step} className="rounded-2xl bg-slate-50 dark:bg-slate-800/60 p-6 border border-slate-200 dark:border-slate-700 space-y-2">
                <span className="text-xs font-extrabold text-teal-600 dark:text-teal-400">STEP {s.step}</span>
                <h3 className="font-bold text-base">{s.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-extrabold">Student-Friendly Local Pricing</h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">90% more affordable than $25/month international resume builders. Pay via JazzCash or Easypaisa.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: "Free Starter",
                price: "PKR 0",
                sub: "Forever free tier",
                features: ["1 verified resume draft", "English, Urdu & Roman Urdu input", "Single-column ATS PDF export", "1 sample mock interview"],
                cta: "Start Free",
                highlight: false,
              },
              {
                name: "Student Pro Pass",
                price: "PKR 500",
                sub: "per month • cancel anytime",
                features: ["Unlimited resumes & versions", "All 3 ATS-safe templates + Word export", "Unlimited JD matching & AI bullet upgrades", "5 AI voice mock interviews / month"],
                cta: "Get Student Pro",
                highlight: true,
              },
              {
                name: "University CPO Licence",
                price: "PKR 300",
                sub: "per student / year (100+ seats)",
                features: ["Full Pro access for entire graduating batch", "Placement Office cohort readiness tracking", "Bulk campus CSV onboarding", "Dedicated campus clinic workshop"],
                cta: "Request Pilot",
                highlight: false,
              },
            ].map((plan, i) => (
              <div
                key={i}
                className={`rounded-2xl p-6 border flex flex-col justify-between space-y-6 ${
                  plan.highlight
                    ? "bg-slate-900 text-white border-indigo-500 shadow-xl"
                    : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800"
                }`}
              >
                <div className="space-y-4">
                  <div>
                    <h3 className="font-bold text-lg">{plan.name}</h3>
                    <div className="text-3xl font-extrabold mt-2">{plan.price}</div>
                    <div className={`text-xs ${plan.highlight ? "text-slate-400" : "text-slate-500"}`}>{plan.sub}</div>
                  </div>
                  <ul className="space-y-2.5 text-sm">
                    {plan.features.map((ft, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check className={`w-4 h-4 mt-0.5 shrink-0 ${plan.highlight ? "text-teal-400" : "text-teal-600"}`} />
                        <span>{ft}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  onClick={() => onOpenAuth("signup")}
                  className={`w-full py-2.5 rounded-xl font-bold text-sm transition cursor-pointer ${
                    plan.highlight
                      ? "bg-teal-500 hover:bg-teal-400 text-slate-950"
                      : "bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700"
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* FAQs */}
        <section id="faqs" className="max-w-3xl mx-auto space-y-5">
          <h2 className="text-2xl md:text-3xl font-extrabold text-center">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {FAQS.map((item, idx) => (
              <div key={idx} className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-semibold text-sm cursor-pointer"
                >
                  <span>{item.q}</span>
                  <ChevronDown className={`w-4 h-4 shrink-0 transition-transform ${openFaq === idx ? "rotate-180" : ""}`} />
                </button>
                {openFaq === idx && (
                  <div className="px-5 pb-4 text-sm text-slate-600 dark:text-slate-400 leading-relaxed border-t border-slate-100 dark:border-slate-800 pt-3">
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-3">
            <img src="/assets/VoxResume_Logo_Icon.png" alt="VoxResume" className="h-6 w-6 rounded" />
            <span>© 2026 VoxResume • FCIT Entrepreneurship Pitch Prototype (Lahore, Pakistan)</span>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => onOpenAuth("signin")} className="hover:text-slate-900 dark:hover:text-white cursor-pointer">Sign In</button>
            <button onClick={onEnterDemo} className="hover:text-slate-900 dark:hover:text-white cursor-pointer">Live Demo</button>
          </div>
        </div>
      </footer>
    </div>
  );
}
