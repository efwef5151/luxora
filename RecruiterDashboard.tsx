import React, { useState } from "react";
import { motion } from "motion/react";
import { Users, FileText, LayoutDashboard, Plus, Send, CheckCircle2, XCircle, ArrowRight, RefreshCw, Briefcase, Sparkles } from "lucide-react";
import { Job, Application } from "../types";

interface RecruiterDashboardProps {
  onAddJob: (job: Omit<Job, "id" | "postedDate" | "applicantsCount">) => void;
  applications: Application[];
  onUpdateApplicationStatus: (id: string, status: Application["status"]) => void;
}

export default function RecruiterDashboard({ onAddJob, applications, onUpdateApplicationStatus }: RecruiterDashboardProps) {
  const [activeSubTab, setActiveSubTab] = useState<"pipeline" | "post">("pipeline");

  // Job form state
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("Zoho");
  const [location, setLocation] = useState("Bengaluru");
  const [salary, setSalary] = useState("₹12,00,000 - ₹18,00,000 / year");
  const [type, setType] = useState<"Full-time" | "Part-time" | "Contract" | "Internship">("Full-time");
  const [mode, setMode] = useState<"Remote" | "Hybrid" | "On-site">("Hybrid");
  const [category, setCategory] = useState<"Placement" | "Startup" | "Govt/PSU" | "Experienced">("Startup");
  const [skills, setSkills] = useState("React, Node.js, TypeScript, PostgreSQL");
  const [description, setDescription] = useState("");
  const [experienceLevel, setExperienceLevel] = useState<"Fresher" | "1-3 Years" | "3-5 Years" | "5+ Years">("1-3 Years");

  const [postSuccess, setPostSuccess] = useState(false);

  const handlePostJob = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description) return;

    onAddJob({
      title,
      company,
      logo: "bg-indigo-600/10 text-indigo-400 border border-indigo-500/30",
      location,
      salary,
      type,
      mode,
      category,
      skillsRequired: skills.split(",").map((s) => s.trim()),
      description,
      responsibilities: ["Lead engineering on key SaaS products.", "Write well-structured TypeScript/React codebases.", "Work with team on deployment pipelines."],
      requirements: ["Strong fundamental understanding of database modeling.", "Demonstrable portfolio of launched systems.", "Excellent communicative leadership traits."],
      experienceLevel
    });

    setPostSuccess(true);
    // Reset form
    setTitle("");
    setDescription("");
    setTimeout(() => {
      setPostSuccess(false);
      setActiveSubTab("pipeline");
    }, 1500);
  };

  const indianCities = [
    "Bengaluru", "Hyderabad", "Pune", "Mumbai", "Delhi", "Noida", "Gurugram", "Chennai", "Indore"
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
    <div id="recruiter-dashboard" className="pt-24 min-h-screen relative overflow-hidden pb-12">
      <div className="absolute top-1/10 right-1/4 w-96 h-96 bg-purple-950/10 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 py-6 relative z-10">
        {/* Recruiter Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 border-b border-white/5 pb-6">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center font-display font-bold text-indigo-400 text-lg border border-indigo-500/20">
              ZH
            </div>
            <div>
              <h1 className="font-display font-extrabold text-xl sm:text-2xl text-white tracking-tight">
                Recruiter Workspace (Zoho India)
              </h1>
              <p className="text-gray-400 text-xs sm:text-sm mt-0.5">Manage job requisitions, scan applicants, and coordinate interviews.</p>
            </div>
          </div>
        </div>

        {/* Recruiter Analytics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="glass-card rounded-2xl p-5 border border-white/5 flex flex-col justify-between h-28">
            <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider block">Applicants Queue</span>
            <div className="flex items-baseline space-x-1.5 mt-2">
              <span className="text-3xl font-display font-bold text-white">{applications.length}</span>
              <span className="text-gray-500 text-xs">active candidates</span>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-5 border border-white/5 flex flex-col justify-between h-28">
            <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider block">Interviews Active</span>
            <div className="flex items-baseline space-x-1.5 mt-2">
              <span className="text-3xl font-display font-bold text-indigo-400">
                {applications.filter((a) => a.status === "Interviewing").length}
              </span>
              <span className="text-gray-500 text-xs">pipeline</span>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-5 border border-white/5 flex flex-col justify-between h-28">
            <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider block">Offers Dispatched</span>
            <div className="flex items-baseline space-x-1.5 mt-2">
              <span className="text-3xl font-display font-bold text-emerald-400">
                {applications.filter((a) => a.status === "Offered").length}
              </span>
              <span className="text-gray-500 text-xs">selected</span>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-5 border border-white/5 flex flex-col justify-between h-28">
            <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider block">Avg. ATS Match Rating</span>
            <div className="flex items-baseline space-x-1.5 mt-2">
              <span className="text-3xl font-display font-bold text-indigo-300">84%</span>
              <span className="text-gray-500 text-xs">pre-vetted</span>
            </div>
          </div>
        </div>

        {/* Workspace controls */}
        <div className="flex overflow-x-auto gap-2 mb-8 bg-white/5 border border-white/5 p-1.5 rounded-2xl max-w-sm">
          <button
            onClick={() => setActiveSubTab("pipeline")}
            className={`flex-1 px-4 py-2 rounded-xl text-xs font-semibold flex items-center justify-center space-x-2 transition-colors ${
              activeSubTab === "pipeline" ? "bg-indigo-600 text-white" : "text-gray-400 hover:text-white"
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Applicant Pipeline</span>
          </button>
          <button
            onClick={() => setActiveSubTab("post")}
            className={`flex-1 px-4 py-2 rounded-xl text-xs font-semibold flex items-center justify-center space-x-2 transition-colors ${
              activeSubTab === "post" ? "bg-indigo-600 text-white" : "text-gray-400 hover:text-white"
            }`}
          >
            <Plus className="w-4 h-4" />
            <span>Post a New Job</span>
          </button>
        </div>

        {/* View Layouts */}
        <div>
          {/* PIPELINE QUEUE */}
          {activeSubTab === "pipeline" && (
            <div className="glass-card rounded-3xl p-6 border border-white/5">
              <h3 className="font-display font-semibold text-base text-white mb-6">Candidate Applications Queue</h3>

              {applications.length === 0 ? (
                <div className="py-16 text-center text-gray-500 space-y-3">
                  <Users className="w-10 h-10 mx-auto opacity-30 text-indigo-400" />
                  <p className="text-sm">Awaiting initial candidate submissions.</p>
                  <p className="text-xs text-gray-600">Tip: Apply to a job from the explore page to populate this recruitment pipeline!</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm text-gray-300 border-collapse">
                    <thead>
                      <tr className="border-b border-white/5 font-mono text-xs text-gray-500 uppercase tracking-wider pb-3">
                        <th className="py-3 px-4">Candidate Details</th>
                        <th className="py-3 px-4">Applied Position</th>
                        <th className="py-3 px-4">Gemini ATS Rating</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {applications.map((app) => (
                        <tr key={app.id} className="hover:bg-white/[0.01] transition-colors">
                          <td className="py-4 px-4 font-medium text-white">
                            <div>
                              <p className="font-semibold text-sm">Rekha Soni</p>
                              <p className="text-[11px] text-gray-500">rekha@email.com</p>
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <div>
                              <p className="font-semibold text-sm text-gray-200">{app.jobTitle}</p>
                              <p className="text-[11px] text-gray-500">{app.company}</p>
                            </div>
                          </td>
                          <td className="py-4 px-4 font-mono font-bold text-indigo-300 text-sm">
                            {app.matchScore}%
                          </td>
                          <td className="py-4 px-4">
                            <span className={`text-[10px] font-mono border px-2.5 py-1 rounded-md ${getStatusStyle(app.status)}`}>
                              {app.status}
                            </span>
                          </td>
                          <td className="py-4 px-4 text-right">
                            <div className="flex items-center justify-end space-x-2">
                              {app.status === "Applied" && (
                                <>
                                  <button
                                    onClick={() => onUpdateApplicationStatus(app.id, "Interviewing")}
                                    className="text-[10px] bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-300 px-2.5 py-1.5 rounded-lg font-semibold transition-colors border border-indigo-500/20"
                                  >
                                    Interview
                                  </button>
                                  <button
                                    onClick={() => onUpdateApplicationStatus(app.id, "Rejected")}
                                    className="text-[10px] bg-red-500/10 hover:bg-red-500/20 text-red-400 px-2.5 py-1.5 rounded-lg font-semibold transition-colors border border-red-500/20"
                                  >
                                    Reject
                                  </button>
                                </>
                              )}
                              {app.status === "Interviewing" && (
                                <button
                                  onClick={() => onUpdateApplicationStatus(app.id, "Offered")}
                                  className="text-[10px] bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 px-2.5 py-1.5 rounded-lg font-semibold transition-colors border border-emerald-500/20"
                                >
                                  Extend Offer
                                </button>
                              )}
                              {app.status === "Offered" && (
                                <span className="text-[11px] font-mono text-emerald-400 font-semibold flex items-center gap-1">
                                  ✓ Offered
                                </span>
                              )}
                              {app.status === "Rejected" && (
                                <span className="text-[11px] font-mono text-red-400 font-semibold">
                                  ✓ Rejected
                                </span>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* POST NEW JOB */}
          {activeSubTab === "post" && (
            <div className="glass-card rounded-3xl p-6 border border-white/5 max-w-3xl">
              <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-white/5">
                <Briefcase className="w-5 h-5 text-indigo-400" />
                <h3 className="font-display font-semibold text-lg text-white">Create a New Job Requisition</h3>
              </div>

              {postSuccess ? (
                <div className="py-12 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto animate-pulse" />
                  <h4 className="font-display font-semibold text-white">Position Dispatched Live!</h4>
                  <p className="text-gray-400 text-xs">Your requisition was successfully propagated into search index nodes.</p>
                </div>
              ) : (
                <form onSubmit={handlePostJob} className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="text-xs font-mono text-gray-400 block mb-1">Job Title</label>
                    <input
                      type="text"
                      required
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 text-white rounded-xl py-2 px-3 text-sm focus:border-indigo-500"
                      placeholder="e.g. Senior Backend Engineer"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-mono text-gray-400 block mb-1">Company</label>
                    <input
                      type="text"
                      disabled
                      value={company}
                      className="w-full bg-white/5 border border-white/10 text-gray-400 rounded-xl py-2 px-3 text-sm cursor-not-allowed"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-mono text-gray-400 block mb-1">Location</label>
                    <select
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 text-white rounded-xl py-2 px-3 text-sm focus:border-indigo-500"
                    >
                      {indianCities.map((city) => (
                        <option key={city} value={city} className="bg-gray-900 text-white">
                          {city}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="col-span-2">
                    <label className="text-xs font-mono text-gray-400 block mb-1">Salary Budget Range (INR)</label>
                    <input
                      type="text"
                      required
                      value={salary}
                      onChange={(e) => setSalary(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 text-white rounded-xl py-2 px-3 text-sm focus:border-indigo-500"
                      placeholder="e.g. ₹12,00,000 - ₹18,00,000 / year"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-mono text-gray-400 block mb-1">Employment Type</label>
                    <select
                      value={type}
                      onChange={(e) => setType(e.target.value as any)}
                      className="w-full bg-white/5 border border-white/10 text-white rounded-xl py-2 px-3 text-sm focus:border-indigo-500"
                    >
                      <option value="Full-time" className="bg-gray-900 text-white">Full-time</option>
                      <option value="Part-time" className="bg-gray-900 text-white">Part-time</option>
                      <option value="Contract" className="bg-gray-900 text-white">Contract</option>
                      <option value="Internship" className="bg-gray-900 text-white">Internship</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-mono text-gray-400 block mb-1">Work Mode</label>
                    <select
                      value={mode}
                      onChange={(e) => setMode(e.target.value as any)}
                      className="w-full bg-white/5 border border-white/10 text-white rounded-xl py-2 px-3 text-sm focus:border-indigo-500"
                    >
                      <option value="Remote" className="bg-gray-900 text-white">Remote</option>
                      <option value="Hybrid" className="bg-gray-900 text-white">Hybrid</option>
                      <option value="On-site" className="bg-gray-900 text-white">On-site</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-mono text-gray-400 block mb-1">Job Category</label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value as any)}
                      className="w-full bg-white/5 border border-white/10 text-white rounded-xl py-2 px-3 text-sm focus:border-indigo-500"
                    >
                      <option value="Startup" className="bg-gray-900 text-white">Startup Job</option>
                      <option value="Placement" className="bg-gray-900 text-white">Campus Placement</option>
                      <option value="Govt/PSU" className="bg-gray-900 text-white">Government/PSU</option>
                      <option value="Experienced" className="bg-gray-900 text-white">Experienced Standard</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-mono text-gray-400 block mb-1">Required Experience</label>
                    <select
                      value={experienceLevel}
                      onChange={(e) => setExperienceLevel(e.target.value as any)}
                      className="w-full bg-white/5 border border-white/10 text-white rounded-xl py-2 px-3 text-sm focus:border-indigo-500"
                    >
                      <option value="Fresher" className="bg-gray-900 text-white">Fresher</option>
                      <option value="1-3 Years" className="bg-gray-900 text-white">1-3 Years</option>
                      <option value="3-5 Years" className="bg-gray-900 text-white">3-5 Years</option>
                      <option value="5+ Years" className="bg-gray-900 text-white">5+ Years</option>
                    </select>
                  </div>

                  <div className="col-span-2">
                    <label className="text-xs font-mono text-gray-400 block mb-1">Required Skills (Comma Separated)</label>
                    <input
                      type="text"
                      required
                      value={skills}
                      onChange={(e) => setSkills(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 text-white rounded-xl py-2 px-3 text-sm focus:border-indigo-500"
                      placeholder="React, Node.js, TypeScript"
                    />
                  </div>

                  <div className="col-span-2">
                    <label className="text-xs font-mono text-gray-400 block mb-1">Job Description Overview</label>
                    <textarea
                      required
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className="w-full h-32 bg-white/5 border border-white/10 text-white rounded-xl p-3 text-sm focus:border-indigo-500"
                      placeholder="Outline core responsibilities, team structures, and company expectations..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="col-span-2 w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3 rounded-xl transition-all shadow-[0_4px_15px_-5px_rgba(99,102,241,0.5)] text-sm flex items-center justify-center space-x-1.5"
                  >
                    <Send className="w-4 h-4" />
                    <span>Publish Role Requisition</span>
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
