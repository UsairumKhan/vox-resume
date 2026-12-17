import React, { useState } from "react";
import { ArrowLeft, Mail, Lock, User, CheckCircle2 } from "lucide-react";

export default function AuthView({ mode, setMode, onSuccessAuth, onBack }) {
  const [name, setName] = useState("Bilal Ahmed");
  const [email, setEmail] = useState("bilal.ahmed@pucit.edu.pk");
  const [password, setPassword] = useState("••••••••");
  const [loading, setLoading] = useState(false);
  const [resetSent, setResetSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (mode === "forgot") {
        setResetSent(true);
      } else {
        onSuccessAuth(mode === "signup", { name, email });
      }
    }, 550);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-md space-y-6">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to VoxResume Home
        </button>

        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-7 shadow-lg space-y-6">
          <div className="flex flex-col items-center text-center space-y-2">
            <img
              src="/assets/VoxResume_Logo_Icon.png"
              alt="VoxResume"
              className="w-12 h-12 rounded-xl object-contain"
            />
            <h1 className="text-xl font-extrabold text-slate-900 dark:text-white">
              {mode === "signup" && "Create your VoxResume account"}
              {mode === "signin" && "Welcome back to VoxResume"}
              {mode === "forgot" && "Reset your password"}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {mode === "signup" && "Built for BS CS, SE, IT & Data Science students."}
              {mode === "signin" && "Sign in to access your resumes and interview coach."}
              {mode === "forgot" && "Enter your university email to receive a reset link."}
            </p>
          </div>

          {mode === "forgot" && resetSent ? (
            <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 p-4 text-center space-y-2">
              <CheckCircle2 className="w-6 h-6 text-emerald-600 mx-auto" />
              <div className="text-sm font-bold text-emerald-900 dark:text-emerald-200">Reset link sent!</div>
              <p className="text-xs text-emerald-700 dark:text-emerald-300">
                Check <b>{email}</b> for your simulated password recovery link.
              </p>
              <button
                onClick={() => {
                  setResetSent(false);
                  setMode("signin");
                }}
                className="text-xs font-bold underline text-emerald-800 dark:text-emerald-200 cursor-pointer"
              >
                Return to Sign In
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === "signup" && (
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Full Name</label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
                    />
                  </div>
                </div>
              )}

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">University / Personal Email</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
                  />
                </div>
              </div>

              {mode !== "forgot" && (
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Password</label>
                    {mode === "signin" && (
                      <button
                        type="button"
                        onClick={() => setMode("forgot")}
                        className="text-xs text-indigo-600 dark:text-teal-400 hover:underline cursor-pointer"
                      >
                        Forgot password?
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
                    />
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm transition cursor-pointer"
              >
                {loading
                  ? "Processing..."
                  : mode === "signup"
                  ? "Create Account & Start Onboarding"
                  : mode === "signin"
                  ? "Sign In to Workspace"
                  : "Send Reset Link"}
              </button>
            </form>
          )}

          <div className="text-center text-xs text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
            {mode === "signup" ? (
              <>
                Already have an account?{" "}
                <button onClick={() => setMode("signin")} className="font-bold text-indigo-600 dark:text-teal-400 cursor-pointer">
                  Sign In
                </button>
              </>
            ) : (
              <>
                New to VoxResume?{" "}
                <button onClick={() => setMode("signup")} className="font-bold text-indigo-600 dark:text-teal-400 cursor-pointer">
                  Create Free Account
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
