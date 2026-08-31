/**
 * ==========================================================
 * SCRIPT.JS — Interactive Functionality, Terminal, Data, & Animations
 * ==========================================================
 */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================
       1. NAVIGATION & MOBILE MENU
       ========================================================== */
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');
    const navItems = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('open');
    });

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.classList.remove('open');
        });
    });

    // Sticky Navbar & Active Section Highlighting
    const header = document.getElementById('header');
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {
        let scrollY = window.pageYOffset;

        // Navbar shadow / background intensity on scroll
        if (scrollY > 50) {
            header.style.background = 'rgba(7, 9, 14, 0.95)';
            header.style.boxShadow = '0 10px 30px rgba(0,0,0,0.5)';
        } else {
            header.style.background = 'rgba(7, 9, 14, 0.85)';
            header.style.boxShadow = 'none';
        }

        // Active section indicator
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navItems.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });

    /* ==========================================================
       2. TYPING TERMINAL ANIMATION
       ========================================================== */
    const typedTextSpan = document.getElementById('typed-text');
    const texts = [
        "AI/ML Engineer",
        "Full-Stack Developer",
        "Automation & DevOps Enthusiast",
        "Generative AI & Python Builder"
    ];
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function typeTerminal() {
        const currentText = texts[textIndex];
        
        if (isDeleting) {
            typedTextSpan.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50;
        } else {
            typedTextSpan.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 120;
        }

        if (!isDeleting && charIndex === currentText.length) {
            isDeleting = true;
            typingSpeed = 2000;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            typingSpeed = 500;
        }

        setTimeout(typeTerminal, typingSpeed);
    }

    setTimeout(typeTerminal, 1000);

    /* ==========================================================
       3. SIGNAL LATTICE BACKGROUND CANVAS ANIMATION
       ========================================================== */
    const canvasContainer = document.getElementById('signal-lattice-container');
    if (canvasContainer) {
        const canvas = document.createElement('canvas');
        canvasContainer.appendChild(canvas);
        const ctx = canvas.getContext('2d');

        let width = canvas.width = canvasContainer.offsetWidth;
        let height = canvas.height = canvasContainer.offsetHeight;

        window.addEventListener('resize', () => {
            if (!canvasContainer) return;
            width = canvas.width = canvasContainer.offsetWidth;
            height = canvas.height = canvasContainer.offsetHeight;
        });

        const particles = [];
        const particleCount = Math.floor((width * height) / 15000);

        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.8,
                vy: (Math.random() - 0.5) * 0.8,
                radius: Math.random() * 2 + 1
            });
        }

        function animateParticles() {
            ctx.clearRect(0, 0, width, height);

            ctx.fillStyle = 'rgba(59, 130, 246, 0.4)';
            ctx.strokeStyle = 'rgba(59, 130, 246, 0.12)';
            ctx.lineWidth = 1;

            for (let i = 0; i < particles.length; i++) {
                let p = particles[i];
                p.x += p.vx;
                p.y += p.vy;

                if (p.x < 0 || p.x > width) p.vx *= -1;
                if (p.y < 0 || p.y > height) p.vy *= -1;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fill();

                for (let j = i + 1; j < particles.length; j++) {
                    let p2 = particles[j];
                    let dist = Math.hypot(p.x - p2.x, p.y - p2.y);

                    if (dist < 130) {
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.stroke();
                    }
                }
            }

            requestAnimationFrame(animateParticles);
        }

        animateParticles();
    }

    /* ==========================================================
       4. TECHNICAL SKILLS DATA & DYNAMIC RENDERING
       ========================================================== */
    const skillsData = [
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

    const skillsContainer = document.getElementById('skills-container');

    if (skillsContainer) {
        skillsContainer.innerHTML = skillsData.map(group => `
            <div class="skill-category-card glass-card">
                <div class="skill-category-header">
                    <i class="${group.icon}"></i>
                    <h3>${group.category}</h3>
                </div>

                <div class="skill-badges-wrapper">

                    ${group.working.length ? `
                        <div>
                            <div class="skill-group-label">Working With</div>
                            <div class="skill-tags-list">
                                ${group.working.map(s => `<span class="skill-tag">${s}</span>`).join('')}
                            </div>
                        </div>
                    ` : ''}

                    ${group.exploring.length ? `
                        <div>
                            <div class="skill-group-label">Exploring</div>
                            <div class="skill-tags-list">
                                ${group.exploring.map(s => `<span class="skill-tag">${s}</span>`).join('')}
                            </div>
                        </div>
                    ` : ''}

                    ${group.interested.length ? `
                        <div>
                            <div class="skill-group-label">Interested In</div>
                            <div class="skill-tags-list">
                                ${group.interested.map(s => `<span class="skill-tag">${s}</span>`).join('')}
                            </div>
                        </div>
                    ` : ''}

                </div>
            </div>
        `).join('');
    }

    /* ==========================================================
       5. PROJECTS DATA & DETAIL MODAL
       ========================================================== */
    const projectsDetailData = {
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

    const modalOverlay = document.getElementById('project-modal');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const modalBodyContent = document.getElementById('modal-body-content');
    const openModalBtns = document.querySelectorAll('.open-modal-btn');

    openModalBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const projectId = btn.getAttribute('data-id');
            const project = projectsDetailData[projectId];

            if (project) {
                modalBodyContent.innerHTML = `
                    <span class="project-category">${project.category}</span>
                    <h2 class="modal-inner-title">${project.name}</h2>
                    <p class="modal-text">${project.description}</p>

                    <h4 class="modal-section-title">The Problem</h4>
                    <p class="modal-text">${project.problem}</p>

                    <h4 class="modal-section-title">The Solution</h4>
                    <p class="modal-text">${project.solution}</p>

                    <h4 class="modal-section-title">Key Features</h4>

                    <ul style="color: var(--text-secondary); padding-left: 1.2rem; margin-bottom: 1rem; font-size: 0.95rem;">
                        ${project.keyFeatures.map(f => `<li style="margin-bottom: 0.3rem;">${f}</li>`).join('')}
                    </ul>

                    <h4 class="modal-section-title">Technology Stack</h4>

                    <div class="project-tech-stack" style="margin-bottom: 1.5rem;">
                        ${project.techStack.map(t => `<span class="tech-badge">${t}</span>`).join('')}
                    </div>

                    <h4 class="modal-section-title">What I Learned</h4>
                    <p class="modal-text">${project.whatILearned}</p>

                    <div class="project-footer" style="margin-top: 2rem;">
                        <div class="project-links-group">

                            <a href="${project.github}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
                                <i class="fab fa-github"></i>
                                GitHub Code
                            </a>

                            ${project.liveUrl ? `
                                <a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
                                    <i class="fas fa-external-link-alt"></i>
                                    Live Demo
                                </a>
                            ` : ''}

                        </div>
                    </div>
                `;

                modalOverlay.classList.remove('hidden');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    function closeModalFunc() {
        modalOverlay.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }

    if (modalCloseBtn) {
        modalCloseBtn.addEventListener('click', closeModalFunc);
    }

    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            closeModalFunc();
        }
    });

    /* ==========================================================
       6. CERTIFICATES DATA & MODAL PREVIEW
       ========================================================== */

    const certificatesData = [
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

    const certificatesGrid = document.getElementById('certificates-grid');
    const certModal = document.getElementById('certificate-modal');
    const certModalClose = document.getElementById('cert-modal-close-btn');
    const certModalBody = document.getElementById('cert-modal-body');

    if (certificatesGrid) {

        certificatesGrid.innerHTML = certificatesData.map((cert, index) => `
            <div class="certificate-card glass-card">

                <div class="certificate-preview">
                    <iframe
                        src="${cert.file}"
                        width="100%"
                        height="250"
                        style="border: none; border-radius: 10px;">
                    </iframe>
                </div>

                <div>
                    <div class="certificate-icon">
                        <i class="fas fa-certificate"></i>
                    </div>

                    <h3>${cert.title}</h3>

                    <p class="certificate-issuer">
                        ${cert.issuer}
                    </p>

                    <p class="certificate-date">
                        ${cert.date}
                    </p>

                    <p style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 1.5rem;">
                        ${cert.description}
                    </p>
                </div>

                <button
                    class="btn btn-secondary view-cert-btn"
                    data-index="${index}">

                    <i class="fas fa-eye"></i>
                    View Certificate

                </button>

            </div>
        `).join('');

        document.querySelectorAll('.view-cert-btn').forEach(btn => {

            btn.addEventListener('click', () => {

                const idx = btn.getAttribute('data-index');
                const cert = certificatesData[idx];

                if (!certModal || !certModalBody) return;

                certModalBody.innerHTML = `
                    <h2 class="modal-inner-title">
                        ${cert.title}
                    </h2>

                    <p class="modal-text">
                        Issued by:
                        <strong>${cert.issuer}</strong>
                        • ${cert.date}
                    </p>

                    <div class="cert-preview-frame">

                        <iframe
                            src="${cert.file}"
                            width="100%"
                            height="600"
                            style="border: none; border-radius: 10px;">
                        </iframe>

                    </div>

                    <div style="margin-top: 1.5rem;">

                        <a
                            href="${cert.file}"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="btn btn-primary">

                            <i class="fas fa-external-link-alt"></i>
                            Open Certificate

                        </a>

                    </div>
                `;

                certModal.classList.remove('hidden');
                document.body.style.overflow = 'hidden';
            });

        });
    }

    function closeCertModal() {

        if (certModal) {
            certModal.classList.add('hidden');
            document.body.style.overflow = 'auto';
        }

    }

    if (certModalClose) {
        certModalClose.addEventListener('click', closeCertModal);
    }

    if (certModal) {

        certModal.addEventListener('click', (e) => {

            if (e.target === certModal) {
                closeCertModal();
            }

        });

    }

    /* ==========================================================
       7. CONTACT FORM VALIDATION & EMAILJS PREPARATION
       ========================================================== */
    const contactForm = document.getElementById('contact-form');

    if (contactForm) {

        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const subjectInput = document.getElementById('subject');
        const messageInput = document.getElementById('message');
        const submitBtn = document.getElementById('submit-btn');
        const formFeedback = document.getElementById('form-feedback');

        contactForm.addEventListener('submit', (e) => {

            e.preventDefault();
            let isValid = true;

            // Reset errors
            document.querySelectorAll('.form-group').forEach(group => {
                group.classList.remove('error');
            });

            formFeedback.className = 'form-feedback hidden';

            // Validate Name
            if (!nameInput.value.trim()) {
                nameInput.parentElement.classList.add('error');
                isValid = false;
            }

            // Validate Email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (
                !emailInput.value.trim() ||
                !emailRegex.test(emailInput.value.trim())
            ) {
                emailInput.parentElement.classList.add('error');
                isValid = false;
            }

            // Validate Subject
            if (!subjectInput.value.trim()) {
                subjectInput.parentElement.classList.add('error');
                isValid = false;
            }

            // Validate Message
            if (!messageInput.value.trim()) {
                messageInput.parentElement.classList.add('error');
                isValid = false;
            }

            if (isValid) {

                // Loading state
                submitBtn.disabled = true;

                submitBtn.innerHTML = `
                    <i class="fas fa-spinner fa-spin"></i>
                    Sending...
                `;

                /* NOTE FOR EMAILJS INTEGRATION:
                   To connect real email delivery, configure your credentials:
                   const EMAILJS_SERVICE_ID = "YOUR_SERVICE_ID";
                   const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";
                   const EMAILJS_PUBLIC_KEY = "YOUR_PUBLIC_KEY";

                   Example implementation:
                   emailjs.sendForm(
                       EMAILJS_SERVICE_ID,
                       EMAILJS_TEMPLATE_ID,
                       contactForm,
                       EMAILJS_PUBLIC_KEY
                   )
                */

                // Simulated dispatch for demonstration
                setTimeout(() => {

                    submitBtn.disabled = false;

                    submitBtn.innerHTML = `
                        <span>Send Message</span>
                        <i class="fas fa-paper-plane"></i>
                    `;

                    formFeedback.textContent =
                        "Form validated successfully! Note: Configure real EmailJS credentials (EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, EMAILJS_PUBLIC_KEY) in script.js to enable live email delivery.";

                    formFeedback.className = 'form-feedback success';

                    contactForm.reset();

                }, 1200);
            }
        });
    }

    /* ==========================================================
       8. BACK TO TOP BUTTON
       ========================================================== */
    const backToTopBtn = document.getElementById('back-to-top');

    if (backToTopBtn) {

        backToTopBtn.addEventListener('click', () => {

            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });

        });

    }

});