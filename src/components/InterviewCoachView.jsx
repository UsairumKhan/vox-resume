import React, { useState } from "react";
import { Mic, Square, Send, Sparkles, CheckCircle2, Award, Volume2 } from "lucide-react";
import { INTERVIEW_QUESTIONS } from "../data/voxData";

export default function InterviewCoachView({ activeResume, interviewHistory, onLogInterview }) {
  const [category, setCategory] = useState("Technical");
  const [difficulty, setDifficulty] = useState("Medium");
  const [qIndex, setQIndex] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [answerText, setAnswerText] = useState("");
  const [feedbackLang, setFeedbackLang] = useState("Bilingual (English + Urdu Tips)");
  const [evaluation, setEvaluation] = useState(null);

  const questions = INTERVIEW_QUESTIONS[category][difficulty] || INTERVIEW_QUESTIONS[category].Easy;
  const currentQ = questions[qIndex % questions.length];

  const handleSampleAnswer = () => {
    if (category === "Technical") {
      setAnswerText(
        "In SmartTraffic AI, we chose FastAPI WebSockets because HTTP polling creates handshake overhead for live 4-camera telemetry. A persistent WebSocket keeps latency under 180ms so the React dashboard updates smoothly."
      );
    } else if (category === "HR") {
      setAnswerText(
        "I am a 7th-semester BS Computer Science student at PUCIT with a 3.58 CGPA, a summer internship at TechBridge Solutions, and an AI traffic FYP. I want to grow locally in a strong engineering team in Lahore."
      );
    } else {
      setAnswerText(
        "During PUCon hackathon, a teammate and I disagreed on MongoDB vs PostgreSQL. Instead of debating, we spent 15 minutes prototyping both schemas, saw MongoDB handled dynamic item listings faster, and shipped on time."
      );
    }
    setEvaluation(null);
  };

  const handleToggleVoice = () => {
    if (isRecording) {
      setIsRecording(false);
      if (!answerText.trim()) handleSampleAnswer();
    } else {
      setEvaluation(null);
      setIsRecording(true);
    }
  };

  const handleEvaluate = () => {
    if (!answerText.trim()) return;
    const wordCount = answerText.trim().split(/\s+/).length;
    const hasMetrics = /\d+/.test(answerText);
    const clarity = Math.min(95, 68 + Math.min(20, Math.round(wordCount / 2)));
    const depth = hasMetrics ? 88 : 76;
    const overall = Math.round((clarity + depth) / 2);

    const feedbackObj = {
      score: overall,
      clarity,
      depth,
      strength: hasMetrics
        ? "Strong concrete metrics and direct reference to your verified resume work."
        : "Clear explanation of the core concept and logical flow.",
      improvement: feedbackLang.includes("Urdu")
        ? "Urdu Tip: Apne jawab mein end result ko aur quantify karein (maslan: latency, user count, ya performance %) aur STAR method follow karein."
        : "Structure your answer explicitly in STAR format and close with measurable engineering impact.",
    };
    setEvaluation(feedbackObj);
    onLogInterview({
      category,
      difficulty,
      score: overall,
      feedbackShort: feedbackObj.strength.slice(0, 46) + "...",
      time: "Just now",
    });
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">AI Voice Mock Interview Coach</h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Questions dynamically linked to <span className="font-semibold text-slate-900 dark:text-white">{activeResume.fullName}'s</span> active CV.
          </p>
        </div>
        <select
          value={feedbackLang}
          onChange={(e) => setFeedbackLang(e.target.value)}
          className="text-xs font-semibold bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3.5 py-2"
        >
          <option>Bilingual (English + Urdu Tips)</option>
          <option>English Only</option>
        </select>
      </div>

      {/* Controls */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-slate-500 mr-1">Category:</span>
          {["Technical", "HR", "Behavioral"].map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setCategory(cat);
                setQIndex(0);
                setEvaluation(null);
                setAnswerText("");
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                category === cat ? "bg-indigo-600 text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-slate-500 mr-1">Difficulty:</span>
          {["Easy", "Medium", "Hard"].map((diff) => (
            <button
              key={diff}
              onClick={() => {
                setDifficulty(diff);
                setQIndex(0);
                setEvaluation(null);
                setAnswerText("");
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                difficulty === diff ? "bg-slate-900 dark:bg-teal-500 text-white dark:text-slate-950" : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
              }`}
            >
              {diff}
            </button>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-5">
          <div className="rounded-2xl bg-slate-950 text-white p-5 space-y-3 border border-slate-800">
            <div className="flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-1.5 text-teal-300 font-bold">
                <Volume2 className="w-4 h-4" /> AI Interviewer • Linked to: {currentQ.linkedTo}
              </span>
              <button
                onClick={() => {
                  setQIndex((i) => i + 1);
                  setEvaluation(null);
                  setAnswerText("");
                }}
                className="text-slate-300 hover:text-white underline cursor-pointer"
              >
                Next Question →
              </button>
            </div>
            <p className="text-base md:text-lg font-semibold leading-snug">{currentQ.q}</p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {currentQ.idealPoints.map((pt, i) => (
                <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-white/10 text-slate-300">
                  Target signal: {pt}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={handleToggleVoice}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs transition cursor-pointer ${
                isRecording ? "bg-rose-500 hover:bg-rose-600 text-white" : "bg-teal-500 hover:bg-teal-400 text-slate-950"
              }`}
            >
              {isRecording ? (
                <>
                  <Square className="w-3.5 h-3.5 fill-current" /> Stop Recording Answer
                </>
              ) : (
                <>
                  <Mic className="w-3.5 h-3.5" /> Speak Answer (Simulated)
                </>
              )}
            </button>

            <button
              onClick={handleSampleAnswer}
              className="text-xs font-semibold text-indigo-600 dark:text-teal-400 underline cursor-pointer"
            >
              Insert Realistic Student Answer
            </button>
          </div>

          <textarea
            rows={4}
            value={answerText}
            onChange={(e) => setAnswerText(e.target.value)}
            placeholder="Record your spoken answer or type your response here..."
            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-3.5 text-sm"
          />

          <button
            onClick={handleEvaluate}
            disabled={!answerText.trim()}
            className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-45 text-white font-bold text-sm transition cursor-pointer"
          >
            <Send className="w-4 h-4" /> Analyze Answer &amp; Get Bilingual Feedback
          </button>

          {evaluation && (
            <div className="rounded-2xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50/60 dark:bg-indigo-950/30 p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-indigo-600 dark:text-teal-400" /> AI Diagnostic Evaluation
                </span>
                <span className="px-3 py-1 rounded-full bg-indigo-600 text-white text-xs font-extrabold">
                  Overall: {evaluation.score}%
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="bg-white dark:bg-slate-900 rounded-xl p-3 border border-indigo-100 dark:border-slate-700">
                  <span className="text-slate-500">Communication Clarity</span>
                  <div className="text-lg font-extrabold">{evaluation.clarity}%</div>
                </div>
                <div className="bg-white dark:bg-slate-900 rounded-xl p-3 border border-indigo-100 dark:border-slate-700">
                  <span className="text-slate-500">Technical / STAR Depth</span>
                  <div className="text-lg font-extrabold">{evaluation.depth}%</div>
                </div>
              </div>
              <div className="text-xs space-y-1.5">
                <div><b className="text-emerald-700 dark:text-emerald-400">✓ Strength:</b> {evaluation.strength}</div>
                <div><b className="text-indigo-800 dark:text-teal-300">→ Coaching Tip:</b> {evaluation.improvement}</div>
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold flex items-center gap-1.5">
              <Award className="w-4 h-4 text-violet-600 dark:text-violet-400" /> Progress Tracker
            </h2>
            <span className="text-xs text-slate-500">{interviewHistory.length} logged</span>
          </div>

          <div className="space-y-2.5">
            {interviewHistory.map((item, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold">{item.category} • {item.difficulty}</span>
                  <span className="text-xs font-extrabold text-teal-600 dark:text-teal-400">{item.score}%</span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-400">{item.feedbackShort}</p>
              </div>
            ))}
          </div>

          <div className="rounded-xl bg-slate-900 text-white p-4 space-y-1.5 text-xs border border-slate-800">
            <div className="font-bold flex items-center gap-1.5 text-teal-400">
              <CheckCircle2 className="w-4 h-4" /> Closed Career Loop
            </div>
            <p className="text-slate-300 leading-relaxed">
              Every project bullet you verify in VoxResume becomes a personalized mock interview drill.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
