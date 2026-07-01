import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Sparkles, Key, Mail, User, ArrowRight, UserCheck, Briefcase } from "lucide-react";

interface SignupProps {
  onLogin: (role: "candidate" | "recruiter") => void;
}

export default function Signup({ onLogin }: SignupProps) {
  const navigate = useNavigate();
  const [role, setRole] = useState<"candidate" | "recruiter">("candidate");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(role);
    if (role === "recruiter") {
      navigate("/recruiter-dashboard");
    } else {
      navigate("/dashboard");
    }
  };

  return (
    <div id="signup-page" className="pt-24 min-h-screen flex items-center justify-center px-6 relative overflow-hidden">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center space-x-2 group mb-3">
            <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center shadow-[0_0_15px_rgba(99,102,241,0.5)]">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-display font-bold text-lg text-white">
              Luxora<span className="text-indigo-400">AI</span>
            </span>
          </Link>
          <h2 className="font-display font-bold text-2xl text-white tracking-tight">Create Your Luxora Account</h2>
          <p className="text-gray-400 text-xs mt-1">Get immediate access to premium placement ecosystems.</p>
        </div>

        {/* Role Select Buttons */}
        <div className="glass-card rounded-2xl p-1.5 border border-white/5 flex mb-6">
          <button
            onClick={() => setRole("candidate")}
            className={`flex-1 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center space-x-1.5 transition-colors ${
              role === "candidate" ? "bg-indigo-600 text-white shadow" : "text-gray-400 hover:text-white"
            }`}
          >
            <UserCheck className="w-4 h-4" />
            <span>As Candidate</span>
          </button>
          <button
            onClick={() => setRole("recruiter")}
            className={`flex-1 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center space-x-1.5 transition-colors ${
              role === "recruiter" ? "bg-indigo-600 text-white shadow" : "text-gray-400 hover:text-white"
            }`}
          >
            <Briefcase className="w-4 h-4" />
            <span>As Recruiter</span>
          </button>
        </div>

        <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/5 space-y-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-mono text-gray-400 uppercase tracking-wider block">Full Name</label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-500" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-white rounded-xl py-2.5 pl-11 pr-4 text-sm"
                  placeholder="John Doe"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono text-gray-400 uppercase tracking-wider block">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-500" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-white rounded-xl py-2.5 pl-11 pr-4 text-sm"
                  placeholder="name@email.com"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono text-gray-400 uppercase tracking-wider block">Choose Password</label>
              <div className="relative">
                <Key className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-500" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-white rounded-xl py-2.5 pl-11 pr-4 text-sm"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-medium py-3 rounded-xl transition-all shadow-[0_4px_15px_-5px_rgba(99,102,241,0.5)] text-sm flex items-center justify-center space-x-1.5"
            >
              <span>Get Started Now</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <p className="text-xs text-gray-400 text-center">
            Already registered?{" "}
            <Link to="/login" className="text-indigo-400 hover:text-white font-medium">Log in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
