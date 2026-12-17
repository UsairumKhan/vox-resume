export const DEFAULT_SECTION_ORDER = [
  "summary",
  "education",
  "skills",
  "experience",
  "projects",
  "achievements",
  "certifications",
  "extracurricular",
  "volunteer",
  "hobbies",
];

export const INITIAL_RESUMES = [
  {
    id: "res-1",
    name: "Software Engineer Intern CV",
    template: "ats-classic",
    updatedAt: "Today, 8:40 PM",
    fullName: "Bilal Ahmed",
    headline: "Final-Year BS Computer Science Student | Full-Stack & AI Developer",
    email: "bilal.ahmed@pucit.edu.pk",
    phone: "+92-321-4829104",
    location: "Lahore, Pakistan",
    linkedin: "linkedin.com/in/bilalahmed-dev",
    github: "github.com/bilalahmed-cs",
    portfolio: "bilalahmed.dev",
    summary:
      "Final-year BS Computer Science student seeking an Associate Software Engineer / Full-Stack internship. Focused on building practical web and AI systems using React, Node.js, FastAPI, and PostgreSQL, with experience across requirements analysis, testing, and iterative delivery.",
    education: [
      {
        id: "edu-1",
        university: "PUCIT — University of the Punjab, Lahore",
        degree: "B.S.",
        field: "Computer Science",
        graduationYear: "2023 – 2027 (Expected)",
        cgpa: "3.58 / 4.00",
        coursework: "Data Structures, Algorithms, DBMS, Operating Systems, Software Engineering, NLP",
      },
      {
        id: "edu-2",
        university: "Punjab Group of Colleges, Lahore",
        degree: "Intermediate (ICS)",
        field: "Computer Science & Mathematics",
        graduationYear: "2021 – 2023",
        cgpa: "91.4%",
        coursework: "C Programming, Databases, Calculus, Physics",
      },
    ],
    skills: {
      languages: ["Python", "JavaScript (ES6+)", "TypeScript", "SQL", "C++"],
      frameworks: ["React", "Next.js", "Node.js", "Express", "FastAPI", "Tailwind CSS"],
      tools: ["PostgreSQL", "MongoDB", "Docker", "Git / GitHub", "REST APIs", "AWS (EC2/S3)"],
      softSkills: ["Technical Mentorship", "Agile Collaboration", "Problem Solving"],
      spokenLanguages: ["English (Fluent)", "Urdu (Native)", "Punjabi (Conversational)"],
    },
    experience: [
      {
        id: "exp-1",
        role: "Web Development Intern",
        company: "TechBridge Solutions, Lahore",
        duration: "Jun 2026 – Aug 2026",
        bullets: [
          "Built reusable React dashboard components and integrated 8 REST API endpoints with backend team.",
          "Fixed mobile responsiveness bugs and improved Lighthouse performance score from 68 to 91.",
        ],
      },
    ],
    projects: [
      {
        id: "proj-1",
        title: "SmartTraffic AI — Real-Time Congestion Detector (FYP)",
        tech: "Python, YOLOv8, FastAPI, React, OpenCV",
        date: "Sep 2026 – Present",
        bullets: [
          "Built a real-time vehicle counting pipeline using YOLOv8 and OpenCV across 4 Lahore intersection feeds.",
          "Exposed inference telemetry via FastAPI WebSockets to a React monitoring dashboard with <180ms latency.",
        ],
        aiImprovedBullets: [
          "Engineered an end-to-end computer vision traffic analytics system using YOLOv8 and OpenCV, achieving 92% vehicle detection accuracy across 4 live camera streams.",
          "Architected low-latency FastAPI WebSocket endpoints powering a React alert dashboard, reducing simulated signal wait times by 24%.",
        ],
      },
      {
        id: "proj-2",
        title: "CampusBazaar — University Peer Marketplace",
        tech: "MERN Stack (MongoDB, Express, React, Node.js), JWT",
        date: "Mar 2026 – Jun 2026",
        bullets: [
          "Developed a campus buy/sell web app for university students with JWT login and image uploads.",
          "Added search filters by hostel, department, and price range.",
        ],
        aiImprovedBullets: [
          "Architected a full-stack MERN marketplace serving 180+ campus beta users with role-based JWT authentication and Cloudinary media storage.",
          "Implemented indexed MongoDB text search and multi-facet filtering, cutting average item discovery time under 1.2 seconds.",
        ],
      },
    ],
    achievements: [
      "Finalist — PUCon 2026 National Speed Programming & Hackathon (Top 10 / 65 teams)",
      "Dean's Honor Roll — Fall 2024 & Spring 2025 Semesters (PUCIT)",
      "300+ algorithmic problems solved on LeetCode & Codeforces",
    ],
    certifications: [
      "Meta Front-End Developer Professional Certificate (Coursera, 2025)",
      "AWS Cloud Practitioner Essentials (2026)",
    ],
    extracurricular: [
      "Technical Lead — ACM Student Chapter Web Bootcamps (mentored 40+ juniors)",
      "Event Organizer — PUCIT Annual Job Fair (2025)",
    ],
    volunteer: [
      "Peer Coding Mentor — Weekend Python Workshops for Freshmen (2025–2026)",
    ],
    hobbies: ["Competitive Programming", "Open-Source Contributing", "Tech Blogging"],
    enabledSections: {
      summary: true,
      education: true,
      skills: true,
      experience: true,
      projects: true,
      achievements: true,
      certifications: true,
      extracurricular: true,
      volunteer: false,
      hobbies: false,
    },
    sectionOrder: [...DEFAULT_SECTION_ORDER],
  },
  {
    id: "res-2",
    name: "AI / ML Engineer CV",
    template: "modern-tech",
    updatedAt: "Yesterday",
    fullName: "Bilal Ahmed",
    headline: "BS Computer Science Senior | Python, NLP & Computer Vision",
    email: "bilal.ahmed@pucit.edu.pk",
    phone: "+92-321-4829104",
    location: "Lahore, Pakistan",
    linkedin: "linkedin.com/in/bilalahmed-dev",
    github: "github.com/bilalahmed-cs",
    portfolio: "bilalahmed.dev",
    summary:
      "Data-driven CS undergraduate specializing in NLP, Computer Vision, and FastAPI inference backends. Built real-time YOLOv8 traffic analytics and bilingual LLM pipelines; seeking an AI/ML Engineering internship.",
    education: [
      {
        id: "edu-1",
        university: "PUCIT — University of the Punjab, Lahore",
        degree: "B.S.",
        field: "Computer Science",
        graduationYear: "2023 – 2027 (Expected)",
        cgpa: "3.58 / 4.00",
        coursework: "Machine Learning, NLP, Computer Vision, Linear Algebra, DBMS",
      },
    ],
    skills: {
      languages: ["Python", "SQL", "C++", "JavaScript"],
      frameworks: ["PyTorch", "Scikit-Learn", "FastAPI", "Hugging Face", "OpenCV"],
      tools: ["Docker", "PostgreSQL", "Git", "Jupyter", "Weights & Biases"],
      softSkills: ["Research Synthesis", "Technical Writing"],
      spokenLanguages: ["English (Fluent)", "Urdu (Native)"],
    },
    experience: [],
    projects: [
      {
        id: "proj-1",
        title: "SmartTraffic AI — Real-Time Congestion Detector (FYP)",
        tech: "Python, YOLOv8, FastAPI, OpenCV",
        date: "Sep 2026 – Present",
        bullets: [
          "Trained and fine-tuned YOLOv8n on local Lahore vehicle classes (rickshaws, motorcycles, cars) reaching 92% mAP.",
          "Deployed quantized inference pipeline behind FastAPI WebSockets under 180ms latency.",
        ],
      },
    ],
    achievements: ["Finalist — PUCon 2026 AI Track"],
    certifications: ["DeepLearning.AI Natural Language Processing Specialization (2026)"],
    extracurricular: [],
    volunteer: [],
    hobbies: ["AI Paper Reading"],
    enabledSections: {
      summary: true,
      education: true,
      skills: true,
      experience: false,
      projects: true,
      achievements: true,
      certifications: true,
      extracurricular: false,
      volunteer: false,
      hobbies: false,
    },
    sectionOrder: [...DEFAULT_SECTION_ORDER],
  },
];

