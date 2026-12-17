import React, { useState } from "react";
import { User, Globe, Shield, Sun, Moon, LogOut, Save } from "lucide-react";

export default function SettingsView({
  user,
  setUser,
  darkMode,
  onToggleDark,
  preferredLang,
  setPreferredLang,
  onLogout,
  notify,
}) {
  const [ephemeralAudio, setEphemeralAudio] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(true);

  const handleSave = (e) => {
    e.preventDefault();
    notify("Account & privacy preferences saved");
  };

  return (
    <div className="max-w-3xl space-y-6 pb-12">
      <div>
        <h1 className="text-2xl font-bold">Account &amp; Application Settings</h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Manage your profile, language defaults, light/dark appearance, and audio privacy controls.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-5">
        {/* Personal Info */}
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-4">
          <h2 className="text-sm font-bold flex items-center gap-2">
            <User className="w-4 h-4 text-indigo-600 dark:text-teal-400" /> Personal Information
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">Full Name</label>
              <input
                value={user.name}
                onChange={(e) => setUser({ ...user, name: e.target.value })}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">Email Address</label>
              <input
                value={user.email}
                onChange={(e) => setUser({ ...user, email: e.target.value })}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm"
              />
            </div>
          </div>
        </div>

        {/* Language & Appearance */}
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-4">
          <h2 className="text-sm font-bold flex items-center gap-2">
            <Globe className="w-4 h-4 text-teal-600" /> Language &amp; Appearance
          </h2>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="text-sm font-semibold">Default Voice Input Language</div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Final exported CVs always remain in professional English.</div>
            </div>
            <select
              value={preferredLang}
              onChange={(e) => setPreferredLang(e.target.value)}
              className="rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs font-semibold"
            >
              <option value="Roman Urdu">Roman Urdu</option>
              <option value="Urdu">Urdu (اردو)</option>
              <option value="English">English</option>
            </select>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
            <div>
              <div className="text-sm font-semibold">Theme Mode</div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Switch between Light and Dark interface across all pages.</div>
            </div>
            <button
              type="button"
              onClick={onToggleDark}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold cursor-pointer"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-600" />}
              {darkMode ? "Dark Mode Active" : "Light Mode Active"}
            </button>
          </div>
        </div>

        {/* Privacy */}
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-4">
          <h2 className="text-sm font-bold flex items-center gap-2">
            <Shield className="w-4 h-4 text-emerald-600" /> Privacy &amp; Data Controls
          </h2>
          <label className="flex items-center justify-between cursor-pointer">
            <div>
              <div className="text-sm font-semibold">Ephemeral Audio Deletion (PECA Aligned)</div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Delete raw voice recordings immediately after Whisper transcription.</div>
            </div>
            <input type="checkbox" checked={ephemeralAudio} onChange={(e) => setEphemeralAudio(e.target.checked)} className="w-4 h-4 accent-teal-600" />
          </label>
          <label className="flex items-center justify-between cursor-pointer">
            <div>
              <div className="text-sm font-semibold">Interview &amp; Placement Reminders</div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Receive weekly practice nudges during campus hiring season.</div>
            </div>
            <input type="checkbox" checked={emailAlerts} onChange={(e) => setEmailAlerts(e.target.checked)} className="w-4 h-4 accent-teal-600" />
          </label>
        </div>

        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={onLogout}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-rose-300 dark:border-rose-800 text-rose-600 text-xs font-bold hover:bg-rose-50 dark:hover:bg-rose-950/30 cursor-pointer"
          >
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer"
          >
            <Save className="w-4 h-4" /> Save Preferences
          </button>
        </div>
      </form>
    </div>
  );
}
