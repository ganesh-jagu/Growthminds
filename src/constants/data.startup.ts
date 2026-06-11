/**
 * ============================================================================
 *  STARTUP / NEW-INSTITUTE DATA SET — ACTIVE (the live site uses this).
 * ----------------------------------------------------------------------------
 *  A realistic, toned-down data set for a newly-launched institute (modest
 *  student counts, fewer partners, recent batches, smaller cohorts).
 *
 *  `data.ts` re-exports this file, so EDITING THE NUMBERS HERE updates the
 *  live website. To revert the site to the larger "established" numbers,
 *  change the one line in `data.ts` to: export * from "./data.reference";
 *  Created 2026-05-27.
 * ============================================================================
 */
import type { Course, Testimonial, Stat, NavItem, HiringPartner, FaqItem, Mentor, WhyFeature, JourneyStep, RecentPlacement, PlacementStat, ContactInfo } from "../types";

// Tech tracks shown as chips in the hero
export const HERO_TRACKS: string[] = [
  "Full Stack",
  "Generative AI",
  "Data Science",
  "AWS & DevOps",
  "Cyber Security",
];

// Headline stats on the Placements page (modest, new-institute numbers)
export const PLACEMENT_STATS: PlacementStat[] = [
  { value: "90%", label: "Placement Rate" },
  { value: "₹6.5L", label: "Highest Package" },
  { value: "₹5.4L", label: "Average Package" },
  { value: "20+", label: "Hiring Partners" },
  { value: "250+", label: "Students Placed" },
  { value: "45 Days", label: "Avg. Time to Offer" },
];

// What the placement cell offers
export const PLACEMENT_BENEFITS: string[] = [
  "Dedicated placement coordinator from day one",
  "5+ mock technical interviews with industry experts",
  "Resume & GitHub profile review by senior engineers",
  "LinkedIn branding workshop & portfolio audit",
  "Direct referrals to our hiring partners",
  "Salary negotiation guidance until you sign",
  "Interview follow-up & offer letter support",
  "Post-placement career mentorship for 12 months",
];

// Single source of truth for institute contact details
export const CONTACT_INFO: ContactInfo = {
  phonePrimary: "+91 8125204347",
  phoneSecondary: "+91 9123456789",
  whatsapp: "8125204347",
  email: "info@growthmindsindia.com",
  emailSecondary: "admissions@growthmindsindia.com",
  addressLine: "Ameerpet Metro Station Road",
  addressSub: "Hyderabad — 500016",
  officeHours: "Mon–Sat: 9:00 AM – 7:00 PM",
  officeHoursSub: "Sunday: 10:00 AM – 4:00 PM",
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Courses", href: "/courses" },
  { label: "Placements", href: "/placements" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

// New institute — modest, credible numbers
export const STATS: Stat[] = [
  { value: "250+", label: "Students Trained", icon: "users" },
  { value: "90%", label: "Placement Rate", icon: "trending-up" },
  { value: "20+", label: "Hiring Partners", icon: "building" },
  { value: "15+", label: "Expert Mentors", icon: "award" },
];

export const PLACEMENT_DEGREES: string[] = [
  "BE/BTech",
  "BCA",
  "BSC",
  "BCOM",
  "MCA",
  "ME/Mtech",
  "MBA",
  "MSC",
];

export const PLACEMENT_STREAMS: string[] = [
  "CSE",
  "EEE",
  "IT",
  "CME",
  "ECE",
  "ME",
  "IS",
  "CIV",
];

// Fewer placements — first cohorts of a new institute
export const RECENT_PLACEMENTS: RecentPlacement[] = [
  { name: "Ankit Kumar", role: "Full Stack Developer", company: "Local Tech Co.", date: "Apr 2026", salary: "₹6 LPA" },
  { name: "Divya Murthy", role: "Junior Data Analyst", company: "Capgemini", date: "Apr 2026", salary: "₹5.5 LPA" },
  { name: "Rahul Singh", role: "Cloud Support Engineer", company: "HCL Tech", date: "Mar 2026", salary: "₹6.5 LPA" },
  { name: "Kavitha Nair", role: "Java Developer", company: "Mphasis", date: "Mar 2026", salary: "₹5 LPA" },
  { name: "Priya Sharma", role: "Frontend Developer", company: "Startup (Series A)", date: "Feb 2026", salary: "₹5.8 LPA" },
  { name: "Arjun Reddy", role: "QA Engineer", company: "Tech Mahindra", date: "Feb 2026", salary: "₹4.8 LPA" },
];

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    step: "01",
    title: "Enroll & Assess",
    desc: "Free skill assessment and counseling to pick the right cohort.",
  },
  {
    step: "02",
    title: "Learn & Practice",
    desc: "Live sessions, daily exercises and recorded backups for every class.",
  },
  {
    step: "03",
    title: "Build Projects",
    desc: "Capstone projects with code reviews from senior mentors.",
  },
  {
    step: "04",
    title: "Get Placed",
    desc: "Mock interviews, resume polish and referrals to our partner companies.",
  },
];

