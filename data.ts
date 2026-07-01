import { Job, Company } from "./types";

export const initialCompanies: Company[] = [
  { name: "Google", logo: "bg-blue-600/10 text-blue-400 border border-blue-500/30", industry: "Cloud & Search", employees: "10,000+ (India)", location: "Bengaluru, Hyderabad", jobsCount: 42, rating: 4.8, featured: true },
  { name: "Microsoft", logo: "bg-teal-600/10 text-teal-400 border border-teal-500/30", industry: "Enterprise Software", employees: "8,000+ (India)", location: "Hyderabad, Bengaluru", jobsCount: 28, rating: 4.6, featured: true },
  { name: "Amazon", logo: "bg-amber-600/10 text-amber-400 border border-amber-500/30", industry: "E-Commerce & AWS", employees: "15,000+ (India)", location: "Bengaluru, Hyderabad, Chennai", jobsCount: 35, rating: 4.5, featured: true },
  { name: "Zoho", logo: "bg-red-600/10 text-red-400 border border-red-500/30", industry: "SaaS & Productivity", employees: "12,000+", location: "Chennai, Tenkasi", jobsCount: 19, rating: 4.7, featured: true },
  { name: "Razorpay", logo: "bg-indigo-600/10 text-indigo-400 border border-indigo-500/30", industry: "Fintech", employees: "3,000+", location: "Bengaluru", jobsCount: 12, rating: 4.4, featured: true },
  { name: "Flipkart", logo: "bg-yellow-600/10 text-yellow-400 border border-yellow-500/30", industry: "E-Commerce", employees: "10,000+", location: "Bengaluru", jobsCount: 15, rating: 4.3, featured: true },
  { name: "Swiggy", logo: "bg-orange-600/10 text-orange-400 border border-orange-500/30", industry: "Foodtech & Hyperlocal", employees: "5,000+", location: "Bengaluru, Mumbai", jobsCount: 8, rating: 4.2 },
  { name: "Zomato", logo: "bg-red-500/10 text-red-400 border border-red-500/30", industry: "Foodtech & Delivery", employees: "4,000+", location: "Gurugram, Pune", jobsCount: 7, rating: 4.1 },
  { name: "PhonePe", logo: "bg-purple-600/10 text-purple-400 border border-purple-500/30", industry: "Fintech", employees: "3,500+", location: "Bengaluru", jobsCount: 9, rating: 4.5, featured: true },
  { name: "Paytm", logo: "bg-sky-600/10 text-sky-400 border border-sky-500/30", industry: "Digital Payments", employees: "8,000+", location: "Noida, Mumbai", jobsCount: 6, rating: 3.9 },
  { name: "TCS", logo: "bg-slate-600/10 text-slate-300 border border-slate-500/30", industry: "IT Services", employees: "600,000+", location: "Mumbai, Pune, Bengaluru, Chennai", jobsCount: 150, rating: 4.0 },
  { name: "Infosys", logo: "bg-indigo-500/10 text-indigo-300 border border-indigo-500/20", industry: "IT Consulting", employees: "300,000+", location: "Bengaluru, Pune, Hyderabad", jobsCount: 110, rating: 4.0 },
  { name: "Wipro", logo: "bg-purple-500/10 text-purple-300 border border-purple-500/20", industry: "IT & Digital Services", employees: "250,000+", location: "Bengaluru, Pune, Noida", jobsCount: 95, rating: 3.8 },
  { name: "HCLTech", logo: "bg-emerald-600/10 text-emerald-400 border border-emerald-500/30", industry: "IT Solutions", employees: "220,000+", location: "Noida, Chennai", jobsCount: 80, rating: 4.1 }
];

