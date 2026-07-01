import { motion } from "motion/react";
import { Cpu, FileText, Compass, Sparkles, Star, Target, LayoutDashboard, Database } from "lucide-react";
import { Link } from "react-router-dom";

export default function BentoGrid() {
  const cards = [
    {
      title: "ATS Resume Match Score",
      description: "Paste your resume and get immediate compatibility diagnostics against leading tech profiles, fueled by Gemini flash parsing.",
      icon: FileText,
      tag: "Deep Parsing",
      color: "from-blue-500/20 to-indigo-500/10 border-blue-500/30",
      iconColor: "text-blue-400",
      className: "md:col-span-2",
      link: "/dashboard"
    },
    {
      title: "Indian Startup Hub",
      description: "Exclusive channels matching candidates with high-growth Indian scale-ups (Swiggy, Razorpay, Zoho, Flipkart) with competitive CTCs.",
      icon: Sparkles,
      tag: "Startup Jobs",
      color: "from-orange-500/20 to-amber-500/10 border-orange-500/30",
      iconColor: "text-orange-400",
      className: "md:col-span-1",
      link: "/jobs"
    },
    {
      title: "Interactive Roadmaps",
      description: "Visual, step-by-step master syllabi for Frontend, Backend, Fullstack, and Data Science. Curated resources and production-ready code guides.",
      icon: Compass,
      tag: "Syllabi Engine",
      color: "from-emerald-500/20 to-teal-500/10 border-emerald-500/30",
      iconColor: "text-emerald-400",
      className: "md:col-span-1",
      link: "/dashboard"
    },
    {
      title: "Career Operating System",
      description: "A comprehensive analytics suite tracking your profile completion score, saved roles, live application pipeline indexes, and recruiter views.",
      icon: LayoutDashboard,
      tag: "Analytics",
      color: "from-purple-500/20 to-pink-500/10 border-purple-500/30",
      iconColor: "text-purple-400",
      className: "md:col-span-2",
      link: "/dashboard"
    }
  ];

  return (
    <div id="bento-grid-section" className="py-16">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center space-x-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-3 py-1.5 mb-4 text-xs font-mono text-indigo-400">
          <Database className="w-3.5 h-3.5" />
          <span>Core platform modules</span>
        </div>
        <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight mb-3">
          Your Complete Career <span className="text-gradient">Operating Suite</span>
        </h2>
        <p className="text-gray-400 text-sm max-w-xl mx-auto leading-relaxed">
          Unlock high-fidelity placement tooling, customized maps, and resume optimizing agents integrated directly into a single modern control center.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto px-4">
        {cards.map((card, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className={`glass-card rounded-3xl p-6 border flex flex-col justify-between group cursor-pointer overflow-hidden relative ${card.className}`}
          >
            {/* Ambient background hover glow */}
            <div className={`absolute -right-12 -bottom-12 w-48 h-48 bg-gradient-to-tr ${card.color} rounded-full blur-3xl opacity-30 group-hover:opacity-60 transition-opacity duration-500`}></div>

            <div>
              <div className="flex items-center justify-between mb-4">
                <div className={`w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center ${card.iconColor} border border-white/5`}>
                  <card.icon className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                </div>
                <span className="text-[10px] font-mono font-bold tracking-wider text-gray-500 uppercase">
                  {card.tag}
                </span>
              </div>

              <h3 className="font-display font-semibold text-lg text-white mb-2 group-hover:text-indigo-200 transition-colors">
                {card.title}
              </h3>
              <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-6">
                {card.description}
              </p>
            </div>

            <Link
              to={card.link}
              className="inline-flex items-center text-xs font-semibold text-indigo-400 group-hover:text-indigo-300 transition-colors z-10"
            >
              Initialize Module <Target className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
