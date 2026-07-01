import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Compass, BookOpen, Layers, Lightbulb, Clock, CheckCircle, ChevronRight, RefreshCw, Send } from "lucide-react";

interface Step {
  phase: string;
  title: string;
  duration: string;
  topics: string[];
  resources: string[];
  projects: string[];
}

interface RoadmapResult {
  title: string;
  description: string;
  steps: Step[];
}

export default function CareerRoadmaps() {
  const [track, setTrack] = useState("Frontend Developer");
  const [loading, setLoading] = useState(false);
  const [roadmap, setRoadmap] = useState<RoadmapResult | null>(null);

  const tracks = [
    { name: "Frontend Developer", icon: Layers, desc: "Master user interfaces, styling, and modern React environments." },
    { name: "Backend Engineer", icon: Compass, desc: "Design high performance APIs, databases, microservices and server frameworks." },
    { name: "Full Stack Developer", icon: Layers, desc: "Conquer end-to-end development, linking frontend reactivity and server storage." },
    { name: "Data Science & AI/ML", icon: Lightbulb, desc: "Dive into analytics, predictive learning algorithms, PyTorch and GenAI integrations." }
  ];

  const fetchRoadmap = async (selectedTrack: string) => {
    setLoading(true);
    try {
      const response = await fetch("/api/roadmap", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ track: selectedTrack }),
      });

      if (response.ok) {
        const data = await response.json();
        setRoadmap(data);
      } else {
        console.error("Roadmap server returned an error.");
      }
    } catch (err) {
      console.error("Roadmap fetching error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRoadmap(track);
  }, [track]);

  return (
    <div id="career-roadmaps" className="glass-card rounded-3xl p-6 border border-white/5 relative overflow-hidden">
      {/* Decorative vector grid overlay */}
      <div className="absolute inset-0 grid-bg opacity-10 pointer-events-none"></div>

      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8 pb-6 border-b border-white/5 relative z-10">
        <div>
          <div className="flex items-center space-x-2 text-indigo-400 mb-1">
            <Layers className="w-4 h-4 animate-pulse" />
            <span className="text-xs font-mono uppercase tracking-wider">AI career guidance engine</span>
          </div>
          <h3 className="font-display font-semibold text-xl text-white">Interactive Career Roadmaps</h3>
          <p className="text-gray-400 text-xs">Custom structured learning paths designed for modern 2026 developer requirements.</p>
        </div>

        {/* Track Selector buttons */}
        <div className="flex flex-wrap gap-2">
          {tracks.map((t) => {
            const isSelected = track === t.name;
            return (
              <button
                key={t.name}
                onClick={() => setTrack(t.name)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                  isSelected
                    ? "bg-indigo-600 text-white border border-indigo-500/50 shadow-[0_2px_10px_rgba(99,102,241,0.3)]"
                    : "bg-white/5 text-gray-400 hover:text-white border border-white/5 hover:bg-white/10"
                }`}
              >
                {t.name}
              </button>
            );
          })}
        </div>
      </div>

      <div className="relative z-10">
        {loading ? (
          <div className="h-64 flex flex-col items-center justify-center space-y-4">
            <div className="w-12 h-12 rounded-full border-2 border-indigo-500/25 border-t-indigo-500 animate-spin"></div>
            <p className="text-gray-400 text-xs font-mono animate-pulse">Consulting Gemini, tailoring syllabus curriculum...</p>
          </div>
        ) : (
          roadmap && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left description sidebar */}
              <div className="lg:col-span-4 space-y-4">
                <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3">
                  <h4 className="font-display font-bold text-lg text-white">{roadmap.title}</h4>
                  <p className="text-gray-400 text-xs leading-relaxed">{roadmap.description}</p>
                  <div className="h-px bg-white/5 my-3"></div>
                  <div className="flex items-center space-x-2 text-xs text-gray-400">
                    <Clock className="w-4 h-4 text-indigo-400" />
                    <span>Estimated Mastery: 12-16 Weeks</span>
                  </div>
                  <div className="flex items-center space-x-2 text-xs text-gray-400">
                    <BookOpen className="w-4 h-4 text-purple-400" />
                    <span>Curated Resource Links Included</span>
                  </div>
                </div>

                {/* Info Card */}
                <div className="p-4 rounded-2xl bg-indigo-500/5 border border-indigo-500/10 text-xs leading-relaxed text-indigo-300">
                  ⚡ <strong>AI Suggestion:</strong> Track completions are fully credited in your Luxora candidate profile score, boosting placement callback ratings by 24%.
                </div>
              </div>

              {/* Right timeline steps */}
              <div className="lg:col-span-8 space-y-6 relative before:absolute before:left-6 before:top-4 before:bottom-4 before:w-0.5 before:bg-white/5">
                {roadmap.steps.map((step, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="relative pl-12 group"
                  >
                    {/* Circle timeline connector */}
                    <div className="absolute left-3.5 top-0 w-5.5 h-5.5 rounded-full bg-gray-950 border-2 border-indigo-500 flex items-center justify-center -translate-x-1/2 group-hover:bg-indigo-600 transition-colors duration-300 shadow-[0_0_10px_rgba(99,102,241,0.2)]">
                      <span className="text-[9px] font-mono font-bold text-white">{idx + 1}</span>
                    </div>

                    <div className="p-5 rounded-2xl glass-card space-y-4">
                      {/* Step Header */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-b border-white/5 pb-2.5">
                        <div>
                          <span className="text-[10px] font-mono text-indigo-400 font-semibold tracking-wider uppercase">
                            {step.phase}
                          </span>
                          <h4 className="font-display font-semibold text-white text-base mt-0.5">{step.title}</h4>
                        </div>
                        <span className="text-[10px] font-mono bg-white/5 border border-white/5 text-gray-400 px-2 py-1 rounded-md self-start sm:self-center">
                          {step.duration}
                        </span>
                      </div>

                      {/* Step Details */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
                        {/* Left sub-col: Topics */}
                        <div className="space-y-1.5">
                          <span className="font-mono text-[10px] text-gray-400 uppercase tracking-wider block">Key Concepts to Learn</span>
                          <ul className="space-y-1 text-gray-300">
                            {step.topics.map((t, i) => (
                              <li key={i} className="flex items-start gap-1.5">
                                <span className="text-indigo-400 mt-0.5 shrink-0">•</span>
                                <span>{t}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Right sub-col: Projects & Resources */}
                        <div className="space-y-4">
                          <div className="space-y-1">
                            <span className="font-mono text-[10px] text-gray-400 uppercase tracking-wider block">Target Project Deliverables</span>
                            <ul className="space-y-1 text-gray-300">
                              {step.projects.map((p, i) => (
                                <li key={i} className="flex items-start gap-1.5">
                                  <span className="text-emerald-400 mt-0.5 shrink-0">✓</span>
                                  <span className="italic">{p}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="space-y-1">
                            <span className="font-mono text-[10px] text-gray-400 uppercase tracking-wider block">Best Free Resources</span>
                            <div className="flex flex-wrap gap-1.5 mt-1">
                              {step.resources.map((r, i) => (
                                <span key={i} className="text-[10px] bg-white/5 border border-white/10 text-gray-300 px-2 py-0.5 rounded-md">
                                  {r}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
}