export const WHY_FEATURES: WhyFeature[] = [
  {
    title: "Placement-First Approach",
    desc: "Dedicated placement cell with 20+ hiring partners. Interview support until you land your offer.",
    icon: "target",
  },
  {
    title: "Internship Support",
    desc: "Hands-on internship opportunities with our hiring partners — gain real work experience before you graduate.",
    icon: "briefcase",
  },
  {
    title: "Industry-Aligned Curriculum",
    desc: "Courses built with hiring managers. Updated every quarter to match current job market demands.",
    icon: "book-open",
  },
  {
    title: "Expert Mentorship",
    desc: "Learn from 15+ industry professionals with 5–15 years of hands-on experience at top companies.",
    icon: "users",
  },
  {
    title: "Real-World Projects",
    desc: "Build 8–10 production-grade projects deployed on cloud. Portfolio-ready from day one.",
    icon: "laptop",
  },
  {
    title: "Recognized Certifications",
    desc: "Industry-recognized certificates valued by leading IT companies and fast-growing startups.",
    icon: "award",
  },
  {
    title: "Lifetime Support",
    desc: "Doubt clearing, career guidance, and community access that continues well beyond course completion.",
    icon: "headphones",
  },
  {
    title: "Telugu + English Support",
    desc: "Learn comfortably in your language. Concepts, doubt-clearing, and mentor support available in both Telugu and English.",
    icon: "languages",
  },
];

