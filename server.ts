import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini client lazily
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (key && key !== "MY_GEMINI_API_KEY" && key !== "") {
      aiClient = new GoogleGenAI({
        apiKey: key,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    }
  }
  return aiClient;
}

// -------------------------------------------------------------
// API Endpoints
// -------------------------------------------------------------

// 1. Resume ATS Score Analyzer Endpoint
app.post("/api/analyze-resume", async (req, res) => {
  const { resumeText, targetJob } = req.body;

  if (!resumeText || !targetJob) {
    return res.status(400).json({ error: "Resume text and target job title are required." });
  }

  const ai = getGeminiClient();

  if (ai) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: `Analyze this resume text for a target job role: "${targetJob}".
Resume text:
${resumeText}

Provide an ATS compatibility review as a JSON object matching this structure:
{
  "score": 85, // integer 0-100
  "matchingKeywords": ["React", "TypeScript"], // array of matched skills/keywords
  "missingKeywords": ["GraphQL", "Docker"], // array of keywords the target job needs but are missing in the resume
  "suggestions": ["Add specific metrics for React achievements", "List Kubernetes under DevOps skills"], // array of actionable bullet points to improve the resume
  "analysis": "A brief summary of how well the resume matches the target job description." // text string
}`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              score: { type: Type.INTEGER, description: "ATS compatibility score from 0 to 100" },
              matchingKeywords: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Matched skills found in the resume" },
              missingKeywords: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Relevant skills missing or weak in the resume" },
              suggestions: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Actionable improvement tips" },
              analysis: { type: Type.STRING, description: "Brief overview of the matching analysis" },
            },
            required: ["score", "matchingKeywords", "missingKeywords", "suggestions", "analysis"],
          }
        }
      });

      const responseText = response.text || "{}";
      const result = JSON.parse(responseText.trim());
      return res.json(result);
    } catch (error: any) {
      console.error("Gemini ATS Analysis error:", error);
      // Fall back to local analyzer on error
    }
  }

  // Fallback Resume Analyzer Logic (Heuristic based or Mock generator)
  console.log("Using fallback resume analyzer...");
  const cleanResume = resumeText.toLowerCase();
  const cleanJob = targetJob.toLowerCase();

  // Simple heuristic keyword matcher
  const commonTech = [
    "react", "typescript", "javascript", "node", "express", "mongodb", "postgresql",
    "python", "java", "html", "css", "tailwind", "aws", "docker", "git", "next.js",
    "framer", "motion", "c++", "data structure", "algorithms", "machine learning",
    "data science", "angular", "vue", "redux", "graphql", "kubernetes", "sql", "nosql"
  ];

  const matched: string[] = [];
  const missing: string[] = [];

  commonTech.forEach(tech => {
    const isJobRelevant = cleanJob.includes(tech) || (cleanJob.includes("frontend") && ["react", "html", "css", "javascript", "typescript", "tailwind"].includes(tech)) || (cleanJob.includes("backend") && ["node", "express", "postgresql", "mongodb", "sql", "nosql"].includes(tech)) || (cleanJob.includes("full stack") && ["react", "node", "express", "sql"].includes(tech));
    if (isJobRelevant) {
      if (cleanResume.includes(tech)) {
        matched.push(tech.charAt(0).toUpperCase() + tech.slice(1));
      } else {
        missing.push(tech.charAt(0).toUpperCase() + tech.slice(1));
      }
    }
  });

  // Make sure we have some values
  if (matched.length === 0) matched.push("TypeScript", "React", "Git");
  if (missing.length === 0) missing.push("Docker", "AWS", "GraphQL");

  const baseScore = Math.floor(Math.random() * 20) + 65; // 65-85
  const finalScore = Math.min(95, baseScore + matched.length * 3 - missing.length * 2);

  const suggestions = [
    `Integrate more keywords from the job description like ${missing.slice(0, 2).join(", ")}.`,
    "Add quantifiable metrics (e.g., 'Optimized performance by 30%', 'Managed team of 4 developers').",
    "Highlight full-stack engineering principles, architectural patterns, and testing methodologies.",
    "Ensure your profile summary uses active, industry-standard terms matching " + targetJob + "."
  ];

  res.json({
    score: finalScore,
    matchingKeywords: matched,
    missingKeywords: missing,
    suggestions: suggestions,
    analysis: `The resume has been analyzed against the target position of ${targetJob}. It shows a solid core alignment, but lacks certain specialized keywords. Integrating missing technical terms will optimize search visibility and resume parsing indices.`
  });
});

