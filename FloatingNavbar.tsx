import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Sparkles, User, Briefcase, GraduationCap, LayoutDashboard, Compass, LogOut } from "lucide-react";

interface FloatingNavbarProps {
  userRole: "candidate" | "recruiter" | null;
  currentUser: { name: string; email: string; avatar?: string } | null;
  onLogout: () => void;
}

export default function FloatingNavbar({ userRole, currentUser, onLogout }: FloatingNavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Explore", path: "/", icon: Compass },
    { name: "Jobs", path: "/jobs", icon: Briefcase },
    { name: "Internships", path: "/internships", icon: GraduationCap },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const getDashboardPath = () => {
    if (userRole === "recruiter") return "/recruiter-dashboard";
    return "/dashboard";
  };

  return (
    <nav
      id="floating-navbar"
      className={`fixed top-4 left-1/2 -translate-x-1/2 w-[92%] max-w-7xl z-50 transition-all duration-300 rounded-full ${
        scrolled
          ? "glass shadow-[0_8px_32px_0_rgba(99,102,241,0.08)] py-3 px-6 border border-white/10"
          : "bg-transparent py-4 px-6 border border-transparent"
      }`}
    >
      <div className="flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center space-x-2 group">
          <div className="relative w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center overflow-hidden shadow-[0_0_15px_rgba(99,102,241,0.5)]">
            <Sparkles className="w-4 h-4 text-white group-hover:rotate-12 transition-transform duration-300" />
            <div className="absolute inset-0 bg-gradient-to-tr from-purple-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
          </div>
          <span className="font-display font-bold text-lg tracking-tight text-white group-hover:text-indigo-200 transition-colors">
            Luxora<span className="text-indigo-400">AI</span>
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center space-x-1 bg-white/5 rounded-full p-1 border border-white/5">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`relative px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-white/10 text-white shadow-sm border border-white/10"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* Right Action Controls */}
        <div className="hidden md:flex items-center space-x-3">
          {userRole ? (
            <>
              {/* User Avatar with initials and name */}
              <div className="flex items-center space-x-2 bg-white/5 border border-white/5 px-3 py-1.5 rounded-full">
                <div className="w-6 h-6 rounded-full bg-indigo-600 flex items-center justify-center font-display font-extrabold text-[10px] text-white">
                  {currentUser?.avatar || "US"}
                </div>
                <span className="text-xs text-gray-200 font-semibold max-w-[100px] truncate">
                  {currentUser?.name || "User"}
                </span>
              </div>
              <Link
                to={getDashboardPath()}
                className="flex items-center space-x-2 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white text-xs md:text-sm font-medium px-4 py-2 rounded-full transition-all shadow-[0_4px_15px_-5px_rgba(99,102,241,0.4)]"
              >
                <LayoutDashboard className="w-3.5 h-3.5" />
                <span>My Dashboard</span>
              </Link>
              <button
                onClick={onLogout}
                className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-full transition-colors"
                title="Logout"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-gray-400 hover:text-white text-sm font-medium px-4 py-2 transition-colors"
              >
                Sign In
              </Link>
              <Link
                to="/signup"
                className="bg-white text-gray-900 hover:bg-gray-100 text-sm font-medium px-4 py-2 rounded-full transition-all"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden flex items-center space-x-2">
          {userRole && (
            <div className="flex items-center space-x-1.5 bg-white/5 border border-white/5 px-2.5 py-1 rounded-full">
              <div className="w-5 h-5 rounded-full bg-indigo-600 flex items-center justify-center font-display font-extrabold text-[8px] text-white">
                {currentUser?.avatar || "US"}
              </div>
              <span className="text-[10px] text-gray-300 font-semibold max-w-[60px] truncate">
                {currentUser?.name.split(" ")[0]}
              </span>
            </div>
          )}
          {userRole && (
            <Link
              to={getDashboardPath()}
              className="p-2 text-indigo-400 hover:text-white bg-indigo-500/10 rounded-full transition-colors"
              title="Dashboard"
            >
              <LayoutDashboard className="w-4 h-4" />
            </Link>
          )}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-gray-400 hover:text-white focus:outline-none p-1 bg-white/5 rounded-full"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden mt-4 bg-gray-950/95 backdrop-blur-xl border border-white/10 rounded-3xl p-6 absolute top-full left-0 w-full flex flex-col space-y-4 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-xl font-medium text-base transition-colors ${
                    isActive
                      ? "bg-indigo-600/20 text-indigo-400 border border-indigo-500/20"
                      : "text-gray-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {link.icon && <link.icon className="w-5 h-5 opacity-70" />}
                  <span>{link.name}</span>
                </Link>
              );
            })}
          </div>

          <div className="h-px bg-white/10 my-1"></div>

          <div className="flex flex-col space-y-2">
            {userRole ? (
              <>
                <Link
                  to={getDashboardPath()}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center space-x-2 bg-indigo-600 hover:bg-indigo-500 text-white font-medium py-3 rounded-xl transition-all"
                >
                  <LayoutDashboard className="w-5 h-5" />
                  <span>My Dashboard</span>
                </Link>
                <button
                  onClick={() => {
                    onLogout();
                    setIsOpen(false);
                  }}
                  className="flex items-center justify-center space-x-2 bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 font-medium py-3 rounded-xl transition-all"
                >
                  <LogOut className="w-5 h-5" />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center border border-white/10 hover:bg-white/5 text-white font-medium py-3 rounded-xl transition-all"
                >
                  Sign In
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center bg-white text-gray-900 font-medium py-3 rounded-xl transition-all shadow-md"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
