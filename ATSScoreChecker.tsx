import { useState } from "react";
import { motion } from "motion/react";
import { FileText, Cpu, CheckCircle2, AlertCircle, ArrowRight, RefreshCw, Sparkles, Send } from "lucide-react";

interface ATSScoreCheckerProps {
  initialResumeText?: string;
  onAnalysisComplete?: (score: number, skills: string[]) => void;
}

export default function ATSScoreChecker({ initialResumeText = "", onAnalysisComplete }: ATSScoreCheckerProps) {
  const [resumeText, setResumeText] = useState(initialResumeText);
  const [targetJob, setTargetJob] = useState("Software Engineer");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{
    score: number;
    matchingKeywords: string[];
    missingKeywords: string[];
    suggestions: string[];
    analysis: string;
  } | null>(null);

  const sampleResumes = [
    {
      label: "Junior Fullstack Dev (Sample)",
      text: "REKHA SONI\nrekha.soni@email.com | +91 98765 43210\nBengaluru, India\n\nSUMMARY\nPassionate Frontend and Fullstack Web Developer with 1 year of internship experience. Built interactive single-page web applications with React and Tailwind CSS.\n\nTECHNICAL SKILLS\nFrontend: React, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS\nBackend: Node.js, Express, SQL (MySQL)\nTools: Git, GitHub, VS Code\n\nEXPERIENCE\nSoftware Engineering Intern | Tech Solutions Pvt Ltd | Dec 2025 - Present\n- Engineered modular responsive web interfaces in React.\n- Integrated RESTful APIs with frontend client states using Axios.\n- Improved overall platform page load indices by 18%."
    },
    {
      label: "Fresher CS Grad (Sample)",
      text: "RAHUL SHARMA\nrahul.sharma@email.com\nHyderabad, India\n\nOBJECTIVE\nMotivated Computer Science graduate seeking entry-level software engineer roles to leverage algorithm and coding logic skills.\n\nEDUCATION\nB.Tech in Computer Science and Engineering | NIT Warangal | CGPA: 8.4/10\n\nPROJECTS\nOnline E-Commerce System\n- Programmed a web store with python, django, and sqlite databases.\n- Designed responsive item filter grids.\n\nSKILLS\nProgramming: Python, Java, C++, SQL\nFamiliar with: HTML, CSS, JavaScript, Git"
    }
  ];

  const handleAnalyze = async () => {
    if (!resumeText.trim()) return;
    setLoading(true);

    try {
      const response = await fetch("/api/analyze-resume", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resumeText, targetJob }),
      });

      if (response.ok) {
        const data = await response.json();
        setResult(data);
        if (onAnalysisComplete) {
          onAnalysisComplete(data.score, data.matchingKeywords);
        }
      } else {
        console.error("Analysis server returned an error code");
      }
    } catch (error) {
      console.error("ATS Analyzer connection error:", error);
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-emerald-400";
    if (score >= 60) return "text-amber-400";
    return "text-red-400";
  };

  const getScoreBg = (score: number) => {
    if (score >= 80) return "bg-emerald-500/10 border-emerald-500/20";
    if (score >= 60) return "bg-amber-500/10 border-amber-500/20";
    return "bg-red-500/10 border-red-500/20";
  };

  return (
    <div id="ats-score-checker" className="glass-card rounded-3xl p-6 border border-white/5 relative overflow-hidden">
      {/* Decorative gradient glowing orb */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 border border-indigo-500/20">
          <Cpu className="w-5 h-5 animate-pulse" />
        </div>
        <div>
          <h3 className="font-display font-semibold text-lg text-white">AI ATS Resume Match Score</h3>
          <p className="text-gray-400 text-xs">Verify your ATS score against your target role with instant Gemini intelligence.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Input Panel */}
        <div className="lg:col-span-7 space-y-4">
          <div>
            <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-2">
              Target Job Title / Role
            </label>
            <input
              type="text"
              value={targetJob}
              onChange={(e) => setTargetJob(e.target.value)}
              className="w-full bg-white/5 border border-white/10 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-white rounded-xl py-2.5 px-4 text-sm transition-colors"
              placeholder="e.g. Frontend Engineer, Data Scientist"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider">
                Resume Content (Copy & Paste Text)
              </label>
              <div className="flex space-x-2">
                {sampleResumes.map((sample, idx) => (
                  <button
                    key={idx}
                    onClick={() => setResumeText(sample.text)}
                    className="text-[10px] bg-white/5 hover:bg-indigo-500/10 text-indigo-300 hover:text-white px-2.5 py-1 rounded-md transition-all border border-white/5"
                  >
                    {sample.label}
                  </button>
                ))}
              </div>
            </div>
            <textarea
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              className="w-full h-64 bg-white/5 border border-white/10 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-white rounded-2xl p-4 text-sm font-sans leading-relaxed transition-colors resize-none"
              placeholder="Paste your plain-text resume here or click a sample resume above..."
            />
          </div>

          <button
            onClick={handleAnalyze}
            disabled={loading || !resumeText.trim()}
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-sm font-medium py-3 px-6 rounded-xl transition-all shadow-[0_4px_20px_-5px_rgba(99,102,241,0.5)] flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Gemini Analyzing Resume Profile...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Check ATS Compatibility Score</span>
              </>
            )}
          </button>
        </div>

        {/* Output Panel (Results) */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          {!result && !loading && (
            <div className="h-full flex flex-col items-center justify-center border border-dashed border-white/10 rounded-3xl p-8 text-center bg-white/[0.01]">
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-gray-400 mb-4 border border-white/10">
                <FileText className="w-6 h-6" />
              </div>
              <h4 className="text-white font-medium text-sm mb-1">Awaiting Analysis</h4>
              <p className="text-gray-400 text-xs max-w-xs">
                Fill in the details and click analyze to run our real-time LLM parser for score metrics, matching and missing keyword indexes.
              </p>
            </div>
          )}

          {loading && (
            <div className="h-full flex flex-col items-center justify-center bg-white/[0.01] border border-white/5 rounded-3xl p-8 text-center space-y-4">
              <div className="relative flex items-center justify-center">
                <div className="w-16 h-16 rounded-full border-2 border-indigo-500/20 border-t-indigo-500 animate-spin"></div>
                <Sparkles className="w-6 h-6 text-indigo-400 absolute animate-pulse" />
              </div>
              <div>
                <h4 className="text-white font-medium text-sm">LLM Processing Active</h4>
                <p className="text-gray-400 text-xs mt-1 animate-pulse">Scanning skills hierarchy, computing ATS index matrices...</p>
              </div>
            </div>
          )}

          {result && !loading && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-6"
            >
              {/* Score Display */}
              <div className={`p-5 rounded-2xl border ${getScoreBg(result.score)} flex items-center justify-between`}>
                <div className="space-y-1">
                  <span className="text-xs font-mono text-gray-400 uppercase tracking-wider">ATS Score Index</span>
                  <div className="flex items-baseline space-x-1">
                    <span className={`text-4xl font-display font-extrabold ${getScoreColor(result.score)}`}>
                      {result.score}%
                    </span>
                    <span className="text-gray-400 text-xs">/ 100</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs font-medium text-white px-2.5 py-1 rounded-full bg-white/5 border border-white/10 inline-block">
                    {result.score >= 80 ? "Highly Optimized" : result.score >= 60 ? "Requires Refinement" : "Critical Improvements"}
                  </span>
                </div>
              </div>

              {/* Analysis Summary */}
              <div className="space-y-1.5">
                <h4 className="text-xs font-mono text-gray-400 uppercase tracking-wider">Gemini Profile Assessment</h4>
                <p className="text-gray-300 text-xs leading-relaxed font-sans">{result.analysis}</p>
              </div>

              {/* Matching & Missing Keywords */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <span className="text-xs font-mono text-gray-400 uppercase tracking-wider flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Matched Skills
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {result.matchingKeywords.map((word, i) => (
                      <span key={i} className="text-[10px] bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full">
                        {word}
                      </span>
                    ))}
                    {result.matchingKeywords.length === 0 && <span className="text-xs text-gray-500 italic">None detected</span>}
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-mono text-gray-400 uppercase tracking-wider flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 text-amber-400" /> Gap Skills
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {result.missingKeywords.map((word, i) => (
                      <span key={i} className="text-[10px] bg-amber-500/10 border border-amber-500/20 text-amber-300 px-2 py-0.5 rounded-full">
                        {word}
                      </span>
                    ))}
                    {result.missingKeywords.length === 0 && <span className="text-xs text-gray-500 italic">None detected</span>}
                  </div>
                </div>
              </div>

              {/* Suggestions */}
              <div className="space-y-2 border-t border-white/5 pt-4">
                <span className="text-xs font-mono text-gray-400 uppercase tracking-wider">Actionable Tailoring Steps</span>
                <ul className="space-y-2">
                  {result.suggestions.slice(0, 3).map((sugg, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-gray-300 leading-relaxed">
                      <ArrowRight className="w-3.5 h-3.5 text-indigo-400 mt-0.5 shrink-0" />
                      <span>{sugg}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
