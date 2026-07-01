import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Search, MapPin, Briefcase, Filter, ArrowRight, RefreshCw, Bookmark, Sparkles, Building2 } from "lucide-react";
import { initialJobs } from "../data";
import { Job } from "../types";

interface JobsProps {
  savedJobIds: string[];
  onToggleSaveJob: (id: string) => void;
}

export default function Jobs({ savedJobIds, onToggleSaveJob }: JobsProps) {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("All");
  const [modeFilter, setModeFilter] = useState<string>("All");
  const [expFilter, setExpFilter] = useState<string>("All");
  const [showFiltersMobile, setShowFiltersMobile] = useState(false);

  const categories = [
    { label: "All Roles", value: "All" },
    { label: "Campus Placement", value: "Placement" },
    { label: "Startup Jobs", value: "Startup" },
    { label: "Government / PSU", value: "Govt/PSU" },
    { label: "Experienced", value: "Experienced" }
  ];

  const modes = ["All", "Remote", "Hybrid", "On-site"];
  const experiences = ["All", "Fresher", "1-3 Years", "3-5 Years", "5+ Years"];

  // Perform advanced multi-filter matching
  const filteredJobs = useMemo(() => {
    return initialJobs.filter((job) => {
      const matchSearch =
        job.title.toLowerCase().includes(search.toLowerCase()) ||
        job.company.toLowerCase().includes(search.toLowerCase()) ||
        job.location.toLowerCase().includes(search.toLowerCase()) ||
        job.skillsRequired.some((skill) => skill.toLowerCase().includes(search.toLowerCase()));

      const matchCategory = categoryFilter === "All" || job.category === categoryFilter;
      const matchMode = modeFilter === "All" || job.mode === modeFilter;
      const matchExp = expFilter === "All" || job.experienceLevel === expFilter;

      return matchSearch && matchCategory && matchMode && matchExp;
    });
  }, [search, categoryFilter, modeFilter, expFilter]);

  const handleClearFilters = () => {
    setSearch("");
    setCategoryFilter("All");
    setModeFilter("All");
    setExpFilter("All");
  };

  return (
    <div id="jobs-page" className="pt-24 min-h-screen relative overflow-hidden">
      {/* Dynamic top glow */}
      <div className="absolute top-0 right-10 w-96 h-96 bg-indigo-900/10 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 py-12 relative z-10">
        {/* Page Header */}
        <div className="mb-10 text-center md:text-left">
          <div className="inline-flex items-center space-x-1.5 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-3 py-1 mb-3 text-xs font-mono text-indigo-400">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Real-time employment indexes</span>
          </div>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
            Discover Your Next <span className="text-gradient">Career Landmark</span>
          </h1>
          <p className="text-gray-400 text-xs sm:text-sm mt-1">
            Explore and apply directly to top verified full-time positions at India's foremost tech leaders.
          </p>
        </div>

        {/* Search & Quick Category Filters Panel */}
        <div className="glass-card rounded-2xl p-4 border border-white/5 space-y-4 mb-8">
          <div className="flex flex-col md:flex-row gap-3">
            {/* Search Input */}
            <div className="relative flex-grow">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-500" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-white/5 border border-white/10 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-white rounded-xl py-3 pl-11 pr-4 text-sm transition-colors"
                placeholder="Search jobs by title, company, skills, or location..."
              />
            </div>

            {/* Mobile Filter Toggle */}
            <button
              onClick={() => setShowFiltersMobile(!showFiltersMobile)}
              className="md:hidden flex items-center justify-center space-x-2 bg-white/5 border border-white/10 text-gray-300 py-3 rounded-xl text-sm"
            >
              <Filter className="w-4 h-4" />
              <span>Refine Filters</span>
            </button>
          </div>

          {/* Quick Category Tab Links */}
          <div className="flex flex-wrap gap-2 pt-2 border-t border-white/5">
            {categories.map((cat) => {
              const isSelected = categoryFilter === cat.value;
              return (
                <button
                  key={cat.value}
                  onClick={() => setCategoryFilter(cat.value)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    isSelected
                      ? "bg-indigo-600 text-white shadow-sm border border-indigo-500"
                      : "bg-white/5 text-gray-400 hover:text-white border border-transparent hover:bg-white/10"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Side Filters (Desktop) */}
          <div className={`lg:col-span-3 space-y-6 ${showFiltersMobile ? "block" : "hidden lg:block"}`}>
            <div className="glass-card rounded-2xl p-5 border border-white/5 space-y-5">
              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <span className="font-display font-bold text-sm text-white flex items-center gap-1.5">
                  <Filter className="w-4 h-4 text-indigo-400" /> Advanced Filters
                </span>
                <button
                  onClick={handleClearFilters}
                  className="text-[10px] font-mono text-gray-500 hover:text-indigo-400 transition-colors"
                >
                  Reset All
                </button>
              </div>

              {/* Work Mode */}
              <div className="space-y-2">
                <span className="text-xs font-mono text-gray-400 uppercase tracking-wider block">Work Mode</span>
                <div className="flex flex-col space-y-1.5">
                  {modes.map((mode) => (
                    <label key={mode} className="flex items-center space-x-2 text-xs text-gray-300 cursor-pointer hover:text-white">
                      <input
                        type="radio"
                        name="mode"
                        checked={modeFilter === mode}
                        onChange={() => setModeFilter(mode)}
                        className="rounded border-white/10 text-indigo-600 focus:ring-0 focus:ring-offset-0 bg-transparent"
                      />
                      <span>{mode === "All" ? "All Modes" : mode}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Experience Level */}
              <div className="space-y-2 border-t border-white/5 pt-4">
                <span className="text-xs font-mono text-gray-400 uppercase tracking-wider block">Experience Level</span>
                <div className="flex flex-col space-y-1.5">
                  {experiences.map((exp) => (
                    <label key={exp} className="flex items-center space-x-2 text-xs text-gray-300 cursor-pointer hover:text-white">
                      <input
                        type="radio"
                        name="exp"
                        checked={expFilter === exp}
                        onChange={() => setExpFilter(exp)}
                        className="rounded border-white/10 text-indigo-600 focus:ring-0 focus:ring-offset-0 bg-transparent"
                      />
                      <span>{exp === "All" ? "All Experience" : exp}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Job Postings Column */}
          <div className="lg:col-span-9 space-y-4">
            {filteredJobs.length === 0 ? (
              <div className="glass-card rounded-3xl p-12 border border-white/5 text-center flex flex-col items-center justify-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-gray-500 border border-white/5">
                  <Building2 className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-white text-base">No matching positions found</h3>
                  <p className="text-gray-400 text-xs mt-1 max-w-xs mx-auto">
                    We couldn't locate any active roles matching your precise filters. Try refining your keywords or checking another category.
                  </p>
                </div>
                <button
                  onClick={handleClearFilters}
                  className="bg-white/5 hover:bg-white/10 border border-white/10 text-indigo-300 px-4 py-2 rounded-xl text-xs font-semibold transition-colors"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              filteredJobs.map((job) => {
                const isSaved = savedJobIds.includes(job.id);
                return (
                  <div
                    key={job.id}
                    className="glass-card rounded-2xl p-5 border border-white/5 hover:border-indigo-500/25 flex flex-col sm:flex-row sm:items-center justify-between gap-5 relative overflow-hidden group transition-all"
                  >
                    {/* Primary Details */}
                    <div className="flex items-start space-x-4">
                      {/* Logo Box */}
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-base shrink-0 ${job.logo}`}>
                        {job.company.substring(0, 1)}
                      </div>

                      <div className="space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-display font-semibold text-white text-sm sm:text-base group-hover:text-indigo-200 transition-colors">
                            {job.title}
                          </span>
                          <span className="text-[9px] font-mono font-semibold bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded-full">
                            {job.type}
                          </span>
                        </div>

                        <p className="text-xs text-gray-400 flex items-center gap-1">
                          <span>{job.company}</span>
                          <span>•</span>
                          <span className="flex items-center gap-0.5">
                            <MapPin className="w-3 h-3" /> {job.location}
                          </span>
                        </p>

                        {/* Skill Badges */}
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

                    {/* Secondary Actions & Salary */}
                    <div className="flex sm:flex-col items-between sm:items-end justify-between sm:justify-center gap-2 shrink-0 pt-4 sm:pt-0 border-t sm:border-t-0 border-white/5">
                      <div className="space-y-1 sm:text-right">
                        <p className="text-xs font-mono font-semibold text-emerald-400">{job.salary}</p>
                        <p className="text-[10px] text-gray-500">{job.mode} • {job.experienceLevel}</p>
                      </div>

                      <div className="flex items-center space-x-2">
                        {/* Save Button */}
                        <button
                          onClick={() => onToggleSaveJob(job.id)}
                          className={`p-2 rounded-xl transition-all border ${
                            isSaved
                              ? "bg-indigo-500/10 border-indigo-500/30 text-indigo-400"
                              : "bg-white/5 border-white/5 text-gray-400 hover:text-white hover:bg-white/10"
                          }`}
                          title={isSaved ? "Saved" : "Save Job"}
                        >
                          <Bookmark className={`w-4 h-4 ${isSaved ? "fill-current" : ""}`} />
                        </button>

                        {/* View Details Link */}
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
    </div>
  );
}