export const VOICE_PRESETS = [
  {
    id: "fyp-roman",
    language: "Roman Urdu",
    label: "FYP Project (Roman Urdu)",
    spokenText:
      "Assalam o alaikum, mera naam Bilal hai aur main PUCIT mein BS CS 7th semester ka student hoon. Mera Final Year Project SmartTraffic AI hai jo humne YOLOv8 aur Python FastAPI mein banaya hai. Ismein hum Lahore ke 4 traffic signals ki live video feed se cars count karte hain aur React dashboard pe congestion alerts dikhate hain, latency 180ms se kam hai.",
    parsedType: "project",
    extracted: {
      title: "SmartTraffic AI — Real-Time Congestion Detector (FYP)",
      tech: "Python, YOLOv8, FastAPI, React, OpenCV",
      date: "Sep 2026 – Present",
      bullets: [
        "Engineered a real-time vehicle detection pipeline using YOLOv8 and OpenCV across 4 Lahore traffic camera feeds.",
        "Developed FastAPI WebSocket endpoints streaming congestion telemetry to a React dashboard at <180ms latency.",
      ],
      aiNote: "Converted Roman Urdu narrative into Google X-Y-Z ATS bullets in professional English. Verify metrics before saving.",
    },
  },
  {
    id: "intern-urdu",
    language: "Urdu",
    label: "Summer Internship (Urdu Script)",
    spokenText:
      "میں نے جون سے اگست 2026 تک لاہور کی ایک سافٹ ویئر کمپنی ٹیک برج سولیوشنز میں ویب ڈویلپمنٹ انٹرن شپ کی۔ وہاں میں نے ری ایکٹ میں ڈیش بورڈ کمپوننٹس بنائے، 8 ریسٹ اے پی آئیز انٹیگریٹ کیں، اور موبائل ویب سائٹ کی پرفارمنس 68 سے بڑھا کر 91 تک پہنچائی۔",
    parsedType: "experience",
    extracted: {
      role: "Web Development Intern",
      company: "TechBridge Solutions, Lahore",
      duration: "Jun 2026 – Aug 2026",
      bullets: [
        "Engineered reusable React dashboard UI components and integrated 8 RESTful API endpoints in an Agile sprint team.",
        "Resolved mobile layout bottlenecks, boosting Google Lighthouse performance score from 68 to 91 (+34%).",
      ],
      aiNote: "Translated Urdu script to action-verb English bullets. Verified facts: 8 APIs, Lighthouse 68 → 91.",
    },
  },
  {
    id: "cloud-eng",
    language: "English",
    label: "Backend / Cloud Project (English)",
    spokenText:
      "I built a containerized URL shortener and analytics API using Node.js, Redis caching, and PostgreSQL, deployed with Docker and GitHub Actions CI/CD. It handles around 500 requests per second in local load testing and tracks click geolocation.",
    parsedType: "project",
    extracted: {
      title: "PulseLink — Containerized URL Shortener & Analytics API",
      tech: "Node.js, Redis, PostgreSQL, Docker, GitHub Actions",
      date: "Jul 2026 – Aug 2026",
      bullets: [
        "Built a high-throughput URL shortener with Redis caching and PostgreSQL persistence, sustaining 500+ req/sec under load tests.",
        "Automated testing and container deployment pipelines via Docker and GitHub Actions CI/CD.",
      ],
      aiNote: "Structured spoken technical summary into 2 concise ATS bullets. Ready for verification.",
    },
  },
];