export const COURSES: Course[] = [
  {
    id: 1,
    slug: "full-stack-mern",
    title: "Full Stack Development (MERN)",
    shortDesc: `Master modern web development from frontend to backend with hands-on projects and real-world deployment. Build scalable apps with industry-standard tools.`,
    longDesc:
      "Become a full-stack MERN developer from scratch. This comprehensive program covers everything from HTML/CSS fundamentals to deploying production-ready apps on AWS. You'll build 8+ real-world projects including an e-commerce platform, social media app, and a real-time chat application.",
    duration: "6 Months",
    rating: 4.8,
    reviews: 42,
    enrolled: 160,
    price: 27999,
    originalPrice: 39999,
    emiPrice: "₹4,999/month",
    technologies: ["React", "Node.js", "MongoDB", "Express", "TypeScript", "Redux", "AWS"],
    mode: "Online + Offline",
    placement: true,
    image: "https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?w=800&q=80",
    badge: "Most Popular",
    level: "Beginner to Pro",
    category: "Full Stack",
    nextBatch: "June 15, 2026",
    highlights: [
      "8+ real-world projects deployed on cloud",
      "Mock interviews with industry professionals",
      "Resume building & LinkedIn optimization",
      "Placement support until hired",
      "Lifetime access to recorded sessions",
      "WhatsApp mentor support",
    ],
    classTimings: [
      { day: "Mon, Wed, Fri", time: "7:00 PM – 9:00 PM", mode: "Live Online" },
      { day: "Tue, Thu", time: "7:30 PM – 9:30 PM", mode: "Lab Practice" },
      { day: "Saturday", time: "10:00 AM – 1:00 PM", mode: "Doubt Clearing" },
    ],
    curriculum: [
      {
        chapter: "Chapter 1",
        title: "Web Fundamentals",
        duration: "2 Weeks",
        topics: ["HTML5 & Semantic Markup", "CSS3, Flexbox & Grid", "Responsive Design", "JavaScript Basics (ES6+)"],
      },
      {
        chapter: "Chapter 2",
        title: "React.js Deep Dive",
        duration: "3 Weeks",
        topics: ["Components & Props", "Hooks & State", "Routing", "Context API & Redux"],
      },
      {
        chapter: "Chapter 3",
        title: "Node.js & Express",
        duration: "3 Weeks",
        topics: ["Node.js Runtime", "Express Framework", "REST APIs", "Authentication & JWT"],
      },
      {
        chapter: "Chapter 4",
        title: "MongoDB & Databases",
        duration: "2 Weeks",
        topics: ["MongoDB Basics", "Mongoose ODM", "Aggregation Pipelines", "Indexing & Performance"],
      },
      {
        chapter: "Chapter 5",
        title: "Advanced Patterns",
        duration: "2 Weeks",
        topics: ["TypeScript with React", "Testing (Jest, RTL)", "Performance Optimization", "Security Best Practices"],
      },
      {
        chapter: "Chapter 6",
        title: "Deployment & DevOps",
        duration: "2 Weeks",
        topics: ["Docker Containers", "AWS EC2 & S3", "CI/CD Pipelines", "Domain & SSL Setup"],
      },
      {
        chapter: "Chapter 7",
        title: "Capstone & Interview Prep",
        duration: "2 Weeks",
        topics: ["Final Capstone Project", "System Design Basics", "DSA for Interviews", "Mock Interviews"],
      },
    ],
    projects: [
      "E-Commerce Platform (Full Stack)",
      "Social Media App (React + Node)",
      "Real-Time Chat App (WebSockets)",
      "Job Board App",
      "Blog CMS with Admin Panel",
    ],
    professor: {
      name: "Aravind Krishnan",
      title: "Senior MERN Stack Trainer",
      company: "Trained 3,500+ Students",
      experience: "10+ Years Experience",
      bio: "Aravind specializes in modern web development using React, Node.js, and MongoDB. He has trained thousands of students in full stack technologies and focuses on practical coding, live projects, and interview preparation.",
      avatar: "AK",
    },
    certifications: [
      "Growth Minds Full Stack Certificate",
      "AWS Cloud Practitioner (Preparation)",
      "Git & GitHub Proficiency",
    ],
    placementSupport: [
      "Dedicated placement coordinator",
      "Mock technical interviews (5+)",
      "Resume & GitHub profile review",
      "LinkedIn branding workshop",
      "Direct referrals to 20+ partner companies",
      "Salary negotiation guidance",
    ],
  },
  {
    id: 2,
    slug: "data-science-ml",
    title: "Data Science & Machine Learning",
    shortDesc: `Dive deep into data analytics, machine learning algorithms, and AI model deployment. Work on industry datasets and Kaggle competition projects.`,
    longDesc:
      "Master the full data science pipeline — from cleaning raw data to deploying production ML models. You'll work on real industry datasets, compete on Kaggle, and learn the math, code, and intuition behind modern machine learning and AI.",
    duration: "5 Months",
    rating: 4.8,
    reviews: 28,
    enrolled: 120,
    price: 39999,
    originalPrice: 59999,
    emiPrice: "₹6,999/month",
    technologies: ["Python", "TensorFlow", "Pandas", "Scikit-learn", "SQL", "PyTorch"],
    mode: "Online + Offline",
    placement: true,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    badge: "High Demand",
    level: "Intermediate",
    category: "Data Science",
    nextBatch: "June 20, 2026",
    highlights: [
      "10+ industry datasets & Kaggle projects",
      "End-to-end ML model deployment",
      "1:1 mentor sessions weekly",
      "Capstone with industry partner",
      "Interview prep for data roles",
      "Lifetime course updates",
    ],
    classTimings: [
      { day: "Mon, Wed, Fri", time: "8:00 PM – 10:00 PM", mode: "Live Online" },
      { day: "Saturday", time: "11:00 AM – 2:00 PM", mode: "Project Lab" },
    ],
    curriculum: [
      {
        chapter: "Chapter 1",
        title: "Python for Data Science",
        duration: "2 Weeks",
        topics: ["Python Core", "NumPy & Pandas", "Data Cleaning", "Exploratory Data Analysis"],
      },
      {
        chapter: "Chapter 2",
        title: "Statistics & Probability",
        duration: "2 Weeks",
        topics: ["Descriptive Stats", "Probability Distributions", "Hypothesis Testing", "A/B Testing"],
      },
      {
        chapter: "Chapter 3",
        title: "Machine Learning Fundamentals",
        duration: "4 Weeks",
        topics: ["Regression Models", "Classification", "Clustering", "Model Evaluation"],
      },
      {
        chapter: "Chapter 4",
        title: "Deep Learning",
        duration: "3 Weeks",
        topics: ["Neural Networks", "CNNs for Vision", "RNNs & Transformers", "TensorFlow & PyTorch"],
      },
      {
        chapter: "Chapter 5",
        title: "MLOps & Deployment",
        duration: "2 Weeks",
        topics: ["Model Serving (FastAPI)", "Docker for ML", "Cloud ML Platforms", "Monitoring & Drift"],
      },
      {
        chapter: "Chapter 6",
        title: "Capstone Project",
        duration: "3 Weeks",
        topics: ["Problem Scoping", "End-to-End Build", "Deployment", "Presentation"],
      },
    ],
    projects: [
      "Sales Forecasting (Time-Series)",
      "Customer Churn Predictor",
      "Image Classifier (CNN)",
      "Recommendation System",
      "NLP Sentiment Analyzer",
    ],
    professor: {
      name: "Anita Desai",
      title: "Lead Data Scientist",
      company: "Ex-Google",
      experience: "10+ Years Experience",
      bio: "Anita led ML teams at Google and built production recommendation systems serving millions of users. She believes the best data scientists are the ones who can ship.",
      avatar: "AD",
    },
    certifications: [
      "Growth Minds Data Science Certificate",
      "Google TensorFlow Developer (Preparation)",
      "Kaggle Competition Badges",
    ],
    placementSupport: [
      "Dedicated placement coordinator",
      "Domain-specific mock interviews",
      "Portfolio & Kaggle profile review",
      "DS interview prep (SQL, ML, Stats)",
      "Direct referrals to 20+ partner companies",
      "Salary negotiation guidance",
    ],
  },
  {
    id: 3,
    slug: "java-full-stack",
    title: "Java Full Stack Development",
    shortDesc: `Build enterprise-grade applications with Java, Spring Boot, and modern frontend tools. Master the stack used by leading companies for backend systems.`,
    longDesc:
      "Become a Java full-stack developer ready for enterprise roles. Master Core Java, Spring Boot, Hibernate, REST APIs, and modern frontend with React. Build 8+ industry-grade projects including a banking system, inventory app, and a microservices architecture.",
    duration: "6 Months",
    rating: 4.7,
    reviews: 31,
    enrolled: 140,
    price: 29999,
    originalPrice: 44999,
    emiPrice: "₹5,499/month",
    technologies: ["Java", "Spring Boot", "Hibernate", "React", "MySQL", "Maven", "AWS"],
    mode: "Online + Offline",
    placement: true,
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80",
    badge: "Enterprise Ready",
    level: "Beginner to Pro",
    category: "Full Stack",
    nextBatch: "June 18, 2026",
    highlights: [
      "8+ enterprise-grade projects",
      "Spring Boot microservices training",
      "Mock interviews with IT-services panels",
      "Resume building & LinkedIn optimization",
      "Lifetime access to recorded sessions",
      "WhatsApp mentor support",
    ],
    classTimings: [
      { day: "Mon, Wed, Fri", time: "7:00 PM – 9:00 PM", mode: "Live Online" },
      { day: "Tue, Thu", time: "7:30 PM – 9:30 PM", mode: "Lab Practice" },
      { day: "Saturday", time: "10:00 AM – 1:00 PM", mode: "Doubt Clearing" },
    ],
    curriculum: [
      {
        chapter: "Chapter 1",
        title: "Core Java",
        duration: "3 Weeks",
        topics: ["OOP Fundamentals", "Collections Framework", "Multithreading", "Exception Handling"],
      },
      {
        chapter: "Chapter 2",
        title: "Advanced Java & JDBC",
        duration: "2 Weeks",
        topics: ["Streams & Lambdas", "JDBC", "Servlets & JSP", "Design Patterns"],
      },
      {
        chapter: "Chapter 3",
        title: "Spring Framework & Spring Boot",
        duration: "4 Weeks",
        topics: ["Spring Core & DI", "Spring Boot REST APIs", "Spring Security & JWT", "Spring Data JPA"],
      },
      {
        chapter: "Chapter 4",
        title: "Hibernate & Databases",
        duration: "2 Weeks",
        topics: ["Hibernate ORM", "MySQL & PostgreSQL", "Query Optimization", "Transactions"],
      },
      {
        chapter: "Chapter 5",
        title: "Frontend with React",
        duration: "3 Weeks",
        topics: ["React Fundamentals", "API Integration", "Routing & State", "Tailwind CSS"],
      },
      {
        chapter: "Chapter 6",
        title: "Microservices & DevOps",
        duration: "2 Weeks",
        topics: ["Microservices Architecture", "Docker & Kubernetes", "CI/CD with Jenkins", "AWS Deployment"],
      },
      {
        chapter: "Chapter 7",
        title: "Capstone & Interview Prep",
        duration: "2 Weeks",
        topics: ["Capstone Project", "DSA in Java", "System Design", "Mock Interviews"],
      },
    ],
    projects: [
      "Banking Management System",
      "Inventory & Billing App",
      "E-Learning Platform",
      "Hotel Booking System",
      "Microservices E-Commerce App",
    ],
    professor: {
      name: "Suresh Iyer",
      title: "Java Full Stack Trainer",
      company: "Trained 5,000+ Students",
      experience: "12+ Years Experience",
      bio: "Suresh is an experienced Java trainer specializing in Core Java, Spring Boot, Hibernate, and enterprise application development. He focuses on real-time project implementation and placement-oriented training.",
      avatar: "SI",
    },
    certifications: [
      "Growth Minds Java Full Stack Certificate",
      "Oracle Java Certification (Preparation)",
      "Spring Professional Certification (Preparation)",
    ],
    placementSupport: [
      "Dedicated placement coordinator",
      "Mock interviews with IT-services panels",
      "Resume & LinkedIn optimization",
      "Direct referrals to 20+ partner companies",
      "Service-based & product-company tracks",
      "Salary negotiation guidance",
    ],
  },
  {
    id: 4,
    slug: "cloud-devops",
    title: "Cloud & DevOps Engineering",
    shortDesc: `Learn cloud infrastructure, CI/CD pipelines, containerization and site reliability engineering. Get certified in AWS, Azure, or GCP.`,
    longDesc:
      "Master the modern cloud-native stack. Learn AWS, Docker, Kubernetes, Terraform, and CI/CD. Build production-grade infrastructure, automate deployments, and prepare for AWS/Azure/GCP certifications. End the program with a multi-region cloud architecture capstone.",
    duration: "4 Months",
    rating: 4.7,
    reviews: 19,
    enrolled: 85,
    price: 32999,
    originalPrice: 49999,
    emiPrice: "₹5,999/month",
    technologies: ["AWS", "Docker", "Kubernetes", "Jenkins", "Terraform", "Linux"],
    mode: "Online",
    placement: true,
    image: "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=800&q=80",
    badge: "New Batch",
    level: "Intermediate",
    category: "Cloud / DevOps",
    nextBatch: "July 1, 2026",
    highlights: [
      "AWS, Azure, GCP fundamentals",
      "Real production infrastructure projects",
      "Certification voucher reimbursement",
      "On-call & SRE simulation labs",
      "Resume + LinkedIn optimization",
      "WhatsApp mentor support",
    ],
    classTimings: [
      { day: "Tue, Thu, Sat", time: "8:00 PM – 10:00 PM", mode: "Live Online" },
      { day: "Sunday", time: "10:00 AM – 1:00 PM", mode: "Hands-on Lab" },
    ],
    curriculum: [
      {
        chapter: "Chapter 1",
        title: "Linux & Networking",
        duration: "2 Weeks",
        topics: ["Linux Command Line", "Shell Scripting", "Networking Basics", "SSH & Security"],
      },
      {
        chapter: "Chapter 2",
        title: "AWS Core Services",
        duration: "3 Weeks",
        topics: ["EC2, S3, VPC", "IAM & Security", "RDS & DynamoDB", "Lambda & Serverless"],
      },
      {
        chapter: "Chapter 3",
        title: "Docker & Containers",
        duration: "2 Weeks",
        topics: ["Docker Fundamentals", "Dockerfiles", "Docker Compose", "Image Optimization"],
      },
      {
        chapter: "Chapter 4",
        title: "Kubernetes",
        duration: "3 Weeks",
        topics: ["Pods, Services, Deployments", "Helm Charts", "Ingress & Networking", "EKS on AWS"],
      },
      {
        chapter: "Chapter 5",
        title: "CI/CD & Automation",
        duration: "2 Weeks",
        topics: ["Jenkins Pipelines", "GitHub Actions", "Blue-Green & Canary", "Terraform IaC"],
      },
      {
        chapter: "Chapter 6",
        title: "Monitoring & SRE",
        duration: "2 Weeks",
        topics: ["Prometheus & Grafana", "ELK Stack", "Incident Response", "SLOs & SLIs"],
      },
    ],
    projects: [
      "Multi-Region AWS Deployment",
      "Kubernetes Microservices Cluster",
      "CI/CD Pipeline with Jenkins",
      "Terraform Infra-as-Code Stack",
      "Monitoring Dashboard (Grafana)",
    ],
    professor: {
      name: "Kiran Reddy",
      title: "AWS & DevOps Expert",
      company: "Cloud Infrastructure Specialist",
      experience: "8+ Years Experience",
      bio: "Kiran has hands-on experience in AWS cloud services, Docker, Kubernetes, and CI/CD pipelines. He trains students on real-world deployment strategies and DevOps automation tools used in modern IT companies.",
      avatar: "KR",
    },
    certifications: [
      "Growth Minds Cloud DevOps Certificate",
      "AWS Solutions Architect (Preparation)",
      "Certified Kubernetes Administrator (Preparation)",
    ],
    placementSupport: [
      "Dedicated placement coordinator",
      "Cloud/DevOps mock interviews",
      "Resume & LinkedIn optimization",
      "Direct referrals to partner companies",
      "Cert exam voucher reimbursement",
      "Salary negotiation guidance",
    ],
  },
  {
    id: 5,
    slug: "ui-ux-design",
    title: "UI/UX Design & Prototyping",
    shortDesc: `Learn user-centered design principles, wireframing, prototyping, and design systems. Build a strong portfolio that gets you hired at top product companies.`,
    longDesc:
      "Become a product designer who can ship. Master user research, wireframing, prototyping in Figma, and design systems thinking. Build a portfolio of 6+ real product redesigns that land you interviews at top product companies.",
    duration: "3 Months",
    rating: 4.7,
    reviews: 16,
    enrolled: 70,
    price: 19999,
    originalPrice: 34999,
    emiPrice: "₹3,499/month",
    technologies: ["Figma", "Adobe XD", "Framer", "Zeplin", "Principle"],
    mode: "Online",
    placement: true,
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80",
    badge: "Creative",
    level: "Beginner",
    category: "Design",
    nextBatch: "June 25, 2026",
    highlights: [
      "6+ portfolio-ready product redesigns",
      "1:1 design critiques every week",
      "Figma to handoff workflow",
      "Design systems & accessibility",
      "Portfolio review with product designers",
      "WhatsApp mentor support",
    ],
    classTimings: [
      { day: "Mon, Wed, Fri", time: "7:00 PM – 9:00 PM", mode: "Live Online" },
      { day: "Saturday", time: "10:00 AM – 12:00 PM", mode: "Critique Session" },
    ],
    curriculum: [
      {
        chapter: "Chapter 1",
        title: "Design Fundamentals",
        duration: "2 Weeks",
        topics: ["Visual Hierarchy", "Color Theory", "Typography", "Grid Systems"],
      },
      {
        chapter: "Chapter 2",
        title: "User Research & UX",
        duration: "2 Weeks",
        topics: ["User Interviews", "Personas & Journeys", "Information Architecture", "Usability Testing"],
      },
      {
        chapter: "Chapter 3",
        title: "Figma Mastery",
        duration: "3 Weeks",
        topics: ["Auto Layout", "Components & Variants", "Prototyping", "Design Tokens"],
      },
      {
        chapter: "Chapter 4",
        title: "Design Systems",
        duration: "2 Weeks",
        topics: ["Atomic Design", "Token Architecture", "Documentation", "Handoff Workflows"],
      },
      {
        chapter: "Chapter 5",
        title: "Portfolio & Capstone",
        duration: "3 Weeks",
        topics: ["Case Study Writing", "Portfolio Site", "Capstone Redesign", "Interview Prep"],
      },
    ],
    projects: [
      "Mobile Banking Redesign",
      "SaaS Dashboard from Scratch",
      "E-commerce Mobile App",
      "Design System (component library)",
      "Portfolio Case Study",
    ],
    professor: {
      name: "Meera Iyer",
      title: "UI/UX Design Mentor",
      company: "Mentored 1,500+ Designers",
      experience: "7+ Years Experience",
      bio: "Meera specializes in UI/UX design, wireframing, prototyping, and design systems. She helps students create professional portfolios and user-friendly product designs using industry-standard tools like Figma.",
      avatar: "MI",
    },
    certifications: [
      "Growth Minds UI/UX Certificate",
      "Figma Professional (Preparation)",
      "Portfolio Review Letter",
    ],
    placementSupport: [
      "Dedicated placement coordinator",
      "Design mock interviews",
      "Portfolio site review",
      "Direct referrals to partner companies",
      "Whiteboard challenge prep",
      "Salary negotiation guidance",
    ],
  },
  {
    id: 6,
    slug: "mobile-development",
    title: "Android & React Native Development",
    shortDesc: `Build cross-platform mobile applications for Android and iOS. Learn state management, API integration, push notifications and Play Store deployment.`,
    longDesc:
      "Become a mobile developer who can ship to both Play Store and App Store. Master React Native and native Android with Kotlin, learn state management, native modules, push notifications, and deploy real apps for clients.",
    duration: "4 Months",
    rating: 4.6,
    reviews: 14,
    enrolled: 65,
    price: 24999,
    originalPrice: 39999,
    emiPrice: "₹4,499/month",
    technologies: ["React Native", "Kotlin", "Firebase", "Redux", "Expo"],
    mode: "Online + Offline",
    placement: true,
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80",
    badge: "Popular",
    level: "Beginner to Intermediate",
    category: "Mobile",
    nextBatch: "July 5, 2026",
    highlights: [
      "6+ production-grade apps",
      "Play Store & App Store deployment",
      "Native modules & bridging",
      "Push notifications & deep links",
      "Resume + LinkedIn optimization",
      "WhatsApp mentor support",
    ],
    classTimings: [
      { day: "Mon, Wed, Fri", time: "8:00 PM – 10:00 PM", mode: "Live Online" },
      { day: "Saturday", time: "10:00 AM – 12:00 PM", mode: "Project Lab" },
    ],
    curriculum: [
      {
        chapter: "Chapter 1",
        title: "React Native Basics",
        duration: "3 Weeks",
        topics: ["Expo Setup", "Components & Styling", "Navigation", "Forms & Inputs"],
      },
      {
        chapter: "Chapter 2",
        title: "State & Data",
        duration: "2 Weeks",
        topics: ["Redux Toolkit", "Async Storage", "REST APIs", "Realtime with Firebase"],
      },
      {
        chapter: "Chapter 3",
        title: "Native Modules & Performance",
        duration: "2 Weeks",
        topics: ["Bridging Native APIs", "Performance Tuning", "Animations", "Gestures"],
      },
      {
        chapter: "Chapter 4",
        title: "Kotlin for Android",
        duration: "3 Weeks",
        topics: ["Kotlin Basics", "Jetpack Compose", "Room Database", "Hilt for DI"],
      },
      {
        chapter: "Chapter 5",
        title: "Publishing & Distribution",
        duration: "2 Weeks",
        topics: ["Play Store Setup", "App Store Setup", "OTA Updates", "Crashlytics"],
      },
    ],
    projects: [
      "Food Delivery App",
      "Fitness Tracker",
      "Chat App (Firebase)",
      "Travel Booking App",
      "Native Android Notes App",
    ],
    professor: {
      name: "Rohit Menon",
      title: "Senior Mobile Engineer",
      company: "Ex-Swiggy",
      experience: "7 Years",
      bio: "Rohit shipped the React Native rewrite of the Swiggy partner app used by 200K+ delivery partners. He focuses on performance, offline-first design, and shipping under tight deadlines.",
      avatar: "RM",
    },
    certifications: [
      "Growth Minds Mobile Dev Certificate",
      "Google Associate Android Developer (Preparation)",
      "Published Play Store App",
    ],
    placementSupport: [
      "Dedicated placement coordinator",
      "Mobile-specific mock interviews",
      "Portfolio & GitHub review",
      "Direct referrals to partner companies",
      "Salary negotiation guidance",
      "Freelance & client referrals",
    ],
  },
  {
    id: 7,
    slug: "cybersecurity",
    title: "Cybersecurity & Ethical Hacking",
    shortDesc: `Gain hands-on experience in penetration testing, network security, and ethical hacking. Prepare for CEH, CompTIA Security+ certifications.`,
    longDesc:
      "Master offensive and defensive security. Learn penetration testing, network security, web app hacking, and incident response. Prepare for CEH, CompTIA Security+, and OSCP. Practice on real CTF environments and isolated lab networks.",
    duration: "4 Months",
    rating: 4.7,
    reviews: 12,
    enrolled: 58,
    price: 34999,
    originalPrice: 54999,
    emiPrice: "₹6,499/month",
    technologies: ["Kali Linux", "Metasploit", "Wireshark", "Nmap", "Burp Suite"],
    mode: "Online",
    placement: true,
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80",
    badge: "Trending",
    level: "Intermediate",
    category: "Cybersecurity",
    nextBatch: "July 10, 2026",
    highlights: [
      "Hands-on CTF labs",
      "Real penetration test simulations",
      "CEH & CompTIA Security+ prep",
      "Incident response playbooks",
      "Resume + LinkedIn optimization",
      "WhatsApp mentor support",
    ],
    classTimings: [
      { day: "Mon, Wed, Fri", time: "8:00 PM – 10:00 PM", mode: "Live Online" },
      { day: "Saturday", time: "10:00 AM – 1:00 PM", mode: "Lab / CTF" },
    ],
    curriculum: [
      {
        chapter: "Chapter 1",
        title: "Security Foundations",
        duration: "2 Weeks",
        topics: ["CIA Triad", "Threat Modeling", "Cryptography Basics", "Linux for Security"],
      },
      {
        chapter: "Chapter 2",
        title: "Network Security",
        duration: "3 Weeks",
        topics: ["TCP/IP Deep Dive", "Nmap & Reconnaissance", "Firewalls & IDS", "VPNs & Tunneling"],
      },
      {
        chapter: "Chapter 3",
        title: "Web App Security",
        duration: "3 Weeks",
        topics: ["OWASP Top 10", "Burp Suite", "SQL Injection & XSS", "Auth & Session Attacks"],
      },
      {
        chapter: "Chapter 4",
        title: "Penetration Testing",
        duration: "3 Weeks",
        topics: ["Metasploit", "Privilege Escalation", "Lateral Movement", "Reporting"],
      },
      {
        chapter: "Chapter 5",
        title: "Incident Response",
        duration: "2 Weeks",
        topics: ["SIEM Basics", "Log Analysis", "Malware Triage", "Forensics"],
      },
    ],
    projects: [
      "Network Penetration Test (Lab)",
      "Web App Audit & Report",
      "CTF Challenge Walkthrough",
      "Vulnerability Disclosure Report",
      "Incident Response Playbook",
    ],
    professor: {
      name: "Vikram Sharma",
      title: "Cyber Security & Ethical Hacking Mentor",
      company: "Security Consultant & Trainer",
      experience: "11+ Years Experience", 
      bio: "Vikram trains students in ethical hacking, penetration testing, and network security concepts. His teaching approach focuses on practical cybersecurity labs, vulnerability testing, and real-world security practices.",
      avatar: "VS",
    },
    certifications: [
      "Growth Minds Cybersecurity Certificate",
      "CEH v12 (Preparation)",
      "CompTIA Security+ (Preparation)",
    ],
    placementSupport: [
      "Dedicated placement coordinator",
      "Security domain mock interviews",
      "Resume & LinkedIn optimization",
      "Direct referrals to security firms",
      "Bug bounty platform onboarding",
      "Salary negotiation guidance",
    ],
  },
];

