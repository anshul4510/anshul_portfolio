// Hardcoded portfolio content for Anshul Patel
// All facts are derived strictly from the resume data and projects.

export const content = {
  person: {
    name: "Anshul Patel",
    location: "Ahmedabad, Gujarat, India",
    email: "anshulpatel1905@gmail.com",
    phone: "+91 7069017886",
    github: "https://github.com/anshul4510",
    linkedin: "https://www.linkedin.com/in/anshul-patel-70398128a/",
    taglines: [
      "B.Tech Computer Science student building AI/ML systems, full-stack web & mobile apps, and data-driven products."
    ]
  },
  
  about: {
    title: "Engineering Scalable Software & Intelligent Systems",
    bio: [
      "I am a Computer Science & Engineering student at Vellore Institute of Technology (VIT), Vellore, with a CGPA of 9.39. My work is focused on building high-performance full-stack web and mobile applications, training and deploying machine learning models, and developing data-driven products.",
      "Through collaborative team environments and internship experience, I have developed a strong foundation in modular development, state management, localization pipelines, and database architecture. I enjoy bridging the gap between theoretical research—particularly in computer vision and natural language processing—and practical, scalable implementation."
    ],
    roles: [
      "AI/ML Developer",
      "Full-Stack Developer",
      "Mobile App Developer"
    ]
  },
  
  experience: [
    {
      id: "exp-1",
      company: "Tri-Force Consulting Services Pvt. Ltd.",
      role: "Flutter App Developer Intern",
      location: "Ahmedabad, Gujarat",
      period: "May 2025 – June 2025",
      type: "Professional",
      bullets: [
        "Developed and localized the MLeads mobile application, managing over 1,800 translation phrases across 20 languages with a dynamic, fluid language-selection interface.",
        "Engineered Firebase integration for scalable user authentication, cloud notifications, and real-time cross-device data synchronization.",
        "Maintained structured Flutter project modularity and state management policies to support clean code practices and developer scalability.",
        "Designed and built an integrated 10-day weather forecasting feature utilizing weather API endpoints."
      ]
    },
    {
      id: "exp-2",
      company: "Centre for Social Entrepreneurship and Development, VIT",
      role: "Core Committee Member",
      location: "Vellore, Tamil Nadu",
      period: "Apr 2024 – Feb 2025",
      type: "Leadership",
      bullets: [
        "Organized and managed workshops and high-impact technology events for 200+ students, focusing on social entrepreneurship and community action.",
        "Collaborated cross-functionally to design project initiatives that integrate digital tooling with community development goals.",
        "Led sustainability-driven programming to align technology training with social impact metrics."
      ]
    }
  ],
  
  education: {
    institution: "Vellore Institute of Technology",
    degree: "B.Tech in Computer Science and Engineering",
    period: "Aug 2023 – Aug 2027",
    location: "Vellore, Tamil Nadu",
    cgpa: "9.39"
  },
  
  skills: {
    languages: {
      category: "Programming Languages",
      items: ["Python", "Java", "C++", "JavaScript", "Dart"]
    },
    fundamentals: {
      category: "CS Fundamentals",
      items: ["Data Structures & Algorithms", "Object-Oriented Programming", "Operating Systems", "Database Management Systems", "Computer Networks"]
    },
    frameworks: {
      category: "Frameworks & Web/App",
      items: ["ReactJS", "Flutter", "Flask", "FastAPI", "Firebase", "Streamlit", "HTML", "CSS", "REST APIs", "MySQL", "Supabase", "Vite", "shadcn/ui", "React Router", "React Query"]
    },
    aiml: {
      category: "AI/ML Systems",
      items: ["NumPy", "Pandas", "Matplotlib", "Scikit-learn", "NLP", "Deep Learning", "Large Language Models", "LangChain", "Hugging Face", "TensorFlow Lite", "LightGBM", "FAISS", "Sentence Transformers"]
    },
    tools: {
      category: "Cloud & DevOps Tools",
      items: ["AWS (Lambda, API Gateway, Rekognition, S3)", "Docker", "Git & GitHub", "Postman", "GitHub Actions (CI/CD)", "Netlify"]
    }
  },
  
  certifications: [
    {
      title: "OCI 2025 Certified AI Foundations Associate",
      issuer: "Oracle University",
      date: "Jan 2026"
    },
    {
      title: "OCI 2025 Certified Foundations Associate",
      issuer: "Oracle University",
      date: "Jan 2026"
    },
    {
      title: "Complete Data Science, Machine Learning, DL, NLP Bootcamp",
      issuer: "Udemy",
      date: "Oct 2025"
    }
  ],
  
  projects: [
    {
      id: "recruitiq",
      title: "RecruitIQ",
      subtitle: "AI-Powered Resume Screening System",
      github: "https://github.com/anshul4510/RecruitIQ",
      tags: ["Python", "Streamlit", "LangChain", "FAISS", "Scikit-learn", "LightGBM"],
      short: "An AI resume-screening pipeline that parses, embeds, and ranks candidates at scale for recruiters.",
      long: "RecruitIQ processes 100+ resumes per batch by combining LLM-based parsing with OCR engines (pdfplumber, Tesseract OCR) to build semantic representations of candidates. The engine computes similarity scores using Sentence Transformers and FAISS, then feeds 50+ engineered features (based on experience duration, education matches, and skill gaps) to a LightGBM ranking model. The frontend provides recruiter tools for candidate filtering, dynamic side-by-side comparison, explainable matching insights, and automated email outreach drafts."
    },
    {
      id: "archive",
      title: "ArcHive",
      subtitle: "Collaborative Architecture Platform",
      github: "https://github.com/anshul4510/ArcHive",
      tags: ["ReactJS", "Firebase", "Supabase", "Tailwind CSS"],
      short: "A full-stack community platform for architecture students to discover, organize, and publish case studies.",
      long: "Built in collaboration with design students, ArcHive features a specialized editor workspace ('ArcHive Studio') for publishing structured projects. Users can filter across 5+ distinct architectural typologies and manage assets in a shared index. The architecture combines Firebase Authentication for security/session management and Supabase as the data layer, complete with account lifecycle management and deletion safeguards."
    },
    {
      id: "ecomind",
      title: "EcoMind",
      subtitle: "AI-Powered Waste Classification App",
      github: "https://github.com/anshul4510/EcoMind_Waste_Classifier",
      tags: ["Flutter", "Firebase", "TensorFlow Lite", "MobileNetV2"],
      short: "An on-device AI mobile application that classifies waste categories in real time to promote green habits.",
      long: "Developed during the Yantra Central Hackathon, EcoMind features an optimized MobileNetV2 classifier running locally via TensorFlow Lite, delivering 92.4% validation accuracy across 13 distinct waste categories with a 145ms inference latency. Beyond the scanner, the app integrates five distinct features: a sustainability chatbot, a local waste-sorting advisor, a green marketplace, impact-tracking charts, and daily gamified sustainability streaks."
    },
    {
      id: "studentstay",
      title: "StudentStay Ahmedabad",
      subtitle: "Student Housing & Roommate Platform",
      github: "https://github.com/anshul4510/StudentStay",
      tags: ["ReactJS", "Supabase", "Tailwind CSS", "shadcn/ui", "Mapbox", "React Query"],
      short: "A premium student-accommodation and roommate-matching platform built for Ahmedabad's academic hubs.",
      long: "Targeted at students studying near institutions like IIM, Gujarat University, and Nirma University, StudentStay connects users with verified PG/rental properties. It features Mapbox interactive map integration, an intelligent roommate matching questionnaire, verification tags, and a review hub. The engineering uses React Query for high-performance client caching, Supabase database triggers, and a unified theme interface."
    },
    {
      id: "thinkroom",
      title: "Thinkroom",
      subtitle: "AI Tools for Focused Student Workflows",
      github: "https://github.com/anshul4510/Thinkroom",
      tags: ["Python", "Streamlit"],
      short: "A modular AI workspace bundling multiple study tools into one clean student dashboard.",
      long: "Thinkroom combines four distinct study tools in one place: a Smart Summarizer that parses YouTube videos, PDFs, and URLs; an SQL Chat assistant that generates and executes SQLite/MySQL queries based on natural language inputs; a Symbolic Mathematics Engine that solves equations step-by-step; and a PDF-based retrieval QA system (RAG) for conversational reading."
    },
    {
      id: "phishing-detection",
      title: "Phishing Detection Pipeline",
      subtitle: "Network Security ML Pipeline",
      github: "https://github.com/anshul4510/phishing-detection-ml",
      tags: ["Python", "Flask", "Docker", "GitHub Actions", "ML Pipeline"],
      short: "An end-to-end, production-style machine learning pipeline for detecting phishing and malicious network activity.",
      long: "This project follows MLOps best practices, featuring isolated steps for raw data ingestion, feature validation, transformation, model training, and evaluation. It exports the optimized model to a Flask web service for real-time predictions, packaged entirely in a Docker container, and controlled via GitHub Actions for automated CI/CD unit testing and builds."
    },
    {
      id: "brain-tumor-classifier",
      title: "AWS Brain Tumor Classifier",
      subtitle: "Serverless Medical Image Classifier",
      github: "https://github.com/anshul4510/aws-brain-tumor-classifier",
      live: "https://aws-brain-tumor-classifier.netlify.app/",
      tags: ["AWS Rekognition", "Lambda", "API Gateway", "S3", "JavaScript"],
      short: "A serverless medical application that classifies MRI scans into tumor categories using cloud AI endpoints.",
      long: "Powered by AWS Rekognition Custom Labels, this system classifies brain MRI scans into Glioma, Meningioma, Pituitary tumors, or healthy cases. Trained on 5,617 medical images and achieving an F1 score of 0.998, the drag-and-drop web client communicates via AWS API Gateway and AWS Lambda to fetch predictions, while serving medical references and recovery context for patients."
    },
    {
      id: "barca-store",
      title: "Barca Store App",
      subtitle: "Cross-Platform E-Commerce Storefront",
      github: "https://github.com/anshul4510/Barca-Store-App",
      tags: ["Flutter", "Dart", "Cross-Platform"],
      short: "A cross-platform e-commerce storefront app built with a single Flutter codebase.",
      long: "A mobile-first e-commerce mockup designed for FC Barcelona fans, targeting Android, iOS, and Web environments. It showcases Flutter's layout engine, customized routing, cart state management, and asset caching, providing an identical native feel on both desktop and mobile viewports."
    },
    {
      id: "admin-dashboard",
      title: "React Admin Dashboard",
      subtitle: "Clean Analytics Control Panel",
      github: "https://github.com/anshul4510/React-Admin-Dashboard",
      live: "https://dashboard-reactapp-anshul4510.netlify.app/",
      tags: ["ReactJS", "Vite", "JavaScript"],
      short: "A clean, data-dense internal dashboard interface built using React and Vite.",
      long: "This administrative dashboard is designed for high-performance charts, data-dense grids, and fluid layout panels. Serving as a template for business operation tools, it leverages Vite's fast Hot Module Replacement (HMR) to provide rapid page assembly, customized interactive tables, and data visualizations."
    }
  ],
  blogs: [
    {
      id: "blog-1",
      title: "Why Writing Code Is Only Half the Job",
      snippet: "Before working in a collaborative environment as a Summer Intern at Tri-Force Consulting, I believed software engineering was primarily about writing code. I quickly realized that understanding requirements, sprint planning, modular design, and robust team alignment are what truly keep development moving forward.",
      date: "Jul 2025",
      link: "https://www.linkedin.com/feed/update/urn:li:activity:7479708204281634816/",
      tags: ["Software Engineering", "Agile", "Internship", "Teamwork"]
    },
    {
      id: "blog-2",
      title: "Beyond Keywords: How AI is Transforming Resume Screening",
      snippet: "Every job application begins with an Applicant Tracking System (ATS). Traditionally keyword-driven, modern recruitment systems are shifting toward semantic search, sentence embeddings, and LLM-based parsing. I discuss the implementation of RecruitIQ and the need for fair, context-aware screening tools.",
      date: "Jul 2025",
      link: "https://www.linkedin.com/feed/update/urn:li:activity:7478258648285339648/",
      tags: ["AI/ML", "Generative AI", "Semantic Search", "ATS"]
    },
    {
      id: "blog-3",
      title: "From Research Papers to Practice: Surgical Wound Monitoring Systems",
      snippet: "Artificial Intelligence is transforming healthcare. Looking at AI-based computer vision solutions for surgical wound infections, I break down the role of transfer learning (ResNet, MobileNet), the critical importance of data annotation quality, and key evaluation metrics like Precision and Recall.",
      date: "Jul 2025",
      link: "https://www.linkedin.com/feed/update/urn:li:activity:7477411100519501824/",
      tags: ["Computer Vision", "Deep Learning", "Healthcare AI", "Research"]
    }
  ]
};

