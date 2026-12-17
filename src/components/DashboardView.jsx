import React from "react";
import { Mic, FileText, Sparkles, MessageSquare, CheckCircle2, Clock, TrendingUp, ArrowUpRight, Target, FolderKanban } from "lucide-react";

export default function DashboardView({ resumes, activeResume, onSelectResume, atsScore, interviewHistory, selectedJD, onNavigate }) {
  const projectCount = activeResume.projects.length;
  const skillCount =
    activeResume.skills.languages.length + activeResume.skills.frameworks.length + activeResume.skills.tools.length;
  const completionPct = Math.min(
    100,
    55 + projectCount * 10 + (activeResume.experience.length > 0 ? 15 : 0) + (skillCount >= 10 ? 10 : 0)
  );

  const avgInterviewScore =
    interviewHistory.length > 0
      ? Math.round(interviewHistory.reduce((acc, item) => acc + item.score, 0) / interviewHistory.length)
      : 82;

  return (
    <div className="space-y-6 pb-10">
      {/* Welcome Banner */}
      <div className="rounded-2xl bg-slate-900 dark:bg-slate-900 text-white p-6 md:p-7 flex flex-col md:flex-row md:items-center justify-between gap-6 border border-slate-800 shadow-sm">
        <div className="space-y-1.5">
          <div className="text-xs font-semibold uppercase tracking-wider text-teal-400">
            Student Career Workspace • {activeResume.education[0]?.university || "PUCIT Lahore"}
          </div>
          <h1 className="text-2xl md:text-3xl font-bold">Welcome back, {activeResume.fullName}</h1>
          <p className="text-sm text-slate-300">
            Active CV: <span className="text-white font-semibold">{activeResume.name}</span> • Target:{" "}
            <span className="text-teal-300 font-semibold">{selectedJD.role}</span>
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => onNavigate("voice")}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-sm transition cursor-pointer"
          >
            <Mic className="w-4 h-4" /> Voice / Written Input
          </button>
          <button
            onClick={() => onNavigate("resume")}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold text-sm transition cursor-pointer"
          >
            <FileText className="w-4 h-4" /> Open Resume Builder
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span>PROFILE COMPLETION</span>
            <CheckCircle2 className="w-4 h-4 text-teal-600" />
          </div>
          <div className="flex items-end justify-between">
            <span className="text-3xl font-extrabold">{completionPct}%</span>
            <span className="text-xs font-medium text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/50 px-2 py-0.5 rounded-full">
              Export Ready
            </span>
          </div>
          <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div className="h-full bg-teal-500 rounded-full transition-all duration-500" style={{ width: `${completionPct}%` }} />
          </div>
        </div>

        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span>SIMULATED ATS SCORE</span>
            <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          </div>
          <div className="flex items-end justify-between">
            <span className="text-3xl font-extrabold">{atsScore}/100</span>
            <span className="text-xs font-medium text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/50 px-2 py-0.5 rounded-full">
              {atsScore >= 85 ? "Strong Match" : "Needs Tailoring"}
            </span>
          </div>
          <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div className="h-full bg-indigo-600 rounded-full transition-all duration-500" style={{ width: `${atsScore}%` }} />
          </div>
        </div>

        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span>INTERVIEW READINESS</span>
            <TrendingUp className="w-4 h-4 text-violet-600 dark:text-violet-400" />
          </div>
          <div className="flex items-end justify-between">
            <span className="text-3xl font-extrabold">{avgInterviewScore}%</span>
            <span className="text-xs font-medium text-violet-700 dark:text-violet-300 bg-violet-50 dark:bg-violet-950/50 px-2 py-0.5 rounded-full">
              {interviewHistory.length} Sessions
            </span>
          </div>
          <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div className="h-full bg-violet-600 rounded-full transition-all duration-500" style={{ width: `${avgInterviewScore}%` }} />
          </div>
        </div>

        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span>SAVED RESUMES</span>
            <FolderKanban className="w-4 h-4 text-amber-600 dark:text-amber-400" />
          </div>
          <div className="flex items-end justify-between">
            <span className="text-3xl font-extrabold">{resumes.length}</span>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">{projectCount} Projects • {skillCount} Skills</span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">Template: {activeResume.template}</p>
        </div>
      </div>

      {/* Saved Resumes Quick Switcher */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold">Your Saved Resumes</h2>
          <button
            onClick={() => onNavigate("resume")}
            className="text-xs font-bold text-indigo-600 dark:text-teal-400 hover:underline cursor-pointer"
          >
            Manage All Resumes →
          </button>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {resumes.map((r) => {
            const isCurrent = r.id === activeResume.id;
            return (
              <div
                key={r.id}
                onClick={() => {
                  onSelectResume(r.id);
                  onNavigate("resume");
                }}
                className={`p-4 rounded-xl border transition cursor-pointer ${
                  isCurrent
                    ? "border-teal-500 bg-teal-50/40 dark:bg-teal-950/20"
                    : "border-slate-200 dark:border-slate-800 hover:border-indigo-400"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm">{r.name}</span>
                  {isCurrent && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-teal-500/20 text-teal-700 dark:text-teal-300">
                      Active
                    </span>
                  )}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {r.projects.length} projects • Updated {r.updatedAt}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick Actions + Recent Activity */}
      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-4">
          <h2 className="text-base font-bold">Quick Actions</h2>
          <div className="grid sm:grid-cols-2 gap-3.5">
            {[
              {
                title: "Speak in Urdu / Roman Urdu",
                desc: "Record or type a project and convert it into ATS English bullets.",
                icon: Mic,
                badge: "2 min",
                onClick: () => onNavigate("voice"),
              },
              {
                title: "Edit & Export Resume",
                desc: "Reorder sections, switch ATS templates, and export PDF/Word.",
                icon: FileText,
                badge: "3 Templates",
                onClick: () => onNavigate("resume"),
              },
              {
                title: "AI Insights & JD Match",
                desc: "Analyze skill gaps against Systems Ltd, 10Pearls, or custom JDs.",
                icon: Target,
                badge: `${atsScore}% ATS`,
                onClick: () => onNavigate("ai"),
              },
              {
                title: "Mock Interview Coach",
                desc: "Practice Technical, HR, and Behavioral rounds linked to your CV.",
                icon: MessageSquare,
                badge: "STAR + Tech",
                onClick: () => onNavigate("interview"),
              },
            ].map((act, i) => (
              <button
                key={i}
                onClick={act.onClick}
                className="text-left p-4 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-indigo-400 hover:bg-indigo-50/40 dark:hover:bg-slate-800/70 transition group cursor-pointer"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
                    <act.icon className="w-4 h-4" />
                  </div>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                    {act.badge}
                  </span>
                </div>
                <div className="font-bold text-sm flex items-center justify-between">
                  {act.title}
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-500" />
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">{act.desc}</p>
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold">Recent Activity</h2>
            <Clock className="w-4 h-4 text-slate-400" />
          </div>
          <div className="space-y-3.5">
            {[
              {
                title: `Active CV: ${activeResume.name}`,
                meta: "Human-verified bullets • ATS ready",
                time: activeResume.updatedAt,
                dot: "bg-teal-500",
              },
              {
                title: `Target JD: ${selectedJD.company}`,
                meta: `Role: ${selectedJD.role}`,
                time: "Today",
                dot: "bg-indigo-500",
              },
              ...interviewHistory.slice(0, 2).map((h) => ({
                title: `Mock Interview: ${h.category} (${h.difficulty})`,
                meta: `Score: ${h.score}% — ${h.feedbackShort}`,
                time: h.time,
                dot: "bg-violet-500",
              })),
            ].map((log, i) => (
              <div key={i} className="flex items-start gap-3 pb-3 border-b border-slate-100 dark:border-slate-800 last:border-none last:pb-0">
                <span className={`w-2.5 h-2.5 rounded-full mt-1.5 shrink-0 ${log.dot}`} />
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-semibold truncate">{log.title}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">{log.meta}</div>
                </div>
                <span className="text-[11px] text-slate-400 shrink-0">{log.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
