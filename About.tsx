import { motion } from "motion/react";
import { Sparkles, Compass, ShieldCheck, HeartHandshake, Users, Trophy } from "lucide-react";

export default function About() {
  const values = [
    { title: "Generative Precision", desc: "No mock variables. We rely on standard Gemini LLM configurations to run genuine skill parsing diagnostics.", icon: Sparkles },
    { title: "Empowering Placement", desc: "Forging absolute direct links between active students and high-growth unicorn startups across India.", icon: Trophy },
    { title: "SaaS Integrity", desc: "Designing visual layouts with rigorous desktop precision, responsive padding, and touch target standards.", icon: ShieldCheck }
  ];

  return (
    <div id="about-page" className="pt-24 min-h-screen relative overflow-hidden pb-12">
      <div className="absolute top-1/10 left-1/3 w-96 h-96 bg-indigo-950/15 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-6 py-12 relative z-10 space-y-16">
        {/* Header Hero */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center space-x-1.5 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-3 py-1 text-xs font-mono text-indigo-400">
            <Users className="w-3.5 h-3.5" />
            <span>Luxora Mission Statement</span>
          </div>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
            Architecting the Future of <span className="text-gradient">Career Operations</span>
          </h1>
          <p className="text-gray-400 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            Luxora AI was founded in 2026 to dismantle systemic barriers in candidate screening, matching elite Indian talent with scaling tech unicorns in real-time.
          </p>
        </div>

        {/* Narrative Block */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/5 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4 text-xs sm:text-sm leading-relaxed text-gray-300">
            <h3 className="font-display font-semibold text-lg text-white">Our 2026 Mandate</h3>
            <p>
              Traditional job portals are static catalogs. They dump millions of unqualified resumes onto overwhelmed HR queues, while candidates fall into black-hole tracking cycles.
            </p>
            <p>
              Luxora AI refactors this paradigm. We introduce a complete <strong>Career Operating System</strong>. By placing real-time LLM matching scores directly into candidate interfaces and recruiter pipelines, we create a transparent, high-velocity placement network.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-indigo-500/5 border border-indigo-500/10 space-y-4">
            <h4 className="font-mono text-xs text-indigo-400 uppercase tracking-widest">Core Platform Reach</h4>
            <div className="space-y-3 font-display">
              <div className="flex items-center justify-between border-b border-white/5 pb-2">
                <span className="text-xs text-gray-400">Indian Tech Unicorns Active</span>
                <span className="text-sm font-bold text-white">45+ Brands</span>
              </div>
              <div className="flex items-center justify-between border-b border-white/5 pb-2">
                <span className="text-xs text-gray-400">Average Placement Interview Match</span>
                <span className="text-sm font-bold text-white">4.2 Days</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-400">Candidate Profiling Precision</span>
                <span className="text-sm font-bold text-white">94.8% ATS Index</span>
              </div>
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="space-y-6">
          <h3 className="font-display font-semibold text-lg text-center text-white">Our Founding Pillars</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <div key={i} className="glass-card rounded-2xl p-5 border border-white/5 space-y-3">
                <div className="w-9 h-9 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 border border-indigo-500/20">
                  <v.icon className="w-5 h-5" />
                </div>
                <h4 className="font-display font-semibold text-sm text-white">{v.title}</h4>
                <p className="text-gray-400 text-xs leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