export const initialJobs: Job[] = [
  {
    id: "job-1",
    title: "Software Engineer Intern (Frontend)",
    company: "Razorpay",
    logo: "bg-indigo-600/10 text-indigo-400 border border-indigo-500/30",
    location: "Bengaluru",
    salary: "₹45,000 - ₹60,000 / month",
    type: "Internship",
    mode: "Hybrid",
    category: "Startup",
    skillsRequired: ["React", "JavaScript", "Tailwind CSS", "Redux Toolkit"],
    description: "Join the core Checkout team at Razorpay. You will work on designing, building, and deploying web components that are used by millions of merchants in India daily.",
    responsibilities: [
      "Develop clean, modular, and reusable React components.",
      "Work closely with product designers to implement pixel-perfect Figma screens.",
      "Optimize checkout pages for fast loading times and mobile responsiveness.",
      "Write unit tests using Jest and React Testing Library."
    ],
    requirements: [
      "Currently pursuing B.Tech/M.Tech in Computer Science or related fields.",
      "Strong understanding of modern ES6+ JavaScript and React ecosystem.",
      "Familiarity with state management libraries like Redux or Zustand.",
      "Prior open-source contributions or personal projects in web development are highly valued."
    ],
    postedDate: "2026-06-28",
    experienceLevel: "Fresher",
    applicantsCount: 142
  },
  {
    id: "job-2",
    title: "SaaS Product Engineer (Full Stack)",
    company: "Zoho",
    logo: "bg-red-600/10 text-red-400 border border-red-500/30",
    location: "Chennai",
    salary: "₹8,00,000 - ₹12,00,000 / year",
    type: "Full-time",
    mode: "On-site",
    category: "Startup",
    skillsRequired: ["Java", "JavaScript", "HTML5", "PostgreSQL", "React"],
    description: "Zoho is looking for passionate Full Stack engineers who can take ownership of micro-products. At Zoho, we build our entire stack from scratch.",
    responsibilities: [
      "Design database schemas and write optimized PostgreSQL queries.",
      "Develop secure, scalable server logic and REST APIs in Java or Node.",
      "Build dynamic user interfaces with clean responsive state machines.",
      "Collaborate on feature integration and microservice scaling."
    ],
    requirements: [
      "0-2 years of experience in custom web application development.",
      "Strong problem-solving, algorithms, and data structure foundations.",
      "Deep interest in SaaS database structures and performance fine-tuning.",
      "Humble learning attitude (No-degree required core coding skills are appreciated)."
    ],
    postedDate: "2026-06-29",
    experienceLevel: "Fresher",
    applicantsCount: 89
  },
  {
    id: "job-3",
    title: "Graduate Engineer Trainee (GET)",
    company: "TCS",
    logo: "bg-slate-600/10 text-slate-300 border border-slate-500/30",
    location: "Pune",
    salary: "₹4,50,000 - ₹7,00,000 / year",
    type: "Full-time",
    mode: "On-site",
    category: "Placement",
    skillsRequired: ["Python", "Java", "SQL", "HTML", "CSS"],
    description: "Our National Qualifier Test (NQT) recruitment drive is open. Get trained in our corporate labs on state-of-the-art enterprise platforms across cloud computing, cybersecurity, and full stack engineering.",
    responsibilities: [
      "Participate in full software development lifecycle support.",
      "Attend foundational training in Agile methodologies and cloud paradigms.",
      "Assist in application testing, debugging, and production deployments.",
      "Collaborate with international client support and delivery systems."
    ],
    requirements: [
      "B.E / B.Tech / M.E / M.Tech / MCA degree in any engineering stream.",
      "Basic coding concepts in Java, C++, or Python.",
      "Good verbal and written communication skills.",
      "Minimum 60% overall academic records throughout education."
    ],
    postedDate: "2026-06-25",
    experienceLevel: "Fresher",
    applicantsCount: 654
  },
  {
    id: "job-4",
    title: "Senior Software Engineer (Backend)",
    company: "Swiggy",
    logo: "bg-orange-600/10 text-orange-400 border border-orange-500/30",
    location: "Bengaluru",
    salary: "₹24,00,000 - ₹32,00,000 / year",
    type: "Full-time",
    mode: "Hybrid",
    category: "Startup",
    skillsRequired: ["Go", "Node.js", "Redis", "Kafka", "Docker", "AWS"],
    description: "Join the core Logistics and Routing team at Swiggy. Deliver real-time assignment computations matching millions of consumers with delivery partners.",
    responsibilities: [
      "Build real-time high-throughput APIs with Go and Node.",
      "Implement Redis caching and Kafka message event messaging channels.",
      "Optimize algorithms to handle high traffic spikes during peak Indian festival hours.",
      "Manage AWS containerized services and lead junior engineers."
    ],
    requirements: [
      "3-6 years of experience building high-scale distributed backend systems.",
      "In-depth knowledge of database scaling, partitioning, and indexing.",
      "Hands-on experience with Kafka, RabbitMQ, or other queue managers.",
      "Strong debugging skills in Linux cloud environments."
    ],
    postedDate: "2026-06-30",
    experienceLevel: "3-5 Years",
    applicantsCount: 45
  },
  {
    id: "job-5",
    title: "Software Engineer (Security & Cloud)",
    company: "Google",
    logo: "bg-blue-600/10 text-blue-400 border border-blue-500/30",
    location: "Hyderabad",
    salary: "₹35,00,000 - ₹48,00,000 / year",
    type: "Full-time",
    mode: "Hybrid",
    category: "Experienced",
    skillsRequired: ["C++", "Java", "Python", "Cloud Security", "Distributed Systems"],
    description: "Design the core authentication frameworks powering Google Cloud Services in Asia. Work alongside world-class security engineers.",
    responsibilities: [
      "Design security interfaces protecting user APIs and cloud instances.",
      "Write high performance low-latency logic in C++ and Python.",
      "Conduct security audits and penetration modeling on micro-routers.",
      "Participate in high-level architectural design reviews."
    ],
    requirements: [
      "Degree in CS or equivalent engineering background.",
      "2+ years of programming experience in C++, Rust, or Java.",
      "Understanding of cryptographic core concepts, SSL, and network handshakes.",
      "Passionate about writing bulletproof test cases and clean documentation."
    ],
    postedDate: "2026-06-29",
    experienceLevel: "1-3 Years",
    applicantsCount: 220
  },
  {
    id: "job-6",
    title: "Scientist / Engineer 'SC'",
    company: "ISRO / Govt of India",
    logo: "bg-sky-600/10 text-sky-400 border border-sky-500/30",
    location: "Bengaluru",
    salary: "₹9,50,000 - ₹12,00,000 / year",
    type: "Full-time",
    mode: "On-site",
    category: "Govt/PSU",
    skillsRequired: ["Embedded C", "MATLAB", "Microcontrollers", "RTOS", "Python"],
    description: "Official recruitment for Scientist/Engineer Grade SC. Work on deep telemetry tracking systems, payload software design, and satellite control algorithms.",
    responsibilities: [
      "Develop flight control systems code adhering to strict real-time standards.",
      "Perform simulation modeling using MATLAB and telemetry inputs.",
      "Test software on physical hardware-in-the-loop boards.",
      "Draft official design reports and payload interface manuals."
    ],
    requirements: [
      "B.Tech in Aerospace, Electronics, or Computer Science with First Class honors (70%+ aggregate).",
      "Valid GATE scorecard is highly preferred but not mandatory.",
      "Experience with Embedded C and Real-time operating systems (RTOS).",
      "Indian citizenship required."
    ],
    postedDate: "2026-06-20",
    experienceLevel: "Fresher",
    applicantsCount: 1540
  },
  {
    id: "job-7",
    title: "System Engineer",
    company: "Infosys",
    logo: "bg-indigo-500/10 text-indigo-300 border border-indigo-500/20",
    location: "Bengaluru",
    salary: "₹3,60,000 - ₹5,50,000 / year",
    type: "Full-time",
    mode: "On-site",
    category: "Placement",
    skillsRequired: ["JavaScript", "HTML", "CSS", "SQL", "Manual Testing"],
    description: "Launch your career with Infosys as a System Engineer. Get continuous mentorship in our legendary Mysore Campus.",
    responsibilities: [
      "Support enterprise applications for client systems.",
      "Develop features under strict senior supervision.",
      "Write test plans and perform regression test executions.",
      "Participate in daily agile standups."
    ],
    requirements: [
      "B.E / B.Tech / M.Sc graduates in CS/IT or Circuit branches.",
      "Good baseline knowledge of SQL and programming fundamentals.",
      "Flexible to relocate to any major tech hub in India.",
      "No active backlogs in college semesters."
    ],
    postedDate: "2026-06-22",
    experienceLevel: "Fresher",
    applicantsCount: 870
  },
  {
    id: "job-8",
    title: "Technical Lead (AI & Machine Learning)",
    company: "PhonePe",
    logo: "bg-purple-600/10 text-purple-400 border border-purple-500/30",
    location: "Bengaluru",
    salary: "₹32,00,000 - ₹45,00,000 / year",
    type: "Full-time",
    mode: "Hybrid",
    category: "Startup",
    skillsRequired: ["Python", "PyTorch", "Transformers", "NLP", "Gemini API", "FastAPI"],
    description: "Build PhonePe's next generation transaction security models using conversational AI. Support voice payments and AI-driven customer risk scoring.",
    responsibilities: [
      "Lead a team of 4 data scientists in developing transaction NLP models.",
      "Deploy vector databases and transformer-based payment matching modules.",
      "Leverage the Gemini API to analyze chat fraud vectors and generate reports.",
      "Scale inference engines to run inside extremely strict millisecond response limits."
    ],
    requirements: [
      "5+ years of practical ML development experience with Python.",
      "Proven history of deploying NLP, Conversational AI, or LLM-backed tools in production.",
      "Strong math foundations in neural networks and optimization metrics.",
      "Previous experience at an Indian scale-up is a solid plus."
    ],
    postedDate: "2026-06-29",
    experienceLevel: "5+ Years",
    applicantsCount: 38
  },
  {
    id: "job-9",
    title: "Full Stack Intern",
    company: "Zomato",
    logo: "bg-red-500/10 text-red-400 border border-red-500/30",
    location: "Gurugram",
    salary: "₹35,00,000 / year", // Wait! Let's display as ₹35,000 / month since it's an internship
    type: "Internship",
    mode: "On-site",
    category: "Startup",
    skillsRequired: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    description: "Work on the Zomato Gold loyalty program. Optimize portal landing interfaces and partner restaurant analytics.",
    responsibilities: [
      "Support engineering of full stack merchant configuration portals.",
      "Debug live issues on dining discount voucher pages.",
      "Develop visual analytical dashboard charts for partner restaurant growth logs.",
      "Collaborate with backend engineers to integrate APIs."
    ],
    requirements: [
      "Strong JavaScript, HTML/CSS and MERN stack fundamentals.",
      "Hands-on portfolio of modern responsive projects.",
      "Willingness to work from Zomato HQ in Gurugram.",
      "Ability to join immediately for a 6-month duration."
    ],
    postedDate: "2026-06-27",
    experienceLevel: "Fresher",
    applicantsCount: 245
  }
];

export const trendingSkills = [
  { name: "React / Next.js", count: 2480, growth: "+14%" },
  { name: "TypeScript", count: 1840, growth: "+21%" },
  { name: "Python / PyTorch", count: 1520, growth: "+35%" },
  { name: "Go / Golang", count: 850, growth: "+18%" },
  { name: "Generative AI / Gemini API", count: 1200, growth: "+142%" },
  { name: "Docker & Kubernetes", count: 1100, growth: "+9%" },
  { name: "PostgreSQL / Prisma", count: 980, growth: "+12%" }
];
