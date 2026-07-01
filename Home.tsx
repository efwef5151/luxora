import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Sparkles, Briefcase, GraduationCap, ChevronRight, Cpu, Compass, Flame, TrendingUp, Users } from "lucide-react";
import { initialJobs, trendingSkills } from "../data";
import BentoGrid from "../components/BentoGrid";

export default function Home() {
  const featuredJobs = initialJobs.slice(0, 3);

  const stats = [
    { value: "450+", label: "Elite Tech Partners", sub: "Startups & giants" },
    { value: "₹48 LPA", label: "Highest Active CTC", sub: "Experienced roles" },
    { value: "12,400+", label: "Successful Placements", sub: "Since inception" },
    { value: "84%", label: "ATS Pass Optimization", sub: "Via Gemini checker" }
  ];

  return (
    <div id="home-page" className="relative pt-24 overflow-hidden">
      {/* Premium backdrop radial glows */}
      <div className="absolute top-1/10 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[160px] pointer-events-none"></div>
      <div className="absolute top-1/2 right-10 w-96 h-96 bg-purple-600/5 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center space-x-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-4 py-1.5 mb-6 text-xs font-mono text-indigo-300 shadow-md"
        >
          <Sparkles className="w-3.5 h-3.5 animate-spin" />
          <span>Announcing Luxora OS 1.4: Seamless placement pathways</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-tight text-white max-w-5xl mx-auto leading-[1.1]"
        >
          Your AI-Powered <br />
          <span className="text-gradient">Career Operating System</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto mt-6 leading-relaxed"
        >
          Luxora AI helps students and professionals discover elite internships, campus placements, and startup opportunities across India with generative ATS score match diagnostics.
        </motion.p>

        {/* CTA Actions */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10"
        >
          <Link
            to="/jobs"
            className="w-full sm:w-auto bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white text-sm font-semibold py-3.5 px-8 rounded-full transition-all shadow-[0_4px_25px_-5px_rgba(99,102,241,0.5)] flex items-center justify-center space-x-2"
          >
            <Briefcase className="w-4 h-4" />
            <span>Explore Opportunities</span>
          </Link>
          <Link
            to="/dashboard"
            className="w-full sm:w-auto bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-indigo-300 hover:text-white text-sm font-semibold py-3.5 px-8 rounded-full transition-all flex items-center justify-center space-x-2"
          >
            <Cpu className="w-4 h-4 text-purple-400" />
            <span>Analyze Resume ATS</span>
          </Link>
        </motion.div>

        {/* Startup Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto mt-24 pt-12 border-t border-white/5 text-center">
          {stats.map((stat, i) => (
            <div key={i} className="space-y-1">
              <p className="font-display font-extrabold text-2xl sm:text-3xl text-white">{stat.value}</p>
              <p className="text-gray-400 text-[11px] font-semibold tracking-wider uppercase font-mono">{stat.label}</p>
              <p className="text-gray-500 text-[10px]">{stat.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Companies Marquee */}
      <section className="bg-gray-950/60 border-y border-white/5 py-10 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-gray-950 to-transparent z-10"></div>
        <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-gray-950 to-transparent z-10"></div>

        <div className="max-w-7xl mx-auto px-6 mb-6">
          <p className="text-gray-500 text-[10px] font-semibold tracking-widest uppercase text-center font-mono">
            Partnering with India's top employers & unicorn engineering teams
          </p>
        </div>

        <div className="flex space-x-12 animate-[marquee_25s_linear_infinite] whitespace-nowrap overflow-x-hidden justify-center items-center opacity-65 hover:opacity-100 transition-opacity">
          {["Google", "Microsoft", "Amazon", "TCS", "Infosys", "Zoho", "Swiggy", "Zomato", "Razorpay", "Flipkart", "PhonePe", "Paytm"].map((company, idx) => (
            <span key={idx} className="font-display font-bold text-xl sm:text-2xl tracking-tighter text-gray-500 hover:text-white transition-colors duration-200">
              {company}
            </span>
          ))}
        </div>
      </section>

      {/* Bento Grid */}
      <section className="max-w-7xl mx-auto px-6 relative z-10">
        <BentoGrid />
      </section>

      {/* Latest Internships & Freshers */}
      <section className="max-w-7xl mx-auto px-6 py-16 relative z-10">
        <div className="flex items-end justify-between mb-8">
          <div>
            <div className="flex items-center space-x-1.5 text-orange-400 mb-1">
              <Flame className="w-4 h-4 animate-bounce" />
              <span className="text-xs font-mono uppercase tracking-wider">Hot cycles right now</span>
            </div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">Trending Internships & Freshers</h2>
            <p className="text-gray-400 text-xs">Freshly updated positions for immediate application and deployment.</p>
          </div>
          <Link
            to="/internships"
            className="hidden sm:flex items-center space-x-1 text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition-colors"
          >
            <span>View All Internships</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredJobs.map((job) => (
            <Link
              key={job.id}
              to={`/jobs/${job.id}`}
              className="glass-card rounded-2xl p-5 border border-white/5 hover:border-indigo-500/30 flex flex-col justify-between h-64 relative overflow-hidden group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm ${job.logo}`}>
                    {job.company.substring(0, 1)}
                  </div>
                  <span className="text-[10px] font-mono bg-indigo-500/15 border border-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded-full">
                    {job.type}
                  </span>
                </div>

                <h3 className="font-display font-semibold text-sm sm:text-base text-white group-hover:text-indigo-200 transition-colors line-clamp-1">
                  {job.title}
                </h3>
                <p className="text-gray-400 text-xs mt-0.5">{job.company} • {job.location}</p>

                <div className="flex items-center gap-2 mt-4 flex-wrap">
                  {job.skillsRequired.slice(0, 3).map((s, i) => (
                    <span key={i} className="text-[10px] bg-white/5 text-gray-300 px-2.5 py-0.5 rounded-full border border-white/5">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/5">
                <span className="text-xs font-mono font-semibold text-emerald-400">{job.salary}</span>
                <span className="text-[10px] text-gray-500">{job.mode}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Trending Tech Skills India */}
      <section className="max-w-7xl mx-auto px-6 py-16 relative z-10">
        <div className="glass-card rounded-3xl p-8 border border-white/5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none"></div>

          <div className="flex items-center space-x-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 border border-indigo-500/20">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display font-semibold text-lg text-white">Trending Placements Skill Indexes</h3>
              <p className="text-gray-400 text-xs">Current high-velocity criteria sought by Indian startups and MNC engineering panels.</p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {trendingSkills.map((skill, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-colors flex flex-col justify-between h-28"
              >
                <span className="font-display font-medium text-xs sm:text-sm text-gray-200 line-clamp-1">{skill.name}</span>
                <div className="flex items-center justify-between mt-4">
                  <span className="text-[11px] font-mono text-gray-500">{skill.count} active roles</span>
                  <span className="text-[10px] font-mono font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md">
                    {skill.growth}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