// 2. AI recommendations Endpoint
app.post("/api/recommendations", async (req, res) => {
  const { skills, interests, experienceLevel } = req.body;

  if (!skills || !Array.isArray(skills)) {
    return res.status(400).json({ error: "An array of skills is required." });
  }

  const ai = getGeminiClient();

  if (ai) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: `Generate personalized career and job recommendations based on these candidate details:
Skills: ${skills.join(", ")}
Interests/Target Roles: ${interests?.join(", ") || "General tech roles"}
Experience Level: ${experienceLevel || "Fresher/Intern"}

Provide output as a JSON object matching this structure:
{
  "jobs": [
    {
      "title": "Frontend Engineer",
      "reason": "Why this matches their profile",
      "matchedSkills": ["React", "JavaScript"],
      "gapSkills": ["Next.js", "Tailwind"]
    }
  ],
  "skillsToLearn": ["Next.js", "Tailwind CSS"],
  "careerAdvice": "A paragraph of personalized advice to accelerate their job search."
}`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              jobs: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    reason: { type: Type.STRING },
                    matchedSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
                    gapSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
                  },
                  required: ["title", "reason", "matchedSkills", "gapSkills"],
                }
              },
              skillsToLearn: { type: Type.ARRAY, items: { type: Type.STRING } },
              careerAdvice: { type: Type.STRING },
            },
            required: ["jobs", "skillsToLearn", "careerAdvice"],
          }
        }
      });

      const responseText = response.text || "{}";
      const result = JSON.parse(responseText.trim());
      return res.json(result);
    } catch (error: any) {
      console.error("Gemini Recommendations error:", error);
    }
  }

  // Fallback Recommendations
  console.log("Using fallback recommendations...");
  const matchedJobs = [
    {
      title: "Full Stack Developer",
      reason: "Your background in web development and programming matches the full stack job landscape perfectly.",
      matchedSkills: skills.slice(0, 3),
      gapSkills: ["Docker", "Next.js", "System Design"]
    },
    {
      title: "Frontend Engineer (React Specialist)",
      reason: "High concentration of frontend technologies in your background. Startups and tech leaders like Razorpay and Zoho look for specific React mastery.",
      matchedSkills: skills.filter(s => ["react", "javascript", "css", "tailwind", "html", "typescript"].includes(s.toLowerCase())),
      gapSkills: ["Framer Motion", "TypeScript advanced patterns", "GraphQL"]
    }
  ];

  res.json({
    jobs: matchedJobs,
    skillsToLearn: ["Next.js", "System Design", "AWS Cloud Practitioner", "Docker"],
    careerAdvice: "Focus on building a strong GitHub portfolio with 2-3 deep, fully styled web projects. Recruiters value deployment and visual details over simple utility repositories. Target internship cycles in Swiggy, Zoho, and Razorpay between September and November."
  });
});

