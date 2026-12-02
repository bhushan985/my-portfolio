import type {
  Project,
  SkillCategory,
  ExperienceItem,
  EducationItem,
  CertificationItem,
  ServiceItem,
} from '../types';

export const personalInfo = {
  fullName: "Bhushan Patil",
  shortName: "Bhushan",
  roleTitle: "Software Developer",
  animatedRoles: [
    "Software Developer",
    "Full Stack Developer",
    "Python & OCR Developer",
    "MCA (Data Science) Scholar"
  ],
  tagline: "Building Practical Applications Through Code & Data.",
  heroDescription:
    "Motivated MCA (Data Science) student with a B.Sc. in Computer Science, passionate about software development, database management, web technologies, and building practical solutions to real-world problems.",
  aboutIntroduction:
    "I am a motivated Master of Computer Applications (MCA) student specializing in Data Science, with a strong academic foundation in Computer Science through my completed B.Sc. degree. I am developing my skills in programming, database management, web technologies, data analytics, and software development. I am passionate about building practical applications and solving real-world problems using technology.",
  aboutParagraphs: [
    "I am a motivated Master of Computer Applications (MCA) student specializing in Data Science at D. Y. Patil University, Navi Mumbai, building on a strong academic foundation in Computer Science through my completed B.Sc. degree from Model College, Mumbai.",
    "I am actively developing my expertise across programming, database management, modern web technologies, data analytics, and software engineering.",
    "From MERN stack web platforms and AI-powered attendance systems to Python OCR data extraction tools, I am passionate about building practical applications that solve real-world problems."
  ],
  email: "bhusupatil432@gmail.com",
  phone: "+91-9321840419",
  phoneDisplay: "+91-9321840419",
  location: "Thane, Maharashtra, India",
  status: "Available for Opportunities",
  profileImage: "/profile.jpg",
  resumePdfPath: "", // Set to "/assets/resume.pdf" when the actual PDF file is placed in public/assets/
  languages: ["English", "Hindi", "Marathi"],
  socialLinks: {
    github: "",
    linkedin: "https://www.linkedin.com/in/bhushan-patil-351D",
    email: "mailto:bhusupatil432@gmail.com"
  }
};

export const aboutCards = [
  {
    title: "Education",
    subtitle: "MCA (Data Science)",
    description:
      "Pursuing Master of Computer Applications specializing in Data Science at D. Y. Patil University, Navi Mumbai (2025–2027), following B.Sc. Computer Science (2022–2025).",
    icon: "GraduationCap",
    accent: "purple"
  },
  {
    title: "Engineering",
    subtitle: "Web, Backend & OCR",
    description:
      "Hands-on development with React.js, Node.js, Express.js, Python, Java, MySQL, MongoDB, and computer-vision OCR pipelines.",
    icon: "Code2",
    accent: "cyan"
  },
  {
    title: "Focus",
    subtitle: "Practical Problem Solving",
    description:
      "Dedicated to combining software engineering, clean database design, and data analytics to deliver reliable real-world applications.",
    icon: "Rocket",
    accent: "purple"
  }
];

export const skillCategories: SkillCategory[] = [
  {
    title: "Programming Languages",
    iconName: "Code2",
    description: "Core languages for software engineering, scripting, and web markup",
    skills: [
      { name: "Python" },
      { name: "Java" },
      { name: "JavaScript" },
      { name: "HTML" },
      { name: "CSS" }
    ]
  },
  {
    title: "Frontend",
    iconName: "Layout",
    description: "Crafting responsive, accessible, and modern user interfaces",
    skills: [
      { name: "React.js" },
      { name: "Tailwind CSS" },
      { name: "Frontend Development" },
      { name: "Responsive Web Design" }
    ]
  },
  {
    title: "Backend",
    iconName: "Server",
    description: "Building structured REST APIs, authentication, and server logic",
    skills: [
      { name: "Node.js" },
      { name: "Express.js" }
    ]
  },
  {
    title: "Databases",
    iconName: "Database",
    description: "Managing relational schemas and cloud document databases",
    skills: [
      { name: "MySQL" },
      { name: "MongoDB" },
      { name: "MongoDB Atlas" }
    ]
  },
  {
    title: "Tools & Technologies",
    iconName: "Wrench",
    description: "Document OCR engines, computer vision, analytics, and security",
    skills: [
      { name: "Tesseract OCR" },
      { name: "PaddleOCR" },
      { name: "PyMuPDF" },
      { name: "OpenCV" },
      { name: "Chart.js" },
      { name: "JWT" },
      { name: "bcrypt" }
    ]
  }
];

