import React, { useState } from "react";
import { Mic, FileText, ArrowRight, CheckCircle2 } from "lucide-react";

export default function OnboardingView({ userName, onComplete }) {
  const [step, setStep] = useState(1);
  const [degree, setDegree] = useState("BS Computer Science (7th Semester)");
  const [targetRole, setTargetRole] = useState("Associate Software Engineer (Full-Stack)");
  const [preferredLang, setPreferredLang] = useState("Roman Urdu");

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-xl rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-7 shadow-xl space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <img src="/assets/VoxResume_Logo_Icon.png" alt="VoxResume" className="w-8 h-8 rounded-lg" />
            <span className="font-bold text-sm text-slate-900 dark:text-white">Quick Setup ({step}/3)</span>
          </div>
          <div className="flex gap-1.5">
            {[1, 2, 3].map((s) => (
              <span
                key={s}
                className={`h-1.5 w-8 rounded-full ${s <= step ? "bg-teal-500" : "bg-slate-200 dark:bg-slate-700"}`}
              />
            ))}
          </div>
        </div>

        {step === 1 && (
          <div className="space-y-4">
            <div>
              <h2 className="text-xl font-extrabold">Welcome, {userName}! What are you targeting?</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                We tailor ATS keywords and interview questions to your computing discipline.
              </p>
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">Current Degree / Status</label>
                <select
                  value={degree}
                  onChange={(e) => setDegree(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2.5 text-sm"
                >
                  <option>BS Computer Science (7th Semester)</option>
                  <option>BS Software Engineering (Final Year)</option>
                  <option>BS Data Science / AI (Fresh Graduate)</option>
                  <option>BS Information Technology (7th Semester)</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">Primary Target Role</label>
                <select
                  value={targetRole}
                  onChange={(e) => setTargetRole(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2.5 text-sm"
                >
                  <option>Associate Software Engineer (Full-Stack)</option>
                  <option>Junior AI / Python Engineer</option>
                  <option>Software Engineer Intern — Frontend</option>
                  <option>Backend / Cloud DevOps Intern</option>
                </select>
              </div>
            </div>
            <button
              onClick={() => setStep(2)}
              className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              Continue <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <div>
              <h2 className="text-xl font-extrabold">Choose your comfortable input language</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Regardless of how you speak or type, your generated CV is always formatted in professional English.
              </p>
            </div>
            <div className="grid gap-2.5">
              {[
                { id: "Roman Urdu", label: "Roman Urdu (Mixed Urdu + English)", desc: "Ideal for explaining FYPs naturally (e.g. 'Mera FYP FastAPI pe hai...')" },
                { id: "Urdu", label: "Urdu (اردو)", desc: "Speak or type in Urdu script; VoxResume translates to ATS English." },
                { id: "English", label: "English", desc: "Speak or type directly in English for X-Y-Z bullet optimization." },
              ].map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setPreferredLang(opt.id)}
                  className={`text-left p-4 rounded-xl border transition cursor-pointer ${
                    preferredLang === opt.id
                      ? "border-teal-500 bg-teal-50/70 dark:bg-teal-950/30"
                      : "border-slate-200 dark:border-slate-700"
                  }`}
                >
                  <div className="flex items-center justify-between font-bold text-sm">
                    <span>{opt.label}</span>
                    {preferredLang === opt.id && <CheckCircle2 className="w-4 h-4 text-teal-600" />}
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{opt.desc}</p>
                </button>
              ))}
            </div>
            <div className="flex gap-3">
              <button onClick={() => setStep(1)} className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-semibold cursor-pointer">
                Back
              </button>
              <button
                onClick={() => setStep(3)}
                className="flex-1 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                Continue <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <div>
              <h2 className="text-xl font-extrabold">How would you like to start?</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                You can switch freely between Dashboard, Voice Input, and Resume Builder anytime.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              <button
                onClick={() => onComplete("voice", { degree, targetRole, preferredLang })}
                className="p-4 rounded-xl border-2 border-teal-500 bg-teal-50/50 dark:bg-teal-950/20 text-left space-y-2 hover:shadow-md transition cursor-pointer"
              >
                <Mic className="w-6 h-6 text-teal-600" />
                <div className="font-bold text-sm">Start with Voice Input</div>
                <p className="text-xs text-slate-600 dark:text-slate-400">Record in {preferredLang} and watch AI structure your CV.</p>
              </button>
              <button
                onClick={() => onComplete("dashboard", { degree, targetRole, preferredLang })}
                className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 text-left space-y-2 hover:border-indigo-400 transition cursor-pointer"
              >
                <FileText className="w-6 h-6 text-indigo-600" />
                <div className="font-bold text-sm">Go to Dashboard</div>
                <p className="text-xs text-slate-600 dark:text-slate-400">Explore your saved CVs, ATS score, and interview coach.</p>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