export const TARGET_JDS = [
  {
    id: "systems-ase",
    company: "Systems Limited (Lahore)",
    role: "Associate Software Engineer (Full-Stack)",
    requiredSkills: ["React", "Node.js", "TypeScript", "SQL", "REST APIs", "Git", "Docker", "Unit Testing"],
    description:
      "Seeking fresh CS/SE graduates proficient in React, TypeScript, Node.js, and SQL databases. Experience building REST APIs, Docker containerization, Git workflows, and writing automated unit tests (Jest/PyTest) is strongly preferred.",
    missingTips: [
      "Add 'Jest' or 'PyTest' unit testing experience to your Technical Skills or Internship bullets.",
      "Explicitly mention 'TypeScript' in at least one project bullet point to boost ATS keyword match.",
    ],
  },
  {
    id: "10pearls-ai",
    company: "10Pearls (Karachi / Remote)",
    role: "Junior AI / Python Engineer",
    requiredSkills: ["Python", "FastAPI", "NLP", "SQL", "Docker", "LLM APIs", "OpenCV", "CI/CD"],
    description:
      "Looking for BS CS/DS graduates with strong Python fundamentals, FastAPI microservices, computer vision or NLP/LLM API integration, SQL/PostgreSQL, and CI/CD deployment pipelines.",
    missingTips: [
      "Highlight 'LLM APIs' and 'CI/CD' explicitly in your project stack and summary.",
      "Quantify dataset size or model precision in SmartTraffic AI to stand out in AI screening.",
    ],
  },
  {
    id: "arbisoft-fe",
    company: "Arbisoft (Lahore)",
    role: "Software Engineer Intern — Frontend",
    requiredSkills: ["JavaScript (ES6+)", "React", "Next.js", "Tailwind CSS", "REST APIs", "Accessibility", "Git"],
    description:
      "Join our frontend engineering cohort. Must have strong JavaScript/React fundamentals, Next.js SSR understanding, Tailwind CSS responsive design, accessibility (WCAG), and REST API integration.",
    missingTips: [
      "Mention 'Next.js' and 'WCAG Accessibility' in your CampusBazaar or Internship bullets.",
      "Include your live GitHub demo links alongside your Lighthouse score improvement (68 → 91).",
    ],
  },
];

