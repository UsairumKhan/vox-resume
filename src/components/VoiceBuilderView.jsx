import React, { useState, useEffect } from "react";
import { Mic, Square, Sparkles, ShieldCheck, CheckCircle2, ArrowRight, RotateCcw, Keyboard } from "lucide-react";
import { VOICE_PRESETS } from "../data/voxData";

export default function VoiceBuilderView({ defaultLanguage = "Roman Urdu", onAddVoiceEntry, onNavigate }) {
  const [language, setLanguage] = useState(defaultLanguage);
  const [inputMode, setInputMode] = useState("voice");
  const [isRecording, setIsRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [rawText, setRawText] = useState(VOICE_PRESETS[0].spokenText);
  const [isProcessing, setIsProcessing] = useState(false);
  const [parsedResult, setParsedResult] = useState(null);
  const [verifiedChecked, setVerifiedChecked] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    if (!isRecording) return;
    const t = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [isRecording]);

  const handleSelectPreset = (preset) => {
    setLanguage(preset.language);
    setRawText(preset.spokenText);
    setParsedResult(null);
    setVerifiedChecked(false);
    setSavedNotice(false);
  };

  const handleToggleRecord = () => {
    if (isRecording) {
      setIsRecording(false);
      runSimulatedAI();
    } else {
      setSeconds(0);
      setParsedResult(null);
      setVerifiedChecked(false);
      setSavedNotice(false);
      setIsRecording(true);
    }
  };

  const runSimulatedAI = () => {
    setIsProcessing(true);
    setTimeout(() => {
      const matched =
        VOICE_PRESETS.find((p) => p.spokenText.slice(0, 25) === rawText.slice(0, 25)) || {
          parsedType: "project",
          extracted: {
            title: "Custom Technical Project",
            tech: "Python, React, REST API, SQL",
            date: "2026",
            bullets: [
              `Engineered a software solution from ${language} input: "${rawText.slice(0, 75)}..."`,
              "Structured deliverables in professional English with measurable reliability and ATS keyword alignment.",
            ],
            aiNote: "Synthesized input into professional English ATS bullets. Verify all claims before saving.",
          },
        };
      setParsedResult({
        type: matched.parsedType,
        ...matched.extracted,
        bullets: [...matched.extracted.bullets],
      });
      setIsProcessing(false);
    }, 800);
  };

  const handleBulletEdit = (idx, val) => {
    setParsedResult((prev) => {
      const next = [...prev.bullets];
      next[idx] = val;
      return { ...prev, bullets: next };
    });
  };

  const handleSaveToResume = () => {
    if (!parsedResult || !verifiedChecked) return;
    onAddVoiceEntry(parsedResult);
    setSavedNotice(true);
  };

  const formatTimer = (s) => `0:${s < 10 ? "0" : ""}${s}`;

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Voice &amp; Written Profile Builder</h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Speak or write in English, Urdu, or Roman Urdu—output is always converted into professional English ATS bullets.
          </p>
        </div>
        <div className="inline-flex rounded-xl bg-slate-200/70 dark:bg-slate-800 p-1">
          <button
            onClick={() => setInputMode("voice")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              inputMode === "voice" ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm" : "text-slate-600 dark:text-slate-400"
            }`}
          >
            <Mic className="w-3.5 h-3.5" /> Voice Recorder
          </button>
          <button
            onClick={() => setInputMode("text")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              inputMode === "text" ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm" : "text-slate-600 dark:text-slate-400"
            }`}
          >
            <Keyboard className="w-3.5 h-3.5" /> Written Form
          </button>
        </div>
      </div>

      {/* Presets */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4">
        <div className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2.5">
          Sample Student Scenarios (English, Urdu &amp; Roman Urdu)
        </div>
        <div className="flex flex-wrap gap-2.5">
          {VOICE_PRESETS.map((preset) => (
            <button
              key={preset.id}
              onClick={() => handleSelectPreset(preset)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                rawText === preset.spokenText
                  ? "bg-indigo-50 dark:bg-indigo-950/60 border-indigo-400 text-indigo-800 dark:text-indigo-200"
                  : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300"
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">Input Language</label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="text-xs font-semibold bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-1.5"
            >
              <option value="Roman Urdu">Roman Urdu (Code-Switched)</option>
              <option value="Urdu">Urdu (اردو)</option>
              <option value="English">English</option>
            </select>
          </div>

          {inputMode === "voice" && (
            <div className="rounded-2xl bg-slate-950 text-white p-6 flex flex-col items-center text-center space-y-4 border border-slate-800">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
                <span className={`w-2 h-2 rounded-full ${isRecording ? "bg-rose-500 animate-ping" : "bg-teal-400"}`} />
                {isRecording ? `Recording in ${language}... (${formatTimer(seconds)})` : "Simulated Whisper STT Ready"}
              </div>

              <div className="h-12 flex items-center gap-1.5">
                {[0.4, 0.7, 1, 0.6, 0.9, 0.5, 0.85, 0.45, 0.95, 0.65, 0.8, 0.5].map((h, i) => (
                  <span
                    key={i}
                    className={`w-1.5 rounded-full bg-teal-400 transition-all ${isRecording ? "wave-bar" : "opacity-35"}`}
                    style={{ height: `${Math.round(h * 44)}px`, animationDelay: `${i * 0.08}s` }}
                  />
                ))}
              </div>

              <button
                onClick={handleToggleRecord}
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm shadow-lg transition cursor-pointer ${
                  isRecording ? "bg-rose-500 hover:bg-rose-600 text-white" : "bg-teal-500 hover:bg-teal-400 text-slate-950"
                }`}
              >
                {isRecording ? (
                  <>
                    <Square className="w-4 h-4 fill-current" /> Stop &amp; Transcribe
                  </>
                ) : (
                  <>
                    <Mic className="w-4 h-4" /> Start Recording
                  </>
                )}
              </button>
            </div>
          )}

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                {inputMode === "voice" ? "Editable Transcript" : "Written Project / Experience Description"}
              </label>
              <button
                onClick={() => {
                  setRawText("");
                  setParsedResult(null);
                }}
                className="text-xs text-slate-400 hover:text-slate-700 dark:hover:text-white inline-flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" /> Clear
              </button>
            </div>
            <textarea
              rows={5}
              value={rawText}
              onChange={(e) => setRawText(e.target.value)}
              placeholder="Describe your project, tools, and results in English, Urdu, or Roman Urdu..."
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <button
            onClick={runSimulatedAI}
            disabled={!rawText.trim() || isProcessing}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-bold text-sm transition cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            {isProcessing ? "Converting to Professional English..." : "Convert to English ATS Bullets"}
          </button>
        </div>

        {/* Right Verification Gate */}
        <div className="lg:col-span-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 flex flex-col justify-between space-y-4">
          {!parsedResult ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-14 space-y-3 text-slate-500 dark:text-slate-400">
              <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div className="font-bold text-slate-800 dark:text-slate-200">Mandatory Fact-Verification Gate</div>
              <p className="text-xs max-w-sm leading-relaxed">
                Convert your {language} input to preview structured English ATS bullets. Review and edit before adding to your resume.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300">
                  <ShieldCheck className="w-3.5 h-3.5" /> Review &amp; Verify Before Saving
                </span>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 capitalize">{parsedResult.type}</span>
              </div>

              <div className="rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-3.5 space-y-1">
                <div className="text-sm font-bold">{parsedResult.title || `${parsedResult.role} — ${parsedResult.company}`}</div>
                <div className="text-xs text-indigo-700 dark:text-teal-400 font-medium">{parsedResult.tech || parsedResult.duration}</div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Generated Professional English Bullets</label>
                {parsedResult.bullets.map((b, i) => (
                  <textarea
                    key={i}
                    rows={2}
                    value={b}
                    onChange={(e) => handleBulletEdit(i, e.target.value)}
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-2.5 text-xs leading-relaxed"
                  />
                ))}
              </div>

              <div className="text-xs bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 rounded-xl p-3">
                <b>AI Note:</b> {parsedResult.aiNote}
              </div>

              <label className="flex items-start gap-2.5 p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 cursor-pointer">
                <input
                  type="checkbox"
                  checked={verifiedChecked}
                  onChange={(e) => setVerifiedChecked(e.target.checked)}
                  className="mt-0.5 w-4 h-4 accent-teal-600"
                />
                <span className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  I verify that all technologies, metrics, and claims above are 100% factual.
                </span>
              </label>

              {!savedNotice ? (
                <button
                  onClick={handleSaveToResume}
                  disabled={!verifiedChecked}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 disabled:opacity-45 text-white font-bold text-sm transition cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" /> Approve &amp; Sync to Active Resume
                </button>
              ) : (
                <div className="flex items-center justify-between rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-700 p-3.5">
                  <span className="text-xs font-bold text-emerald-800 dark:text-emerald-200 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" /> Synced to your active resume!
                  </span>
                  <button
                    onClick={() => onNavigate("resume")}
                    className="inline-flex items-center gap-1 text-xs font-bold text-emerald-900 dark:text-emerald-200 underline cursor-pointer"
                  >
                    Open Resume Builder <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
