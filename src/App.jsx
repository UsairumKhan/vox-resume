import React, { useState, useMemo, useEffect } from "react";
import {
  LayoutDashboard, Mic, FileText, Sparkles, MessageSquare, Settings,
  Bell, Sun, Moon, LogOut, Menu, X, ChevronDown, CheckCircle2
} from "lucide-react";
import { INITIAL_RESUMES, TARGET_JDS } from "./data/voxData";
import LandingView from "./components/LandingView";
import AuthView from "./components/AuthView";
import OnboardingView from "./components/OnboardingView";
import DashboardView from "./components/DashboardView";
import VoiceBuilderView from "./components/VoiceBuilderView";
import ResumeBuilderView from "./components/ResumeBuilderView";
import AIInsightsView from "./components/AIInsightsView";
import InterviewCoachView from "./components/InterviewCoachView";
import SettingsView from "./components/SettingsView";

export default function App() {
  // Flow state: 'landing' | 'auth' | 'onboarding' | 'app'
  const [stage, setStage] = useState("landing");
  const [authMode, setAuthMode] = useState("signin");
  const [appPage, setAppPage] = useState("dashboard");

  // Theme
  const [darkMode, setDarkMode] = useState(false);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  // User & Preferences
  const [user, setUser] = useState({ name: "Bilal Ahmed", email: "bilal.ahmed@pucit.edu.pk" });
  const [preferredLang, setPreferredLang] = useState("Roman Urdu");

  // Multi-Resume State
  const [resumes, setResumes] = useState(INITIAL_RESUMES);
  const [activeResumeId, setActiveResumeId] = useState(INITIAL_RESUMES[0].id);
  const activeResume = resumes.find((r) => r.id === activeResumeId) || resumes[0];

  // JD & Interview State
  const [selectedJD, setSelectedJD] = useState(TARGET_JDS[0]);
  const [interviewHistory, setInterviewHistory] = useState([
    {
      category: "Technical",
      difficulty: "Medium",
      score: 84,
      feedbackShort: "Strong explanation of React Lighthouse gains (68 → 91).",
      time: "Yesterday",
    },
    {
      category: "Behavioral",
      difficulty: "Easy",
      score: 79,
      feedbackShort: "Good ACM mentoring story; add measurable student outcome.",
      time: "2 days ago",
    },
  ]);

  // UI Chrome State
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  };

  const updateActiveResume = (updater) => {
    setResumes((prev) =>
      prev.map((r) => {
        if (r.id !== activeResume.id) return r;
        const updated = typeof updater === "function" ? updater(r) : { ...r, ...updater };
        return { ...updated, updatedAt: "Just now" };
      })
    );
  };

  const handleCreateResume = () => {
    const newId = `res-${Date.now()}`;
    const copy = {
      ...JSON.parse(JSON.stringify(activeResume)),
      id: newId,
      name: `Tailored CV #${resumes.length + 1}`,
      updatedAt: "Just now",
    };
    setResumes((prev) => [...prev, copy]);
    setActiveResumeId(newId);
    notify("Created new resume draft");
  };

  const handleDuplicateResume = (id) => {
    const src = resumes.find((r) => r.id === id);
    if (!src) return;
    const newId = `res-${Date.now()}`;
    const copy = {
      ...JSON.parse(JSON.stringify(src)),
      id: newId,
      name: `${src.name} (Copy)`,
      updatedAt: "Just now",
    };
    setResumes((prev) => [...prev, copy]);
    setActiveResumeId(newId);
    notify("Duplicated resume");
  };

  const handleDeleteResume = (id) => {
    if (resumes.length <= 1) return;
    const remaining = resumes.filter((r) => r.id !== id);
    setResumes(remaining);
    setActiveResumeId(remaining[0].id);
    notify("Deleted resume");
  };

  const handleAddVoiceEntry = (entry) => {
    if (entry.type === "experience") {
      updateActiveResume((prev) => ({
        ...prev,
        enabledSections: { ...prev.enabledSections, experience: true },
        experience: [
          {
            id: `exp-${Date.now()}`,
            role: entry.role || "Software Engineering Intern",
            company: entry.company || "Lahore Tech Studio",
            duration: entry.duration || "2026",
            bullets: entry.bullets,
          },
          ...prev.experience,
        ],
      }));
    } else {
      updateActiveResume((prev) => ({
        ...prev,
        enabledSections: { ...prev.enabledSections, projects: true },
        projects: [
          {
            id: `proj-${Date.now()}`,
            title: entry.title,
            tech: entry.tech,
            date: entry.date || "2026",
            bullets: entry.bullets,
          },
          ...prev.projects,
        ],
      }));
    }
    notify("Verified entry synced to active resume");
  };

  const atsScore = useMemo(() => {
    const text = JSON.stringify(activeResume).toLowerCase();
    const matched = selectedJD.requiredSkills.filter((sk) => text.includes(sk.toLowerCase())).length;
    const base = 54 + Math.round((matched / selectedJD.requiredSkills.length) * 34);
    const projectBonus = Math.min(10, activeResume.projects.length * 4);
    return Math.min(99, base + projectBonus);
  }, [activeResume, selectedJD]);

  // Public Views
  if (stage === "landing") {
    return (
      <LandingView
        darkMode={darkMode}
        onToggleDark={() => setDarkMode((d) => !d)}
        onOpenAuth={(mode) => {
          setAuthMode(mode);
          setStage("auth");
        }}
        onEnterDemo={() => {
          setStage("app");
          setAppPage("dashboard");
        }}
      />
    );
  }

  if (stage === "auth") {
    return (
      <AuthView
        mode={authMode}
        setMode={setAuthMode}
        onBack={() => setStage("landing")}
        onSuccessAuth={(isNewUser, info) => {
          setUser(info);
          updateActiveResume((p) => ({ ...p, fullName: info.name, email: info.email }));
          if (isNewUser) {
            setStage("onboarding");
          } else {
            setStage("app");
            setAppPage("dashboard");
            notify(`Signed in as ${info.name}`);
          }
        }}
      />
    );
  }

  if (stage === "onboarding") {
    return (
      <OnboardingView
        userName={user.name}
        onComplete={(dest, prefs) => {
          setPreferredLang(prefs.preferredLang);
          const matchedJD = TARGET_JDS.find((j) => j.role === prefs.targetRole) || TARGET_JDS[0];
          setSelectedJD(matchedJD);
          setStage("app");
          setAppPage(dest);
          notify("Workspace personalized for your degree & target role");
        }}
      />
    );
  }

  // Authenticated App Shell
  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "voice", label: "Voice / Written Input", icon: Mic },
    { id: "resume", label: "Resume Builder", icon: FileText },
    { id: "ai", label: "AI Insights & JD Match", icon: Sparkles },
    { id: "interview", label: "Interview Coach", icon: MessageSquare },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  const handleLogout = () => {
    setProfileOpen(false);
    setStage("landing");
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col justify-between transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div>
          <div className="h-16 px-5 flex items-center justify-between border-b border-slate-200 dark:border-slate-800">
            <button onClick={() => setStage("landing")} className="cursor-pointer">
              <img
                src={darkMode ? "/assets/VoxResume_Logo_Horizontal_Navy.png" : "/assets/VoxResume_Logo_Horizontal_Transparent.png"}
                alt="VoxResume"
                className="h-8 w-auto object-contain rounded"
              />
            </button>
            <button onClick={() => setSidebarOpen(false)} className="lg:hidden p-1 text-slate-500">
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="p-3 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = appPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setAppPage(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                    active
                      ? "bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-teal-300"
                      : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
          <div className="rounded-xl bg-slate-50 dark:bg-slate-800/70 p-3 text-xs space-y-1">
            <div className="font-bold text-slate-800 dark:text-slate-200">Free Starter Plan</div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">Upgrade for PKR 500/mo</div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 cursor-pointer"
          >
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 h-16 bg-white/90 dark:bg-slate-900/90 backdrop-blur border-b border-slate-200 dark:border-slate-800 px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-lg border border-slate-200 dark:border-slate-700">
              <Menu className="w-4 h-4" />
            </button>
            <span className="text-sm font-bold text-slate-800 dark:text-slate-200">
              {navItems.find((n) => n.id === appPage)?.label}
            </span>
          </div>

          <div className="flex items-center gap-2.5 relative">
            {/* Theme Toggle */}
            <button
              onClick={() => setDarkMode((d) => !d)}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              title="Toggle Light / Dark Mode"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => {
                  setNotifOpen((o) => !o);
                  setProfileOpen(false);
                }}
                className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 relative cursor-pointer"
              >
                <Bell className="w-4 h-4" />
                <span className="w-2 h-2 rounded-full bg-teal-500 absolute top-1.5 right-1.5" />
              </button>
              {notifOpen && (
                <div className="absolute right-0 mt-2 w-72 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-xl p-4 space-y-2.5 z-50">
                  <div className="text-xs font-bold">Notifications</div>
                  <div className="text-xs text-slate-600 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800 pt-2">
                    • Your ATS score for <b>{selectedJD.company}</b> is {atsScore}%.
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-400">
                    • Tip: Try speaking a project in Roman Urdu in Voice Builder.
                  </div>
                </div>
              )}
            </div>

            {/* Profile Menu */}
            <div className="relative">
              <button
                onClick={() => {
                  setProfileOpen((o) => !o);
                  setNotifOpen(false);
                }}
                className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <span className="w-7 h-7 rounded-lg bg-indigo-600 text-white text-xs font-bold flex items-center justify-center">
                  {user.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
                </span>
                <span className="hidden sm:inline text-xs font-bold">{user.name}</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>
              {profileOpen && (
                <div className="absolute right-0 mt-2 w-48 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-xl p-2 space-y-1 z-50 text-xs">
                  <button
                    onClick={() => {
                      setAppPage("settings");
                      setProfileOpen(false);
                    }}
                    className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold cursor-pointer"
                  >
                    Profile &amp; Settings
                  </button>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-3 py-2 rounded-lg text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 font-semibold cursor-pointer"
                  >
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-6 max-w-7xl w-full mx-auto">
          {appPage === "dashboard" && (
            <DashboardView
              resumes={resumes}
              activeResume={activeResume}
              onSelectResume={setActiveResumeId}
              atsScore={atsScore}
              interviewHistory={interviewHistory}
              selectedJD={selectedJD}
              onNavigate={setAppPage}
            />
          )}
          {appPage === "voice" && (
            <VoiceBuilderView
              defaultLanguage={preferredLang}
              onAddVoiceEntry={handleAddVoiceEntry}
              onNavigate={setAppPage}
            />
          )}
          {appPage === "resume" && (
            <ResumeBuilderView
              resumes={resumes}
              activeResume={activeResume}
              onSelectResume={setActiveResumeId}
              onCreateResume={handleCreateResume}
              onDuplicateResume={handleDuplicateResume}
              onDeleteResume={handleDeleteResume}
              updateActiveResume={updateActiveResume}
              atsScore={atsScore}
              notify={notify}
            />
          )}
          {appPage === "ai" && (
            <AIInsightsView
              activeResume={activeResume}
              updateActiveResume={updateActiveResume}
              selectedJD={selectedJD}
              setSelectedJD={setSelectedJD}
              atsScore={atsScore}
              notify={notify}
            />
          )}
          {appPage === "interview" && (
            <InterviewCoachView
              activeResume={activeResume}
              interviewHistory={interviewHistory}
              onLogInterview={(entry) => {
                setInterviewHistory((prev) => [entry, ...prev]);
                notify(`Logged ${entry.category} interview (${entry.score}%)`);
              }}
            />
          )}
          {appPage === "settings" && (
            <SettingsView
              user={user}
              setUser={setUser}
              darkMode={darkMode}
              onToggleDark={() => setDarkMode((d) => !d)}
              preferredLang={preferredLang}
              setPreferredLang={setPreferredLang}
              onLogout={handleLogout}
              notify={notify}
            />
          )}
        </main>
      </div>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-900 dark:bg-teal-500 text-white dark:text-slate-950 text-xs font-bold shadow-xl">
          <CheckCircle2 className="w-4 h-4 text-teal-400 dark:text-slate-950" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
