import React, { useState, useEffect } from "react";
import { HashRouter, Routes, Route, useLocation, Navigate } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import FloatingNavbar from "./components/FloatingNavbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Jobs from "./pages/Jobs";
import Internships from "./pages/Internships";
import JobDetails from "./pages/JobDetails";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import CandidateDashboard from "./pages/CandidateDashboard";
import RecruiterDashboard from "./pages/RecruiterDashboard";
import About from "./pages/About";
import Contact from "./pages/Contact";
import AuthModal from "./components/AuthModal";
import { Job, Application } from "./types";
import { initialJobs } from "./data";

// Helper component to scroll window to top on path transitions
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// Protected Route Wrapper Component
interface ProtectedRouteProps {
  children: React.ReactNode;
  currentUser: any;
  requiredRole?: "candidate" | "recruiter";
}

function ProtectedRoute({ children, currentUser, requiredRole }: ProtectedRouteProps) {
  const location = useLocation();

  if (!currentUser) {
    // Redirect unauthenticated users to login page
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  if (requiredRole && currentUser.role !== requiredRole) {
    // Redirect if role mismatch
    return <Navigate to={currentUser.role === "recruiter" ? "/recruiter-dashboard" : "/dashboard"} replace />;
  }

  return <>{children}</>;
}

export default function App() {
  // Track current logged-in user profile
  const [currentUser, setCurrentUser] = useState<{
    name: string;
    email: string;
    role: "candidate" | "recruiter";
    avatar?: string;
  } | null>(() => {
    const saved = localStorage.getItem("luxora_current_user");
    return saved ? JSON.parse(saved) : null;
  });

  // Track user profile role
  const [userRole, setUserRole] = useState<"candidate" | "recruiter" | null>(() => {
    const role = localStorage.getItem("luxora_user_role");
    return role ? (role as any) : null;
  });

  // Saved job ID lists
  const [savedJobIds, setSavedJobIds] = useState<string[]>(() => {
    const saved = localStorage.getItem("luxora_saved_jobs");
    return saved ? JSON.parse(saved) : [];
  });

  // Toast notifications state
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" | "info" } | null>(null);

  // Auth modal overlay state
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [pendingAction, setPendingAction] = useState<(() => void) | null>(null);

  const showToast = (message: string, type: "success" | "error" | "info" = "success") => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  const triggerAuthModal = (callback?: () => void) => {
    setPendingAction(() => callback || null);
    setAuthModalOpen(true);
  };

  // Candidate Applications List
  const [applications, setApplications] = useState<Application[]>(() => {
    const saved = localStorage.getItem("luxora_applications");
    return saved ? JSON.parse(saved) : [
      {
        id: "app-default-1",
        jobId: "job-1",
        jobTitle: "Associate Software Engineer",
        company: "TCS",
        status: "Interviewing",
        appliedDate: "Jun 24, 2026",
        matchScore: 84,
        resumeName: "TCS_Match_Standard.pdf",
        userEmail: "rekha.soni1055@gmail.com"
      },
      {
        id: "app-default-2",
        jobId: "job-3",
        jobTitle: "Senior Frontend Engineer",
        company: "Zoho",
        status: "Applied",
        appliedDate: "Jun 28, 2026",
        matchScore: 78,
        resumeName: "React_SaaS_Portfolio_2026.pdf",
        userEmail: "rekha.soni1055@gmail.com"
      }
    ];
  });

  // Track saved jobs persistence
  useEffect(() => {
    localStorage.setItem("luxora_saved_jobs", JSON.stringify(savedJobIds));
  }, [savedJobIds]);

  // Track applications persistence
  useEffect(() => {
    localStorage.setItem("luxora_applications", JSON.stringify(applications));
  }, [applications]);

  // Track role persistence
  useEffect(() => {
    if (userRole) {
      localStorage.setItem("luxora_user_role", userRole);
    } else {
      localStorage.removeItem("luxora_user_role");
    }
  }, [userRole]);

  // Toggle saving positions
  const handleToggleSaveJob = (id: string) => {
    if (!currentUser) {
      triggerAuthModal(() => {
        setSavedJobIds((prev) => {
          const isSaved = prev.includes(id);
          showToast(isSaved ? "Removed position from saved list" : "Position saved successfully!");
          return isSaved ? prev.filter((item) => item !== id) : [...prev, id];
        });
      });
      return;
    }

    setSavedJobIds((prev) => {
      const isSaved = prev.includes(id);
      showToast(isSaved ? "Removed position from saved list" : "Position saved successfully!");
      return isSaved ? prev.filter((item) => item !== id) : [...prev, id];
    });
  };

  // User auth login callback
  const handleLogin = (role: "candidate" | "recruiter", email?: string, name?: string) => {
    const userEmail = email || (role === "candidate" ? "rekha.soni1055@gmail.com" : "recruiter@luxora.ai");
    const userName = name || (role === "candidate" ? "Rekha Soni" : "Luxora Recruiter");
    const initials = userName.split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase();

    const user = { name: userName, email: userEmail, role, avatar: initials };
    setCurrentUser(user);
    setUserRole(role);
    localStorage.setItem("luxora_current_user", JSON.stringify(user));
    localStorage.setItem("luxora_user_role", role);
    showToast(`Welcome back, ${userName}!`);
  };

  // User sign out callback
  const handleLogout = () => {
    setCurrentUser(null);
    setUserRole(null);
    localStorage.removeItem("luxora_current_user");
    localStorage.removeItem("luxora_user_role");
    showToast("Successfully logged out");
  };

  const handleAuthSuccess = (role: "candidate" | "recruiter", email: string, name: string) => {
    handleLogin(role, email, name);
    if (pendingAction) {
      setTimeout(() => {
        pendingAction();
        setPendingAction(null);
      }, 100);
    }
  };

  // Submit candidate application
  const handleApplyJob = (appData: Omit<Application, "id" | "appliedDate">) => {
    const userEmail = currentUser?.email || "guest@luxora.ai";

    // Prevent duplicate applications
    const exists = applications.some((app) => app.jobId === appData.jobId && app.userEmail === userEmail);
    if (exists) {
      showToast("You have already submitted an application for this role.", "error");
      return false;
    }

    const newApp: Application = {
      ...appData,
      id: `app-${Date.now()}`,
      appliedDate: new Date().toLocaleDateString("en-IN", {
        month: "short",
        day: "numeric",
        year: "numeric"
      }),
      userEmail
    };
    setApplications((prev) => [newApp, ...prev]);
    showToast(`Successfully applied for ${appData.jobTitle} at ${appData.company}!`);
    return true;
  };

  // Add new job posting from recruiter
  const handleAddJob = (jobData: Omit<Job, "id" | "postedDate" | "applicantsCount">) => {
    const newJob: Job = {
      ...jobData,
      id: `job-${Date.now()}`,
      postedDate: "Just now",
      applicantsCount: 0
    };
    // Prepend to raw listing pool
    initialJobs.unshift(newJob);
    showToast(`Successfully posted job requisition for ${jobData.title}!`);
  };

  // Update application recruitment stage status
  const handleUpdateApplicationStatus = (id: string, status: Application["status"]) => {
    setApplications((prev) =>
      prev.map((app) => (app.id === id ? { ...app, status } : app))
    );
    showToast(`Application status updated to ${status}`);
  };

  return (
    <HashRouter>
      <ScrollToTop />
      <div className="min-h-screen bg-gray-950 text-white flex flex-col font-sans antialiased selection:bg-indigo-500 selection:text-white">
        {/* Floating Navbar */}
        <FloatingNavbar userRole={userRole} currentUser={currentUser} onLogout={handleLogout} />

        {/* Primary Page Grid */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route
              path="/jobs"
              element={
                <Jobs
                  savedJobIds={savedJobIds}
                  onToggleSaveJob={handleToggleSaveJob}
                />
              }
            />
            <Route
              path="/internships"
              element={
                <Internships
                  savedJobIds={savedJobIds}
                  onToggleSaveJob={handleToggleSaveJob}
                />
              }
            />
            <Route
              path="/jobs/:id"
              element={
                <JobDetails
                  onApply={handleApplyJob}
                  applications={applications}
                  currentUser={currentUser}
                  onPromptAuth={triggerAuthModal}
                />
              }
            />
            <Route path="/login" element={<Login onLogin={handleLogin} />} />
            <Route path="/signup" element={<Signup onLogin={handleLogin} />} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute currentUser={currentUser} requiredRole="candidate">
                  <CandidateDashboard
                    applications={applications}
                    savedJobIds={savedJobIds}
                    currentUser={currentUser}
                  />
                </ProtectedRoute>
              }
            />
            <Route
              path="/recruiter-dashboard"
              element={
                <ProtectedRoute currentUser={currentUser} requiredRole="recruiter">
                  <RecruiterDashboard
                    onAddJob={handleAddJob}
                    applications={applications}
                    onUpdateApplicationStatus={handleUpdateApplicationStatus}
                  />
                </ProtectedRoute>
              }
            />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        {/* Global Footer */}
        <Footer />

        {/* Reusable Auth Modal */}
        <AuthModal
          isOpen={authModalOpen}
          onClose={() => setAuthModalOpen(false)}
          onLoginSuccess={handleAuthSuccess}
        />

        {/* Animated Custom Toast System */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              className="fixed bottom-6 right-6 z-50 flex items-center space-x-3 bg-[#0a0a0a] border border-white/10 px-5 py-4 rounded-2xl shadow-[0_20px_40px_rgba(0,0,0,0.5)]"
            >
              <div className={`w-2.5 h-2.5 rounded-full ${toast.type === "success" ? "bg-emerald-500 animate-pulse" : toast.type === "error" ? "bg-red-500" : "bg-indigo-500"}`} />
              <div className="text-xs font-semibold text-white tracking-tight">{toast.message}</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </HashRouter>
  );
}