export const professionalExperience: ExperienceItem[] = [
  {
    role: "MERN Stack Developer",
    company: "Leaderskey Private Limited",
    location: "India",
    duration: "1 Month",
    period: "Professional Internship",
    description:
      "Worked as a MERN Stack Developer, gaining practical exposure to application development and software engineering. During this period, I worked on a Python-based OCR application for extracting structured voter information from documents.",
    highlights: [
      "Application Development",
      "Python OCR Development",
      "Practical Software Engineering",
      "Full Stack Development Exposure"
    ],
    technologies: ["MERN Stack", "Python", "Tesseract OCR", "PaddleOCR", "PyMuPDF", "OpenCV"]
  }
];

export const projectsData: Project[] = [
  {
    id: "nutriregion",
    number: "01",
    title: "NutriRegion",
    subtitle: "Fitness & Nutrition Platform",
    category: "MERN Stack | Health & Nutrition",
    featured: true,
    accentColor: "#8B5CF6",
    gradient: "from-purple-600/20 via-indigo-600/10 to-sky-500/20",
    description:
      "A MERN-based fitness and nutrition web application focused on personalized workout and diet planning.",
    longDescription:
      "NutriRegion helps users manage their fitness journey through personalized profiles, accurate metabolic calculations (BMI, BMR, TDEE, and macronutrients), tailored workout schedules, regional Indian nutrition guidance, and timely notification reminders backed by MongoDB Atlas.",
    keyFeatures: [
      "Personalized fitness profiles.",
      "BMI, BMR, TDEE, and macronutrient calculations.",
      "Personalized workout planning.",
      "Regional Indian food and nutrition guidance.",
      "Notification functionality."
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB Atlas"],
    highlights: ["BMI / BMR / TDEE", "Regional Food Guide", "Workout Planning"],
    hasLiveDemo: false,
    stats: [
      { label: "Architecture", value: "MERN Stack" },
      { label: "Database", value: "MongoDB Atlas" },
      { label: "Core Engine", value: "Macro & Workout Planner" }
    ],
    architectureDetails: [
      "React.js frontend with interactive fitness profile setup and nutrition dashboards.",
      "Node.js and Express.js backend computing BMI, BMR, TDEE, and macronutrient splits.",
      "MongoDB Atlas cloud persistence for user profiles, workout plans, and regional diet logs.",
      "Notification system supporting scheduled workout and nutrition reminders."
    ]
  },
  {
    id: "leaderskey-ocr",
    number: "02",
    title: "Leaderskey OCR Tool",
    subtitle: "Marathi Electoral Roll Data Extraction",
    category: "Python | OCR | Document Processing",
    featured: false,
    accentColor: "#38BDF8",
    gradient: "from-sky-500/20 via-blue-600/10 to-purple-600/20",
    description:
      "Developed a Python desktop application to extract voter information from Marathi electoral-roll PDF files and convert records into structured data.",
    longDescription:
      "Built to automate extraction from dense multi-page Marathi electoral-roll PDFs, this Python desktop application combines PDF rendering, image preprocessing, and dual OCR engines to detect voter cards, validate records with live progress previews, and export clean datasets.",
    keyFeatures: [
      "Processes multi-page voter-list PDFs.",
      "Detects and extracts voter-card information.",
      "Exports structured data into Excel, CSV, and JSON.",
      "Supports page-range processing.",
      "Includes progress and preview functionality."
    ],
    technologies: ["Python", "Tesseract OCR", "PaddleOCR", "PyMuPDF", "OpenCV"],
    highlights: ["Marathi OCR", "Multi-Format Export", "Page-Range Control"],
    hasLiveDemo: false,
    stats: [
      { label: "Platform", value: "Python Desktop App" },
      { label: "OCR Engines", value: "Tesseract & PaddleOCR" },
      { label: "Exports", value: "Excel, CSV & JSON" }
    ],
    architectureDetails: [
      "PyMuPDF page rasterization with configurable page-range selection for large voter-roll PDFs.",
      "OpenCV preprocessing and card boundary detection to isolate individual Marathi voter records.",
      "Tesseract OCR and PaddleOCR text recognition pipeline with live progress tracking and preview.",
      "Structured exporter outputting clean Excel, CSV, and JSON records."
    ]
  },
  {
    id: "smart-attendance",
    number: "03",
    title: "Smart Attendance System",
    subtitle: "AI Face Recognition & Analytics Platform",
    category: "AI | Full Stack | Role-Based Dashboards",
    featured: false,
    accentColor: "#10B981",
    gradient: "from-emerald-500/20 via-sky-600/10 to-purple-600/20",
    description:
      "An AI-based web application designed to automate attendance tracking using face recognition and role-based dashboards.",
    longDescription:
      "The Smart Attendance System streamlines institutional attendance workflows by pairing face-recognition check-ins with dedicated Admin, Teacher, and Student portals, interactive Chart.js analytics, and hardened JWT + bcrypt authentication backed by MySQL.",
    keyFeatures: [
      "Face-recognition-based attendance.",
      "Admin, Teacher, and Student dashboards.",
      "Attendance analytics and reports.",
      "JWT authentication.",
      "Password hashing.",
      "Responsive user interface."
    ],
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MySQL",
      "Chart.js",
      "JWT",
      "bcrypt"
    ],
    highlights: ["Face Recognition", "3 Role Dashboards", "Chart.js Analytics"],
    hasLiveDemo: false,
    stats: [
      { label: "Security", value: "JWT + bcrypt" },
      { label: "Database", value: "MySQL" },
      { label: "Analytics", value: "Chart.js Reports" }
    ],
    architectureDetails: [
      "Responsive Tailwind CSS, HTML, and JavaScript frontend with Admin, Teacher, and Student views.",
      "Node.js and Express.js REST API securing routes with JWT tokens and bcrypt password hashing.",
      "MySQL relational schema storing user roles, subjects, and timestamped attendance records.",
      "Chart.js visual reports summarizing attendance trends and eligibility metrics."
    ]
  },
  {
    id: "shubhmangal",
    number: "04",
    title: "Shubhmangal",
    subtitle: "Matrimonial Website",
    category: "Web Application | Database Driven",
    featured: false,
    accentColor: "#EC4899",
    gradient: "from-pink-500/20 via-purple-600/10 to-indigo-600/20",
    description:
      "A web-based matrimonial platform designed to help users find suitable life partners across different communities.",
    longDescription:
      "Shubhmangal provides an accessible web-based matchmaking experience where users can register, maintain detailed personal profiles, search prospective matches across communities, and navigate listings through a clean, straightforward interface.",
    keyFeatures: [
      "User registration.",
      "Profile management.",
      "Partner search.",
      "Matchmaking functionality.",
      "Simple navigation and web-based access."
    ],
    technologies: ["HTML", "CSS", "MongoDB"],
    highlights: ["Profile Management", "Partner Search", "Matchmaking"],
    hasLiveDemo: false,
    stats: [
      { label: "Frontend", value: "HTML & CSS" },
      { label: "Database", value: "MongoDB" },
      { label: "Core Flow", value: "Search & Matchmaking" }
    ],
    architectureDetails: [
      "Clean HTML and CSS interface structured for simple navigation and cross-community browsing.",
      "MongoDB document storage for user registration records and structured profile preferences.",
      "Partner search and matchmaking logic filtering profiles by user criteria."
    ]
  }
];

