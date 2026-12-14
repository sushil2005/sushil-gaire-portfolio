/**
 * Content data — carried over verbatim from the original portfolio.
 */

export const skillsData = [
    {
        category: "Programming",
        icon: "fas fa-code",
        working: ["Python", "JavaScript", "TypeScript", "HTML5", "CSS3"],
        exploring: ["Java", "SQL"],
        interested: ["Rust", "Go"]
    },
    {
        category: "Frontend",
        icon: "fas fa-laptop-code",
        working: ["React", "JavaScript", "TypeScript", "HTML5", "CSS3", "Tailwind CSS", "Vite", "Responsive Web Design"],
        exploring: ["Next.js", "UI/UX Animations"],
        interested: ["WebAssembly"]
    },
    {
        category: "Backend",
        icon: "fas fa-server",
        working: ["Python", "FastAPI", "Node.js", "Express.js", "REST APIs"],
        exploring: ["GraphQL", "Microservices"],
        interested: ["Distributed Systems"]
    },
    {
        category: "Databases",
        icon: "fas fa-database",
        working: ["MySQL", "PostgreSQL", "MongoDB", "SQL"],
        exploring: ["Redis", "Vector Databases"],
        interested: ["Graph Databases"]
    },
    {
        category: "AI / ML",
        icon: "fas fa-brain",
        working: ["Machine Learning", "Generative AI", "AI Application Development", "Prompt Engineering", "AI Automation", "OCR-based Applications", "AI-assisted Development"],
        exploring: ["LLM Fine-Tuning", "RAG Pipelines"],
        interested: ["Autonomous Agents"]
    },
    {
        category: "DevOps / Cloud",
        icon: "fas fa-cloud",
        working: ["Git", "GitHub", "Docker", "CI/CD Concepts", "Cloud Deployment Concepts", "Vercel", "Automation"],
        exploring: ["Kubernetes", "AWS Fundamentals"],
        interested: ["Infrastructure as Code"]
    },
    {
        category: "Tools",
        icon: "fas fa-tools",
        working: ["VS Code", "Git", "GitHub", "Vercel", "AI-assisted Development Tools"],
        exploring: ["Linux CLI", "Postman"],
        interested: ["Advanced Vim"]
    },
    {
        category: "Other",
        icon: "fas fa-users-cog",
        working: ["Digital Marketing", "Content Creation", "Technical Communication", "Public Speaking"],
        exploring: ["Technical Writing", "Community Building"],
        interested: ["Product Management"]
    }
];

export const projectsDetailData = {
    "1": {
        name: "Birthday Quote Generator",
        category: "Full-Stack / AI Tool",
        description: "A modern full-stack web application for generating personalized birthday wishes using Vanilla JavaScript, Tailwind CSS, and FastAPI.",
        problem: "People often struggle to craft personalized, thoughtful birthday messages quickly for friends, family, or colleagues.",
        solution: "Created a responsive frontend interface paired with a Python FastAPI backend that dynamically composes and generates customized quotes based on user input parameters.",
        keyFeatures: [
            "FastAPI Python backend architecture",
            "Tailwind CSS responsive modern UI",
            "Dynamic quote generation algorithms",
            "Clean modular structure ready for expansion"
        ],
        techStack: ["HTML", "CSS", "JavaScript", "Tailwind CSS", "Python", "FastAPI"],
        whatILearned: "Deepened practical proficiency in connecting asynchronous Python backend services with modern frontend layouts and designing clean REST endpoints.",
        github: "https://github.com/sushil2005",
        liveUrl: null,
        status: "Not Deployed Yet"
    },

    "2": {
        name: "College Lost and Found Management System",
        category: "Full-Stack Web App",
        description: "A web-based College Lost and Found Management System that helps students and staff report, search, manage, and claim lost and found items efficiently.",
        problem: "University campuses frequently encounter lost items with no centralized, searchable system for students and staff to report or recover them.",
        solution: "Built a robust full-stack platform featuring user authentication, item categorization, search filters, and claim status tracking backed by MySQL and FastAPI.",
        keyFeatures: [
            "Secure user authentication system",
            "Real-time item search and filtering",
            "Detailed reporting interface for lost & found items",
            "MySQL database relational architecture"
        ],
        techStack: ["React", "Python", "FastAPI", "MySQL", "REST API", "Authentication"],
        whatILearned: "Gained hands-on experience in full-stack state management with React, relational database design with MySQL, and secure endpoint authentication.",
        github: "https://github.com/sushil2005",
        liveUrl: "https://lostand-found-beta.vercel.app/login",
        status: "Live Beta"
    },

    "3": {
        name: "Blood Donation Nepal",
        category: "AI / Healthcare Web App",
        description: "A full-stack blood donation platform for Nepal with donor registration, blood-group search, authentication, and blood-test OCR analysis.",
        problem: "Finding immediate blood donors during emergencies in Nepal is often delayed by fragmented registries and lack of digital verification.",
        solution: "Developed a platform connecting donors and recipients with blood-group search capabilities, secure login, and an OCR utility to scan and analyze blood report details.",
        keyFeatures: [
            "Blood-group specific donor directory search",
            "OCR integration for blood-test report analysis",
            "Secure user authentication & data privacy",
            "Mobile-responsive community-focused layout"
        ],
        techStack: ["HTML", "CSS", "JavaScript", "Python", "MySQL", "OCR", "Authentication"],
        whatILearned: "Learned how to integrate OCR processing pipelines into web applications and design databases optimized for rapid location and blood-group queries.",
        github: "https://github.com/sushil2005",
        liveUrl: null,
        status: "Not Deployed Yet"
    },

    "4": {
        name: "SkyPulse Weather App",
        category: "Frontend / API App",
        description: "A modern, responsive weather application providing real-time weather data, forecasts, location-based weather, favorites, and dynamic weather-themed UI.",
        problem: "Users need fast, accurate, and visually pleasing weather updates with intuitive location search and forecast summaries.",
        solution: "Engineered a React and TypeScript weather client interacting with external Weather APIs, featuring dynamic UI themes adapting to real-time weather conditions.",
        keyFeatures: [
            "Real-time weather data & multi-day forecasts",
            "Location-based automatic weather lookup",
            "Saved favorite locations management",
            "Dynamic weather-themed UI interface"
        ],
        techStack: ["React", "TypeScript", "Python", "Weather API", "Responsive UI"],
        whatILearned: "Mastered TypeScript typing in React applications, asynchronous API error handling, and responsive CSS styling for dynamic applications.",
        github: "https://github.com/sushil2005",
        liveUrl: "https://skypulse-weather-app-delta.vercel.app/",
        status: "Live Production"
    }
};

export const certificatesData = [
    {
        title: "Certificate 1",
        issuer: "NCIT College",
        date: "2026",
        file: "./assets/certificate-1.pdf",
        description: "certification of participation in the AI Image generation competition"
    },

    {
        title: "Certificate 2",
        issuer: "A1 creation",
        date: "2026",
        file: "./assets/certificate-2.pdf",
        description: "Artificial Intelligence training completion "
    }
];

export const roles = [
    "AI/ML Engineer",
    "Full-Stack Developer",
    "Automation & DevOps Enthusiast",
    "Generative AI & Python Builder"
];