// First few graduates of a new institute
export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Priya Sharma",
    role: "Software Engineer",
    company: "Capgemini",
    review: `Growth Minds gave me a strong start. The Full Stack program was hands-on and the mentors were always available. Being one of the early batches, I got a lot of personal attention and landed my first job within weeks.`,
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
    salary: "₹6 LPA",
  },
  {
    id: 2,
    name: "Rahul Verma",
    role: "Data Analyst",
    company: "Tech Mahindra",
    review: `The Data Science course was exactly what a beginner needs — real datasets and steady mentor support. The small batch size meant my doubts never went unanswered. Highly recommend for anyone starting out.`,
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
    salary: "₹5.5 LPA",
  },
  {
    id: 3,
    name: "Sneha Patel",
    role: "UI/UX Designer",
    company: "Local Startup",
    review: `Coming from a non-tech background, I was nervous, but the instructors made design approachable. The portfolio reviews helped me get hired at a fast-growing startup right after the course.`,
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
    salary: "₹5 LPA",
  },
];

export const MENTORS: Mentor[] = [
  {
    name: "Aravind Krishnan",
    role: "Senior MERN Stack Trainer",
    company: "Trained 3,500+ Students",
    exp: "10+ Years Experience",
    bio: "Aravind specializes in modern web development using React, Node.js, and MongoDB. He focuses on practical coding, live projects, and interview preparation.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80",
  },
  {
    name: "Anita Desai",
    role: "Data Science & ML Trainer",
    company: "Trained 2,000+ Students",
    exp: "10+ Years Experience",
    bio: "Anita teaches data analytics, machine learning, and AI model deployment with Python and real industry datasets. She emphasizes hands-on projects and interview readiness.",
    avatar: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=200&q=80",
  },
  {
    name: "Kiran Reddy",
    role: "AWS & DevOps Trainer",
    company: "Cloud Infrastructure Specialist",
    exp: "8+ Years Experience",
    bio: "Kiran has hands-on experience in AWS, Docker, Kubernetes, and CI/CD pipelines. He trains students on real-world deployment strategies and DevOps automation tools.",
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&q=80",
  },
  {
    name: "Meera Iyer",
    role: "UI/UX Design Trainer",
    company: "Trained 1,200+ Students",
    exp: "8+ Years Experience",
    bio: "Meera mentors students in user research, wireframing, and prototyping with Figma. She helps learners build standout portfolios that land product design interviews.",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&q=80",
  },
  {
    name: "Vikram Sharma",
    role: "Cybersecurity & Ethical Hacking Trainer",
    company: "Trained 1,500+ Students",
    exp: "11+ Years Experience",
    bio: "Vikram teaches penetration testing, network security, and ethical hacking through hands-on CTF labs. He prepares students for CEH and CompTIA Security+ certifications.",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&q=80",
  },
  {
    name: "Rohit Menon",
    role: "Mobile App Development Trainer",
    company: "Trained 1,000+ Students",
    exp: "7+ Years Experience",
    bio: "Rohit specializes in React Native and native Android development. He guides students from first build to Play Store deployment with a focus on performance and real apps.",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&q=80",
  },
];

