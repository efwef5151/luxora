import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { User, FileText, Cpu, Compass, Sparkles, Star, Target, CheckCircle2, AlertCircle, RefreshCw, Send, Bookmark, Clock, ArrowRight } from "lucide-react";
import { Application, CandidateProfile } from "../types";
import ATSScoreChecker from "../components/ATSScoreChecker";
import ResumeBuilder from "../components/ResumeBuilder";
import CareerRoadmaps from "../components/CareerRoadmaps";

interface CandidateDashboardProps {
  applications: Application[];
  savedJobIds: string[];
  currentUser: { name: string; email: string; avatar?: string } | null;
}

export default function CandidateDashboard({ applications, savedJobIds, currentUser }: CandidateDashboardProps) {
  const [activeTab, setActiveTab] = useState<"overview" | "resume" | "ats" | "roadmaps" | "ai">("overview");

  // Profile data state
  const [profile, setProfile] = useState<CandidateProfile>({
    name: currentUser?.name || "Rekha Soni",
    email: currentUser?.email || "rekha.soni@email.com",
    avatar: currentUser?.avatar || "RS",
    headline: "Junior Fullstack Developer",
    skills: ["React", "TypeScript", "Tailwind CSS", "JavaScript", "HTML", "CSS", "Git"],
    interests: ["Full Stack Engineering", "SaaS Development", "Fintech Startup Roles"],
    experienceLevel: "Fresher/Intern",
    experience: [
      {
        role: "Web Engineer Intern",
        company: "Infosys",
        duration: "Jan 2026 - Present",
        description: "Engaged in constructing responsive single-page platforms. Restructured internal code and achieved a 12% boost in site load indices."
      }
    ],
    education: [
      {
        degree: "B.Tech in Computer Science & Engineering",
        school: "VTU Bengaluru",
        year: "2022 - 2026"
      }
    ],
    savedJobs: savedJobIds,
    profileCompletion: 85,
    resumeText: "REKHA SONI\nrekha.soni@email.com | +91 98765 43210\nBengaluru, India\n\nSUMMARY\nPassionate Frontend and Fullstack Web Developer with 1 year of internship experience. Built interactive single-page web applications with React and Tailwind CSS."
  });

  // Filter applications per authenticated user account
  const userApplications = applications.filter((app) => app.userEmail === currentUser?.email);

  // Synchronize profile details with current logged in user context
  useEffect(() => {
    if (currentUser) {
      setProfile((prev) => ({
        ...prev,
        name: currentUser.name,
        email: currentUser.email,
        avatar: currentUser.avatar || currentUser.name.split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase()
      }));
    }
  }, [currentUser]);

  // Load latest saved jobs dynamically
  useEffect(() => {
    setProfile((prev) => ({ ...prev, savedJobs: savedJobIds }));
  }, [savedJobIds]);

  // AI recommendations state
  const [aiLoading, setAiLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<{
    jobs: { title: string; reason: string; matchedSkills: string[]; gapSkills: string[] }[];
    skillsToLearn: string[];
    careerAdvice: string;
  } | null>(null);

  const fetchAIRecommendations = async () => {
    setAiLoading(true);
    try {
      const response = await fetch("/api/recommendations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          skills: profile.skills,
          interests: profile.interests,
          experienceLevel: profile.experienceLevel,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setRecommendations(data);
      }
    } catch (err) {
      console.error("AI recommendations error:", err);
    } finally {
      setAiLoading(false);
    }
  };

  const handleSyncResume = (resumeText: string) => {
    setProfile((prev) => ({
      ...prev,
      resumeText,
      profileCompletion: 100
    }));
  };

  const handleSendToATS = (resumeText: string) => {
    setProfile((prev) => ({ ...prev, resumeText }));
    setActiveTab("ats");
  };

  const tabs = [
    { id: "overview", label: "Overview", icon: User },
    { id: "resume", label: "Resume Builder", icon: FileText },
    { id: "ats", label: "ATS Scanner", icon: Cpu },
    { id: "roadmaps", label: "Career Roadmaps", icon: Compass },
    { id: "ai", label: "AI Advice", icon: Sparkles }
  ];

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "Offered": return "bg-emerald-500/10 border-emerald-500/20 text-emerald-400";
      case "Interviewing": return "bg-indigo-500/10 border-indigo-500/20 text-indigo-400";
      case "Under Review": return "bg-amber-500/10 border-amber-500/20 text-amber-400";
      case "Rejected": return "bg-red-500/10 border-red-500/20 text-red-400";
      default: return "bg-gray-500/10 border-white/5 text-gray-400";
    }
  };

  return (
    <div id="candidate-dashboard" className="pt-24 min-h-screen relative overflow-hidden pb-12">
      <div className="absolute top-1/10 left-1/4 w-96 h-96 bg-indigo-900/10 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 py-6 relative z-10">
        {/* Welcome Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 border-b border-white/5 pb-6">
          <div className="flex items-center space-x-4">
            <div className="w-14 h-14 rounded-full bg-indigo-600 flex items-center justify-center font-display font-bold text-white text-lg shadow-[0_0_20px_rgba(99,102,241,0.4)]">
              {profile.avatar}
            </div>
            <div>
              <h1 className="font-display font-extrabold text-xl sm:text-2xl text-white tracking-tight">
                Welcome back, {profile.name}
              </h1>
              <p className="text-gray-400 text-xs sm:text-sm mt-0.5">{profile.headline} • Bengaluru, IN</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="bg-white/5 border border-white/5 px-4 py-2 rounded-2xl flex items-center space-x-2 text-xs text-gray-400">
              <Clock className="w-4 h-4 text-indigo-400" />
              <span>Placement Status: <strong>Actively Applying</strong></span>
            </div>
          </div>
        </div>

        {/* Executive Analytics Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="glass-card rounded-2xl p-5 border border-white/5 flex flex-col justify-between h-28">
            <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider block">Applications Sent</span>
            <div className="flex items-baseline space-x-1.5 mt-2">
              <span className="text-3xl font-display font-bold text-white">{userApplications.length}</span>
              <span className="text-gray-500 text-xs">active</span>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-5 border border-white/5 flex flex-col justify-between h-28">
            <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider block">Saved Roles</span>
            <div className="flex items-baseline space-x-1.5 mt-2">
              <span className="text-3xl font-display font-bold text-white">{profile.savedJobs.length}</span>
              <span className="text-gray-500 text-xs">jobs</span>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-5 border border-white/5 flex flex-col justify-between h-28">
            <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider block">Profile Strength</span>
            <div>
              <div className="flex items-baseline space-x-1 mt-2 mb-1">
                <span className="text-2xl font-display font-bold text-indigo-400">{profile.profileCompletion}%</span>
                <span className="text-gray-500 text-[10px]">completed</span>
              </div>
              <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden border border-white/5">
                <div className="bg-indigo-600 h-full rounded-full transition-all" style={{ width: `${profile.profileCompletion}%` }}></div>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-5 border border-white/5 flex flex-col justify-between h-28">
            <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider block">Avg. ATS Rating</span>
            <div className="flex items-baseline space-x-1.5 mt-2">
              <span className="text-3xl font-display font-bold text-emerald-400">82%</span>
              <span className="text-gray-500 text-xs">optimal</span>
            </div>
          </div>
        </div>

        {/* Portal Tab Selectors */}
        <div className="flex overflow-x-auto gap-2 mb-8 bg-white/5 border border-white/5 p-1.5 rounded-2xl max-w-2xl">
          {tabs.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-2 transition-colors shrink-0 ${
                  isSelected ? "bg-indigo-600 text-white" : "text-gray-400 hover:text-white"
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab View Contents */}
        <div>
          {/* TAB 1: OVERVIEW & PIPELINE */}
          {activeTab === "overview" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Side: Pipeline Tracker */}
              <div className="lg:col-span-8 space-y-6">
                <div className="glass-card rounded-3xl p-6 border border-white/5">
                  <h3 className="font-display font-semibold text-base text-white mb-4">Active Placement Pipeline</h3>

                  {userApplications.length === 0 ? (
                    <div className="py-12 text-center text-gray-500 space-y-3">
                      <Clock className="w-8 h-8 mx-auto opacity-40 text-indigo-400" />
                      <p className="text-xs">No active applications currently in progress.</p>
                      <Link to="/jobs" className="inline-block text-xs font-semibold text-indigo-400 hover:text-white mt-2">
                        Browse Positions
                      </Link>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {userApplications.map((app) => (
                        <div
                          key={app.id}
                          className="p-4 rounded-xl bg-white/[0.01] border border-white/5 hover:border-white/10 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                        >
                          <div className="space-y-1">
                            <h4 className="font-display font-semibold text-white text-sm">{app.jobTitle}</h4>
                            <p className="text-gray-400 text-xs">{app.company} • Applied on {app.appliedDate}</p>
                          </div>

                          <div className="flex items-center space-x-3 shrink-0">
                            <span className="text-[10px] font-mono bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded-full">
                              ATS Match {app.matchScore}%
                            </span>
                            <span className={`text-[10px] font-mono border px-2.5 py-1 rounded-md ${getStatusStyle(app.status)}`}>
                              {app.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Right Side: Profile Details */}
              <div className="lg:col-span-4 space-y-6">
                <div className="glass-card rounded-3xl p-6 border border-white/5 space-y-4">
                  <h3 className="font-display font-semibold text-base text-white border-b border-white/5 pb-2">Skills & Targets</h3>

                  <div className="space-y-2">
                    <span className="text-[10px] font-mono text-gray-500 uppercase block">My Core Skill Tags</span>
                    <div className="flex flex-wrap gap-1.5">
                      {profile.skills.map((s, i) => (
                        <span key={i} className="text-[10px] bg-white/5 text-gray-300 border border-white/5 px-2.5 py-1 rounded-md">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-white/5">
                    <span className="text-[10px] font-mono text-gray-500 uppercase block">Target Interests</span>
                    <div className="flex flex-wrap gap-1.5">
                      {profile.interests.map((s, i) => (
                        <span key={i} className="text-[10px] bg-indigo-500/10 text-indigo-300 px-2.5 py-1 rounded-md">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: RESUME BUILDER */}
          {activeTab === "resume" && (
            <ResumeBuilder onSyncWithProfile={handleSyncResume} onSendToATS={handleSendToATS} />
          )}

          {/* TAB 3: ATS RESUME SCANNER */}
          {activeTab === "ats" && (
            <ATSScoreChecker initialResumeText={profile.resumeText} />
          )}

          {/* TAB 4: CAREER ROADMAPS */}
          {activeTab === "roadmaps" && (
            <CareerRoadmaps />
          )}

          {/* TAB 5: AI ADVICE */}
          {activeTab === "ai" && (
            <div className="glass-card rounded-3xl p-6 border border-white/5 space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none"></div>

              <div className="flex items-center space-x-3 pb-4 border-b border-white/5">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 border border-indigo-500/20">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-lg text-white">AI Placement Advisor</h3>
                  <p className="text-gray-400 text-xs">Direct API recommendation queries fueled by your skills profile data.</p>
                </div>
              </div>

              {!recommendations && !aiLoading && (
                <div className="py-12 text-center max-w-md mx-auto space-y-4">
                  <Sparkles className="w-12 h-12 text-indigo-400 mx-auto opacity-50 animate-pulse" />
                  <div>
                    <h4 className="font-display font-semibold text-white text-sm">Request Personalized Placement Strategy</h4>
                    <p className="text-gray-400 text-xs mt-1 leading-relaxed">
                      Luxora AI will transmit your active skills ({profile.skills.slice(0, 4).join(", ")}) and target roles to Gemini to outline matched startup positions, critical missing skill tags, and executive job search advice.
                    </p>
                  </div>
                  <button
                    onClick={fetchAIRecommendations}
                    className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-5 py-2.5 rounded-xl transition-all shadow-md"
                  >
                    Generate Gemini Career Analysis
                  </button>
                </div>
              )}

              {aiLoading && (
                <div className="py-20 text-center space-y-4">
                  <div className="relative inline-flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full border-2 border-indigo-500/25 border-t-indigo-500 animate-spin"></div>
                    <Sparkles className="w-5 h-5 text-indigo-400 absolute animate-pulse" />
                  </div>
                  <p className="text-gray-400 text-xs font-mono animate-pulse">Consulting Gemini engine, computing recommendation matrices...</p>
                </div>
              )}

              {recommendations && !aiLoading && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start"
                >
                  {/* Recommended roles */}
                  <div className="md:col-span-7 space-y-4">
                    <h4 className="text-xs font-mono text-gray-400 uppercase tracking-wider">Top Matched Job Profiles</h4>
                    <div className="space-y-4">
                      {recommendations.jobs.map((rec, i) => (
                        <div key={i} className="p-5 rounded-2xl bg-white/[0.01] border border-white/5 space-y-3">
                          <h5 className="font-display font-semibold text-white text-sm">{rec.title}</h5>
                          <p className="text-gray-400 text-xs leading-relaxed">{rec.reason}</p>

                          <div className="flex flex-wrap gap-2 pt-2">
                            <div className="space-y-1 w-full sm:w-auto">
                              <span className="text-[9px] font-mono text-emerald-400 block uppercase">Matched:</span>
                              <div className="flex flex-wrap gap-1">
                                {rec.matchedSkills.map((s, idx) => (
                                  <span key={idx} className="text-[9px] bg-emerald-500/10 text-emerald-300 px-2 py-0.5 rounded-md">
                                    {s}
                                  </span>
                                ))}
                              </div>
                            </div>
                            <div className="space-y-1 w-full sm:w-auto mt-2 sm:mt-0 sm:ml-4">
                              <span className="text-[9px] font-mono text-amber-400 block uppercase">Missing:</span>
                              <div className="flex flex-wrap gap-1">
                                {rec.gapSkills.map((s, idx) => (
                                  <span key={idx} className="text-[9px] bg-amber-500/10 text-amber-300 px-2 py-0.5 rounded-md">
                                    {s}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Skills to learn & general advice */}
                  <div className="md:col-span-5 space-y-6">
                    <div className="space-y-3">
                      <h4 className="text-xs font-mono text-gray-400 uppercase tracking-wider">Skill Tags to Focus On</h4>
                      <div className="flex flex-wrap gap-1.5">
                        {recommendations.skillsToLearn.map((s, i) => (
                          <span key={i} className="text-xs bg-indigo-500/10 text-indigo-300 px-3 py-1 rounded-xl border border-indigo-500/10">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3 border-t border-white/5 pt-5">
                      <h4 className="text-xs font-mono text-gray-400 uppercase tracking-wider">Executive Placement Advice</h4>
                      <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">{recommendations.careerAdvice}</p>
                    </div>

                    <button
                      onClick={fetchAIRecommendations}
                      className="w-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-indigo-300 font-semibold py-2.5 rounded-xl transition-all flex items-center justify-center space-x-1"
                    >
                      <RefreshCw className="w-3.5 h-3.5 animate-pulse" />
                      <span>Request Fresh Review</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
