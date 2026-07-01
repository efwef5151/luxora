export interface Job {
  id: string;
  title: string;
  company: string;
  logo: string; // Tailwind bg color or class instead of actual image
  location: string;
  salary: string; // displayed in INR
  type: "Full-time" | "Part-time" | "Contract" | "Internship";
  mode: "Remote" | "Hybrid" | "On-site";
  category: "Placement" | "Startup" | "Govt/PSU" | "Experienced";
  skillsRequired: string[];
  description: string;
  responsibilities: string[];
  requirements: string[];
  postedDate: string;
  experienceLevel: "Fresher" | "1-3 Years" | "3-5 Years" | "5+ Years";
  applicantsCount: number;
}

export interface Company {
  name: string;
  logo: string;
  industry: string;
  employees: string;
  location: string;
  jobsCount: number;
  rating: number;
  featured?: boolean;
}

export interface Application {
  id: string;
  jobId: string;
  jobTitle: string;
  company: string;
  appliedDate: string;
  status: "Applied" | "Under Review" | "Interviewing" | "Offered" | "Rejected";
  matchScore: number;
  feedback?: string;
  resumeName?: string;
  userEmail?: string;
}

export interface CandidateProfile {
  name: string;
  email: string;
  avatar: string;
  headline: string;
  skills: string[];
  interests: string[];
  experienceLevel: string;
  experience: {
    role: string;
    company: string;
    duration: string;
    description: string;
  }[];
  education: {
    degree: string;
    school: string;
    year: string;
  }[];
  savedJobs: string[]; // jobIds
  resumeText?: string;
  profileCompletion: number; // percentage
}

export interface RecruiterProfile {
  name: string;
  company: string;
  email: string;
  activeJobsCount: number;
}