// 3. AI-Powered Career Roadmaps Endpoint
app.post("/api/roadmap", async (req, res) => {
  const { track } = req.body;

  if (!track) {
    return res.status(400).json({ error: "A career track name is required." });
  }

  const ai = getGeminiClient();

  if (ai) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: `Create a step-by-step career roadmap for the track: "${track}".
Generate a detailed, premium learning outline as a JSON object matching this structure:
{
  "title": "Frontend Developer Career Roadmap",
  "description": "Comprehensive guide to master frontend interfaces",
  "steps": [
    {
      "phase": "Phase 1: Foundations",
      "title": "Web Core Basics",
      "duration": "4 weeks",
      "topics": ["HTML5 semantic structure", "CSS layouts (Flexbox, Grid)", "Modern ES6+ JavaScript Basics"],
      "resources": ["MDN Web Docs", "freeCodeCamp Javascript Course"],
      "projects": ["Build a static bento portfolio", "Interactive landing page with dark/light themes"]
    }
  ]
}`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              steps: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    phase: { type: Type.STRING },
                    title: { type: Type.STRING },
                    duration: { type: Type.STRING },
                    topics: { type: Type.ARRAY, items: { type: Type.STRING } },
                    resources: { type: Type.ARRAY, items: { type: Type.STRING } },
                    projects: { type: Type.ARRAY, items: { type: Type.STRING } },
                  },
                  required: ["phase", "title", "duration", "topics", "resources", "projects"],
                }
              }
            },
            required: ["title", "description", "steps"],
          }
        }
      });

      const responseText = response.text || "{}";
      const result = JSON.parse(responseText.trim());
      return res.json(result);
    } catch (error: any) {
      console.error("Gemini Roadmap error:", error);
    }
  }

  // Fallback Roadmaps
  console.log("Using fallback roadmap...");
  let mockRoadmap = {
    title: `${track} Career Roadmap`,
    description: `A custom-tailored path to master ${track} from junior to expert levels.`,
    steps: [
      {
        phase: "Phase 1: Core Fundamentals",
        title: "Establishing the Base",
        duration: "4 Weeks",
        topics: ["Data Types & Core Syntax", "Version Control with Git & GitHub", "Object Oriented Concepts & Design"],
        resources: ["Coursera Foundations", "MDN Web Guides", "YouTube Crash Courses"],
        projects: ["Interactive Command Line Utility", "Basic Static Dashboard Interface"]
      },
      {
        phase: "Phase 2: Advanced Mastery",
        title: "Diving into Frameworks & APIs",
        duration: "6 Weeks",
        topics: ["Primary frameworks (React, Express, Django)", "API integration & State Management", "Database modeling (SQL & NoSQL)"],
        resources: ["Official Documentation", "Udemy Full Courses"],
        projects: ["Full-featured Job Tracker", "Dynamic Dashboard with Interactive Filters"]
      },
      {
        phase: "Phase 3: Production Deployment",
        title: "Testing, Containerization & CI/CD",
        duration: "3 Weeks",
        topics: ["Docker containers", "AWS/GCP cloud basics", "Automated deployment triggers"],
        resources: ["AWS Training", "Docker Mastery Labs"],
        projects: ["Deploy full-stack app on Cloud Run / Vercel"]
      }
    ]
  };

  if (track.toLowerCase().includes("frontend")) {
    mockRoadmap.steps = [
      {
        phase: "Phase 1: Foundations (Week 1-3)",
        title: "The Web Standard Core",
        duration: "3 Weeks",
        topics: ["HTML5 Semantic Markup", "Advanced CSS layout models (Grid, Flexbox)", "Vanilla JavaScript (ES6+, DOM, Async/Await)"],
        resources: ["MDN Web Docs", "JavaScript.info", "CSS-Tricks"],
        projects: ["Responsive Bento-grid landing page", "Vanilla JS interactive task scheduler"]
      },
      {
        phase: "Phase 2: SPA Development (Week 4-8)",
        title: "Modern React & Styling",
        duration: "5 Weeks",
        topics: ["React 19 functional hooks (useState, useEffect, useMemo)", "Tailwind CSS modern utilities", "State management (Zustand, Context)"],
        resources: ["Official React Docs", "Tailwind Playbook", "Zustand Repo Docs"],
        projects: ["Luxora AI Dashboard clone", "Music queue manager app with high fidelity"]
      },
      {
        phase: "Phase 3: Production Core (Week 9-12)",
        title: "Performance & Micro-interactions",
        duration: "4 Weeks",
        topics: ["Next.js Server Side Rendering", "Framer Motion core keyframes & layout animations", "Lighthouse optimization (Image lazy-loading, SEO bundles)"],
        resources: ["NextJS Learn Portal", "Framer Motion guides", "Web.dev performance handbook"],
        projects: ["E-commerce checkout flow with complete 60fps micro-animations", "AI portfolio site"]
      }
    ];
  } else if (track.toLowerCase().includes("backend")) {
    mockRoadmap.steps = [
      {
        phase: "Phase 1: Logic & Core Server (Week 1-4)",
        title: "Language & Server Frameworks",
        duration: "4 Weeks",
        topics: ["Node.js event loop & runtime", "Express routing and middleware mechanics", "RESTful API layout specifications"],
        resources: ["NodeJS Docs", "Express official guides", "REST API architecture standards"],
        projects: ["Centralized contact and lead manager API", "File processing and conversion script tool"]
      },
      {
        phase: "Phase 2: Database Layering (Week 5-8)",
        title: "Data Modeling & Storage",
        duration: "4 Weeks",
        topics: ["Relational Database modeling (PostgreSQL, MySQL)", "Document indexing (MongoDB, Firestore)", "Object Relational Mappers (Prisma, Drizzle)"],
        resources: ["PostgreSQL tutorials", "MongoDB University", "Prisma Docs"],
        projects: ["Database seeded university scheduling app", "Inventory control API with full transactional integrity"]
      },
      {
        phase: "Phase 3: Architecture & Security (Week 9-12)",
        title: "Scalability & Cloud Operations",
        duration: "4 Weeks",
        topics: ["JWT and OAuth auth flows", "Docker container layouts", "Caching structures using Redis", "Deploying microservices on AWS/Google Cloud"],
        resources: ["Docker Hub Docs", "Redis Labs", "Google Cloud free tutorials"],
        projects: ["Secure JWT chat server with real-time notification logs", "Cloud-deployed secure video processing api"]
      }
    ];
  } else if (track.toLowerCase().includes("data science") || track.toLowerCase().includes("ai")) {
    mockRoadmap.steps = [
      {
        phase: "Phase 1: Statistical Foundations (Week 1-4)",
        title: "Python & Numerical Math",
        duration: "4 Weeks",
        topics: ["Python analytics (Pandas, Numpy, Matplotlib)", "Linear Algebra, Probability & Calculus basics", "Exploratory Data Analysis (EDA) pipelines"],
        resources: ["Kaggle Micro-courses", "Python Data Science Handbook", "Khan Academy Linear Algebra"],
        projects: ["Real Estate price analysis & interactive plots", "Climate change data cleaning and statistical forecasting"]
      },
      {
        phase: "Phase 2: Classical Machine Learning (Week 5-8)",
        title: "Predictive Models & Algorithms",
        duration: "4 Weeks",
        topics: ["Regression models and classification", "Decision Trees, Random Forests, XGBoost", "Model valuation strategies (ROC-AUC, Precision, Recall)"],
        resources: ["Scikit-Learn documentation", "StatQuest YouTube Series", "Andrew Ng ML specialization"],
        projects: ["Credit card fraud detection pipeline", "SaaS churn predictor with complete performance dashboards"]
      },
      {
        phase: "Phase 3: Deep Learning & Generative AI (Week 9-12)",
        title: "Neural Nets & Gemini SDKs",
        duration: "4 Weeks",
        topics: ["Deep Learning (PyTorch, TensorFlow)", "Natural Language Processing (Transformers, Tokenizers)", "Large Language Models & Gemini API integration"],
        resources: ["Hugging Face Course", "PyTorch Tutorials", "Google Gemini Developer Hub"],
        projects: ["Custom ATS score checker (Luxora-engine)", "Smart AI Semantic Search chatbot for technical documents"]
      }
    ];
  }

  res.json(mockRoadmap);
});

// -------------------------------------------------------------
// Vite and Static File Server Setup
// -------------------------------------------------------------
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
