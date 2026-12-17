import React, { useState } from "react";
import { Sparkles, Target, CheckCircle2, AlertTriangle, Wand2, ArrowRight } from "lucide-react";
import { TARGET_JDS } from "../data/voxData";

export default function AIInsightsView({ activeResume, updateActiveResume, selectedJD, setSelectedJD, atsScore, notify }) {
  const [customJDText, setCustomJDText] = useState("");
  const [enhancedIds, setEnhancedIds] = useState({});

  const allUserSkillsLower = [
    ...activeResume.skills.languages,
    ...activeResume.skills.frameworks,
    ...activeResume.skills.tools,
  ].map((s) => s.toLowerCase());

  const resumeFullText = JSON.stringify(activeResume).toLowerCase();

  // Extract keywords from custom JD if provided, else use preset
  const activeKeywords = customJDText.trim()
    ? ["Python", "React", "TypeScript", "Node.js", "FastAPI", "SQL", "Docker", "Git", "REST APIs", "AWS"].filter((k) =>
        customJDText.toLowerCase().includes(k.toLowerCase())
      )
    : selectedJD.requiredSkills;

  const evalKeywords = activeKeywords.length > 0 ? activeKeywords : selectedJD.requiredSkills;

  const matchedSkills = evalKeywords.filter(
    (req) => allUserSkillsLower.includes(req.toLowerCase()) || resumeFullText.includes(req.toLowerCase())
  );
  const missingSkills = evalKeywords.filter(
    (req) => !allUserSkillsLower.includes(req.toLowerCase()) && !resumeFullText.includes(req.toLowerCase())
  );

  const handleAddSkill = (skill) => {
    updateActiveResume((prev) => ({
      ...prev,
      skills: { ...prev.skills, tools: [...prev.skills.tools, skill] },
    }));
    notify(`Added "${skill}" to Technical Skills`);
  };

  const handleApplyUpgrade = (projId) => {
    updateActiveResume((prev) => ({
      ...prev,
      projects: prev.projects.map((p) =>
        p.id === projId && p.aiImprovedBullets ? { ...p, bullets: [...p.aiImprovedBullets] } : p
      ),
    }));
    setEnhancedIds((prev) => ({ ...prev, [projId]: true }));
    notify("Applied AI X-Y-Z enhancement to resume");
  };

  const handleTailorResume = () => {
    updateActiveResume((prev) => ({
      ...prev,
      headline: `${prev.headline.split("|")[0].trim()} | Targeting ${selectedJD.role}`,
      summary: `Final-year BS Computer Science student with hands-on experience in ${matchedSkills
        .slice(0, 5)
        .join(", ")}. Proven track record building production-grade AI and web applications; tailored for ${selectedJD.role} at ${selectedJD.company}.`,
    }));
    notify(`Resume tailored for ${selectedJD.company}`);
  };

  return (
    <div className="space-y-6 pb-12">
      <div>
        <h1 className="text-2xl font-bold">AI Insights, JD Matching &amp; Skill-Gap Analysis</h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Optimize <b>{activeResume.name}</b> for Pakistani &amp; remote tech roles with ATS scoring, grammar upgrades, and keyword gap checks.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        {/* Left: JD Matching & Skill Gap */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold flex items-center gap-2">
              <Target className="w-4 h-4 text-teal-600" /> Job Description Matcher
            </h2>
            <span className="px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-xs font-extrabold">
              ATS Match: {atsScore}/100
            </span>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">Select Target Tech Job Preset</label>
            <select
              value={selectedJD.id}
              onChange={(e) => {
                setSelectedJD(TARGET_JDS.find((j) => j.id === e.target.value));
                setCustomJDText("");
              }}
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs font-semibold"
            >
              {TARGET_JDS.map((jd) => (
                <option key={jd.id} value={jd.id}>
                  {jd.company} — {jd.role}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">Or Paste Any Custom Job Description</label>
            <textarea
              rows={3}
              value={customJDText}
              onChange={(e) => setCustomJDText(e.target.value)}
              placeholder={selectedJD.description}
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-3 text-xs"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 p-4 space-y-2">
              <div className="text-xs font-bold text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" /> Matched Keywords ({matchedSkills.length}/{evalKeywords.length})
              </div>
              <div className="flex flex-wrap gap-1.5">
                {matchedSkills.map((s) => (
                  <span key={s} className="px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-200 text-[11px] font-semibold">
                    ✓ {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 p-4 space-y-2">
              <div className="text-xs font-bold text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4" /> Skill-Gap Analysis ({missingSkills.length} missing)
              </div>
              {missingSkills.length === 0 ? (
                <p className="text-xs text-emerald-700 dark:text-emerald-300">All target keywords matched!</p>
              ) : (
                <div className="flex flex-wrap gap-1.5">
                  {missingSkills.map((s) => (
                    <button
                      key={s}
                      onClick={() => handleAddSkill(s)}
                      className="px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-900/60 hover:bg-amber-200 text-amber-900 dark:text-amber-100 text-[11px] font-semibold cursor-pointer"
                    >
                      + {s}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <button
            onClick={handleTailorResume}
            className="w-full py-2.5 rounded-xl bg-slate-900 dark:bg-teal-500 hover:bg-slate-800 dark:hover:bg-teal-400 text-white dark:text-slate-950 font-bold text-xs inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <Wand2 className="w-4 h-4" /> Auto-Tailor Summary &amp; Headline to {selectedJD.company}
          </button>
        </div>

        {/* Right: AI Grammar & Project Bullet Upgrades */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
          <h2 className="text-base font-bold flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-indigo-600 dark:text-teal-400" /> AI Bullet &amp; Grammar Upgrades
          </h2>
          {activeResume.projects
            .filter((p) => p.aiImprovedBullets)
            .map((proj) => (
              <div key={proj.id} className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-4 space-y-2.5">
                <div className="text-xs font-bold">{proj.title}</div>
                <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-1 list-disc pl-4">
                  {proj.aiImprovedBullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
                <button
                  onClick={() => handleApplyUpgrade(proj.id)}
                  disabled={enhancedIds[proj.id]}
                  className="w-full py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:bg-emerald-600 text-white text-xs font-bold cursor-pointer"
                >
                  {enhancedIds[proj.id] ? "✓ Applied to Resume" : "Apply Grammar & Impact Upgrade"}
                </button>
              </div>
            ))}

          <div className="rounded-xl border border-slate-200 dark:border-slate-700 p-4 space-y-2">
            <div className="text-xs font-bold">ATS Improvement Tips</div>
            <ul className="text-xs text-slate-600 dark:text-slate-400 space-y-1.5 list-disc pl-4">
              {selectedJD.missingTips.map((tip, i) => (
                <li key={i}>{tip}</li>
              ))}
              <li>Avoid multi-column graphics or skill-progress bars—use clean text headings.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
