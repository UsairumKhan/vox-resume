import React, { useState } from "react";
import {
  Printer, Download, Plus, Trash2, Copy, ArrowUp, ArrowDown,
  LayoutTemplate, Eye, EyeOff, CheckCircle2
} from "lucide-react";

const SECTION_LABELS = {
  summary: "Objective Summary",
  education: "Education",
  skills: "Technical Skills",
  experience: "Experience & Internships",
  projects: "Academic & Personal Projects",
  achievements: "Achievements & Awards",
  certifications: "Certifications",
  extracurricular: "Extracurricular Activities",
  volunteer: "Volunteer Experience",
  hobbies: "Hobbies & Interests",
};

export default function ResumeBuilderView({
  resumes,
  activeResume,
  onSelectResume,
  onCreateResume,
  onDuplicateResume,
  onDeleteResume,
  updateActiveResume,
  atsScore,
  notify,
}) {
  const [editTab, setEditTab] = useState("personal");
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  // Quick input states
  const [newSkill, setNewSkill] = useState({ category: "tools", value: "" });
  const [newListItem, setNewListItem] = useState("");

  const handleToggleSection = (key) => {
    updateActiveResume((prev) => ({
      ...prev,
      enabledSections: { ...prev.enabledSections, [key]: !prev.enabledSections[key] },
    }));
  };

  const handleMoveSection = (idx, dir) => {
    const target = idx + dir;
    if (target < 0 || target >= activeResume.sectionOrder.length) return;
    updateActiveResume((prev) => {
      const next = [...prev.sectionOrder];
      [next[idx], next[target]] = [next[target], next[idx]];
      return { ...prev, sectionOrder: next };
    });
  };

  const handleAddEducation = () => {
    updateActiveResume((prev) => ({
      ...prev,
      education: [
        ...prev.education,
        {
          id: `edu-${Date.now()}`,
          university: "University Name",
          degree: "B.S.",
          field: "Computer Science",
          graduationYear: "2027",
          cgpa: "3.50 / 4.00",
          coursework: "Algorithms, Databases, Web Engineering",
        },
      ],
    }));
  };

  const handleAddProject = () => {
    updateActiveResume((prev) => ({
      ...prev,
      projects: [
        ...prev.projects,
        {
          id: `proj-${Date.now()}`,
          title: "New Technical Project",
          tech: "React, Node.js, PostgreSQL",
          date: "2026",
          bullets: ["Designed and built core application features with clean modular architecture."],
        },
      ],
    }));
  };

  const handleAddExperience = () => {
    updateActiveResume((prev) => ({
      ...prev,
      enabledSections: { ...prev.enabledSections, experience: true },
      experience: [
        ...prev.experience,
        {
          id: `exp-${Date.now()}`,
          role: "Software Engineering Intern",
          company: "Lahore Tech Studio",
          duration: "Summer 2026",
          bullets: ["Developed and tested REST APIs and frontend UI components."],
        },
      ],
    }));
  };

  const handleAddSkill = (e) => {
    e.preventDefault();
    if (!newSkill.value.trim()) return;
    updateActiveResume((prev) => ({
      ...prev,
      skills: {
        ...prev.skills,
        [newSkill.category]: [...prev.skills[newSkill.category], newSkill.value.trim()],
      },
    }));
    setNewSkill({ ...newSkill, value: "" });
  };

  const handleAddSimpleItem = (sectionKey) => {
    if (!newListItem.trim()) return;
    updateActiveResume((prev) => ({
      ...prev,
      enabledSections: { ...prev.enabledSections, [sectionKey]: true },
      [sectionKey]: [...prev[sectionKey], newListItem.trim()],
    }));
    setNewListItem("");
  };

  const handleDownloadWord = () => {
    const htmlContent = document.getElementById("resume-print-area")?.innerHTML || "";
    const blob = new Blob(
      [`<html><head><meta charset="utf-8"><title>${activeResume.fullName} CV</title></head><body style="font-family:Arial,sans-serif;">${htmlContent}</body></html>`],
      { type: "application/msword" }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${activeResume.fullName.replace(/\s+/g, "_")}_${activeResume.name.replace(/\s+/g, "_")}.doc`;
    a.click();
    URL.revokeObjectURL(url);
    notify("Downloaded ATS Word (.doc) resume");
  };

  const renderPreviewSection = (key) => {
    if (!activeResume.enabledSections[key]) return null;
    const isModern = activeResume.template === "modern-tech";
    const hClass = `text-[11px] font-bold uppercase tracking-wider pb-0.5 mb-1.5 border-b ${
      isModern ? "text-indigo-700 border-indigo-200" : "text-slate-900 border-slate-400"
    }`;

    switch (key) {
      case "summary":
        return (
          <div key={key}>
            <h3 className={hClass}>Objective Summary</h3>
            <p className="text-slate-700">{activeResume.summary}</p>
          </div>
        );
      case "education":
        return (
          <div key={key}>
            <h3 className={hClass}>Education</h3>
            <div className="space-y-2">
              {activeResume.education.map((edu) => (
                <div key={edu.id}>
                  <div className="flex justify-between font-bold text-slate-900">
                    <span>{edu.degree} {edu.field}, {edu.university}</span>
                    <span className="font-normal text-slate-600">{edu.graduationYear}</span>
                  </div>
                  <div className="text-[11px] text-slate-700">
                    <span className="font-semibold">CGPA / Grade:</span> {edu.cgpa}
                    {edu.coursework ? ` • Relevant coursework: ${edu.coursework}` : ""}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case "skills":
        return (
          <div key={key}>
            <h3 className={hClass}>Technical Skills</h3>
            <div className="space-y-0.5 text-slate-700">
              <div><span className="font-bold text-slate-900">Languages:</span> {activeResume.skills.languages.join(", ")}</div>
              <div><span className="font-bold text-slate-900">Frameworks &amp; Libraries:</span> {activeResume.skills.frameworks.join(", ")}</div>
              <div><span className="font-bold text-slate-900">Tools &amp; Databases:</span> {activeResume.skills.tools.join(", ")}</div>
              {activeResume.skills.softSkills?.length > 0 && (
                <div><span className="font-bold text-slate-900">Soft Skills:</span> {activeResume.skills.softSkills.join(", ")}</div>
              )}
              {activeResume.skills.spokenLanguages?.length > 0 && (
                <div><span className="font-bold text-slate-900">Spoken Languages:</span> {activeResume.skills.spokenLanguages.join(", ")}</div>
              )}
            </div>
          </div>
        );
      case "experience":
        if (activeResume.experience.length === 0) return null;
        return (
          <div key={key}>
            <h3 className={hClass}>Experience</h3>
            <div className="space-y-2">
              {activeResume.experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between font-bold text-slate-900">
                    <span>{exp.role} — {exp.company}</span>
                    <span className="font-normal text-slate-600">{exp.duration}</span>
                  </div>
                  <ul className="list-disc pl-5 mt-0.5 space-y-0.5 text-slate-700">
                    {exp.bullets.map((b, i) => <li key={i}>{b}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        );
      case "projects":
        return (
          <div key={key}>
            <h3 className={hClass}>Projects</h3>
            <div className="space-y-2">
              {activeResume.projects.map((proj) => (
                <div key={proj.id}>
                  <div className="flex justify-between font-bold text-slate-900">
                    <span>{proj.title}</span>
                    <span className="font-normal text-slate-600">{proj.date}</span>
                  </div>
                  <div className="text-[11px] italic text-slate-600">{proj.tech}</div>
                  <ul className="list-disc pl-5 mt-0.5 space-y-0.5 text-slate-700">
                    {proj.bullets.map((b, i) => <li key={i}>{b}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        );
      default: {
        const items = activeResume[key] || [];
        if (items.length === 0) return null;
        return (
          <div key={key}>
            <h3 className={hClass}>{SECTION_LABELS[key]}</h3>
            <ul className="list-disc pl-5 space-y-0.5 text-slate-700">
              {items.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
          </div>
        );
      }
    }
  };

  return (
    <div className="space-y-5 pb-12">
      {/* Multi-Resume Manager + Export Bar */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={activeResume.id}
            onChange={(e) => onSelectResume(e.target.value)}
            className="rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs font-bold"
          >
            {resumes.map((r) => (
              <option key={r.id} value={r.id}>{r.name}</option>
            ))}
          </select>
          <button
            onClick={onCreateResume}
            className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-xs font-semibold cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> New CV
          </button>
          <button
            onClick={() => onDuplicateResume(activeResume.id)}
            className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-xs font-semibold cursor-pointer"
          >
            <Copy className="w-3.5 h-3.5" /> Duplicate
          </button>
          {resumes.length > 1 && (
            <button
              onClick={() => setConfirmDeleteId(activeResume.id)}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 text-xs font-semibold cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" /> Delete
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-1.5 text-xs">
            <LayoutTemplate className="w-4 h-4 text-slate-500" />
            <select
              value={activeResume.template}
              onChange={(e) => updateActiveResume((prev) => ({ ...prev, template: e.target.value }))}
              className="font-semibold bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-2.5 py-1.5"
            >
              <option value="ats-classic">ATS Classic (Sample Format)</option>
              <option value="modern-tech">Modern Tech Accent</option>
              <option value="compact-silicon">Compact Silicon</option>
            </select>
          </div>
          <span className="px-2.5 py-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 text-xs font-bold">
            ATS: {atsScore}/100
          </span>
          <button
            onClick={handleDownloadWord}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" /> Word (.doc)
          </button>
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" /> Export PDF
          </button>
        </div>
      </div>

      {/* Delete Confirmation Dialog */}
      {confirmDeleteId && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-6 max-w-sm w-full space-y-4 shadow-2xl">
            <h3 className="font-bold text-base">Delete "{activeResume.name}"?</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">This action removes this saved resume version from your workspace.</p>
            <div className="flex justify-end gap-2">
              <button onClick={() => setConfirmDeleteId(null)} className="px-4 py-2 rounded-lg border text-xs font-semibold cursor-pointer">Cancel</button>
              <button
                onClick={() => {
                  onDeleteResume(confirmDeleteId);
                  setConfirmDeleteId(null);
                }}
                className="px-4 py-2 rounded-lg bg-rose-600 text-white text-xs font-bold cursor-pointer"
              >
                Delete Resume
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Split Guided Editor + Live Preview */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-4">
          {/* Guided Section Tabs */}
          <div className="flex flex-wrap gap-1.5 border-b border-slate-200 dark:border-slate-800 pb-3">
            {[
              { id: "personal", label: "Personal" },
              { id: "education", label: "Education" },
              { id: "skills", label: "Tech Skills" },
              { id: "exp", label: "Experience & Projects" },
              { id: "optional", label: "Optional & Order" },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setEditTab(t.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                  editTab === t.id
                    ? "bg-indigo-600 text-white"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {editTab === "personal" && (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-2.5">
                <input
                  value={activeResume.fullName}
                  onChange={(e) => updateActiveResume((p) => ({ ...p, fullName: e.target.value }))}
                  placeholder="Full Name"
                  className="col-span-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-xs font-semibold"
                />
                <input
                  value={activeResume.headline}
                  onChange={(e) => updateActiveResume((p) => ({ ...p, headline: e.target.value }))}
                  placeholder="Professional Title"
                  className="col-span-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-xs"
                />
                <input
                  value={activeResume.email}
                  onChange={(e) => updateActiveResume((p) => ({ ...p, email: e.target.value }))}
                  placeholder="Email"
                  className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-xs"
                />
                <input
                  value={activeResume.phone}
                  onChange={(e) => updateActiveResume((p) => ({ ...p, phone: e.target.value }))}
                  placeholder="Phone"
                  className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-xs"
                />
                <input
                  value={activeResume.location}
                  onChange={(e) => updateActiveResume((p) => ({ ...p, location: e.target.value }))}
                  placeholder="Location / City"
                  className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-xs"
                />
                <input
                  value={activeResume.linkedin}
                  onChange={(e) => updateActiveResume((p) => ({ ...p, linkedin: e.target.value }))}
                  placeholder="LinkedIn URL"
                  className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-xs"
                />
                <input
                  value={activeResume.github}
                  onChange={(e) => updateActiveResume((p) => ({ ...p, github: e.target.value }))}
                  placeholder="GitHub URL"
                  className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-xs"
                />
                <input
                  value={activeResume.portfolio}
                  onChange={(e) => updateActiveResume((p) => ({ ...p, portfolio: e.target.value }))}
                  placeholder="Portfolio URL"
                  className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-xs"
                />
              </div>
              <textarea
                rows={3}
                value={activeResume.summary}
                onChange={(e) => updateActiveResume((p) => ({ ...p, summary: e.target.value }))}
                placeholder="Objective Summary"
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-xs leading-relaxed"
              />
            </div>
          )}

          {editTab === "education" && (
            <div className="space-y-3">
              {activeResume.education.map((edu, idx) => (
                <div key={edu.id} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold">Education #{idx + 1}</span>
                    {activeResume.education.length > 1 && (
                      <button
                        onClick={() => updateActiveResume((p) => ({ ...p, education: p.education.filter((x) => x.id !== edu.id) }))}
                        className="text-rose-500 text-xs cursor-pointer"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                  <input
                    value={edu.university}
                    onChange={(e) =>
                      updateActiveResume((p) => ({
                        ...p,
                        education: p.education.map((x) => (x.id === edu.id ? { ...x, university: e.target.value } : x)),
                      }))
                    }
                    placeholder="University"
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-2.5 py-1.5 text-xs"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      value={edu.degree}
                      onChange={(e) =>
                        updateActiveResume((p) => ({
                          ...p,
                          education: p.education.map((x) => (x.id === edu.id ? { ...x, degree: e.target.value } : x)),
                        }))
                      }
                      placeholder="Degree (e.g. B.S.)"
                      className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-2.5 py-1.5 text-xs"
                    />
                    <input
                      value={edu.field}
                      onChange={(e) =>
                        updateActiveResume((p) => ({
                          ...p,
                          education: p.education.map((x) => (x.id === edu.id ? { ...x, field: e.target.value } : x)),
                        }))
                      }
                      placeholder="Field of Study"
                      className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-2.5 py-1.5 text-xs"
                    />
                    <input
                      value={edu.graduationYear}
                      onChange={(e) =>
                        updateActiveResume((p) => ({
                          ...p,
                          education: p.education.map((x) => (x.id === edu.id ? { ...x, graduationYear: e.target.value } : x)),
                        }))
                      }
                      placeholder="Graduation Year"
                      className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-2.5 py-1.5 text-xs"
                    />
                    <input
                      value={edu.cgpa}
                      onChange={(e) =>
                        updateActiveResume((p) => ({
                          ...p,
                          education: p.education.map((x) => (x.id === edu.id ? { ...x, cgpa: e.target.value } : x)),
                        }))
                      }
                      placeholder="CGPA / Grade"
                      className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-2.5 py-1.5 text-xs"
                    />
                  </div>
                  <input
                    value={edu.coursework}
                    onChange={(e) =>
                      updateActiveResume((p) => ({
                        ...p,
                        education: p.education.map((x) => (x.id === edu.id ? { ...x, coursework: e.target.value } : x)),
                      }))
                    }
                    placeholder="Relevant Coursework"
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-2.5 py-1.5 text-xs"
                  />
                </div>
              ))}
              <button
                onClick={handleAddEducation}
                className="w-full py-2 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-xs font-bold hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
              >
                + Add Education Entry
              </button>
            </div>
          )}

          {editTab === "skills" && (
            <div className="space-y-4">
              <form onSubmit={handleAddSkill} className="flex gap-2">
                <select
                  value={newSkill.category}
                  onChange={(e) => setNewSkill({ ...newSkill, category: e.target.value })}
                  className="rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2 py-1.5 text-xs font-semibold"
                >
                  <option value="languages">Languages</option>
                  <option value="frameworks">Frameworks</option>
                  <option value="tools">Tools &amp; DBs</option>
                  <option value="softSkills">Soft Skills</option>
                  <option value="spokenLanguages">Spoken Langs</option>
                </select>
                <input
                  value={newSkill.value}
                  onChange={(e) => setNewSkill({ ...newSkill, value: e.target.value })}
                  placeholder="Add item..."
                  className="flex-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-1.5 text-xs"
                />
                <button type="submit" className="px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-teal-500 text-white dark:text-slate-950 text-xs font-bold cursor-pointer">
                  Add
                </button>
              </form>

              {["languages", "frameworks", "tools", "softSkills", "spokenLanguages"].map((cat) => (
                <div key={cat} className="space-y-1.5">
                  <div className="text-[11px] font-bold uppercase text-slate-500">{cat}</div>
                  <div className="flex flex-wrap gap-1.5">
                    {(activeResume.skills[cat] || []).map((item, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-xs"
                      >
                        {item}
                        <button
                          onClick={() =>
                            updateActiveResume((p) => ({
                              ...p,
                              skills: { ...p.skills, [cat]: p.skills[cat].filter((_, idx) => idx !== i) },
                            }))
                          }
                          className="text-slate-400 hover:text-rose-500 cursor-pointer"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {editTab === "exp" && (
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase text-slate-500">Experience / Internships (Skippable)</span>
                  <button onClick={handleAddExperience} className="text-xs font-bold text-indigo-600 dark:text-teal-400 cursor-pointer">
                    + Add Experience
                  </button>
                </div>
                {activeResume.experience.length === 0 ? (
                  <p className="text-xs text-slate-500 italic">No experience added yet—optional for fresh graduates.</p>
                ) : (
                  activeResume.experience.map((exp) => (
                    <div key={exp.id} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1.5">
                      <div className="flex justify-between">
                        <input
                          value={exp.role}
                          onChange={(e) =>
                            updateActiveResume((p) => ({
                              ...p,
                              experience: p.experience.map((x) => (x.id === exp.id ? { ...x, role: e.target.value } : x)),
                            }))
                          }
                          className="font-bold text-xs bg-transparent border-b border-transparent focus:border-indigo-400 outline-none"
                        />
                        <button
                          onClick={() => updateActiveResume((p) => ({ ...p, experience: p.experience.filter((x) => x.id !== exp.id) }))}
                          className="text-rose-500 text-xs cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                      <input
                        value={exp.company}
                        onChange={(e) =>
                          updateActiveResume((p) => ({
                            ...p,
                            experience: p.experience.map((x) => (x.id === exp.id ? { ...x, company: e.target.value } : x)),
                          }))
                        }
                        className="text-xs text-slate-500 bg-transparent w-full outline-none"
                      />
                    </div>
                  ))
                )}
              </div>

              <div className="space-y-2 border-t border-slate-200 dark:border-slate-800 pt-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase text-slate-500">Projects</span>
                  <button onClick={handleAddProject} className="text-xs font-bold text-indigo-600 dark:text-teal-400 cursor-pointer">
                    + Add Project
                  </button>
                </div>
                {activeResume.projects.map((proj) => (
                  <div key={proj.id} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1.5">
                    <div className="flex justify-between gap-2">
                      <input
                        value={proj.title}
                        onChange={(e) =>
                          updateActiveResume((p) => ({
                            ...p,
                            projects: p.projects.map((x) => (x.id === proj.id ? { ...x, title: e.target.value } : x)),
                          }))
                        }
                        className="font-bold text-xs bg-transparent flex-1 outline-none"
                      />
                      <button
                        onClick={() => updateActiveResume((p) => ({ ...p, projects: p.projects.filter((x) => x.id !== proj.id) }))}
                        className="text-rose-500 text-xs cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                    <input
                      value={proj.tech}
                      onChange={(e) =>
                        updateActiveResume((p) => ({
                          ...p,
                          projects: p.projects.map((x) => (x.id === proj.id ? { ...x, tech: e.target.value } : x)),
                        }))
                      }
                      className="text-[11px] text-indigo-600 dark:text-teal-400 bg-transparent w-full outline-none"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {editTab === "optional" && (
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="text-xs font-bold uppercase text-slate-500">Reorder or Skip Sections</div>
                {activeResume.sectionOrder.map((key, idx) => (
                  <div key={key} className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs">
                    <span className="font-semibold">{SECTION_LABELS[key]}</span>
                    <div className="flex items-center gap-1.5">
                      <button onClick={() => handleMoveSection(idx, -1)} className="p-1 hover:bg-slate-200 dark:hover:bg-slate-700 rounded cursor-pointer" title="Move up">
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button onClick={() => handleMoveSection(idx, 1)} className="p-1 hover:bg-slate-200 dark:hover:bg-slate-700 rounded cursor-pointer" title="Move down">
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleToggleSection(key)}
                        className={`p-1 rounded cursor-pointer ${activeResume.enabledSections[key] ? "text-teal-600" : "text-slate-400"}`}
                        title="Show / Skip section"
                      >
                        {activeResume.enabledSections[key] ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-slate-200 dark:border-slate-800 pt-3 space-y-2">
                <div className="text-xs font-bold uppercase text-slate-500">Add to Achievements / Certs / Activities</div>
                <div className="flex gap-2">
                  <input
                    value={newListItem}
                    onChange={(e) => setNewListItem(e.target.value)}
                    placeholder="e.g. AWS Cloud Practitioner (2026)..."
                    className="flex-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-1.5 text-xs"
                  />
                  <button
                    onClick={() => handleAddSimpleItem("achievements")}
                    className="px-2.5 py-1.5 rounded-lg bg-indigo-600 text-white text-[11px] font-bold cursor-pointer"
                  >
                    + Award
                  </button>
                  <button
                    onClick={() => handleAddSimpleItem("certifications")}
                    className="px-2.5 py-1.5 rounded-lg bg-teal-600 text-white text-[11px] font-bold cursor-pointer"
                  >
                    + Cert
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* LIVE ATS RESUME PREVIEW (Always Clean White Paper for ATS Printing) */}
        <div className="lg:col-span-7">
          <div
            id="resume-print-area"
            className={`bg-white text-slate-900 border border-slate-300 shadow-lg rounded-xl p-8 space-y-3.5 ${
              activeResume.template === "compact-silicon" ? "text-[11px] leading-snug" : "text-[11.8px] leading-relaxed"
            }`}
          >
            {/* Header */}
            <div
              className={`pb-2.5 ${
                activeResume.template === "modern-tech"
                  ? "border-b-2 border-indigo-600"
                  : "border-b border-slate-900 text-center"
              }`}
            >
              <h2 className="text-xl font-extrabold tracking-tight text-slate-900 uppercase">{activeResume.fullName}</h2>
              <div className="text-xs font-semibold text-slate-600 mt-0.5">{activeResume.headline}</div>
              <div className="text-[11px] text-slate-600 mt-1">
                {activeResume.phone} | {activeResume.email} | {activeResume.location}
                <br />
                {activeResume.github} | {activeResume.linkedin}
                {activeResume.portfolio ? ` | ${activeResume.portfolio}` : ""}
              </div>
            </div>

            {activeResume.sectionOrder.map((secKey) => renderPreviewSection(secKey))}
          </div>
        </div>
      </div>
    </div>
  );
}
