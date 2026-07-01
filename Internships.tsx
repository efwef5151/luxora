import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Search, MapPin, GraduationCap, Flame, Star, ArrowRight, Bookmark, Filter, Landmark } from "lucide-react";
import { initialJobs } from "../data";

interface InternshipsProps {
  savedJobIds: string[];
  onToggleSaveJob: (id: string) => void;
}

export default function Internships({ savedJobIds, onToggleSaveJob }: InternshipsProps) {
  const [search, setSearch] = useState("");
  const [modeFilter, setModeFilter] = useState<string>("All");

  const internshipStats = [
    { label: "Avg. monthly stipend", value: "₹45,000" },
    { label: "PPO conversion rate", value: "72%" },
    { label: "Hiring startups", value: "85+" },
    { label: "Immediate joining", value: "40%" }
  ];

  const filteredInternships = useMemo(() => {
    return initialJobs.filter((job) => {
      // Must be an internship
      if (job.type !== "Internship") return false;

      const matchesSearch =
        job.title.toLowerCase().includes(search.toLowerCase()) ||
        job.company.toLowerCase().includes(search.toLowerCase()) ||
        job.location.toLowerCase().includes(search.toLowerCase()) ||
        job.skillsRequired.some((s) => s.toLowerCase().includes(search.toLowerCase()));

      const matchesMode = modeFilter === "All" || job.mode === modeFilter;

      return matchesSearch && matchesMode;
    });
  }, [search, modeFilter]);

  return (
    <div id="internships-page" className="pt-24 min-h-screen relative overflow-hidden">
      {/* Background visual orb */}
      <div className="absolute top-1/12 left-10 w-96 h-96 bg-purple-950/10 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 py-12 relative z-10">
        {/* Header */}
        <div className="mb-10 text-center md:text-left">
          <div className="inline-flex items-center space-x-1.5 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-3 py-1 mb-3 text-xs font-mono text-indigo-400">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Student & Fresh Graduate gateway</span>
          </div>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
            Launch Your Career With <span className="text-gradient">Premium Internships</span>
          </h1>
          <p className="text-gray-400 text-xs sm:text-sm mt-1">
            Secure hands-on, high-stipend internships at India's fast-scaling startups with direct paths to full-time Pre-Placement Offers (PPOs).
          </p>
        </div>

        {/* Student metrics cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10 text-center">
          {internshipStats.map((stat, i) => (
            <div key={i} className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-1">
              <p className="font-display font-bold text-lg sm:text-xl text-white">{stat.value}</p>
              <p className="text-gray-400 text-[10px] font-mono uppercase tracking-wider">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Search & Filters block */}
        <div className="glass-card rounded-2xl p-4 border border-white/5 flex flex-col md:flex-row gap-3 mb-8">
          <div className="relative flex-grow">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white/5 border border-white/10 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-white rounded-xl py-3 pl-11 pr-4 text-sm transition-colors"
              placeholder="Search internships by role, company, required skills..."
            />
          </div>

          <div className="flex items-center space-x-2 bg-white/5 p-1 rounded-xl border border-white/5 self-stretch md:self-auto justify-center">
            {["All", "Remote", "Hybrid", "On-site"].map((mode) => (
              <button
                key={mode}
                onClick={() => setModeFilter(mode)}
                className={`text-xs px-3.5 py-2 rounded-lg font-medium transition-colors ${
                  modeFilter === mode ? "bg-indigo-600 text-white" : "text-gray-400 hover:text-white"
                }`}
              >
                {mode === "All" ? "All Modes" : mode}
              </button>
            ))}
          </div>
        </div>

        {/* Internships List */}
        <div className="space-y-4">
          {filteredInternships.length === 0 ? (
            <div className="glass-card rounded-3xl p-12 border border-white/5 text-center flex flex-col items-center justify-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-gray-500 border border-white/5">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-white text-base">No active internships found</h3>
                <p className="text-gray-400 text-xs mt-1">Try expanding your search parameters or selecting different work modes.</p>
              </div>
            </div>
          ) : (
            filteredInternships.map((job) => {
              const isSaved = savedJobIds.includes(job.id);
              return (
                <div
                  key={job.id}
                  className="glass-card rounded-2xl p-5 border border-white/5 hover:border-indigo-500/25 flex flex-col sm:flex-row sm:items-center justify-between gap-5 relative overflow-hidden group transition-all"
                >
                  <div className="flex items-start space-x-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-base shrink-0 ${job.logo}`}>
                      {job.company.substring(0, 1)}
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-display font-semibold text-white text-sm sm:text-base group-hover:text-indigo-200 transition-colors">
                          {job.title}
                        </span>
                        <span className="text-[9px] font-mono font-semibold bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full">
                          Internship
                        </span>
                      </div>

                      <p className="text-xs text-gray-400 flex items-center gap-1">
                        <span>{job.company}</span>
                        <span>•</span>
                        <span className="flex items-center gap-0.5">
                          <MapPin className="w-3 h-3" /> {job.location}
                        </span>
                      </p>

                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {job.skillsRequired.map((skill, i) => (
                          <span
                            key={i}
                            className="text-[10px] bg-white/5 text-gray-300 px-2 py-0.5 rounded-full border border-white/5"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex sm:flex-col items-between sm:items-end justify-between sm:justify-center gap-2 shrink-0 pt-4 sm:pt-0 border-t sm:border-t-0 border-white/5">
                    <div className="space-y-1 sm:text-right">
                      <p className="text-xs font-mono font-semibold text-emerald-400">{job.salary}</p>
                      <p className="text-[10px] text-gray-500">{job.mode} • 6 Months stipend</p>
                    </div>

                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => onToggleSaveJob(job.id)}
                        className={`p-2 rounded-xl transition-all border ${
                          isSaved
                            ? "bg-indigo-500/10 border-indigo-500/30 text-indigo-400"
                            : "bg-white/5 border-white/5 text-gray-400 hover:text-white hover:bg-white/10"
                        }`}
                        title={isSaved ? "Saved" : "Save Internship"}
                      >
                        <Bookmark className={`w-4 h-4 ${isSaved ? "fill-current" : ""}`} />
                      </button>

                      <Link
                        to={`/jobs/${job.id}`}
                        className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-4 py-2 rounded-xl transition-all shadow-md flex items-center gap-1"
                      >
                        <span>Apply</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
