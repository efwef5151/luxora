import React, { useState } from "react";
import { X, Sparkles, User, Briefcase, Mail, Key, ArrowRight, Check } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (role: "candidate" | "recruiter", email: string, name: string) => void;
  initialTab?: "login" | "signup";
}

export default function AuthModal({ isOpen, onClose, onLoginSuccess, initialTab = "login" }: AuthModalProps) {
  const [activeTab, setActiveTab] = useState<"login" | "signup">(initialTab);
  const [role, setRole] = useState<"candidate" | "recruiter">("candidate");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password || (activeTab === "signup" && !name)) return;

    setSubmitting(true);
    setTimeout(() => {
      const resolvedName = name || (email.split("@")[0].split(".").map(part => part.charAt(0).toUpperCase() + part.slice(1)).join(" "));
      onLoginSuccess(role, email, resolvedName);
      setSuccess(true);
      setSubmitting(false);

      setTimeout(() => {
        setSuccess(false);
        onClose();
        // Reset states
        setName("");
        setEmail("");
        setPassword("");
      }, 1000);
    }, 800);
  };

  const handleQuickDemo = (demoRole: "candidate" | "recruiter") => {
    setSubmitting(true);
    setTimeout(() => {
      const demoName = demoRole === "candidate" ? "Rekha Soni" : "Luxora Recruiter";
      const demoEmail = demoRole === "candidate" ? "rekha.soni1055@gmail.com" : "recruiter@luxora.ai";
      onLoginSuccess(demoRole, demoEmail, demoName);
      setSuccess(true);
      setSubmitting(false);

      setTimeout(() => {
        setSuccess(false);
        onClose();
      }, 800);
    }, 400);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
        />

        {/* Modal body */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="relative w-full max-w-md bg-[#0a0a0a] border border-white/10 rounded-3xl p-6 sm:p-8 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.8)] overflow-hidden"
        >
          {/* Decorative glows */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 text-gray-500 hover:text-white bg-white/5 hover:bg-white/10 rounded-full transition-all"
          >
            <X className="w-5 h-5" />
          </button>

          {success ? (
            <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <Check className="w-8 h-8" />
              </div>
              <div>
                <h3 className="font-display font-extrabold text-xl text-white">Authentication Successful</h3>
                <p className="text-gray-400 text-xs mt-1">Synchronizing profile credentials...</p>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Brand Header */}
              <div className="text-center">
                <div className="inline-flex items-center space-x-2 mb-2">
                  <div className="w-7 h-7 rounded-full bg-indigo-600 flex items-center justify-center">
                    <Sparkles className="w-3.5 h-3.5 text-white" />
                  </div>
                  <span className="font-display font-extrabold text-base tracking-tight text-white">
                    Luxora<span className="text-indigo-400">AI</span>
                  </span>
                </div>
                <h3 className="font-display font-extrabold text-xl text-white">
                  {activeTab === "login" ? "Sign In to Apply" : "Create Account"}
                </h3>
                <p className="text-gray-400 text-xs mt-0.5">
                  {activeTab === "login" ? "Authenticate to submit your match indices." : "Register to initiate secure cloud applications."}
                </p>
              </div>

              {/* Tab Selector */}
              <div className="flex bg-white/5 p-1 rounded-xl border border-white/5">
                <button
                  type="button"
                  onClick={() => setActiveTab("login")}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    activeTab === "login" ? "bg-white/10 text-white" : "text-gray-400 hover:text-white"
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("signup")}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    activeTab === "signup" ? "bg-white/10 text-white" : "text-gray-400 hover:text-white"
                  }`}
                >
                  Create Account
                </button>
              </div>

              {/* Portal Selection (Candidate/Recruiter) */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setRole("candidate")}
                  className={`py-2 rounded-xl border text-xs font-semibold flex items-center justify-center space-x-1.5 transition-all ${
                    role === "candidate"
                      ? "bg-indigo-500/10 border-indigo-500/30 text-indigo-400"
                      : "bg-transparent border-white/5 text-gray-400 hover:text-white"
                  }`}
                >
                  <User className="w-3.5 h-3.5" />
                  <span>As Candidate</span>
                </button>
                <button
                  type="button"
                  onClick={() => setRole("recruiter")}
                  className={`py-2 rounded-xl border text-xs font-semibold flex items-center justify-center space-x-1.5 transition-all ${
                    role === "recruiter"
                      ? "bg-purple-500/10 border-purple-500/30 text-purple-400"
                      : "bg-transparent border-white/5 text-gray-400 hover:text-white"
                  }`}
                >
                  <Briefcase className="w-3.5 h-3.5" />
                  <span>As Recruiter</span>
                </button>
              </div>

              {/* Main Auth Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {activeTab === "signup" && (
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 focus:border-indigo-500 text-white rounded-xl py-2 pl-10 pr-4 text-xs"
                        placeholder="John Doe"
                      />
                    </div>
                  </div>
                )}

                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 focus:border-indigo-500 text-white rounded-xl py-2 pl-10 pr-4 text-xs"
                      placeholder="name@email.com"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block">Password</label>
                  <div className="relative">
                    <Key className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 focus:border-indigo-500 text-white rounded-xl py-2 pl-10 pr-4 text-xs"
                      placeholder="••••••••"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold py-2.5 rounded-xl transition-all flex items-center justify-center space-x-1.5 disabled:opacity-50"
                >
                  <span>{submitting ? "Processing..." : activeTab === "login" ? "Sign In & Continue" : "Register Account"}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>

              {/* Demo Section */}
              <div className="space-y-2 pt-3 border-t border-white/5 text-center">
                <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest block">Instant Demo Portals</span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => handleQuickDemo("candidate")}
                    className="flex-1 bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/20 text-indigo-300 py-1.5 rounded-xl text-xs font-semibold transition-all"
                  >
                    Demo Candidate
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickDemo("recruiter")}
                    className="flex-1 bg-purple-500/10 hover:bg-purple-500/20 border border-purple-500/20 text-purple-300 py-1.5 rounded-xl text-xs font-semibold transition-all"
                  >
                    Demo Recruiter
                  </button>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
