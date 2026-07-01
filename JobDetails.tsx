import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { ArrowLeft, MapPin, Briefcase, Calendar, Star, DollarSign, UploadCloud, CheckCircle2, AlertCircle, RefreshCw, Cpu, Check } from "lucide-react";
import { initialJobs } from "../data";
import { Job, Application } from "../types";

interface JobDetailsProps {
  onApply: (application: Omit<Application, "id" | "appliedDate">) => void;
  applications: Application[];
  currentUser: any;
  onPromptAuth: (callback: () => void) => void;
}

export default function JobDetails({ onApply, applications, currentUser, onPromptAuth }: JobDetailsProps) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState<Job | null>(null);

  // Resume state for ATS Match
  const [resumeText, setResumeText] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<{
    score: number;
    matchingKeywords: string[];
    missingKeywords: string[];
    suggestions: string[];
    analysis: string;
  } | null>(null);

  const [applied, setApplied] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const foundJob = initialJobs.find((j) => j.id === id);
    if (foundJob) {
      setJob(foundJob);
      // Check if already applied per authenticated user account
      const userEmail = currentUser?.email || "guest@luxora.ai";
      const alreadyApplied = applications.some((app) => app.jobId === foundJob.id && app.userEmail === userEmail);
      setApplied(alreadyApplied);
    }
  }, [id, applications, currentUser]);

  if (!job) {
    return (
      <div className="pt-24 min-h-screen flex flex-col items-center justify-center text-center px-6">
        <AlertCircle className="w-12 h-12 text-red-400 mb-4 animate-bounce" />
        <h2 className="font-display font-bold text-xl text-white">Position Not Found</h2>
        <p className="text-gray-400 text-xs mt-1 mb-6">The role reference may have expired or is invalid.</p>
        <Link to="/jobs" className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-4 py-2 rounded-xl">
          Return to Jobs Directory
        </Link>
      </div>
    );
  }

  const handleAnalyzeMatch = async () => {
    if (!resumeText.trim()) return;
    setAnalyzing(true);
    try {
      const response = await fetch("/api/analyze-resume", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resumeText, targetJob: job.title }),
      });

      if (response.ok) {
        const data = await response.json();
        setAnalysisResult(data);
      }
    } catch (err) {
      console.error("Match analysis error:", err);
    } finally {
      setAnalyzing(false);
    }
  };

  const handleApply = () => {
    if (!currentUser) {
      onPromptAuth(() => {
        setSubmitting(true);
        setTimeout(() => {
          onApply({
            jobId: job.id,
            jobTitle: job.title,
            company: job.company,
            status: "Applied",
            matchScore: analysisResult ? analysisResult.score : Math.floor(Math.random() * 20) + 70,
            resumeName: resumeText ? "ATS_Compiled_Luxora_Resume.txt" : "Default_Profile_Resume.pdf"
          });
          setApplied(true);
          setSubmitting(false);
        }, 800);
      });
      return;
    }

    setSubmitting(true);
    // Simulate minor network buffer
    setTimeout(() => {
      onApply({
        jobId: job.id,
        jobTitle: job.title,
        company: job.company,
        status: "Applied",
        matchScore: analysisResult ? analysisResult.score : Math.floor(Math.random() * 20) + 70,
        resumeName: resumeText ? "ATS_Compiled_Luxora_Resume.txt" : "Default_Profile_Resume.pdf"
      });
      setApplied(true);
      setSubmitting(false);
    }, 1000);
  };

  return (
    <div id="job-details-page" className="pt-24 min-h-screen relative overflow-hidden pb-16">
      <div className="absolute top-1/10 right-1/4 w-96 h-96 bg-indigo-950/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 py-6 relative z-10">
        {/* Back Link */}
        <Link to="/jobs" className="inline-flex items-center space-x-2 text-xs text-gray-400 hover:text-white transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Opportunities</span>
        </Link>

        {/* Header Block */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/5 mb-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-3xl"></div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
            <div className="flex items-start space-x-4">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-bold text-xl shrink-0 ${job.logo}`}>
                {job.company.substring(0, 1)}
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="font-display font-extrabold text-xl sm:text-2xl text-white tracking-tight">{job.title}</h1>
                  <span className="text-[10px] font-mono font-semibold bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 px-2.5 py-0.5 rounded-full">
                    {job.type}
                  </span>
                </div>
                <p className="text-gray-400 text-xs sm:text-sm flex flex-wrap items-center gap-y-1 gap-x-3">
                  <span className="font-semibold text-white">{job.company}</span>
                  <span>•</span>
                  <span className="flex items-center gap-0.5"><MapPin className="w-4 h-4" /> {job.location}</span>
                  <span>•</span>
                  <span className="flex items-center gap-0.5"><Calendar className="w-4 h-4" /> Posted {job.postedDate}</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <div className="text-left md:text-right">
                <p className="text-sm font-mono font-bold text-emerald-400">{job.salary}</p>
                <p className="text-[10px] text-gray-500">{job.mode} • {job.experienceLevel}</p>
              </div>

              {applied ? (
                <button disabled className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-semibold px-6 py-3 rounded-xl flex items-center space-x-1">
                  <Check className="w-4 h-4" />
                  <span>Application Submitted</span>
                </button>
              ) : (
                <button
                  onClick={handleApply}
                  disabled={submitting}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-6 py-3 rounded-xl transition-all shadow-[0_4px_15px_-5px_rgba(99,102,241,0.5)] disabled:opacity-50 flex items-center space-x-2"
                >
                  {submitting ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : null}
                  <span>Quick Apply Now</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Job details description */}
          <div className="lg:col-span-7 space-y-6">
            <div className="glass-card rounded-3xl p-6 border border-white/5 space-y-6">
              <div>
                <h3 className="font-display font-semibold text-base text-white border-b border-white/5 pb-2 mb-3">Role Overview</h3>
                <p className="text-gray-300 text-xs sm:text-sm leading-relaxed whitespace-pre-line">{job.description}</p>
              </div>

              <div>
                <h3 className="font-display font-semibold text-base text-white border-b border-white/5 pb-2 mb-3">Key Responsibilities</h3>
                <ul className="space-y-2 text-xs sm:text-sm text-gray-300 list-inside leading-relaxed">
                  {job.responsibilities.map((resp, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-indigo-400 mt-1 shrink-0">•</span>
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-display font-semibold text-base text-white border-b border-white/5 pb-2 mb-3">Requirements & Skills</h3>
                <ul className="space-y-2 text-xs sm:text-sm text-gray-300 list-inside leading-relaxed">
                  {job.requirements.map((req, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-indigo-400 mt-1 shrink-0">•</span>
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* AI Score analyzer and manual resume application sidebar */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-card rounded-3xl p-6 border border-white/5 space-y-5">
              <div className="flex items-center space-x-2.5 text-indigo-400 mb-2">
                <Cpu className="w-5 h-5 animate-pulse" />
                <span className="font-display font-semibold text-sm text-white">AI Real-time Compatibility Match</span>
              </div>

              <p className="text-gray-400 text-xs leading-relaxed">
                Check how well your resume matches the <strong>{job.company}</strong> criteria for <strong>{job.title}</strong> before clicking apply.
              </p>

              {/* Paste resume text box */}
              <div className="space-y-2">
                <label className="text-[10px] font-mono text-gray-500 uppercase block">Paste Resume Plaintext</label>
                <textarea
                  value={resumeText}
                  onChange={(e) => setResumeText(e.target.value)}
                  className="w-full h-36 bg-white/5 border border-white/10 focus:border-indigo-500 rounded-xl p-3 text-xs text-white leading-relaxed resize-none"
                  placeholder="Paste your developer text summary here..."
                />
              </div>

              <button
                onClick={handleAnalyzeMatch}
                disabled={analyzing || !resumeText.trim()}
                className="w-full bg-white/5 hover:bg-white/10 border border-white/10 text-indigo-300 text-xs font-semibold py-2.5 rounded-xl transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
              >
                {analyzing ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Gemini scanning requirements...</span>
                  </>
                ) : (
                  <>
                    <Cpu className="w-4 h-4" />
                    <span>Run Gemini Keyword Optimizer</span>
                  </>
                )}
              </button>

              {/* Match Result Display */}
              {analysisResult && (
                <div className="p-4 rounded-2xl bg-indigo-500/5 border border-indigo-500/10 space-y-3 mt-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono text-gray-400 uppercase">Match score rating</span>
                    <span className="text-lg font-display font-extrabold text-emerald-400">{analysisResult.score}%</span>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[9px] font-mono text-gray-500 uppercase block">Matched Keywords</span>
                    <div className="flex flex-wrap gap-1">
                      {analysisResult.matchingKeywords.map((k, i) => (
                        <span key={i} className="text-[9px] bg-emerald-500/10 text-emerald-300 border border-emerald-500/10 px-1.5 py-0.5 rounded-md">
                          {k}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[9px] font-mono text-gray-500 uppercase block">Gap Keywords to add</span>
                    <div className="flex flex-wrap gap-1">
                      {analysisResult.missingKeywords.map((k, i) => (
                        <span key={i} className="text-[9px] bg-amber-500/10 text-amber-300 border border-amber-500/10 px-1.5 py-0.5 rounded-md">
                          {k}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
