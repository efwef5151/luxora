import { Sparkles, Terminal, Shield, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer id="footer" className="bg-gray-950 border-t border-white/5 py-16 px-6 mt-20 relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-900/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-900/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
        <div className="md:col-span-1 space-y-4">
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center shadow-[0_0_15px_rgba(99,102,241,0.5)]">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-display font-bold text-lg text-white">
              Luxora<span className="text-indigo-400">AI</span>
            </span>
          </Link>
          <p className="text-gray-400 text-sm leading-relaxed">
            Your AI-Powered Career Operating System. Accelerating student placements, startup opportunities, and professional careers across India.
          </p>
          <div className="flex items-center space-x-3 text-xs text-gray-500 font-mono">
            <span className="flex items-center text-emerald-400 gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              Live Gateway
            </span>
            <span>v1.4.0-2026</span>
          </div>
        </div>

        <div>
          <h4 className="text-white font-display font-semibold text-sm mb-4">Discover Opportunities</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/jobs" className="text-gray-400 hover:text-indigo-400 transition-colors">Campus Placements</Link>
            </li>
            <li>
              <Link to="/jobs" className="text-gray-400 hover:text-indigo-400 transition-colors">Startup Jobs</Link>
            </li>
            <li>
              <Link to="/internships" className="text-gray-400 hover:text-indigo-400 transition-colors">Summer Internships</Link>
            </li>
            <li>
              <Link to="/jobs" className="text-gray-400 hover:text-indigo-400 transition-colors">Government & PSU Openings</Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-display font-semibold text-sm mb-4">AI Toolkit</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/dashboard" className="text-gray-400 hover:text-indigo-400 transition-colors">ATS Resume Checker</Link>
            </li>
            <li>
              <Link to="/dashboard" className="text-gray-400 hover:text-indigo-400 transition-colors">Career Roadmaps</Link>
            </li>
            <li>
              <Link to="/dashboard" className="text-gray-400 hover:text-indigo-400 transition-colors">AI Skill Match Engine</Link>
            </li>
            <li>
              <Link to="/dashboard" className="text-gray-400 hover:text-indigo-400 transition-colors">Resume PDF Builder</Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-display font-semibold text-sm mb-4">Company & Mission</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/about" className="text-gray-400 hover:text-indigo-400 transition-colors">About Luxora AI</Link>
            </li>
            <li>
              <Link to="/contact" className="text-gray-400 hover:text-indigo-400 transition-colors">Contact Support</Link>
            </li>
            <li>
              <a href="#" className="text-gray-400 hover:text-indigo-400 transition-colors">SaaS Pricing</a>
            </li>
            <li>
              <a href="#" className="text-gray-400 hover:text-indigo-400 transition-colors">Privacy & Terms</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto h-px bg-white/5 my-10"></div>

      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500 relative z-10 font-mono">
        <div>
          © 2026 Luxora AI Corporation. Built for elite placements & professional growth in India.
        </div>
        <div className="flex items-center space-x-6">
          <span className="flex items-center gap-1">
            <Shield className="w-3.5 h-3.5 text-indigo-400" /> Secure SSL Sandbox
          </span>
          <span className="flex items-center gap-1">
            <CheckCircle className="w-3.5 h-3.5 text-emerald-400" /> ATS compliant
          </span>
        </div>
      </div>
    </footer>
  );
}