export const educationData: EducationItem[] = [
  {
    degree: "Master of Computer Applications (MCA)",
    field: "Specialization: Data Science",
    institution: "D. Y. Patil University, Navi Mumbai",
    period: "2025 – 2027",
    status: "Currently Pursuing",
    highlights: [
      "Specializing in Data Science alongside core software engineering and database systems",
      "Developing practical skills in data analytics, Python automation, and full-stack web applications",
      "Applying coursework to real-world academic and industry-oriented software projects"
    ]
  },
  {
    degree: "Bachelor of Science (B.Sc.) in Computer Science",
    field: "Computer Science",
    institution: "Model College, Mumbai",
    period: "2022 – 2025",
    status: "Completed",
    highlights: [
      "Strong academic foundation in Computer Science, programming, and database management",
      "Built core proficiency in Python, Java, JavaScript, web technologies, and SQL/NoSQL databases",
      "Completed practical software development projects solving real-world problems"
    ]
  }
];

export const certificationsData: CertificationItem[] = [
  {
    title: "Big Data Computing",
    provider: "NPTEL Online Certification",
    institution: "Indian Institute of Technology (IIT) Kanpur",
    period: "August–October 2026",
    courseDuration: "8 Weeks",
    consolidatedScore: "54%",
    creditsRecommended: "3",
    certificateUrl: "", // Set to "/assets/nptel-certificate.pdf" or image path when actual certificate file is placed in public/assets/
    highlights: [
      "Completed an 8-week certification course offered by IIT Kanpur via NPTEL",
      "Covered distributed data processing concepts and big data computing fundamentals",
      "Earned 3 recommended academic credits with a consolidated score of 54%"
    ]
  }
];