export const INTERVIEW_QUESTIONS = {
  Technical: {
    Easy: [
      {
        id: "t-e-1",
        q: "In your SmartTraffic AI project, why did you choose FastAPI WebSockets instead of standard REST polling?",
        linkedTo: "SmartTraffic AI (FYP)",
        idealPoints: ["Persistent bi-directional connection", "Lower overhead than repeated HTTP headers", "Real-time frame telemetry under 180ms"],
      },
      {
        id: "t-e-2",
        q: "What is the difference between SQL (PostgreSQL) and NoSQL (MongoDB), and why did you use MongoDB for CampusBazaar?",
        linkedTo: "CampusBazaar",
        idealPoints: ["Schema flexibility for varied item attributes", "Relational integrity vs document scaling", "Indexing trade-offs"],
      },
    ],
    Medium: [
      {
        id: "t-m-1",
        q: "During your TechBridge internship, how did you diagnose and improve the Lighthouse performance score from 68 to 91?",
        linkedTo: "TechBridge Solutions Internship",
        idealPoints: ["Code-splitting / lazy loading React routes", "Image compression & caching", "Eliminating render-blocking scripts"],
      },
      {
        id: "t-m-2",
        q: "How do you prevent SQL injection and unauthorized token replay in a JWT-authenticated Node/FastAPI backend?",
        linkedTo: "CampusBazaar / Backend",
        idealPoints: ["Parameterized queries / ORM", "Short-lived access tokens + HttpOnly refresh cookies", "Input validation (Pydantic/Zod)"],
      },
    ],
    Hard: [
      {
        id: "t-h-1",
        q: "If SmartTraffic AI scales from 4 Lahore cameras to 200 city-wide feeds, how would you redesign the inference and WebSocket architecture?",
        linkedTo: "SmartTraffic AI (FYP)",
        idealPoints: ["Message broker (Kafka/Redis Streams) decoupling ingestion from inference", "GPU batching / TensorRT", "Horizontal WebSocket pub/sub fan-out"],
      },
    ],
  },
  HR: {
    Easy: [
      {
        id: "h-e-1",
        q: "Tell me about yourself and why you are applying for an Associate Software Engineer role right out of PUCIT.",
        linkedTo: "Profile Summary",
        idealPoints: ["Concise 60-sec arc: CS foundation → FYP/Internship proof → Why this company"],
      },
    ],
    Medium: [
      {
        id: "h-m-1",
        q: "What are your salary expectations in PKR for an entry-level graduate role, and how flexible are you on hybrid/onsite work?",
        linkedTo: "Local Market Readiness",
        idealPoints: ["Market-aligned range (PKR 80k–120k entry CS)", "Focus on learning & growth impact", "Clear availability"],
      },
    ],
    Hard: [
      {
        id: "h-h-1",
        q: "You have a 3.58 CGPA and hackathon experience—why shouldn't we worry you will leave within 6 months for an MS abroad?",
        linkedTo: "Commitment & Retention",
        idealPoints: ["Clear 2-year local engineering career roadmap", "Commitment to shipping production systems"],
      },
    ],
  },
  Behavioral: {
    Easy: [
      {
        id: "b-e-1",
        q: "Tell me about a time you mentored junior students (like your ACM bootcamp) and how you explained a tough concept.",
        linkedTo: "ACM Student Chapter",
        idealPoints: ["STAR format", "Patience & analogy-based teaching", "Measurable outcome (40+ juniors)"],
      },
    ],
    Medium: [
      {
        id: "b-m-1",
        q: "Describe a disagreement with a teammate during your FYP or PUCon hackathon. How did you resolve it?",
        linkedTo: "FYP / PUCon",
        idealPoints: ["Objective benchmarking over ego", "Quick prototype test", "Preserved team velocity"],
      },
    ],
    Hard: [
      {
        id: "b-h-1",
        q: "Tell me about a critical production or demo bug right before a deadline. What broke and how did you recover?",
        linkedTo: "TechBridge / FYP",
        idealPoints: ["Root-cause isolation under pressure", "Transparent communication", "Post-mortem prevention"],
      },
    ],
  },
};

export const FAQS = [
  {
    q: "Does VoxResume invent fake skills or metrics on my resume?",
    a: "Never. Every voice or text input passes through a mandatory Human-in-the-Loop Verification Gate where you inspect, edit, and confirm all metrics before exporting.",
  },
  {
    q: "If I speak in Urdu or Roman Urdu, what language is my final CV?",
    a: "Your final resume is always generated in crisp, ATS-compliant professional English—formatted for Pakistani software houses and global remote tech roles.",
  },
  {
    q: "Can I create a resume even if I have zero prior internships?",
    a: "Yes. Optional sections like Work Experience or Volunteer Work can be skipped with one click, letting you highlight academic coursework, FYPs, and personal GitHub projects.",
  },
  {
    q: "How is VoxResume priced for Pakistani university students?",
    a: "You can build and preview your resume free. Our Student Pro Pass is PKR 500/month (via JazzCash/Easypaisa), and partner University Career Offices license cohorts at PKR 300/student/year.",
  },
];