// Smaller, realistic partner list for a new institute
export const HIRING_PARTNERS: HiringPartner[] = [
  { name: "TCS", logo: "TCS" },
  { name: "Capgemini", logo: "Capgemini" },
  { name: "Tech Mahindra", logo: "Tech M" },
  { name: "Mphasis", logo: "Mphasis" },
  { name: "HCL", logo: "HCL" },
  { name: "Cognizant", logo: "Cognizant" },
  { name: "LTIMindtree", logo: "LTIMindtree" },
  { name: "Local Startups", logo: "GM" },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Do I need prior programming experience to join?",
    answer: `No prior experience is needed for our beginner courses like Full Stack or UI/UX Design. We start from the very basics and progress systematically. For advanced courses like Data Science, basic Python knowledge is helpful but not mandatory.`,
  },
  {
    question: "What is the placement support process?",
    answer: `Our dedicated placement cell provides resume building, mock interviews, aptitude training, and direct company referrals. We are actively building our hiring-partner network and support every student until they land a role.`,
  },
  {
    question: "Are classes available online and offline?",
    answer: `Yes! We offer flexible learning modes. Most programs have both online (live sessions via Zoom/Google Meet) and offline options at our center. Weekend and evening batches are also available for working professionals.`,
  },
  {
    question: "What certification will I receive?",
    answer: `You will receive a Growth Minds Industry Certification upon course completion. Additionally, we help you prepare for globally recognized certifications like AWS, Google, Microsoft Azure, and others based on your chosen program.`,
  },
  {
    question: "Is EMI or installment payment available?",
    answer: `Absolutely. We offer zero-cost EMI options through major banks and payment partners. You can also opt for our flexible installment plan — pay in 3 equal parts over the course duration. Contact our admissions team for details.`,
  },
  {
    question: "What is the batch size and schedule?",
    answer: `We maintain small batch sizes of 15–20 students to ensure personalized attention. New batches start every month. Classes are conducted 5 days a week with 2–3 hours per session plus dedicated lab practice hours.`,
  },
];