export const servicesData: ServiceItem[] = [
  {
    title: "Full Stack Web Development",
    iconName: "Layers",
    description:
      "Building complete web applications using React.js, Node.js, Express.js, MySQL, and MongoDB Atlas with clean architecture.",
    deliverables: [
      "End-to-end web application architecture",
      "Modular component-driven UI",
      "REST API design & integration",
      "JWT & bcrypt authentication flows"
    ]
  },
  {
    title: "Frontend Development",
    iconName: "Monitor",
    description:
      "Developing responsive and accessible interfaces using React.js, Tailwind CSS, HTML, CSS, and JavaScript.",
    deliverables: [
      "Responsive layouts across desktop, tablet & mobile",
      "Interactive dashboards & Chart.js visualizations",
      "Accessible UI components and dialogs",
      "Clean, maintainable frontend code"
    ]
  },
  {
    title: "Backend Development",
    iconName: "Server",
    description:
      "Creating structured REST APIs, role-based access control, and server-side business logic in Node.js and Express.js.",
    deliverables: [
      "RESTful API endpoints & validation",
      "Role-based Admin, Teacher & User access",
      "JWT session & bcrypt password security",
      "Clean routing and controller structure"
    ]
  },
  {
    title: "Database Management",
    iconName: "Database",
    description:
      "Designing and managing relational and NoSQL data stores using MySQL, MongoDB, and MongoDB Atlas.",
    deliverables: [
      "Document modeling in MongoDB & Atlas",
      "Relational table design in MySQL",
      "Structured query & indexing workflows",
      "Reliable data persistence & exports"
    ]
  },
  {
    title: "Python & OCR Development",
    iconName: "FileSearch",
    description:
      "Developing Python desktop tools for PDF processing, Marathi/multilingual OCR extraction, and structured data export.",
    deliverables: [
      "Multi-page PDF processing with PyMuPDF",
      "Tesseract OCR & PaddleOCR pipelines",
      "OpenCV image preprocessing & detection",
      "Structured Excel, CSV & JSON exports"
    ]
  }
];
