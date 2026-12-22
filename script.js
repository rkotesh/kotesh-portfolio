document.addEventListener('DOMContentLoaded', () => {
    // Kinetic Light Preloader ("Ram") - Fast non-blocking dismiss
    const preloader = document.getElementById('portfolioPreloader');
    if (preloader) {
        document.body.classList.add('preloader-active');
        const dismissPreloader = () => {
            if (preloader.classList.contains('preloader-hidden')) return;
            preloader.classList.add('preloader-hidden');
            document.body.classList.remove('preloader-active');
            setTimeout(() => {
                if (preloader.parentNode) preloader.parentNode.removeChild(preloader);
            }, 240);
        };
        
        requestAnimationFrame(() => {
            setTimeout(dismissPreloader, 120);
        });
        // Fallback safety timer
        setTimeout(dismissPreloader, 450);
    }

    // Dynamic year in footer
    const yearEl = document.getElementById('year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    // Navbar scrolled class toggle
    const nav = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (nav) {
            nav.classList.toggle('scrolled', window.scrollY > 50);
        }
    });

    // Mobile nav toggle
    const toggle = document.getElementById('navToggle');
    const links = document.getElementById('navLinks');
    if (toggle && links) {
        toggle.setAttribute('aria-expanded', 'false');
        toggle.addEventListener('click', () => {
            const isOpen = links.classList.toggle('open');
            toggle.classList.toggle('open', isOpen);
            toggle.setAttribute('aria-expanded', String(isOpen));
        });

        // Close mobile nav when clicking a link
        links.querySelectorAll('a').forEach(a => {
            a.addEventListener('click', () => {
                links.classList.remove('open');
                toggle.classList.remove('open');
                toggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // IntersectionObserver for Scroll Reveal, Editorial Mask Reveal & Staggered items
    const reveals = document.querySelectorAll('.reveal');
    const staggerContainers = document.querySelectorAll('.stagger-reveal');
    const rvMasks = document.querySelectorAll('.rv-mask');

    if ('IntersectionObserver' in window) {
        // Standard single elements reveal
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(e => {
                if (e.isIntersecting) {
                    e.target.classList.add('visible');
                    observer.unobserve(e.target);
                }
            });
        }, { threshold: 0.01, rootMargin: '0px 0px 120px 0px' });
        reveals.forEach(el => observer.observe(el));

        // Editorial heading wipe reveal (.rv-mask -> .is-in)
        const maskObserver = new IntersectionObserver((entries) => {
            entries.forEach(e => {
                if (e.isIntersecting) {
                    e.target.classList.add('is-in');
                    maskObserver.unobserve(e.target);
                }
            });
        }, { threshold: 0.02, rootMargin: '0px 0px 100px 0px' });
        rvMasks.forEach(el => maskObserver.observe(el));

        // Staggered lists reveal (skills, projects, timeline, socials)
        const staggerObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const children = entry.target.querySelectorAll('.reveal-item');
                    children.forEach((child, index) => {
                        setTimeout(() => {
                            child.classList.add('visible');
                        }, index * 14);
                    });
                    staggerObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.01, rootMargin: '0px 0px 120px 0px' });
        staggerContainers.forEach(container => staggerObserver.observe(container));

    } else {
        // Fallback for older browsers
        reveals.forEach(el => el.classList.add('visible'));
        rvMasks.forEach(el => el.classList.add('is-in'));
        document.querySelectorAll('.reveal-item').forEach(el => el.classList.add('visible'));
    }

    // Subtle body-copy scroll reveal (section titles remain static)
    const motionText = document.querySelectorAll(
        '.section-label, .section-headline, .about-text p, .highlight-card p, .experience-body p, .experience-body li, .education-body p, .education-body li, .certificate-info p, .project-info p, .contact-info p, .contact-email, .social-link, .otw-label, .otw-role'
    );
    motionText.forEach((el, index) => {
        el.classList.add('text-dust-reveal');
        el.style.setProperty('--copy-delay', `${Math.min(index % 4, 3) * 8}ms`);
    });

    if ('IntersectionObserver' in window) {
        const copyObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    copyObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.01, rootMargin: '0px 0px 120px 0px' });

        motionText.forEach(el => copyObserver.observe(el));
    } else {
        motionText.forEach(el => el.classList.add('visible'));
    }

    // Interactive 3D Perspective Card Tilt Effect & Card Spotlight hover tracker
    // Interactive 3D Perspective Card Tilt Effect & Card Spotlight hover tracker for ALL CARDS
    const tiltElements = document.querySelectorAll('.project-card, .highlight-card, .education-card, .experience-card, .certificate-card, .skills-category, .social-link, .contact-form-card, .hero-image-wrapper');
    tiltElements.forEach(el => {
        el.addEventListener('mousemove', e => {
            const rect = el.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width;
            const y = (e.clientY - rect.top) / rect.height;
            const tiltX = (y - 0.5) * 8; // Max tilt X degrees
            const tiltY = (x - 0.5) * -8; // Max tilt Y degrees
            el.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-6px)`;
            el.style.transition = 'transform 0.18s cubic-bezier(0.25, 1, 0.5, 1)';

            // Track local cursor coords inside card for spotlight glow effect
            const glowX = e.clientX - rect.left;
            const glowY = e.clientY - rect.top;
            el.style.setProperty('--card-x', `${glowX}px`);
            el.style.setProperty('--card-y', `${glowY}px`);
        });
        el.addEventListener('mouseleave', () => {
            el.style.transform = '';
            el.style.transition = 'transform 0.6s cubic-bezier(0.25, 1, 0.5, 1), border-color 0.3s, box-shadow 0.3s';
        });
    });

    // Interactive Magnetic Hover Pull Effect on Buttons, Nav Links, Orbit Pills & Skill Badges
    const magneticElements = document.querySelectorAll('.btn-primary, .btn-secondary, .form-submit, .otw-cta, .rolla-fab, .rolla-send-btn, .floating-orbit-pill, .skill-tag');
    magneticElements.forEach(el => {
        el.addEventListener('mousemove', e => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            el.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
            el.style.transition = 'none';
        });
        el.addEventListener('mouseleave', () => {
            el.style.transform = 'translate(0px, 0px)';
            el.style.transition = 'transform 0.4s ease';
        });
    });



    // Page Scroll Progress Indicator
    const progressEl = document.getElementById('scrollProgress');
    if (progressEl) {
        window.addEventListener('scroll', () => {
            const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
            progressEl.style.width = scrolled + '%';
        });
    }

    // Hero content stays visible without fade-out gap while scrolling



    // Project detail data
    const projectDb = {
        rolla_ai: {
            title: "Rolla AI — SaaS & Web Platform",
            tags: ["MERN Stack", "Django", "Next.js", "Tailwind CSS", "SEO & Analytics"],
            description: "A premium, professional digital web agency and custom software development platform. Built with sub-second page performance, modern glassmorphic designs, responsive UI/UX architectures, and highly optimized SEO structures.",
            highlights: [
                "Features an agency-grade web development framework optimized for loading speeds and Core Web Vitals.",
                "Custom interactive micro-animations and responsive components built entirely from scratch.",
                "Complete headless CMS (Sanity) and secure payment gateway (Stripe) integration readiness.",
                "Built to attract and engage clients with modern typography, smooth color palettes, and SEO configurations."
            ],
            liveLink: "https://rolla-ai.vercel.app/",
            githubLink: "https://github.com/rkotesh/rolla-ai"
        },
        hospital_chatbot: {
            title: "Hospital Chatbot",
            tags: ["Python", "AI", "Streamlit", "NLP"],
            description: "An AI-driven conversational agent utilizing natural language processing to assist patients with booking appointments, checking doctor availability, and answering basic medical FAQs.",
            highlights: [
                "Built with Streamlit frontend and Python backend NLP processing.",
                "Integrates a mock database for real-time doctor availability checking.",
                "Designed conversational flows that reduced simulated booking time by 60%."
            ],
            liveLink: "https://hospitalchatbot04.streamlit.app",
            githubLink: "https://github.com/rkotesh/hospital_chatbot"
        },
        qr_generator: {
            title: "QR Code Generator",
            tags: ["Python", "Utility", "Streamlit"],
            description: "A lightweight web utility that allows users to generate, customize (colors, borders), and download high-resolution QR codes for URLs, plain text data, and contact info (vCards).",
            highlights: [
                "Features live preview color customize rendering for borders and body elements.",
                "Instant local downloads in PNG format directly in the browser.",
                "Automated validation checks ensuring valid inputs before code generation."
            ],
            liveLink: "https://qr-generator04.streamlit.app",
            githubLink: "https://github.com/rkotesh/QR-Generator"
        },
        elms: {
            title: "ELMS (Leave Management)",
            tags: ["Python", "Flask", "REST APIs", "HTML", "CSS", "JavaScript"],
            description: "A production-grade full-stack Employee Leave Management System built during the Flipkart internship to digitize leave applications, secure approvals, and support real employee workflows.",
            highlights: [
                "Designed secure user authentication for employee and manager workflows.",
                "Integrated RESTful API patterns with responsive front-end screens.",
                "Built to replace manual leave tracking with scalable digital request flows."
            ],
            liveLink: "https://elms-3.onrender.com",
            githubLink: "https://github.com/rkotesh/elms"
        },
        personal_portfolio: {
            title: "Personal Developer Portfolio",
            tags: ["HTML", "CSS", "JavaScript", "Vercel"],
            description: "A full-stack personal portfolio deployed on Vercel to showcase projects in Python, Django, Flask, automation, certifications, education, contact details, and an interactive portfolio assistant.",
            highlights: [
                "Built with responsive HTML, CSS, and JavaScript for smooth navigation across devices.",
                "Highlights live projects, certificates, education, and social links in one recruiter-friendly experience.",
                "Includes an interactive assistant that answers questions about skills, projects, resume, and contact details."
            ],
            liveLink: "https://kotesh-portfolio-nine.vercel.app/",
            githubLink: "https://github.com/rkotesh/kotesh-portfolio"
        },
        ciet_erp: {
            title: "College ERP Portal",
            tags: ["HTML", "CSS", "JavaScript", "ERP"],
            description: "Academic dashboard portal built to manage student attendance, grades database, assignments, and announcements.",
            highlights: [
                "Clean UI matching university brand colors and structural layout grid.",
                "Includes student records management interface for administrators.",
                "Fully responsive design optimized for tablet and mobile devices."
            ],
            liveLink: "",
            githubLink: "https://github.com/rkotesh/ciet_erp"
        },
        inventory_system: {
            title: "Inventory & Billing System",
            tags: ["Python", "SQLite", "CLI Tool"],
            description: "A backend CLI application that tracks store inventories, alerts users when stocks are low, handles custom orders, and generates printable PDF invoices.",
            highlights: [
                "SQLite database integration with robust transactional logging.",
                "Generates automated low-stock warnings based on customizable threshold values.",
                "Includes terminal-based invoice billing generator."
            ],
            liveLink: "",
            githubLink: "https://github.com/rkotesh/inventory_management_and_billing_system"
        },
        automation_system: {
            title: "Automation System",
            tags: ["Python", "Automation", "Scripts"],
            description: "Automated scripts designed to clean directories, organize messy downloads, and run scheduled database backups automatically.",
            highlights: [
                "Organizes local desktop files into categorical directories in seconds.",
                "Estimated time savings of 4 hours of manual desktop cleaning weekly.",
                "Low system resource footprint utilizing optimized Python file system methods."
            ],
            liveLink: "",
            githubLink: "https://github.com/rkotesh/Automation_System"
        },
        asset_management_spa: {
            title: "Asset Management Spa",
            tags: ["JavaScript", "Utility"],
            description: "An open-source repository for Asset Management Spa built to solve development challenges.",
            highlights: [
                "Implemented robust application structures.",
                "Fully configured for easy deployment and local testing.",
                "Built using JavaScript."
            ],
            liveLink: "",
            githubLink: "https://github.com/rkotesh/asset-management-spa"
        },
        
        feedback_monitoring_system: {
            title: "Feedback Monitoring System",
            tags: ["Python", "Utility"],
            description: "An open-source repository for Feedback Monitoring System built to solve development challenges.",
            highlights: [
                "Implemented robust application structures.",
                "Fully configured for easy deployment and local testing.",
                "Built using Python."
            ],
            liveLink: "",
            githubLink: "https://github.com/rkotesh/feedback_monitoring_system"
        },
        
        weather_forecast: {
            title: "Weather Forecast",
            tags: ["Python", "Utility"],
            description: "An open-source repository for Weather Forecast built to solve development challenges.",
            highlights: [
                "Implemented robust application structures.",
                "Fully configured for easy deployment and local testing.",
                "Built using Python."
            ],
            liveLink: "",
            githubLink: "https://github.com/rkotesh/weather_forecast"
        },
        
        college_website: {
            title: "College Website",
            tags: ["TypeScript", "Vercel"],
            description: "A deployed college website repository built with TypeScript and maintained as one of the most active recent GitHub projects.",
            highlights: [
                "Deployed on Vercel with a public live site.",
                "Maintained through frequent recent GitHub pushes.",
                "Organized as part of a growing public repository portfolio."
            ],
            liveLink: "https://college-website-omega-flax.vercel.app",
            githubLink: "https://github.com/rkotesh/college_website"
        },
        
        nandini: {
            title: "Nandini",
            tags: ["Python", "Utility"],
            description: "An open-source repository for Nandini built to solve development challenges.",
            highlights: [
                "Implemented robust application structures.",
                "Fully configured for easy deployment and local testing.",
                "Built using Python."
            ],
            liveLink: "",
            githubLink: "https://github.com/rkotesh/nandini"
        },
        
        java: {
            title: "Core Java & Data Structures",
            tags: ["Java", "Algorithms", "OOP", "Data Structures"],
            description: "Core Java engineering repository implementing object-oriented programming concepts, collections framework, exception handling, and algorithmic problem-solving routines.",
            highlights: [
                "Comprehensive implementations of OOP principles (Inheritance, Polymorphism, Abstraction, Encapsulation).",
                "Optimized data structure routines and algorithmic problem-solving methods.",
                "Organized package structures suitable for production reference and academic excellence."
            ],
            liveLink: "",
            githubLink: "https://github.com/rkotesh/java"
        },

        polynomial_assignment: {
            title: "Polynomial Assignment Algorithm",
            tags: ["Java", "Algorithms", "Mathematics", "Interpolation"],
            description: "Mathematical polynomial evaluation and Lagrange interpolation algorithm implemented in Java to decode hidden constant secrets from encoded coordinate pairs.",
            highlights: [
                "Decodes variable-base numerical coordinates into big integer representations.",
                "Implements Lagrange basis polynomial interpolation for algebraic secret solving.",
                "Handles arbitrary precision arithmetic and corner test cases."
            ],
            liveLink: "",
            githubLink: "https://github.com/rkotesh/PolynomialAssignment"
        },
        
        claude_code_ui_agents: {
            title: "Claude Code Ui Agents",
            tags: ["Python", "Utility"],
            description: "🎨 A curated collection of Claude AI agent prompts specifically designed for UI/UX design, web development, and frontend tasks. Transform your design workflow with specialized prompts for creating interfaces, components, and user experiences.",
            highlights: [
                "Implemented robust application structures.",
                "Fully configured for easy deployment and local testing.",
                "Built using Python."
            ],
            liveLink: "",
            githubLink: "https://github.com/rkotesh/claude-code-ui-agents"
        },
        
        employee_management_system: {
            title: "Employee Management System",
            tags: ["Java", "Utility"],
            description: "An open-source repository for Employee Management System built to solve development challenges.",
            highlights: [
                "Implemented robust application structures.",
                "Fully configured for easy deployment and local testing.",
                "Built using Java."
            ],
            liveLink: "",
            githubLink: "https://github.com/rkotesh/Employee_Management_System"
        },
        
        javascript: {
            title: "Javascript",
            tags: ["JavaScript", "Utility"],
            description: "An open-source repository for Javascript built to solve development challenges.",
            highlights: [
                "Implemented robust application structures.",
                "Fully configured for easy deployment and local testing.",
                "Built using JavaScript."
            ],
            liveLink: "",
            githubLink: "https://github.com/rkotesh/javascript"
        },
        
        sql_database: {
            title: "Sql Database",
            tags: ["Python", "Utility"],
            description: "An open-source repository for Sql Database built to solve development challenges.",
            highlights: [
                "Implemented robust application structures.",
                "Fully configured for easy deployment and local testing.",
                "Built using Python."
            ],
            liveLink: "",
            githubLink: "https://github.com/rkotesh/sql_database"
        },
        
        aakaro: {
            title: "Aakaro",
            tags: ["JavaScript", "Utility"],
            description: "An open-source repository for Aakaro built to solve development challenges.",
            highlights: [
                "Implemented robust application structures.",
                "Fully configured for easy deployment and local testing.",
                "Built using JavaScript."
            ],
            liveLink: "",
            githubLink: "https://github.com/rkotesh/aakaro"
        },
        
        terravidhal: {
            title: "Terravidhal",
            tags: ["Python", "Utility"],
            description: "An open-source repository for Terravidhal built to solve development challenges.",
            highlights: [
                "Implemented robust application structures.",
                "Fully configured for easy deployment and local testing.",
                "Built using Python."
            ],
            liveLink: "",
            githubLink: "https://github.com/rkotesh/terravidhal"
        },
        
        blueprintai: {
            title: "Blueprintai",
            tags: ["TypeScript", "Utility"],
            description: "An open-source repository for Blueprintai built to solve development challenges.",
            highlights: [
                "Implemented robust application structures.",
                "Fully configured for easy deployment and local testing.",
                "Built using TypeScript."
            ],
            liveLink: "",
            githubLink: "https://github.com/rkotesh/blueprintai"
        },
        
        habit_tracker: {
            title: "Habit Tracker",
            tags: ["TypeScript", "Utility"],
            description: "An open-source repository for Habit Tracker built to solve development challenges.",
            highlights: [
                "Implemented robust application structures.",
                "Fully configured for easy deployment and local testing.",
                "Built using TypeScript."
            ],
            liveLink: "",
            githubLink: "https://github.com/rkotesh/habit_tracker"
        },
        
        contacthub: {
            title: "Contacthub",
            tags: ["JavaScript", "Utility"],
            description: "An open-source repository for Contacthub built to solve development challenges.",
            highlights: [
                "Implemented robust application structures.",
                "Fully configured for easy deployment and local testing.",
                "Built using JavaScript."
            ],
            liveLink: "",
            githubLink: "https://github.com/rkotesh/ContactHub"
        },
        
        notebookapp: {
            title: "Notebookapp",
            tags: ["JavaScript", "Utility"],
            description: "An open-source repository for Notebookapp built to solve development challenges.",
            highlights: [
                "Implemented robust application structures.",
                "Fully configured for easy deployment and local testing.",
                "Built using JavaScript."
            ],
            liveLink: "",
            githubLink: "https://github.com/rkotesh/NotebookApp"
        },
        
        /* AUTO_PROJECT_DB_MARKER */
    };

    // Modal DOM Elements
    const modal = document.getElementById('projectModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalTags = document.getElementById('modalTags');
    const modalDesc = document.getElementById('modalDesc');
    const modalHighlights = document.getElementById('modalHighlights');
    const modalLiveLink = document.getElementById('modalLiveLink');
    const modalGithubLink = document.getElementById('modalGithubLink');
    const modalCloseBtn = document.getElementById('modalCloseBtn');

    // Open Modal
    document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('click', (e) => {
            // Prevent opening modal if link inside card is clicked
            if (e.target.closest('a')) return;

            const projectId = card.getAttribute('data-project');
            const data = projectDb[projectId];
            if (!data) return;

            // Populate Modal Content
            modalTitle.textContent = data.title;
            
            // Populate Tags
            modalTags.innerHTML = '';
            data.tags.forEach(tag => {
                const span = document.createElement('span');
                span.textContent = tag;
                modalTags.appendChild(span);
            });

            modalDesc.textContent = data.description;

            // Populate Highlights
            modalHighlights.innerHTML = '';
            data.highlights.forEach(highlight => {
                const li = document.createElement('li');
                li.textContent = highlight;
                modalHighlights.appendChild(li);
            });

            // Populate Links
            if (data.liveLink) {
                modalLiveLink.href = data.liveLink;
                modalLiveLink.style.display = 'inline-flex';
            } else {
                modalLiveLink.style.display = 'none';
            }

            if (data.githubLink) {
                modalGithubLink.href = data.githubLink;
                modalGithubLink.style.display = 'inline-flex';
            } else {
                modalGithubLink.style.display = 'none';
            }

            // Show Modal
            modal.classList.add('active');
            modal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden'; // Disable page scroll
        });
    });

    // Close Modal Function
    const closeModal = () => {
        if (modal) {
            modal.classList.remove('active');
            modal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = ''; // Enable page scroll
        }
    };

    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

    // Initialize AI Assistant
    window.koteshAI = new KoteshAI();
});

class KoteshAI {
    constructor() {
        this.fab = document.getElementById('rollaFab');
        this.chatWindow = document.getElementById('rollaChatWindow');
        this.closeBtn = document.getElementById('rollaCloseBtn');
        this.messagesContainer = document.getElementById('rollaMessages');
        this.input = document.getElementById('rollaInput');
        this.inputArea = document.getElementById('rollaInputArea');
        this.suggestionsContainer = document.getElementById('rollaSuggestions');
        this.notification = document.getElementById('rollaNotification');
        
        this.isOpen = false;
        this.hasOpenedBefore = false;
        
        this.portfolioData = {
            name: 'Sankula Koteswara Rao',
            nickname: 'Kotesh',
            email: 'srkotesh23@gmail.com',
            phone: '+91 9182015717',
            location: 'Bapatla, Andhra Pradesh, India',
            linkedin: 'https://www.linkedin.com/in/sankula-koteswararao/',
            github: 'https://github.com/rkotesh',
            portfolio: 'https://kotesh-portfolio-nine.vercel.app/',
            linkedinStats: {
                followers: '735',
                connections: '500+',
                handle: 'sankula-koteswararao',
                service: 'Web Development',
                focus: 'Full-stack & backend development with Java, Python, Flask, Spring Boot, React.js, RESTful APIs, and MySQL'
            },
            githubStats: {
                username: 'rkotesh',
                publicRepos: '21',
                followers: '3',
                following: '11',
                recentPushEvents: '10',
                recentPullRequestEvents: '0',
                activeRepos: ['kotesh-portfolio', 'NotebookApp', 'ContactHub', 'habit_tracker'],
                focus: 'Java, Spring Boot, Python/Flask, React/TypeScript web apps, and live Vercel deployments'
            },
            services: ['Web Development'],
            articles: [
                'Transformative Learning Experience at the be10x AI Tools Workshop!',
                'My Experience Attending the AI Masterclass by Avinash Mada',
                'The Interview Integrity Crisis: Why Modern Hiring Demands Smarter Protection'
            ],
            education: [
                {
                    degree: 'B.Tech in AI & ML',
                    institution: 'Chalapathi Institute Of Engineering & Technology, Lam',
                    period: '2023 – 2027',
                    details: 'Focusing on advanced AI concepts, data structures, machine learning algorithms, and practical applications. Currently holding a B.Tech CGPA of 8.03.'
                },
                {
                    degree: 'Intermediate (12th Grade)',
                    institution: 'Sri Saraswathi Jr College',
                    period: '2021 – 2023',
                    details: 'Completed senior secondary education focusing on Mathematics, Physics, and Chemistry. Achieved 90.07%.'
                },
                {
                    degree: 'SSC (10th Grade)',
                    institution: 'Govt Z Z P H School',
                    period: '2020 – 2021',
                    details: 'Completed secondary education with 97.00%.'
                }
            ],
            experiences: [
                {
                    role: 'Coordinator',
                    company: 'Techno Future India',
                    period: 'May 2026 – Present',
                    location: 'Guntur, AP',
                    details: 'Accomplished end-to-end mentorship of internship cohorts by guiding students through MERN Stack concepts and real-world development practices. Accomplished structured learning delivery by designing industry-focused sessions.'
                },
                {
                    role: 'Founder',
                    company: 'Rolla',
                    period: 'May 2026 – Present',
                    location: 'Remote',
                    details: 'Rolla is a custom web development agency offering Django & MERN stack solutions. As an AI Tools Specialist, I integrate advanced AI workflows and prompt engineering to design and deploy SaaS platforms, client portals, e-commerce stores, and secure API integrations.'
                },
                {
                    role: 'Python Development Intern',
                    company: 'Flipkart',
                    period: 'Aug 2025 – Jan 2026',
                    location: 'Remote (Bengaluru, India)',
                    details: 'Completed the 6-Month Launchpad Student Internship Programme at Flipkart in the Python Development domain, organised by Corvyx. Worked on Python development projects in an e-commerce environment and gained hands-on experience in software development practices.'
                },
                /* AUTO_CHATBOT_EXPERIENCES_MARKER */
            ],
            skills: {
                languages: ['HTML', 'CSS', 'JavaScript', 'Python', 'MySQL'],
                frameworks: ['Bootstrap', 'Flask', 'Django', 'React (MERN Stack)', 'REST APIs'],
                tools: ['Prompt Engineering', 'Git', 'GitHub', 'VS Code', 'Canva', 'AI Tools', 'Vercel']
            },
            projects: [
                {
                    id: 'rolla_ai',
                    title: 'Rolla AI — Custom Web Agency',
                    tech: ['MERN Stack', 'Django', 'Next.js', 'Tailwind CSS'],
                    description: 'A premium, professional digital web agency and custom software development platform featuring sub-second page performance, modern glassmorphic designs, responsive UI/UX, and highly optimized SEO structures.',
                    live: 'https://rolla-ai.vercel.app/',
                    github: 'https://github.com/rkotesh/rolla-ai'
                },
                {
                    id: 'hospital_chatbot',
                    title: 'Hospital Chatbot',
                    tech: ['Python', 'AI', 'Streamlit', 'Chatbot'],
                    description: 'An AI-driven conversational agent to assist patients with booking appointments and basic medical queries.',
                    live: 'https://hospitalchatbot04.streamlit.app',
                    github: 'https://github.com/rkotesh/hospital_chatbot'
                },
                {
                    id: 'qr_generator',
                    title: 'QR Code Generator',
                    tech: ['Python', 'Streamlit'],
                    description: 'A simple utility to generate customizable QR codes for URLs, text, and contact information.',
                    live: 'https://qr-generator04.streamlit.app',
                    github: 'https://github.com/rkotesh/QR-Generator'
                },
                {
                    id: 'elms',
                    title: 'ELMS (Leave Management)',
                    tech: ['Python', 'Flask', 'REST APIs', 'HTML', 'CSS', 'JavaScript'],
                    description: 'A production-grade full-stack Employee Leave Management System built during the Flipkart internship, with secure authentication, RESTful API integration, and responsive employee workflows.',
                    live: 'https://elms-3.onrender.com',
                    github: 'https://github.com/rkotesh/elms'
                },
                {
                    id: 'personal_portfolio',
                    title: 'Personal Developer Portfolio',
                    tech: ['HTML', 'CSS', 'JavaScript', 'Vercel'],
                    description: 'A personal developer portfolio deployed on Vercel to showcase projects, skills, education, certifications, contact details, and an interactive portfolio assistant.',
                    live: 'https://kotesh-portfolio-nine.vercel.app/',
                    github: 'https://github.com/rkotesh/kotesh-portfolio'
                },
                {
                    id: 'ciet_erp',
                    title: 'College ERP Portal',
                    tech: ['Python', 'Django'],
                    description: 'ERP system built for managing college academic operations, student attendance, and administrative records.',
                    github: 'https://github.com/rkotesh/ciet_erp'
                },
                {
                    id: 'inventory_system',
                    title: 'Inventory & Billing System',
                    tech: ['Python'],
                    description: 'A console-based Python application that manages product inventory, processes customer orders, and generates bills.',
                    github: 'https://github.com/rkotesh/inventory_management_and_billing_system'
                },
                {
                    id: 'automation_system',
                    title: 'Automation System',
                    tech: ['Python', 'Automation'],
                    description: 'An automated system designed to streamline repetitive tasks and improve operational efficiency.',
                    github: 'https://github.com/rkotesh/Automation_System'
                },
                {
                    id: 'asset_management_spa',
                    title: 'Asset Management Spa',
                    tech: ['JavaScript', 'Utility'],
                    description: 'An open-source repository for Asset Management Spa built to solve development challenges.',
                    github: 'https://github.com/rkotesh/asset-management-spa'
                },
                
                {
                    id: 'feedback_monitoring_system',
                    title: 'Feedback Monitoring System',
                    tech: ['Python', 'Utility'],
                    description: 'An open-source repository for Feedback Monitoring System built to solve development challenges.',
                    github: 'https://github.com/rkotesh/feedback_monitoring_system'
                },
                
                {
                    id: 'weather_forecast',
                    title: 'Weather Forecast',
                    tech: ['Python', 'Utility'],
                    description: 'An open-source repository for Weather Forecast built to solve development challenges.',
                    github: 'https://github.com/rkotesh/weather_forecast'
                },
                
                {
                    id: 'college_website',
                    title: 'College Website',
                    tech: ['TypeScript', 'Vercel'],
                    description: 'A deployed college website repository built with TypeScript and maintained as one of the most active recent GitHub projects.',
                    live: 'https://college-website-omega-flax.vercel.app',
                    github: 'https://github.com/rkotesh/college_website'
                },
                
                {
                    id: 'nandini',
                    title: 'Nandini',
                    tech: ['Python', 'Utility'],
                    description: 'An open-source repository for Nandini built to solve development challenges.',
                    github: 'https://github.com/rkotesh/nandini'
                },
                
                {
                    id: 'polynomialassignment',
                    title: 'Polynomialassignment',
                    tech: ['Java', 'Utility'],
                    description: 'An open-source repository for Polynomialassignment built to solve development challenges.',
                    github: 'https://github.com/rkotesh/PolynomialAssignment'
                },
                
                {
                    id: 'java',
                    title: 'Java',
                    tech: ['Java', 'Utility'],
                    description: 'An open-source repository for Java built to solve development challenges.',
                    github: 'https://github.com/rkotesh/java'
                },
                
                {
                    id: 'claude_code_ui_agents',
                    title: 'Claude Code Ui Agents',
                    tech: ['Python', 'Utility'],
                    description: '🎨 A curated collection of Claude AI agent prompts specifically designed for UI/UX design, web development, and frontend tasks. Transform your design workflow with specialized prompts for creating interfaces, components, and user experiences.',
                    github: 'https://github.com/rkotesh/claude-code-ui-agents'
                },
                
                {
                    id: 'employee_management_system',
                    title: 'Employee Management System',
                    tech: ['Java', 'Utility'],
                    description: 'An open-source repository for Employee Management System built to solve development challenges.',
                    github: 'https://github.com/rkotesh/Employee_Management_System'
                },
                
                {
                    id: 'javascript',
                    title: 'Javascript',
                    tech: ['JavaScript', 'Utility'],
                    description: 'An open-source repository for Javascript built to solve development challenges.',
                    github: 'https://github.com/rkotesh/javascript'
                },
                
                {
                    id: 'sql_database',
                    title: 'Sql Database',
                    tech: ['Python', 'Utility'],
                    description: 'An open-source repository for Sql Database built to solve development challenges.',
                    github: 'https://github.com/rkotesh/sql_database'
                },
                
                {
                    id: 'aakaro',
                    title: 'Aakaro',
                    tech: ['JavaScript', 'Utility'],
                    description: 'An open-source repository for Aakaro built to solve development challenges.',
                    github: 'https://github.com/rkotesh/aakaro'
                },
                
                {
                    id: 'terravidhal',
                    title: 'Terravidhal',
                    tech: ['Python', 'Utility'],
                    description: 'An open-source repository for Terravidhal built to solve development challenges.',
                    github: 'https://github.com/rkotesh/terravidhal'
                },
                
                {
                    id: 'blueprintai',
                    title: 'Blueprintai',
                    tech: ['TypeScript', 'Utility'],
                    description: 'An open-source repository for Blueprintai built to solve development challenges.',
                    github: 'https://github.com/rkotesh/blueprintai'
                },
                
                {
                    id: 'habit_tracker',
                    title: 'Habit Tracker',
                    tech: ['TypeScript', 'Utility'],
                    description: 'An open-source repository for Habit Tracker built to solve development challenges.',
                    github: 'https://github.com/rkotesh/habit_tracker'
                },
                
                {
                    id: 'contacthub',
                    title: 'Contacthub',
                    tech: ['JavaScript', 'Utility'],
                    description: 'An open-source repository for Contacthub built to solve development challenges.',
                    github: 'https://github.com/rkotesh/ContactHub'
                },
                
                {
                    id: 'notebookapp',
                    title: 'Notebookapp',
                    tech: ['JavaScript', 'Utility'],
                    description: 'An open-source repository for Notebookapp built to solve development challenges.',
                    github: 'https://github.com/rkotesh/NotebookApp'
                },
                
                /* AUTO_CHATBOT_PROJECTS_MARKER */
            ],
            certifications: [
                'Certified AI & ML Engineer (2025) - Freedom With AI',
                'MERN Stack Training (2025) - Chalapathi Institute Of Engineering & Technology'
            ]
        };

        this.intentMap = {
            greeting: ['hi', 'hello', 'hey', 'greetings', 'sup', 'welcome'],
            about: ['who are you', 'about', 'bio', 'background', 'yourself', 'kotesh', 'koteswara', 'summary', 'intro', 'quick pitch', 'pitch'],
            skills: ['skills', 'skill', 'languages', 'technologies', 'technology', 'tech', 'stack', 'frameworks', 'tools', 'python', 'django', 'react', 'javascript'],
            experience: ['experience', 'work', 'job', 'internship', 'intern', 'flipkart', 'rolla', 'techno future', 'coordinator', 'founder'],
            projects: ['projects', 'project', 'built', 'showcase', 'portfolio', 'work samples', 'case study'],
            github: ['github', 'git hub', 'repositories', 'repository', 'repos', 'repo', 'contribution', 'contributions', 'commits', 'push events', 'pull request', 'pull requests', 'open source'],
            linkedin: ['linkedin', 'followers', 'connections', 'articles', 'article', 'posts', 'profile', 'service', 'services'],
            links: ['live demo', 'live links', 'demos', 'links', 'website', 'open project', 'view project'],
            education: ['education', 'college', 'study', 'timeline', 'cgpa', 'ciet', 'university', 'degree', 'btech'],
            contact: ['contact', 'email', 'phone', 'reach', 'socials', 'call', 'message'],
            resume: ['resume', 'cv', 'download resume', 'download cv', 'profile'],
            achievements: ['achievements', 'achievement', 'certifications', 'certification', 'certified', 'awards', 'certificate'],
            hire: ['why hire', 'hire you', 'available', 'open to work', 'strength', 'fit', 'role']
        };

        this.projectAliases = {
            rolla_ai: ['rolla', 'rolla ai', 'agency', 'web agency', 'saas'],
            hospital_chatbot: ['hospital chatbot', 'hospital', 'medical chatbot', 'patient'],
            qr_generator: ['qr code generator', 'qr generator', 'qr code', 'qr'],
            elms: ['elms', 'leave management', 'leave'],
            ciet_erp: ['erp portal', 'erp', 'college erp', 'portal'],
            inventory_system: ['inventory', 'billing', 'inventory billing'],
            automation_system: ['automation', 'automated system', 'automation system'],
            asset_management_spa: ['asset', 'asset management', 'spa'],
            feedback_monitoring_system: ['feedback', 'feedback monitoring'],
            weather_forecast: ['weather', 'forecast', 'weather forecast'],
            personal_portfolio: ['personal portfolio', 'developer portfolio', 'portfolio site', 'vercel portfolio', 'kotesh portfolio']
        };
        
        this.init();
    }
    
    init() {
        // Toggle chat window
        this.fab.addEventListener('click', () => this.toggleChat());
        this.closeBtn.addEventListener('click', () => this.toggleChat(false));
        
        // Form submit
        this.inputArea.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleSend();
        });
        
        // Escape key close
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isOpen) {
                this.toggleChat(false);
            }
        });
        
        // Show notification bubble initially
        setTimeout(() => {
            if (!this.isOpen && !this.hasOpenedBefore) {
                this.notification.style.display = 'block';
            }
        }, 5000);
        
        this.showWelcomeMessage();
    }
    
    toggleChat(forceState = null) {
        this.isOpen = forceState !== null ? forceState : !this.isOpen;
        this.chatWindow.classList.toggle('open', this.isOpen);
        this.fab.setAttribute('aria-expanded', String(this.isOpen));
        
        if (this.isOpen) {
            this.hasOpenedBefore = true;
            this.notification.style.display = 'none';
            this.input.focus();
        }
    }
    
    showWelcomeMessage() {
        this.addMessage('assistant', `Hi, I'm **Kotesh AI**. I can give recruiters a quick overview, explain projects, find live links, open the resume, or jump to the right section of this portfolio.`);
        
        this.showSuggestions([
            'Give me a quick pitch',
            'Best projects for hiring',
            'LinkedIn profile',
            'GitHub contributions',
        ]);
    }
    
    addMessage(sender, text) {
        const messageEl = document.createElement('div');
        messageEl.className = `rolla-message ${sender}`;
        
        const avatarEl = document.createElement('div');
        avatarEl.className = 'rolla-msg-avatar';
        if (sender === 'assistant') {
            avatarEl.innerHTML = `<img src="assets/profile.jpg" alt="Kotesh">`;
        } else {
            avatarEl.innerHTML = `👤`;
        }
        
        const bubbleEl = document.createElement('div');
        bubbleEl.className = 'rolla-bubble';
        bubbleEl.innerHTML = this.formatMarkdown(text);
        
        messageEl.appendChild(avatarEl);
        messageEl.appendChild(bubbleEl);
        
        this.messagesContainer.appendChild(messageEl);
        this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;
    }
    
    showTyping() {
        const typingEl = document.createElement('div');
        typingEl.className = 'rolla-message assistant';
        typingEl.id = 'rollaTypingIndicator';
        
        const avatarEl = document.createElement('div');
        avatarEl.className = 'rolla-msg-avatar';
        avatarEl.innerHTML = `<img src="assets/profile.jpg" alt="Kotesh">`;
        
        const typingDotEl = document.createElement('div');
        typingDotEl.className = 'rolla-typing';
        typingDotEl.innerHTML = `
            <div class="rolla-typing-dot"></div>
            <div class="rolla-typing-dot"></div>
            <div class="rolla-typing-dot"></div>
        `;
        
        typingEl.appendChild(avatarEl);
        typingEl.appendChild(typingDotEl);
        
        this.messagesContainer.appendChild(typingEl);
        this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;
    }
    
    hideTyping() {
        const indicator = document.getElementById('rollaTypingIndicator');
        if (indicator) {
            indicator.remove();
        }
    }
    
    showSuggestions(chips) {
        this.suggestionsContainer.innerHTML = '';
        chips.forEach(chip => {
            const button = document.createElement('button');
            button.className = 'rolla-suggestion-chip';
            button.type = 'button';
            button.textContent = chip;
            button.addEventListener('click', () => {
                this.input.value = chip;
                this.handleSend();
            });
            this.suggestionsContainer.appendChild(button);
        });
    }
    
    formatMarkdown(text) {
        // Simple formatter for bold and links
        return text
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
            .replace(/\n/g, '<br>');
    }
    
    handleSend() {
        const query = this.input.value.trim();
        if (!query) return;
        
        this.addMessage('user', query);
        this.input.value = '';
        
        this.showTyping();
        
        setTimeout(() => {
            this.hideTyping();
            this.processQuery(query);
        }, 800 + Math.random() * 600); // realistic delay
    }

    getIntent(query) {
        const scores = Object.entries(this.intentMap).map(([intent, keywords]) => {
            const score = keywords.reduce((total, keyword) => {
                return total + (query.includes(keyword) ? keyword.length : 0);
            }, 0);
            return { intent, score };
        }).sort((a, b) => b.score - a.score);

        return scores[0]?.score > 0 ? scores[0].intent : 'unknown';
    }

    findProject(query) {
        const normalizedQuery = this.normalize(query);
        const aliasMatch = Object.entries(this.projectAliases).find(([, aliases]) => {
            return aliases.some(alias => normalizedQuery.includes(this.normalize(alias)));
        });

        if (aliasMatch) {
            return this.portfolioData.projects.find(project => project.id === aliasMatch[0]);
        }

        return this.portfolioData.projects.find(project => {
            const title = this.normalize(project.title);
            const tech = this.normalize(project.tech.join(' '));
            return title.split(' ').some(part => part.length > 3 && normalizedQuery.includes(part)) ||
                project.tech.some(item => normalizedQuery.includes(this.normalize(item))) ||
                tech.includes(normalizedQuery);
        });
    }

    normalize(value) {
        return value.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
    }

    formatProject(project) {
        const links = [
            project.live ? `• [Live Demo](${project.live})` : '',
            project.github ? `• [GitHub Repository](${project.github})` : ''
        ].filter(Boolean).join('\n');

        return `**${project.title}**\n${project.description}\n\n` +
               `• **Tech**: ${project.tech.join(', ')}\n` +
               `${links}`;
    }

    getLiveLinks() {
        const links = this.portfolioData.projects
            .filter(project => project.live)
            .map(project => `• [${project.title}](${project.live})`);

        return `Here are the live demos I can show right now:\n\n${links.join('\n')}`;
    }

    scrollToSection(sectionId) {
        const target = document.getElementById(sectionId);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }
    
    processQuery(query) {
        const lowerQuery = query.toLowerCase().trim();
        let response = '';
        let suggestions = [];
        let shouldScrollTo = null;
        const intent = this.getIntent(lowerQuery);
        const matchedProject = this.findProject(lowerQuery);

        if (this.containsAny(lowerQuery, ['open resume', 'download resume', 'resume download', 'get cv', 'download cv'])) {
            window.open('./assets/Koteswara_Rao_Sankula_Resume.pdf', '_blank', 'noopener');
        }
        
        // Help / greetings
        if (intent === 'greeting') {
            response = `Hello! I can help you scan Kotesh's portfolio fast. Ask for a **quick pitch**, **best projects**, **skills**, **resume**, or **contact details**.`;
            suggestions = ['Give me a quick pitch', 'LinkedIn profile', 'GitHub contributions'];
        }
        // About / Who are you
        else if (intent === 'about') {
            response = `**Sankula Koteswara Rao** is a final-year **B.Tech AI & ML** student, aspiring **Python & Django Developer**, and web development service provider focused on Python, Flask/Django, React, REST APIs, and practical AI tooling.\n\nQuick snapshot:\n• CIET student with 8.03 CGPA\n• ${this.portfolioData.linkedinStats.followers} LinkedIn followers and ${this.portfolioData.linkedinStats.connections} connections\n• ${this.portfolioData.githubStats.publicRepos} public GitHub repositories at @${this.portfolioData.githubStats.username}\n• Flipkart Python Development internship\n• Builds projects across AI, automation, and full-stack web`;
            suggestions = ['LinkedIn profile', 'GitHub contributions', 'Show skills'];
            shouldScrollTo = 'about';
        }
        // Skills / Tech Stack
        else if (intent === 'skills') {
            response = `Here is my tech stack:\n\n` +
                       `• **Languages**: ${this.portfolioData.skills.languages.join(', ')}\n` +
                       `• **Web Frameworks**: ${this.portfolioData.skills.frameworks.join(', ')}\n` +
                       `• **Tools & Specializations**: ${this.portfolioData.skills.tools.join(', ')}\n\n` +
                       `Strongest fit: Python-backed web apps, Django/Flask APIs, React interfaces, and AI workflow automation.`;
            suggestions = ['Best projects for hiring', 'Tell me about experience', 'Contact Kotesh'];
            shouldScrollTo = 'brands'; // the Tech stack section id is "brands"
        }
        // LinkedIn profile / articles / services
        else if (intent === 'linkedin') {
            response = `LinkedIn profile highlights:\n\n` +
                       `• **Profile**: [${this.portfolioData.linkedinStats.handle}](${this.portfolioData.linkedin})\n` +
                       `• **Followers**: ${this.portfolioData.linkedinStats.followers}\n` +
                       `• **Connections**: ${this.portfolioData.linkedinStats.connections}\n` +
                       `• **Service listed**: ${this.portfolioData.linkedinStats.service}\n` +
                       `• **Website links**: [Portfolio](${this.portfolioData.portfolio}), [GitHub](${this.portfolioData.github}), [Rolla AI](https://rolla-ai.vercel.app/)\n\n` +
                       `Content focus: ${this.portfolioData.linkedinStats.focus}.\n\n` +
                       `Recent article topics include AI tools workshops, AI masterclass learning, and interview integrity in modern hiring.`;
            suggestions = ['GitHub contributions', 'Best projects for hiring', 'Contact Kotesh'];
            shouldScrollTo = 'linkedin';
        }
        // GitHub / Contributions
        else if (intent === 'github') {
            response = `GitHub snapshot for **@${this.portfolioData.githubStats.username}**:\n\n` +
                       `• **Profile**: [github.com/rkotesh](${this.portfolioData.github})\n` +
                       `• **Public repositories**: ${this.portfolioData.githubStats.publicRepos}\n` +
                       `• **Recent public push events**: ${this.portfolioData.githubStats.recentPushEvents}\n` +
                       `• **Recent pull request events**: ${this.portfolioData.githubStats.recentPullRequestEvents}\n` +
                       `• **Followers / following**: ${this.portfolioData.githubStats.followers} / ${this.portfolioData.githubStats.following}\n` +
                       `• **Active repos**: ${this.portfolioData.githubStats.activeRepos.join(', ')}\n\n` +
                       `Main contribution focus: ${this.portfolioData.githubStats.focus}.`;
            suggestions = ['Best projects for hiring', 'Show live demos', 'Contact Kotesh'];
            shouldScrollTo = 'github';
        }
        // Experience / Work / Internship
        else if (intent === 'experience') {
            response = `Here is a summary of my work experience:\n\n` +
                       `• **Coordinator** at **Techno Future India** (May 2026 - Present)\n` +
                       `  Guiding student cohorts through MERN Stack concepts and software development practices.\n\n` +
                       `• **Founder** at **Rolla** (May 2026 - Present)\n` +
                       `  Managing custom Django & MERN stack web development solutions integrated with AI workflows.\n\n` +
                       `• **Python Development Intern** at **Flipkart** (Aug 2025 - Jan 2026)\n` +
                       `  Completed the Launchpad Student Internship Programme by Corvyx x Flipkart in the Python Development domain.\n\n` +
                       `You can find more detail in the Work Experience timeline on my page.`;
            suggestions = ['Download resume', 'Show projects', 'Contact Kotesh'];
            shouldScrollTo = 'experience';
        }
        // Hiring fit
        else if (intent === 'hire') {
            response = `Kotesh is a good fit for **junior web developer**, **Python developer**, **AI tools**, or **internship** roles because he combines:\n\n` +
                       `• Python and full-stack project practice\n` +
                       `• Real internship exposure through Flipkart Launchpad\n` +
                       `• AI & ML academic background\n` +
                       `• ${this.portfolioData.githubStats.publicRepos} public GitHub repositories with recent contribution activity\n\n` +
                       `For a recruiter, I would start with Rolla AI, ELMS, Personal Developer Portfolio, Hospital Chatbot, and QR Code Generator.`;
            suggestions = ['LinkedIn profile', 'GitHub contributions', 'Contact Kotesh'];
            shouldScrollTo = 'projects';
        }
        // Specific Project
        else if (matchedProject && !['education', 'contact', 'projects', 'links', 'linkedin'].includes(intent)) {
            response = this.formatProject(matchedProject);
            suggestions = ['Show live demos', 'Best projects for hiring', 'Contact Kotesh'];
            shouldScrollTo = 'projects';
        }
        // Projects List
        else if (intent === 'projects') {
            response = `Strong portfolio picks:\n\n` +
                       `1. **Rolla AI** — Custom web agency and SaaS development platform.\n` +
                       `2. **ELMS** — Flask and REST API leave management system built during the Flipkart internship.\n` +
                       `3. **Personal Developer Portfolio** — Vercel-deployed HTML/CSS/JS portfolio.\n` +
                       `4. **College Website** — TypeScript deployed college website from the current GitHub activity.\n` +
                       `5. **Hospital Chatbot** — AI assistant for patient inquiries and appointments.\n\n` +
                       `You can ask about a specific project by name, or ask for all live demo links.`;
            suggestions = ['Rolla AI details', 'GitHub contributions', 'Show live demos', 'Contact Kotesh'];
            shouldScrollTo = 'projects';
        }
        // Live links
        else if (intent === 'links') {
            response = this.getLiveLinks();
            suggestions = ['Rolla AI details', 'Hospital Chatbot details', 'Show projects'];
            shouldScrollTo = 'projects';
        }
        // Education
        else if (intent === 'education') {
            response = `My educational path:\n\n` +
                       `• **B.Tech in AI & ML** (2023 - 2027) at CIET, Lam. CGPA: 8.03. Focus on ML, algorithms, data structures.\n` +
                       `• **Intermediate (12th Grade)** (2021 - 2023) at Sri Saraswathi Jr College. Percentage: 90.07%.\n` +
                       `• **SSC (10th Grade)** (2020 - 2021) at Govt Z Z P H School. Percentage: 97.00%.`;
            suggestions = ['Show achievements', 'What are your skills?', 'Contact Kotesh'];
            shouldScrollTo = 'education';
        }
        // Contact
        else if (intent === 'contact') {
            response = `I would love to connect! You can reach me here:\n\n` +
                       `• **Email**: [srkotesh23@gmail.com](mailto:srkotesh23@gmail.com)\n` +
                       `• **Phone**: +91 9182015717\n` +
                       `• **LinkedIn**: [LinkedIn Profile](${this.portfolioData.linkedin})\n` +
                       `• **GitHub**: [GitHub Profile](${this.portfolioData.github})\n` +
                       `• **Location**: Bapatla, AP, India\n` +
                       `• **LinkedIn audience**: ${this.portfolioData.linkedinStats.followers} followers, ${this.portfolioData.linkedinStats.connections} connections\n` +
                       `• **GitHub repos**: ${this.portfolioData.githubStats.publicRepos} public repositories`;
            suggestions = ['Download resume', 'GitHub contributions', 'What are your skills?'];
            shouldScrollTo = 'contact';
        }
        // Resume / CV
        else if (intent === 'resume') {
            response = `Sure thing! You can download my resume using this link:\n\n` +
                       `• [Download Koteswara_Rao_Sankula_Resume.pdf](./assets/Koteswara_Rao_Sankula_Resume.pdf)\n\n` +
                       `I'm currently open to internships and full-time junior AI or web development roles!`;
            suggestions = ['Contact Kotesh', 'Show projects', 'What are your skills?'];
        }
        // Achievements / Certifications
        else if (intent === 'achievements') {
            response = `Here are my key achievements & certifications:\n\n` +
                       `• **Certified AI & ML Engineer** (2025) — Issued by Freedom With AI\n` +
                       `• **MERN Stack Training Certificate** (2025) — Chalapathi Institute Of Engineering & Technology\n` +
                       `• Published ${this.portfolioData.githubStats.publicRepos} public GitHub repositories across Python, JavaScript, HTML/CSS, and TypeScript.\n` +
                       `• Maintained a B.Tech CGPA of 8.03.`;
            suggestions = ['What are your skills?', 'Show projects', 'Education details'];
            shouldScrollTo = 'certificates';
        }
        // Default
        else {
            response = `I can answer portfolio questions, but I may need a clearer keyword. Try asking:\n\n` +
                       `• "What are Kotesh's best projects?"\n` +
                       `• "Why should we hire him?"\n` +
                       `• "Show live demos"\n` +
                       `• "How can I contact him?"`;
            suggestions = ['Give me a quick pitch', 'Best projects for hiring', 'Show live demos', 'Contact Kotesh'];
        }
        
        this.addMessage('assistant', response);
        this.showSuggestions(suggestions);
        
        if (shouldScrollTo) {
            this.scrollToSection(shouldScrollTo);
        }
    }
    
    containsAny(str, words) {
        return words.some(word => str.includes(word));
    }
}

/* ==========================================================================
   NEXT-GEN HIGH-PERFORMANCE ANIMATION ENGINE 
   (OriginKit, AnimMasterLib, Skiper UI, & Vengence UI Inspired)
   ========================================================================== */

// 1. Cosmic Interactive Particle Plasma Canvas Engine (AnimMaster & OriginKit)
(function initCosmicPlasmaCanvas() {
    const canvas = document.getElementById('cosmicPlasmaCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width, height;
    let particles = [];
    let mouseX = -1000, mouseY = -1000;

    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resize);
    resize();

    class Particle {
        constructor() {
            this.reset();
        }
        reset() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.vx = (Math.random() - 0.5) * 0.6;
            this.vy = (Math.random() - 0.5) * 0.6;
            this.radius = Math.random() * 2.5 + 1;
            this.baseAlpha = Math.random() * 0.4 + 0.15;
            this.alpha = this.baseAlpha;
            this.color = Math.random() > 0.5 ? '153, 102, 255' : '66, 133, 244';
        }
        update() {
            this.x += this.vx;
            this.y += this.vy;

            if (this.x < 0 || this.x > width) this.vx *= -1;
            if (this.y < 0 || this.y > height) this.vy *= -1;

            // Mouse proximity repulsion & glow
            const dx = mouseX - this.x;
            const dy = mouseY - this.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 180) {
                this.alpha = Math.min(0.9, this.baseAlpha + (1 - dist / 180) * 0.7);
                this.x -= (dx / dist) * 0.8;
                this.y -= (dy / dist) * 0.8;
            } else {
                this.alpha += (this.baseAlpha - this.alpha) * 0.05;
            }
        }
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${this.color}, ${this.alpha})`;
            ctx.fill();
        }
    }

    const particleCount = window.innerWidth <= 768 ? 16 : Math.min(Math.floor(window.innerWidth / 28), 36);
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    window.addEventListener('mousemove', e => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animate() {
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
            particles[i].draw();

            // Connect nearby cosmic particles
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 130) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    const lineAlpha = (1 - dist / 130) * 0.22;
                    ctx.strokeStyle = `rgba(${particles[i].color}, ${lineAlpha})`;
                    ctx.lineWidth = 0.9;
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(animate);
    }
    animate();
})();

// 2-4. Legacy cosmic/laser/ripple cursor effects removed in favor of editorial ink motion

// 5. Interactive Text Scramble Decoder (Skiper UI & Vengence UI)
(function initTextScramble() {
    const scrambleElements = document.querySelectorAll('.scramble-text');
    const chars = '!@#$%^&*()_+-=[]{}|;:,.<>?/ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';

    scrambleElements.forEach(el => {
        const originalText = el.getAttribute('data-original') || el.innerText;
        let isScrambling = false;

        function scramble() {
            if (isScrambling) return;
            isScrambling = true;
            el.classList.add('scrambling');

            let iteration = 0;
            const maxIterations = originalText.length * 3;

            const interval = setInterval(() => {
                el.innerText = originalText
                    .split('')
                    .map((char, index) => {
                        if (char === ' ') return ' ';
                        if (index < iteration / 3) {
                            return originalText[index];
                        }
                        return chars[Math.floor(Math.random() * chars.length)];
                    })
                    .join('');

                if (iteration >= maxIterations) {
                    clearInterval(interval);
                    el.innerText = originalText;
                    el.classList.remove('scrambling');
                    isScrambling = false;
                }
                iteration++;
            }, 25);
        }

        el.addEventListener('mouseenter', scramble);

        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver(entries => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        scramble();
                    }
                });
            }, { threshold: 0.5 });
            observer.observe(el);
        }
    });
})();

// 6. Border Beam disabled (clean card aesthetics)

// 7. Dynamic Typewriter Role Switcher (OriginKit & Skiper UI)
(function initTypewriterRoleSwitcher() {
    const el = document.getElementById('typewriterRole');
    if (!el) return;

    const roles = [
        "Software Developer",
        "Python & Django Developer",
        "Open to Opportunities",
        "Ex-Flipkart Python Intern"
    ];

    let roleIdx = 0;
    let charIdx = 0;
    let isDeleting = false;

    function type() {
        const currentRole = roles[roleIdx];

        if (isDeleting) {
            el.innerText = currentRole.substring(0, charIdx - 1);
            charIdx--;
        } else {
            el.innerText = currentRole.substring(0, charIdx + 1);
            charIdx++;
        }

        let speed = isDeleting ? 35 : 75;

        if (!isDeleting && charIdx === currentRole.length) {
            speed = 2200;
            isDeleting = true;
        } else if (isDeleting && charIdx === 0) {
            isDeleting = false;
            roleIdx = (roleIdx + 1) % roles.length;
            speed = 350;
        }

        setTimeout(type, speed);
    }
    type();
})();




/* ==========================================================================
   SKIPER UI & VENGEANCE UI INTERACTIVE ENGINE
   ========================================================================== */

(function initSkiperAndVengeanceEngine() {

    // 1. Toast Notification Utility
    var toastEl = document.getElementById('portfolioToast');
    var toastMsgEl = document.getElementById('portfolioToastMsg');
    var toastTimer = null;

    function showToast(message, iconChar) {
        if (!toastEl || !toastMsgEl) return;
        toastMsgEl.textContent = message;
        var iconEl = toastEl.querySelector('.portfolio-toast-icon');
        if (iconEl) iconEl.textContent = iconChar || '\u2713';
        toastEl.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function() {
            toastEl.classList.remove('show');
        }, 2600);
    }

    // Click-to-copy on email links
    document.querySelectorAll('a[href^="mailto:"]').forEach(function(link) {
        link.addEventListener('click', function() {
            var email = link.getAttribute('href').replace('mailto:', '');
            if (navigator.clipboard && email) {
                navigator.clipboard.writeText(email).then(function() {
                    showToast('Copied ' + email, '\u2713');
                }).catch(function() {});
            }
        });
    });

    // 2. Vengeance UI 3D Perspective Tilt + Specular Glare
    document.querySelectorAll('.perspective-tilt').forEach(function(card) {
        var bounds = null;
        card.addEventListener('mouseenter', function() {
            bounds = card.getBoundingClientRect();
        }, { passive: true });
        card.addEventListener('mousemove', function(e) {
            if (!bounds) bounds = card.getBoundingClientRect();
            var mx = e.clientX - bounds.left;
            var my = e.clientY - bounds.top;
            var xPct = (mx / bounds.width - 0.5) * 2;
            var yPct = (my / bounds.height - 0.5) * 2;
            var rotX = (-yPct * 10).toFixed(2);
            var rotY = (xPct * 10).toFixed(2);
            card.style.transform = 'perspective(1000px) rotateX(' + rotX + 'deg) rotateY(' + rotY + 'deg) translateZ(6px)';
            card.style.setProperty('--glare-x', (mx / bounds.width * 100).toFixed(1) + '%');
            card.style.setProperty('--glare-y', (my / bounds.height * 100).toFixed(1) + '%');
        }, { passive: true });
        card.addEventListener('mouseleave', function() {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
            bounds = null;
        }, { passive: true });
    });

    // 3. Skiper UI Spotlight Cursor Lighting
    document.querySelectorAll('.spotlight-card').forEach(function(card) {
        card.addEventListener('mousemove', function(e) {
            var rect = card.getBoundingClientRect();
            card.style.setProperty('--mouse-x', (e.clientX - rect.left).toFixed(1) + 'px');
            card.style.setProperty('--mouse-y', (e.clientY - rect.top).toFixed(1) + 'px');
        }, { passive: true });
    });

    // 4. Magnetic Physics for CTA Buttons (Desktop Only)
    if (window.matchMedia('(pointer: fine)').matches) {
        document.querySelectorAll('.btn-primary, .otw-cta').forEach(function(btn) {
            btn.addEventListener('mousemove', function(e) {
                var rect = btn.getBoundingClientRect();
                var x = e.clientX - (rect.left + rect.width / 2);
                var y = e.clientY - (rect.top + rect.height / 2);
                btn.style.transform = 'translate(' + (x * 0.2).toFixed(1) + 'px, ' + (y * 0.2).toFixed(1) + 'px)';
            }, { passive: true });
            btn.addEventListener('mouseleave', function() {
                btn.style.transform = 'translate(0px, 0px)';
            }, { passive: true });
        });
    }

    // 5. Stat Counter Animations (on scroll-into-view)
    var statEls = document.querySelectorAll('.hero-stats .stat h3, .github-stat-card strong, .linkedin-stat-card strong');
    if ('IntersectionObserver' in window && statEls.length) {
        var counterObserver = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (!entry.isIntersecting) return;
                var el = entry.target;
                if (el.dataset.animated === 'true') return;
                el.dataset.animated = 'true';
                counterObserver.unobserve(el);

                var targetStr = el.getAttribute('data-target') || el.innerText.trim();
                var hasPlus = targetStr.indexOf('+') !== -1;
                var isFloat = targetStr.indexOf('.') !== -1;
                var targetVal = parseFloat(targetStr.replace('+', ''));
                if (isNaN(targetVal)) return;

                var start = performance.now();
                var dur = 950;
                (function tick(now) {
                    var p = Math.min((now - start) / dur, 1);
                    var ease = 1 - Math.pow(1 - p, 3);
                    var val = targetVal * ease;
                    el.innerText = (isFloat ? val.toFixed(2) : Math.floor(val)) + (hasPlus ? '+' : '');
                    if (p < 1) {
                        requestAnimationFrame(tick);
                    } else {
                        el.innerText = targetStr;
                    }
                })(performance.now());
            });
        }, { threshold: 0.15 });
        statEls.forEach(function(el) { counterObserver.observe(el); });
    }

    // 6. Command Palette (Ctrl+K / Cmd+K)
    var palette = document.getElementById('cmdPalette');
    var input = document.getElementById('cmdInput');
    var resultsEl = document.getElementById('cmdResults');
    var trigger = document.getElementById('navCmdTrigger');
    var closeBtn = document.getElementById('cmdCloseBtn');
    if (!palette || !input || !resultsEl) return;

    function goTo(hash) {
        var el = document.querySelector(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    }

    var db = [
        { g: 'Navigate', lbl: 'Home',              sub: 'Jump to top',                           fn: function() { window.scrollTo({ top:0, behavior:'smooth' }); } },
        { g: 'Navigate', lbl: 'About Me',           sub: 'Background, skills & specialties',      fn: function() { goTo('#about'); } },
        { g: 'Navigate', lbl: 'Work Experience',    sub: 'Flipkart Launchpad internship',         fn: function() { goTo('#experience'); } },
        { g: 'Navigate', lbl: 'Education',          sub: 'CIET B.Tech AI & ML (8.03 CGPA)',      fn: function() { goTo('#education'); } },
        { g: 'Navigate', lbl: 'Certifications',     sub: 'Flipkart & Freedom with AI certs',     fn: function() { goTo('#certificates'); } },
        { g: 'Navigate', lbl: 'Technologies',       sub: 'Python, Django, React, REST APIs',      fn: function() { goTo('#brands'); } },
        { g: 'Navigate', lbl: 'LinkedIn',           sub: '735 followers, recruiter snapshot',     fn: function() { goTo('#linkedin'); } },
        { g: 'Navigate', lbl: 'GitHub',             sub: 'Open source repos & commits',          fn: function() { goTo('#github'); } },
        { g: 'Navigate', lbl: 'Projects',           sub: 'Rolla AI, ELMS, Hospital Chatbot',     fn: function() { goTo('#projects'); } },
        { g: 'Navigate', lbl: 'Contact',            sub: 'Get in touch for roles & projects',    fn: function() { goTo('#contact'); } },

        { g: 'Quick Actions', lbl: 'Copy Email',        sub: 'srkotesh23@gmail.com',       badge:'Copy',
          fn: function() { navigator.clipboard && navigator.clipboard.writeText('srkotesh23@gmail.com').then(function(){ showToast('Copied email!', '\u2713'); }); } },
        { g: 'Quick Actions', lbl: 'Download Resume',   sub: 'Latest PDF resume',          badge:'PDF',
          fn: function() { var a=document.createElement('a'); a.href='./assets/Koteswara_Rao_Sankula_Resume.pdf'; a.download='Koteswara_Rao_Sankula_Resume.pdf'; a.click(); showToast('Downloading...', '\u2193'); } },
        { g: 'Quick Actions', lbl: 'Open LinkedIn',     sub: 'linkedin.com/in/sankula-koteswararao', badge:'Open',
          fn: function() { window.open('https://www.linkedin.com/in/sankula-koteswararao/','_blank'); } },
        { g: 'Quick Actions', lbl: 'Open GitHub',       sub: 'github.com/rkotesh',         badge:'Open',
          fn: function() { window.open('https://github.com/rkotesh','_blank'); } },

        { g: 'Projects',  lbl: 'Rolla AI',          sub: 'Featured Agency & SaaS platform',   badge:'Live', fn: function() { window.open('https://rolla-ai.vercel.app/','_blank'); } },
        { g: 'Projects',  lbl: 'ELMS',              sub: 'Leave Management System',            badge:'Live', fn: function() { window.open('https://elms-one.vercel.app/','_blank'); } },
        { g: 'Projects',  lbl: 'Asset Management SPA', sub: 'JavaScript Single Page App',       badge:'GitHub', fn: function() { window.open('https://github.com/rkotesh/asset-management-spa','_blank'); } },
        { g: 'Projects',  lbl: 'Core Java & Algorithms', sub: 'OOP, Collections & Data Structures', badge:'GitHub', fn: function() { window.open('https://github.com/rkotesh/java','_blank'); } },
        { g: 'Projects',  lbl: 'Hospital Chatbot',  sub: 'AI-driven healthcare assistant',    badge:'Live', fn: function() { window.open('https://hospitalchatbot04.streamlit.app','_blank'); } },
        { g: 'Projects',  lbl: 'College Website',   sub: 'Deployed TypeScript web portal',    badge:'Live', fn: function() { window.open('https://college-website-omega-flax.vercel.app','_blank'); } }
    ];

    var sel = 0, filtered = [];

    function open() {
        palette.classList.add('active');
        palette.setAttribute('aria-hidden','false');
        input.value = '';
        sel = 0;
        render('');
        setTimeout(function(){ input.focus(); }, 50);
        document.body.style.overflow = 'hidden';
    }
    function close() {
        palette.classList.remove('active');
        palette.setAttribute('aria-hidden','true');
        document.body.style.overflow = '';
    }
    function render(q) {
        q = q.toLowerCase().trim();
        filtered = db.filter(function(it){
            return !q || it.lbl.toLowerCase().indexOf(q)>=0 || it.sub.toLowerCase().indexOf(q)>=0 || it.g.toLowerCase().indexOf(q)>=0;
        });
        if (sel >= filtered.length) sel = Math.max(0, filtered.length - 1);
        if (!filtered.length) {
            resultsEl.innerHTML = '<div style="padding:2.5rem 1rem;text-align:center;color:rgba(255,255,255,0.4);font-size:0.9rem;">No results. Try: Projects, Resume, Email, About</div>';
            return;
        }
        var html = '', grp = '';
        filtered.forEach(function(it, i){
            if (it.g !== grp) {
                grp = it.g;
                html += '<div class="cmd-palette-group-title">' + grp + '</div>';
            }
            html += '<div class="cmd-palette-item' + (i===sel?' selected':'') + '" data-i="' + i + '">' +
                    '<div class="cmd-palette-item-left"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 8 16 12 12 16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>' +
                    '<div><div style="font-weight:600;color:#fff;font-size:0.93rem;">' + it.lbl + '</div>' +
                    '<div style="font-size:0.75rem;color:rgba(255,255,255,0.4);">' + it.sub + '</div></div></div>' +
                    (it.badge ? '<span class="cmd-palette-item-badge">' + it.badge + '</span>' : '') +
                    '</div>';
        });
        resultsEl.innerHTML = html;
        resultsEl.querySelectorAll('.cmd-palette-item').forEach(function(el){
            el.addEventListener('click', function(){
                var i = parseInt(el.dataset.i, 10);
                close();
                filtered[i] && filtered[i].fn();
            });
        });
        var s = resultsEl.querySelector('.selected');
        if (s) s.scrollIntoView({ block:'nearest' });
    }

    input.addEventListener('input', function(){ sel=0; render(input.value); });
    input.addEventListener('keydown', function(e){
        if (e.key==='ArrowDown'){ e.preventDefault(); sel=(sel+1)%Math.max(1,filtered.length); render(input.value); }
        else if (e.key==='ArrowUp'){ e.preventDefault(); sel=(sel-1+Math.max(1,filtered.length))%Math.max(1,filtered.length); render(input.value); }
        else if (e.key==='Enter'){ e.preventDefault(); close(); filtered[sel] && filtered[sel].fn(); }
        else if (e.key==='Escape'){ close(); }
    });

    if (trigger) trigger.addEventListener('click', open);
    if (closeBtn) closeBtn.addEventListener('click', close);
    palette.addEventListener('click', function(e){ if (e.target===palette) close(); });
    window.addEventListener('keydown', function(e){
        if ((e.ctrlKey||e.metaKey) && e.key.toLowerCase()==='k'){ e.preventDefault(); palette.classList.contains('active') ? close() : open(); }
        else if (e.key==='Escape' && palette.classList.contains('active')){ close(); }
    });


    // 7. Mobile Bottom Navigation + Desktop Sliding Pill Active Tracker & Search Trigger
    var mobNavSearch = document.getElementById('mobNavSearch');
    if (mobNavSearch) {
        mobNavSearch.addEventListener('click', open);
    }

    var mobNavItems = document.querySelectorAll('.mobile-bottom-nav .mob-nav-item[data-section]');
    var sectionsToTrack = ['about', 'experience', 'projects', 'contact'];
    var desktopNavAnchors = Array.prototype.slice.call(document.querySelectorAll('#navLinks > a[href^="#"]'));
    var navActivePill = document.getElementById('navActivePill');
    var desktopSectionIds = desktopNavAnchors.map(function(a) {
        return a.getAttribute('href').slice(1);
    });

    function moveNavPill(activeLink) {
        if (!navActivePill) return;
        if (!activeLink || window.innerWidth <= 968) {
            navActivePill.style.opacity = '0';
            return;
        }
        navActivePill.style.opacity = '1';
        navActivePill.style.width = activeLink.offsetWidth + 'px';
        navActivePill.style.transform = 'translateX(' + activeLink.offsetLeft + 'px)';
    }

    // 8. Scroll-Drawn Timeline Spine Progress (--p + .lit)
    var timelines = Array.prototype.slice.call(document.querySelectorAll('.experience-timeline, .education-timeline'));

    function updateScrollEffects() {
        var scrollY = window.scrollY + 220;
        var currentSec = 'about';
        sectionsToTrack.forEach(function(id) {
            var sec = document.getElementById(id);
            if (sec && sec.offsetTop <= scrollY) {
                currentSec = id;
            }
        });
        mobNavItems.forEach(function(item) {
            item.classList.toggle('active', item.dataset.section === currentSec);
        });

        // Desktop sliding nav pill tracker
        var activeDesktopId = '';
        desktopSectionIds.forEach(function(id) {
            var sec = document.getElementById(id);
            if (sec && sec.offsetTop <= window.scrollY + 240) {
                activeDesktopId = id;
            }
        });
        var matchedAnchor = null;
        desktopNavAnchors.forEach(function(a) {
            var isMatch = a.getAttribute('href') === '#' + activeDesktopId;
            a.classList.toggle('active', isMatch);
            if (isMatch) matchedAnchor = a;
        });
        moveNavPill(matchedAnchor);

        // Timeline scroll spine progress
        var vh = window.innerHeight || document.documentElement.clientHeight;
        timelines.forEach(function(tl) {
            var rect = tl.getBoundingClientRect();
            if (!rect.height) return;
            var raw = (vh * 0.65 - rect.top) / rect.height;
            var p = Math.max(0, Math.min(1, raw));
            tl.style.setProperty('--p', p.toFixed(4));
            var drawnPx = p * tl.offsetHeight;
            tl.querySelectorAll('.experience-card, .education-card').forEach(function(card) {
                card.classList.toggle('lit', drawnPx >= card.offsetTop + 12);
            });
        });
    }

    var scrollTicking = false;
    window.addEventListener('scroll', function() {
        if (!scrollTicking) {
            scrollTicking = true;
            requestAnimationFrame(function() {
                updateScrollEffects();
                scrollTicking = false;
            });
        }
    }, { passive: true });
    window.addEventListener('resize', updateScrollEffects, { passive: true });
    updateScrollEffects();

    // 9. Kinetic Contact Letter-Hop Headline
    document.querySelectorAll('[data-hop-text]').forEach(function(el) {
        var text = el.getAttribute('data-hop-text') || el.textContent || '';
        el.innerHTML = '';
        Array.prototype.forEach.call(text, function(ch, i) {
            var span = document.createElement('span');
            span.className = 'hop-c';
            span.style.setProperty('--i', String(i));
            span.innerHTML = ch === ' ' ? '&nbsp;' : ch;
            span.addEventListener('pointerenter', function() {
                span.classList.add('hop');
                clearTimeout(span._hopTimer);
                span._hopTimer = setTimeout(function() {
                    span.classList.remove('hop');
                }, 480);
            });
            el.appendChild(span);
        });
    });

    // 10. Copy Email Editorial Button
    var copyEmailBtn = document.getElementById('copyEmailBtn');
    if (copyEmailBtn) {
        copyEmailBtn.addEventListener('click', function() {
            var email = 'srkotesh23@gmail.com';
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(email).then(function() {
                    copyEmailBtn.textContent = 'Copied \u2713';
                    copyEmailBtn.classList.add('copied');
                    showToast('Copied ' + email, '\u2713');
                    clearTimeout(copyEmailBtn._copyTimer);
                    copyEmailBtn._copyTimer = setTimeout(function() {
                        copyEmailBtn.textContent = 'Copy';
                        copyEmailBtn.classList.remove('copied');
                    }, 2000);
                }).catch(function() {});
            }
        });
    }

    // 11. Interactive Skills Periodic Table & Inspector
    var skillsGrid = document.getElementById('skillsPtGrid');
    var skillsFilters = document.getElementById('skillsPtFilters');
    var inspName = document.getElementById('skInspName');
    var inspFam = document.getElementById('skInspFam');
    var inspLogo = document.getElementById('skInspLogo');
    var inspList = document.getElementById('skInspList');

    if (skillsGrid && inspName && inspFam && inspLogo && inspList) {
        var SKILL_DATA = {
            python: {
                name: 'Python',
                family: 'Languages',
                glow: 'rgba(55, 118, 171, 0.14)',
                usedIn: ['Flipkart Launchpad Internship', 'ELMS, Hospital Chatbot & Automation System', 'Inventory & Billing System'],
                svg: '<svg viewBox="0 0 64 64" fill="none"><path d="M31.6 6C18.3 6 19.2 11.8 19.2 11.8l.02 6h12.6v1.8H14.2S6 18.7 6 31.8s7.2 12.6 7.2 12.6h4.3v-6.1s-.2-7.2 7-7.2h12.1s6.8.1 6.8-6.6V13.2S44.4 6 31.6 6zm-6.7 4.2a2.2 2.2 0 110 4.4 2.2 2.2 0 010-4.4z" fill="#3776AB"/><path d="M32.4 58c13.3 0 12.4-5.8 12.4-5.8l-.02-6h-12.6v-1.8h17.6S58 45.3 58 32.2s-7.2-12.6-7.2-12.6h-4.3v6.1s.2 7.2-7 7.2H27.4s-6.8-.1-6.8 6.6v11.3S19.6 58 32.4 58zm6.7-4.2a2.2 2.2 0 110-4.4 2.2 2.2 0 010 4.4z" fill="#FFD43B"/></svg>'
            },
            javascript: {
                name: 'JavaScript',
                family: 'Languages',
                glow: 'rgba(247, 223, 30, 0.2)',
                usedIn: ['Rolla AI Interactive Web Systems', 'NotebookApp & ContactHub', 'Personal Developer Portfolio UI'],
                svg: '<svg viewBox="0 0 64 64" fill="none"><rect x="6" y="6" width="52" height="52" rx="10" fill="#F7DF1E"/><path d="M29.4 44.5c0 4.7-2.8 6.9-6.8 6.9-3.6 0-5.7-1.9-6.8-4.2l3.7-2.2c.7 1.3 1.4 2.3 2.9 2.3 1.5 0 2.4-.6 2.4-2.9V28.5h4.6v16zm14.9 6.9c-4.3 0-7.1-2-8.4-4.7l3.7-2.1c1 1.6 2.3 2.8 4.6 2.8 1.9 0 3.2-1 3.2-2.3 0-1.6-1.3-2.2-3.4-3.1l-1.2-.5c-3.4-1.4-5.7-3.3-5.7-7.1 0-3.5 2.7-6.2 6.9-6.2 3 0 5.2 1 6.7 3.8l-3.7 2.4c-.8-1.5-1.7-2.1-3-2.1-1.4 0-2.3.9-2.3 2.1 0 1.5.9 2 3 2.9l1.2.5c4 1.7 6.3 3.5 6.3 7.4 0 4.2-3.3 6.5-7.9 6.5z" fill="#0d0d0d"/></svg>'
            },
            htmlcss: {
                name: 'HTML & CSS',
                family: 'Languages',
                glow: 'rgba(38, 77, 228, 0.14)',
                usedIn: ['Editorial Portfolio Architecture', 'Responsive Grid & Keyframe Systems', 'Landing Pages & Dashboards'],
                svg: '<svg viewBox="0 0 64 64" fill="none"><path d="M12 8h40l-3.6 41L32 54l-16.4-5L12 8z" fill="#264DE4"/><path d="M32 11.6v38.8l13.2-4L48 11.6H32z" fill="#2965F1"/><path d="M21 20h22l-.6 6H27.2l.5 5.4h14.1l-1.4 13.8-8.4 2.5-8.4-2.5-.5-5.8h5.6l.3 2.8 3 .9 3-.9.4-4.8H22.2L21 20z" fill="#fff"/></svg>'
            },
            react: {
                name: 'React.js',
                family: 'Web Frameworks',
                glow: 'rgba(97, 218, 251, 0.18)',
                usedIn: ['Asset Management SPA (AMS)', 'Interactive SaaS Frontend Components', 'Modern Full-Stack UI'],
                svg: '<svg viewBox="0 0 64 64" fill="none"><circle cx="32" cy="32" r="5" fill="#0d0d0d"/><ellipse cx="32" cy="32" rx="24" ry="9.5" stroke="#0d0d0d" stroke-width="2.5"/><ellipse cx="32" cy="32" rx="24" ry="9.5" transform="rotate(60 32 32)" stroke="#0d0d0d" stroke-width="2.5"/><ellipse cx="32" cy="32" rx="24" ry="9.5" transform="rotate(120 32 32)" stroke="#0d0d0d" stroke-width="2.5"/></svg>'
            },
            django: {
                name: 'Django',
                family: 'Web Frameworks',
                glow: 'rgba(9, 46, 32, 0.14)',
                usedIn: ['Rolla AI Agency Backend', 'Full-Stack Web Systems & Auth', 'Scalable Database Models'],
                svg: '<svg viewBox="0 0 64 64" fill="none"><rect x="8" y="8" width="48" height="48" rx="12" fill="#092E20"/><text x="32" y="42" text-anchor="middle" fill="#FAF6EE" font-family="Inter Tight, sans-serif" font-weight="800" font-size="26" letter-spacing="-1">dj</text></svg>'
            },
            flask: {
                name: 'Flask',
                family: 'Web Frameworks',
                glow: 'rgba(13, 13, 13, 0.08)',
                usedIn: ['Employee Leave Management System (ELMS)', 'RESTful API Endpoints & MySQL Backends', 'Python Web Microservices'],
                svg: '<svg viewBox="0 0 64 64" fill="none"><path d="M25 12h14m-4 0v12l13 21a4 4 0 01-3.4 6H19.4a4 4 0 01-3.4-6l13-21V12" stroke="#0d0d0d" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M21 38h22" stroke="#0d0d0d" stroke-width="2.5" stroke-dasharray="3 3"/></svg>'
            },
            bootstrap: {
                name: 'Bootstrap',
                family: 'Web Frameworks',
                glow: 'rgba(121, 82, 179, 0.14)',
                usedIn: ['Rapid Responsive Prototypes', 'Admin & ERP Portal Views', 'Mobile-First Forms & Grids'],
                svg: '<svg viewBox="0 0 64 64" fill="none"><rect x="8" y="10" width="48" height="44" rx="12" fill="#7952B3"/><path d="M24 20h10.2c4.4 0 7.2 2.2 7.2 5.7 0 2.6-1.7 4.6-4.1 5.2v.2c3.2.5 5 2.7 5 5.8 0 4-3.1 6.6-7.9 6.6H24V20zm5.2 9.4h4.4c2.1 0 3.4-1 3.4-2.7 0-1.7-1.2-2.6-3.4-2.6h-4.4v5.3zm0 10h4.9c2.4 0 3.7-1.1 3.7-3 0-1.9-1.4-2.9-3.8-2.9h-4.8v5.9z" fill="#fff"/></svg>'
            },
            restapi: {
                name: 'REST APIs',
                family: 'Backend & APIs',
                glow: 'rgba(13, 13, 13, 0.08)',
                usedIn: ['ELMS Authentication & Workflow APIs', 'Frontend-Backend JSON Contracts', 'Weather & Data Integrations'],
                svg: '<svg viewBox="0 0 64 64" fill="none"><circle cx="16" cy="32" r="7" stroke="#0d0d0d" stroke-width="3"/><circle cx="48" cy="18" r="7" stroke="#0d0d0d" stroke-width="3"/><circle cx="48" cy="46" r="7" stroke="#0d0d0d" stroke-width="3"/><path d="M22.5 29l19-8.5M22.5 35l19 8.5" stroke="#0d0d0d" stroke-width="3" stroke-linecap="round"/></svg>'
            },
            git: {
                name: 'Git & GitHub',
                family: 'AI & Tools',
                glow: 'rgba(13, 13, 13, 0.09)',
                usedIn: ['21+ Open-Source Public Repositories', 'Vercel CI/CD Deployments', 'Version Control & Collaboration'],
                svg: '<svg viewBox="0 0 64 64" fill="none"><path fill-rule="evenodd" clip-rule="evenodd" d="M32 8C18.7 8 8 18.8 8 32c0 10.6 6.9 19.6 16.4 22.8 1.2.2 1.6-.5 1.6-1.2v-4.2c-6.7 1.5-8.1-3.2-8.1-3.2-1.1-2.8-2.7-3.5-2.7-3.5-2.2-1.5.2-1.5.2-1.5 2.4.2 3.7 2.5 3.7 2.5 2.1 3.7 5.6 2.6 7 2 .2-1.5.8-2.6 1.5-3.2-5.3-.6-10.9-2.7-10.9-11.9 0-2.6.9-4.8 2.5-6.5-.2-.6-1.1-3.1.2-6.4 0 0 2-.6 6.6 2.5a23 23 0 0112 0c4.6-3.1 6.6-2.5 6.6-2.5 1.3 3.3.4 5.8.2 6.4 1.6 1.7 2.5 3.9 2.5 6.5 0 9.2-5.6 11.3-10.9 11.9.9.7 1.6 2.2 1.6 4.4v6.6c0 .7.4 1.4 1.6 1.2A24 24 0 0056 32C56 18.8 45.3 8 32 8z" fill="#0d0d0d"/></svg>'
            },
            aitools: {
                name: 'AI Tools',
                family: 'AI & Tools',
                glow: 'rgba(13, 13, 13, 0.08)',
                usedIn: ['Claude Code UI Agents Prompt Engineering', 'Hospital Conversational Chatbot', 'AI-Assisted SaaS Development Workflows'],
                svg: '<svg viewBox="0 0 64 64" fill="none"><path d="M32 8l4.8 14.2L51 27l-14.2 4.8L32 46l-4.8-14.2L13 27l14.2-4.8L32 8z" stroke="#0d0d0d" stroke-width="2.8" stroke-linejoin="round"/><path d="M49 42l2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6z" fill="#0d0d0d"/></svg>'
            }
        };

        var tiles = Array.prototype.slice.call(skillsGrid.querySelectorAll('.sk-tile'));

        function selectSkill(key) {
            var data = SKILL_DATA[key];
            if (!data) return;
            tiles.forEach(function(btn) {
                btn.classList.toggle('sel', btn.dataset.skill === key);
            });
            inspName.textContent = data.name;
            inspFam.textContent = data.family;
            inspLogo.style.setProperty('--sk-glow', data.glow);
            inspLogo.innerHTML = data.svg;
            inspList.innerHTML = data.usedIn.map(function(item) {
                return '<li>' + item + '</li>';
            }).join('');
        }

        tiles.forEach(function(btn) {
            var key = btn.dataset.skill;
            btn.addEventListener('mouseenter', function() { selectSkill(key); });
            btn.addEventListener('focus', function() { selectSkill(key); });
            btn.addEventListener('click', function() { selectSkill(key); });
        });

        if (skillsFilters) {
            var chips = Array.prototype.slice.call(skillsFilters.querySelectorAll('.sk-chip'));
            chips.forEach(function(chip) {
                chip.addEventListener('click', function() {
                    var fam = chip.dataset.family;
                    chips.forEach(function(c) {
                        c.setAttribute('aria-pressed', String(c === chip));
                    });
                    var firstMatch = null;
                    tiles.forEach(function(btn) {
                        var match = fam === 'All' || btn.dataset.family === fam;
                        btn.classList.toggle('dim', !match);
                        if (match && !firstMatch) firstMatch = btn.dataset.skill;
                    });
                    if (fam !== 'All' && firstMatch) {
                        selectSkill(firstMatch);
                    }
                });
            });
        }

        selectSkill('python');
    }

    // 12. Hero Name Stage Interactive Parallax
    var heroStage = document.getElementById('heroNameStage');
    if (heroStage && window.matchMedia('(pointer: fine)').matches) {
        heroStage.addEventListener('mousemove', function(e) {
            var r = heroStage.getBoundingClientRect();
            var mx = (((e.clientX - r.left) / r.width) - 0.5) * 18;
            var my = (((e.clientY - r.top) / r.height) - 0.5) * 18;
            heroStage.style.setProperty('--mx', mx.toFixed(1) + 'px');
            heroStage.style.setProperty('--my', my.toFixed(1) + 'px');
        }, { passive: true });
        heroStage.addEventListener('mouseleave', function() {
            heroStage.style.setProperty('--mx', '0px');
            heroStage.style.setProperty('--my', '0px');
        }, { passive: true });
    }

    // 13. Multi-Perspective Project Showcase Engine (Spatial Grid, 3D Stage, Index Matrix)
    var projectsSec = document.getElementById('projects');
    var prjSwitch = document.getElementById('projectsViewSwitch');
    var prjGridView = document.getElementById('projectsGridView');
    var prjStageView = document.getElementById('projectsStageView');
    var prjIndexView = document.getElementById('projectsIndexView');

    if (projectsSec && prjGridView && prjStageView && prjIndexView) {
        var prjCards = Array.prototype.slice.call(prjGridView.querySelectorAll('.project-card'));
        var prjEntries = prjCards.map(function(card, idx) {
            var numStr = (idx + 1 < 10 ? '0' : '') + (idx + 1);
            var info = card.querySelector('.project-info');
            var h4 = card.querySelector('h4');
            var p = card.querySelector('p');
            var tags = Array.prototype.slice.call(card.querySelectorAll('.project-tags span')).map(function(s) {
                return s.textContent.trim();
            });
            var links = Array.prototype.slice.call(card.querySelectorAll('.project-links a')).map(function(a) {
                return { href: a.getAttribute('href'), text: a.textContent.trim(), primary: a.classList.contains('project-link-primary') };
            });
            var isLive = links.some(function(l) {
                return /demo|portfolio|vercel|streamlit/i.test(l.text);
            });
            var titleText = h4 ? h4.textContent.trim() : 'Project ' + numStr;

            // Inject architectural header bar into Spatial Grid card
            if (info && !info.querySelector('.prj-card-head')) {
                var head = document.createElement('div');
                head.className = 'prj-card-head';
                head.innerHTML = '<span class="prj-num">PRJ / ' + numStr + '</span>' +
                    '<span class="prj-status' + (isLive ? ' is-live' : '') + '"><span class="prj-status-dot"></span>' + (isLive ? 'Live' : 'Code') + '</span>';
                info.insertBefore(head, info.firstChild);
            }

            return {
                index: idx,
                num: numStr,
                id: card.getAttribute('data-project') || '',
                title: titleText,
                desc: p ? p.textContent.trim() : '',
                tags: tags,
                links: links,
                isLive: isLive
            };
        });

        // Build 3D Perspective Stage
        var activeStageIdx = 0;
        var stageViewport = document.createElement('div');
        stageViewport.className = 'prj-stage-viewport';
        var stageCards = prjEntries.map(function(entry) {
            var el = document.createElement('article');
            el.className = 'prj-stage-card';
            el.innerHTML =
                '<div class="prj-card-head"><span class="prj-num">PRJ / ' + entry.num + '</span><span class="prj-status' + (entry.isLive ? ' is-live' : '') + '"><span class="prj-status-dot"></span>' + (entry.isLive ? 'Live' : 'Code') + '</span></div>' +
                '<h4>' + entry.title + '</h4>' +
                '<p>' + entry.desc + '</p>' +
                '<div class="project-tags">' + entry.tags.map(function(t) { return '<span>' + t + '</span>'; }).join('') + '</div>' +
                '<div class="project-links">' + entry.links.map(function(l) {
                    return '<a href="' + l.href + '" target="_blank" class="project-link' + (l.primary ? ' project-link-primary' : '') + '">' + l.text + '</a>';
                }).join('') + '</div>';
            el.addEventListener('click', function(e) {
                if (e.target.closest('a')) return;
                if (activeStageIdx !== entry.index) {
                    setStageIndex(entry.index);
                }
            });
            stageViewport.appendChild(el);
            return el;
        });

        var stageControls = document.createElement('div');
        stageControls.className = 'prj-stage-controls';
        stageControls.innerHTML =
            '<div class="prj-stage-nav">' +
                '<button type="button" class="prj-stage-btn" id="prjStagePrev">\u2190 Prev</button>' +
                '<span class="prj-stage-counter" id="prjStageCounter">01 / ' + prjEntries.length + '</span>' +
                '<button type="button" class="prj-stage-btn" id="prjStageNext">Next \u2192</button>' +
            '</div>' +
            '<div class="prj-stage-dots" id="prjStageDots"></div>';
        prjStageView.appendChild(stageViewport);
        prjStageView.appendChild(stageControls);

        var stageCounterEl = document.getElementById('prjStageCounter');
        var stageDotsWrap = document.getElementById('prjStageDots');
        var stageDots = prjEntries.map(function(entry) {
            var d = document.createElement('button');
            d.type = 'button';
            d.className = 'prj-stage-dot';
            d.textContent = entry.num;
            d.addEventListener('click', function() { setStageIndex(entry.index); });
            stageDotsWrap.appendChild(d);
            return d;
        });

        function setStageIndex(next) {
            var total = prjEntries.length;
            activeStageIdx = ((next % total) + total) % total;
            stageCards.forEach(function(card, idx) {
                card.classList.remove('is-active', 'is-prev', 'is-next', 'is-far-prev', 'is-far-next', 'is-hidden-card');
                var diff = idx - activeStageIdx;
                if (diff > total / 2) diff -= total;
                if (diff < -total / 2) diff += total;
                if (diff === 0) card.classList.add('is-active');
                else if (diff === -1) card.classList.add('is-prev');
                else if (diff === 1) card.classList.add('is-next');
                else if (diff === -2) card.classList.add('is-far-prev');
                else if (diff === 2) card.classList.add('is-far-next');
                else card.classList.add('is-hidden-card');
            });
            stageDots.forEach(function(d, idx) {
                d.classList.toggle('is-active', idx === activeStageIdx);
            });
            if (stageCounterEl) {
                stageCounterEl.textContent = prjEntries[activeStageIdx].num + ' / ' + (total < 10 ? '0' : '') + total;
            }
        }

        document.getElementById('prjStagePrev').addEventListener('click', function() { setStageIndex(activeStageIdx - 1); });
        document.getElementById('prjStageNext').addEventListener('click', function() { setStageIndex(activeStageIdx + 1); });
        setStageIndex(0);

        // Build Editorial Index Matrix
        prjEntries.forEach(function(entry) {
            var row = document.createElement('div');
            row.className = 'prj-idx-row';
            row.innerHTML =
                '<span class="prj-idx-no">' + entry.num + '</span>' +
                '<div class="prj-idx-title">' + entry.title + '</div>' +
                '<div class="prj-idx-desc">' + entry.desc + '</div>' +
                '<div class="prj-idx-actions">' + entry.links.map(function(l) {
                    return '<a href="' + l.href + '" target="_blank" class="project-link">' + l.text + '</a>';
                }).join('') + '</div>';
            prjIndexView.appendChild(row);
        });

        // View Switcher Controller
        if (prjSwitch) {
            var pvBtns = Array.prototype.slice.call(prjSwitch.querySelectorAll('.pv-btn'));
            pvBtns.forEach(function(btn) {
                btn.addEventListener('click', function() {
                    var view = btn.dataset.view;
                    projectsSec.setAttribute('data-view', view);
                    pvBtns.forEach(function(b) {
                        b.setAttribute('aria-pressed', String(b === btn));
                    });
                    prjGridView.classList.toggle('is-hidden', view !== 'spatial');
                    prjStageView.classList.toggle('is-hidden', view !== 'stage');
                    prjIndexView.classList.toggle('is-hidden', view !== 'index');
                });
            });
        }
    }

})();
