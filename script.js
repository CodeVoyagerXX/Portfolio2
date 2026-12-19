/**
 * DEV_ARCHITECT - Cyber Portfolio Script
 * Consolidated interactive scripts and event listeners.
 */

// ==========================================
// FEATURED & INTERNSHIP PROJECTS DATA
// ==========================================
const FEATURED_PROJECTS = [
    {
        id: "devassist",
        title: "DevAssist — Private AI Developer Assistant",
        category: "Featured Project",
        date: "2026",
        shortDesc: "Role-aware RAG & AI coding assistant: ask questions over your team's docs with citations, fix code side-by-side with line-level diffs, and get Slack alerts.",
        fullDesc: "Built a private, role-aware RAG and AI coding assistant with Next.js 16 and Supabase (Auth, PostgreSQL, pgvector, Row-Level Security, Edge Functions, pg_cron). Teams upload their own PDFs and Markdown docs, ask questions with clickable source citations and honest \"I don't know\" refusals, and fix code in a Monaco side-by-side diff editor with per-hunk accept/reject and saved versions. Gemini streams answers with automatic fallback to Groq on rate limits or outages, daily token budgets are enforced per user, and wrong answers, provider outages and budget caps are triaged and posted to Slack. Admins get an org-wide dashboard and an alerts console.",
        technologies: ["Next.js 16", "TypeScript", "Supabase", "PostgreSQL", "pgvector", "Row-Level Security", "Edge Functions", "Google Gemini", "Groq", "Monaco Editor", "Zod", "Slack Webhooks"],
        image: "images/projects/devassist.svg",
        tags: ["Full-Stack", "AI", "Backend"],
        caseStudy: {
            challenge: "Teams needed an AI assistant that answers only from their own private documentation, cites its sources, refuses instead of guessing, and stays reliable when a free-tier AI provider rate-limits or goes down.",
            approach: [
                "pgvector retrieval filtered per project under Row-Level Security; zero matching chunks returns an honest refusal without calling the model",
                "Retrieved excerpts wrapped in documentation tags with prompt-injection guards; Gemini streams answers and falls back to Groq on 429, auth, 5xx or connection errors",
                "Monaco side-by-side diff editor driven by schema-validated line-range edits, with per-hunk accept/reject and version history",
                "Alerts saved to the database before Slack dispatch, with deduplicated outage and daily token-limit alerts so Slack failures never break chat",
                "SECURITY DEFINER admin RPC and database triggers to block role escalation and usage tampering, plus an admin dashboard and alerts console"
            ],
            outcome: "Scored 15/15 on a live end-to-end RAG evaluation (factual, multi-document, refusal and prompt-injection questions) and passed all 7 unit tests plus API and role-based access suites."
        },
        links: []
    },
    {
        id: "sobaa",
        title: "Sobaa — Live Cricket Scoring & Tournament Management System",
        category: "Featured Project",
        date: "August 2026 – Ongoing",
        shortDesc: "Real-time Next.js cricket platform for tournament management, match administration, and live fan updates with interactive scoring console.",
        fullDesc: "Built a real-time Next.js cricket platform for tournament management, match administration, and live fan updates. Developed an interactive scoring console with ball-by-ball tracking, over management, undo support, and live statistics. Engineered a Node.js/Express backend using Prisma, PostgreSQL, JWT, and Socket.io for instant viewer synchronization.",
        technologies: ["Next.js", "Node.js", "Express", "TypeScript", "PostgreSQL", "Prisma", "Socket.io", "Docker"],
        image: "images/projects/sobaa.svg",
        tags: ["Full-Stack", "Real-time", "Backend"],
        caseStudy: {
            challenge: "Tournament organisers needed to run matches and push ball-by-ball scores to fans instantly, without anyone updating a scoreboard by hand.",
            approach: [
                "Next.js scoring console with ball-by-ball tracking, over management and undo support",
                "Node.js/Express API with Prisma, PostgreSQL and JWT-secured admin access",
                "Socket.io channels that sync every delivery to viewers instantly",
                "Dockerised services for consistent deployments"
            ],
            outcome: "Live at sobaa.lk: organisers score from one console while fans follow live statistics."
        },
        links: [
            { label: "View Live Demo (sobaa.lk)", url: "https://sobaa.lk", icon: "language" },
            { label: "View Netlify Demo", url: "https://sobaa.netlify.app", icon: "open_in_new" }
        ]
    },
    {
        id: "sanction-guard",
        title: "Sanction Guard — Sanction Screening System",
        category: "Featured Project",
        date: "January 2025",
        shortDesc: "Real-time sanction screening system using Node.js & MongoDB with name-matching algorithms, AWS EC2, and Elasticsearch search.",
        fullDesc: "Built a real-time sanction screening system using Node.js and MongoDB, implementing name-matching algorithms against global watchlists. Deployed on AWS EC2 with Elasticsearch for efficient data retrieval and real-time search. Developed a React-based UI for live monitoring and instant compliance checks.",
        technologies: ["Express.js", "React", "AWS EC2", "CloudFront", "Vercel", "MongoDB", "Elasticsearch"],
        image: "images/projects/sanction-guard.svg",
        tags: ["Full-Stack", "Backend", "Cloud"],
        caseStudy: {
            challenge: "Compliance checks against global sanctions watchlists have to be fast and tolerant of spelling variations in names.",
            approach: [
                "Name-matching algorithms in Node.js against global watchlists stored in MongoDB",
                "Elasticsearch for efficient retrieval and real-time search",
                "Deployed on AWS EC2 with CloudFront",
                "React UI for live monitoring and instant checks"
            ],
            outcome: "Real-time screening with instant compliance checks from a live monitoring dashboard."
        },
        links: [
            { label: "Watch Demo (YouTube)", url: "https://youtu.be/oNIUQwlQC0k?si=7-GMq2MIsR1xNLE6", icon: "play_circle" }
        ]
    },
    {
        id: "tourism-sites",
        title: "Tourism Sites — Travelers SriLanka & Sri Lanka Tour Plan",
        category: "Featured Project",
        date: "April 2025",
        shortDesc: "Interactive Next.js tour platform with user auth, dynamic itinerary management, Supabase integration, and Cloudinary media storage.",
        fullDesc: "Built an interactive Next.js frontend with user authentication, dynamic itinerary management, and an admin dashboard for live content updates. Utilized Supabase to securely manage tour packages and Cloudinary for media storage and optimized image and video vlog uploads.",
        technologies: ["Next.js", "Node.js", "Supabase", "Cloudinary", "Tailwind CSS", "Netlify"],
        image: "images/projects/tourism-sites.svg",
        tags: ["Full-Stack", "Frontend"],
        caseStudy: {
            challenge: "Tour operators needed to publish and update packages, itineraries and travel vlogs without touching code.",
            approach: [
                "Next.js frontend with user authentication and dynamic itinerary management",
                "Admin dashboard for live content updates",
                "Supabase to securely manage tour packages",
                "Cloudinary for optimised image and video vlog uploads"
            ],
            outcome: "Two live tourism sites, both managed through the admin dashboard."
        },
        links: [
            { label: "Visit Sri Lanka Tour Plan", url: "https://www.srilankatourplan.com/", icon: "language" },
            { label: "Visit Travelers SriLanka", url: "https://travelerssrilanka.netlify.app", icon: "open_in_new" }
        ]
    },
    {
        id: "event-ticketing",
        title: "Real-Time Event Ticketing System",
        category: "Featured Project",
        date: "December 2024",
        shortDesc: "Full-stack cinema ticket booking engine featuring a real-time React UI and multi-threaded Spring Boot REST API using OOP principles.",
        fullDesc: "Developed a full-stack cinema ticket booking system featuring a real-time React UI and a Spring Boot REST API using OOP principles. Engineered multi-threaded backend logic with synchronized ticket allocation to ensure thread-safe data integrity under concurrent loads.",
        technologies: ["Spring Boot", "React.js", "Java", "REST API", "Multi-threading", "Concurrency", "OOP"],
        image: "images/projects/event-ticketing.svg",
        tags: ["Full-Stack", "Backend", "Real-time"],
        caseStudy: {
            challenge: "When many customers book the same show at once, tickets can be allocated twice unless the backend is thread-safe.",
            approach: [
                "Spring Boot REST API designed with OOP principles",
                "Multi-threaded backend with synchronised ticket allocation",
                "Real-time React UI reflecting availability as it changes"
            ],
            outcome: "Thread-safe booking that keeps ticket data consistent under concurrent load."
        },
        links: []
    },
    {
        id: "gold-price-monitor",
        title: "Gold Price Monitor — Custom WordPress Plugin & Financial Data Tracker",
        category: "Featured Project",
        date: "February 2026",
        shortDesc: "Custom WordPress plugin using OOP PHP, JS & AJAX to aggregate gold market rates from five sources with automated caching & calculator.",
        fullDesc: "Developed a custom WordPress plugin using OOP PHP, JavaScript, and AJAX to aggregate and display real-time gold market rates from five sources with automated caching. Built an interactive karat value calculator, smart price comparison tables, and admin controls featuring CSV bulk import, manual override systems, and secure nonce verification.",
        technologies: ["PHP", "WordPress", "Pandas", "Beautiful Soup", "Selenium", "lxml", "AJAX", "Python", "REST APIs", "Transient API"],
        image: "images/projects/gold-price-monitor.svg",
        tags: ["WordPress/PHP", "Backend"],
        caseStudy: {
            challenge: "Gold buyers compare rates across many sources that change constantly.",
            approach: [
                "OOP PHP WordPress plugin using AJAX to aggregate rates from five sources",
                "Automated caching with the WordPress Transient API",
                "Interactive karat value calculator and price comparison tables",
                "Admin controls: CSV bulk import, manual overrides and nonce verification"
            ],
            outcome: "One self-updating page with rates from five sources, plus admin tools to correct or bulk-load data."
        },
        links: []
    }
];

const INTERNSHIP_PROJECTS = [
    {
        id: "exotic-aqua",
        title: "Exotic Aqua — E-commerce & Dashboard Redesign",
        company: "Uvexzon",
        role: "Software Engineering Intern",
        date: "July 2025 – July 2026",
        shortDesc: "Spearheaded complete UI redesign and optimized core dashboard features within a full-stack MERN architecture.",
        fullDesc: "Spearheaded a complete UI redesign, improving cross-device responsiveness and UX. Implemented and optimized core dashboard features within a full-stack MERN architecture.",
        technologies: ["React", "Vite", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "Socket.io"],
        image: "images/projects/exotic-aqua.svg",
        tags: ["Full-Stack", "Frontend"],
        caseStudy: {
            challenge: "The e-commerce store and its dashboard didn't work well across devices.",
            approach: [
                "Complete UI redesign focused on cross-device responsiveness and UX",
                "Implemented and optimised core dashboard features in a MERN stack"
            ],
            outcome: "A redesigned store and dashboard with improved responsiveness and UX."
        },
        links: []
    },
    {
        id: "uea-website",
        title: "UEA Website — Corporate Web Platform",
        company: "Uvexzon",
        role: "Software Engineering Intern",
        date: "July 2025 – July 2026",
        shortDesc: "Integrated React/Vite frontend with Node.js backend via secure RESTful APIs and structured MongoDB data flows.",
        fullDesc: "Integrated the React/Vite frontend with the Node.js backend through secure RESTful APIs. Enhanced responsiveness, structured MongoDB data flows, and closed endpoint gaps.",
        technologies: ["React", "Vite", "Framer Motion", "Node.js", "Express.js", "MongoDB", "JWT", "Cloudinary"],
        image: "images/projects/uea-website.svg",
        tags: ["Full-Stack", "Backend"],
        caseStudy: {
            challenge: "The corporate site's React frontend and Node.js backend weren't fully connected, with gaps in the API.",
            approach: [
                "Integrated the React/Vite frontend with the Node.js backend through secure RESTful APIs",
                "Structured MongoDB data flows and closed endpoint gaps",
                "Improved responsiveness across the site"
            ],
            outcome: "A fully connected, responsive corporate platform."
        },
        links: []
    },
    {
        id: "wit-blog",
        title: "WIT Blog — Client UI & Admin Dashboard",
        company: "Uvexzon",
        role: "Software Engineering Intern",
        date: "July 2025 – July 2026",
        shortDesc: "Client-facing UI and admin dashboard project completed as part of software engineering internship.",
        fullDesc: "Client-facing UI and admin dashboard project completed as part of my software engineering internship.",
        technologies: ["Next.js", "PostgreSQL", "Supabase", "Netlify", "Linux"],
        image: "images/projects/wit-blog.svg",
        tags: ["Full-Stack", "Frontend"],
        caseStudy: {
            challenge: "The blog needed a polished reader-facing UI and a dashboard for publishing.",
            approach: [
                "Client-facing UI built with Next.js",
                "Admin dashboard backed by Supabase and PostgreSQL",
                "Deployed on Netlify"
            ]
        },
        links: []
    }
];

const PRELOADER_STORAGE_KEY = 'chavishka_preloader_seen';
const PRELOADER_MAX_MS = 800;

function prefersReducedMotion() {
    return Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
}

document.addEventListener('DOMContentLoaded', () => {
    initPreloader();
    initTypewriter();
    initNavScrollTracker();
    initSmoothScroll();
    initProjectsModule();
    initProjectModal();
    initContactForm();
    initAOS();
});

let isFontLoaded = false;

function markFontsLoaded() {
    if (isFontLoaded) return;
    isFontLoaded = true;
    document.documentElement.classList.add('fonts-loaded');
}

if ('fonts' in document) {
    document.fonts.ready.then(markFontsLoaded);
} else {
    markFontsLoaded();
}

window.addEventListener('load', markFontsLoaded);
// Ensure icon font FOUT guard never stays hidden if fonts fail or stall
setTimeout(markFontsLoaded, 1200);

/**
 * Preloader Boot Animation Sequence
 * Shown only once per session and hard-capped at ~800ms.
 */
function initPreloader() {
    const preloader = document.getElementById('cyber-preloader');
    if (!preloader) return;

    let alreadySeen = false;
    try {
        alreadySeen = sessionStorage.getItem(PRELOADER_STORAGE_KEY) === '1';
    } catch (_) {
        alreadySeen = false;
    }

    if (alreadySeen || prefersReducedMotion()) {
        preloader.style.display = 'none';
        return;
    }

    const progressBar = document.getElementById('loader-progress-bar');
    const percentText = document.getElementById('loader-percentage');
    const statusText = document.getElementById('loader-status-text');

    const bootMessages = [
        "> MOUNTING_CORE_MODULES...",
        "> INITIALIZING_FULLSTACK_ENGINE...",
        "> LOADING_PROJECT_NODES...",
        "> SYSTEM_READY_WELCOME"
    ];

    const startTime = performance.now();
    const fillDuration = 550;
    let messageIndex = 0;
    let dismissed = false;

    function dismissPreloader() {
        if (dismissed) return;
        dismissed = true;

        try {
            sessionStorage.setItem(PRELOADER_STORAGE_KEY, '1');
        } catch (_) {
            // Ignore storage errors in restricted contexts
        }

        if (progressBar) progressBar.style.width = '100%';
        if (percentText) percentText.textContent = '100%';
        if (statusText) statusText.textContent = bootMessages[bootMessages.length - 1];

        preloader.classList.add('opacity-0', 'pointer-events-none');
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 250);
    }

    function step(now) {
        if (dismissed) return;
        const elapsed = now - startTime;
        const progress = Math.min(100, Math.round((elapsed / fillDuration) * 100));

        if (progressBar) progressBar.style.width = `${progress}%`;
        if (percentText) percentText.textContent = `${progress}%`;

        const msgIdx = Math.min(
            bootMessages.length - 1,
            Math.floor((progress / 100) * (bootMessages.length - 1))
        );
        if (msgIdx !== messageIndex && statusText) {
            messageIndex = msgIdx;
            statusText.textContent = bootMessages[messageIndex];
        }

        if (elapsed >= PRELOADER_MAX_MS || (progress >= 100 && (isFontLoaded || elapsed >= 650))) {
            dismissPreloader();
            return;
        }

        requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
    setTimeout(dismissPreloader, PRELOADER_MAX_MS);
}

/**
 * Terminal Typewriter Animation Effect
 * Appends characters into Text nodes directly without rewriting innerHTML.
 */
function initTypewriter() {
    const terminal = document.getElementById('typewriter-text');
    if (!terminal) return;

    const cursor = document.createElement('span');
    cursor.className = 'blinking-cursor';

    const announceDone = () => document.dispatchEvent(new CustomEvent('typewriter:done'));

    if (prefersReducedMotion()) {
        terminal.appendChild(cursor);
        announceDone();
        return;
    }

    // Snapshot DOM structure as element enter/exit ops and text segments
    const ops = [];
    function collectOps(node) {
        for (const child of node.childNodes) {
            if (child.nodeType === Node.TEXT_NODE) {
                if (child.nodeValue) {
                    ops.push({ type: 'text', value: child.nodeValue });
                }
            } else if (child.nodeType === Node.ELEMENT_NODE) {
                ops.push({
                    type: 'enter',
                    tagName: child.tagName.toLowerCase(),
                    className: child.className
                });
                collectOps(child);
                ops.push({ type: 'exit' });
            }
        }
    }

    collectOps(terminal);
    terminal.textContent = '';
    terminal.appendChild(cursor);

    const parentStack = [terminal];
    let opIndex = 0;
    let charIndex = 0;
    let activeTextNode = null;

    function typeNext() {
        while (opIndex < ops.length) {
            const currentOp = ops[opIndex];

            if (currentOp.type === 'enter') {
                const el = document.createElement(currentOp.tagName);
                if (currentOp.className) el.className = currentOp.className;
                const parent = parentStack[parentStack.length - 1];
                if (parent === terminal) {
                    terminal.insertBefore(el, cursor);
                } else {
                    parent.appendChild(el);
                }
                parentStack.push(el);
                opIndex++;
                continue;
            }

            if (currentOp.type === 'exit') {
                if (parentStack.length > 1) parentStack.pop();
                opIndex++;
                continue;
            }

            if (currentOp.type === 'text') {
                if (!activeTextNode) {
                    activeTextNode = document.createTextNode('');
                    const parent = parentStack[parentStack.length - 1];
                    if (parent === terminal) {
                        terminal.insertBefore(activeTextNode, cursor);
                    } else {
                        parent.appendChild(activeTextNode);
                    }
                }

                if (charIndex < currentOp.value.length) {
                    const char = currentOp.value.charAt(charIndex);
                    activeTextNode.appendData(char);
                    charIndex++;

                    const delay = char === '\n' ? 140 : Math.random() * 18 + 8;
                    setTimeout(typeNext, delay);
                    return;
                }

                activeTextNode = null;
                charIndex = 0;
                opIndex++;
            }
        }
        announceDone();
    }

    setTimeout(typeNext, 450);
}

/**
 * Navbar Scroll Effect & Active Section Highlighting via IntersectionObserver
 */
function initNavScrollTracker() {
    const navbar = document.querySelector('nav');
    const sentinel = document.getElementById('scroll-sentinel');
    const sections = Array.from(document.querySelectorAll('section[id]'));
    const desktopNavLinks = document.querySelectorAll('nav:not(#mobile-bottom-nav) a[href^="#"]:not(.bg-primary-fixed)');
    const mobileNavItems = document.querySelectorAll('.mobile-nav-item');

    let lastActiveId = null;

    function applyActiveSection(sectionId) {
        if (!sectionId || sectionId === lastActiveId) return;
        lastActiveId = sectionId;
        document.dispatchEvent(new CustomEvent('section:change', { detail: { id: sectionId } }));

        desktopNavLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href === `#${sectionId}`) {
                link.classList.add('text-primary-fixed');
                link.classList.remove('text-on-surface-variant');
            } else if (href && href.startsWith('#')) {
                link.classList.remove('text-primary-fixed');
                link.classList.add('text-on-surface-variant');
            }
        });

        mobileNavItems.forEach(item => {
            const href = item.getAttribute('href');
            const targetId = href ? href.substring(1) : '';
            const isMatch = (targetId === sectionId) || (targetId === 'about' && sectionId === 'hero');

            if (isMatch) {
                item.classList.add('text-primary-fixed', 'bg-primary-fixed/15', 'border', 'border-primary-fixed/30', 'shadow-[0_0_12px_rgba(177,248,0,0.2)]');
                item.classList.remove('text-on-surface-variant/70');
            } else {
                item.classList.remove('text-primary-fixed', 'bg-primary-fixed/15', 'border', 'border-primary-fixed/30', 'shadow-[0_0_12px_rgba(177,248,0,0.2)]');
                item.classList.add('text-on-surface-variant/70');
            }
        });
    }

    if (!('IntersectionObserver' in window)) {
        applyActiveSection('hero');
        return;
    }

    if (navbar && sentinel) {
        const shadowObserver = new IntersectionObserver((entries) => {
            const entry = entries[0];
            if (!entry) return;
            if (entry.isIntersecting) {
                navbar.classList.remove('shadow-[0_0_30px_rgba(182,255,0,0.15)]');
            } else {
                navbar.classList.add('shadow-[0_0_30px_rgba(182,255,0,0.15)]');
            }
        }, { threshold: 0 });

        shadowObserver.observe(sentinel);
    }

    if (sections.length) {
        const visibleSections = new Set();
        const sectionObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                const id = entry.target.getAttribute('id');
                if (!id) return;
                if (entry.isIntersecting) {
                    visibleSections.add(id);
                } else {
                    visibleSections.delete(id);
                }
            });

            if (visibleSections.size > 0) {
                const active = sections.find(sec => visibleSections.has(sec.getAttribute('id')));
                if (active) {
                    applyActiveSection(active.getAttribute('id'));
                }
            }
        }, {
            rootMargin: '-25% 0px -60% 0px',
            threshold: 0
        });

        sections.forEach(section => sectionObserver.observe(section));
        applyActiveSection('hero');
    }
}

/**
 * Smooth Scrolling for Anchor Links (with responsive header offset compensation)
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();

                const headerOffset = window.innerWidth < 640 ? 120 : 140;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: prefersReducedMotion() ? 'auto' : 'smooth'
                });
            }
        });
    });
}

/**
 * Render Featured and Internship Projects dynamically into the DOM
 */
function initProjectsModule() {
    const featuredGrid = document.getElementById('featured-projects-grid');
    const internshipGrid = document.getElementById('internship-projects-grid');

    if (featuredGrid) {
        featuredGrid.innerHTML = FEATURED_PROJECTS.map((proj, idx) => `
            <article class="glass-card rounded-lg overflow-hidden group relative flex flex-col h-[460px] sm:h-full border border-white/10 hover:border-primary-fixed/50 transition-all duration-300 cursor-pointer w-[86%] sm:w-full flex-shrink-0 snap-center" data-project-id="${proj.id}" data-tags="${(proj.tags || []).join('|')}" style="view-transition-name: card-${proj.id}" ${idx === 0 ? 'data-aos="fade-up" data-aos-delay="100"' : ''}>
                <div class="scan-line"></div>
                <div class="relative h-44 sm:h-48 md:h-52 w-full overflow-hidden border-b border-white/10 bg-surface-container-lowest">
                    <div class="absolute inset-0 bg-black/30 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                    <img class="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700 ease-out" alt="${proj.title}" src="${proj.image}" />
                    <div class="absolute top-3 left-3 z-20 flex gap-2">
                        <span class="bg-black/70 border border-primary-fixed/30 text-primary-fixed px-2 py-0.5 font-label-mono text-[10px] sm:text-caption rounded-sm backdrop-blur-sm">${proj.date}</span>
                    </div>
                </div>
                <div class="p-4 sm:p-5 flex flex-col flex-grow justify-between">
                    <div>
                        <h3 class="font-body-lg text-[15px] sm:text-body-lg text-primary font-bold mb-2 group-hover:text-primary-fixed transition-colors flex items-center justify-between">
                            <span>&gt; ${proj.title}</span>
                        </h3>
                        <p class="font-body-md text-[12px] sm:text-caption text-on-surface-variant line-clamp-3 leading-relaxed">
                            ${proj.shortDesc}
                        </p>
                    </div>
                    <div class="mt-auto pt-4 border-t border-white/5">
                        <div class="flex flex-wrap gap-1.5 mb-3">
                            ${proj.technologies.slice(0, 4).map(tech => `<span class="px-2 py-0.5 bg-white/5 border border-white/10 text-on-surface font-label-mono text-[10px] rounded-sm">${tech}</span>`).join('')}
                            ${proj.technologies.length > 4 ? `<span class="px-2 py-0.5 bg-primary-fixed/10 text-primary-fixed font-label-mono text-[10px] rounded-sm">+${proj.technologies.length - 4}</span>` : ''}
                        </div>
                        <button type="button" data-project-id="${proj.id}" class="w-full bg-surface-variant/40 hover:bg-primary-fixed hover:text-[#080d02] text-primary-fixed font-label-mono text-[11px] py-2 px-3 rounded border border-primary-fixed/30 transition-all flex items-center justify-center gap-1.5 font-bold">
                            <span>View Details</span>
                            <span class="material-symbols-outlined text-[14px]">arrow_forward</span>
                        </button>
                    </div>
                </div>
            </article>
        `).join('');
    }

    if (internshipGrid) {
        internshipGrid.innerHTML = INTERNSHIP_PROJECTS.map((proj, idx) => `
            <article class="glass-card rounded-lg overflow-hidden group relative flex flex-col h-[460px] sm:h-full border border-primary-fixed/30 hover:border-primary-fixed transition-all duration-300 cursor-pointer w-[86%] sm:w-full flex-shrink-0 snap-center" data-project-id="${proj.id}" data-tags="${(proj.tags || []).join('|')}" style="view-transition-name: card-${proj.id}" ${idx === 0 ? 'data-aos="fade-up" data-aos-delay="100"' : ''}>
                <div class="scan-line"></div>
                <div class="relative h-44 sm:h-48 md:h-52 w-full overflow-hidden border-b border-white/10 bg-surface-container-lowest">
                    <div class="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                    <img class="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700 ease-out" alt="${proj.title}" src="${proj.image}" />
                    <div class="absolute top-3 left-3 z-20 flex gap-2 flex-wrap">
                        <span class="bg-primary-fixed text-[#080d02] font-label-mono text-[9px] font-bold px-2 py-0.5 rounded-sm shadow">UVEXZON</span>
                        <span class="bg-black/70 border border-white/20 text-on-surface font-label-mono text-[9px] px-2 py-0.5 rounded-sm backdrop-blur-sm">${proj.date}</span>
                    </div>
                </div>
                <div class="p-4 sm:p-5 flex flex-col flex-grow justify-between">
                    <div>
                        <div class="font-label-mono text-[10px] text-primary-fixed font-bold mb-1 flex items-center gap-1">
                            <span class="material-symbols-outlined text-[12px]">domain</span> ${proj.company} • ${proj.role}
                        </div>
                        <h3 class="font-body-lg text-[15px] text-primary font-bold mb-2 group-hover:text-primary-fixed transition-colors">
                            &gt; ${proj.title}
                        </h3>
                        <p class="font-body-md text-[12px] text-on-surface-variant leading-relaxed line-clamp-3">
                            ${proj.shortDesc}
                        </p>
                    </div>
                    <div class="mt-auto pt-4 border-t border-white/5">
                        <div class="flex flex-wrap gap-1.5 mb-3">
                            ${proj.technologies.slice(0, 4).map(tech => `<span class="px-2 py-0.5 bg-primary-fixed/5 border border-primary-fixed/20 text-on-surface font-label-mono text-[10px] rounded-sm">${tech}</span>`).join('')}
                            ${proj.technologies.length > 4 ? `<span class="px-2 py-0.5 bg-primary-fixed/10 text-primary-fixed font-label-mono text-[10px] rounded-sm">+${proj.technologies.length - 4}</span>` : ''}
                        </div>
                        <button type="button" data-project-id="${proj.id}" class="w-full bg-primary-fixed/10 hover:bg-primary-fixed hover:text-[#080d02] text-primary-fixed font-label-mono text-[11px] py-2 px-3 rounded border border-primary-fixed/40 transition-all flex items-center justify-center gap-1.5 font-bold">
                            <span>View Industry Contribution</span>
                            <span class="material-symbols-outlined text-[14px]">arrow_forward</span>
                        </button>
                    </div>
                </div>
            </article>
        `).join('');
    }

    initCarouselDots();
}

/**
 * Render pagination dots and attach scroll listeners for mobile carousels.
 * Dots are rebuilt from the visible (non-filtered) cards, so call
 * refreshCarouselDots() again after the project filter changes.
 */
const CAROUSELS = [
    ['featured-projects-grid', 'featured-carousel-dots'],
    ['internship-projects-grid', 'internship-carousel-dots']
];

function initCarouselDots() {
    CAROUSELS.forEach(([gridId, dotsId]) => setupCarouselPagination(gridId, dotsId));
}

function refreshCarouselDots() {
    CAROUSELS.forEach(([gridId, dotsId]) => renderCarouselDots(gridId, dotsId));
}
window.refreshCarouselDots = refreshCarouselDots;

const DOT_ACTIVE = 'carousel-dot active h-2 w-6 bg-primary-fixed shadow-[0_0_8px_rgba(177,248,0,0.5)] rounded-full transition-all duration-300 cursor-pointer';
const DOT_IDLE = 'carousel-dot h-2 w-2 bg-white/20 hover:bg-white/40 rounded-full transition-all duration-300 cursor-pointer';

function visibleCards(grid) {
    return Array.from(grid.querySelectorAll('article')).filter(card => !card.hidden);
}

function renderCarouselDots(gridId, dotsId) {
    const grid = document.getElementById(gridId);
    const dotsContainer = document.getElementById(dotsId);
    if (!grid || !dotsContainer) return;

    const cards = visibleCards(grid);
    dotsContainer.innerHTML = cards.length > 1 ? cards.map((_, idx) => `
        <button type="button" aria-label="Go to project slide ${idx + 1}" data-slide="${idx}" class="${idx === 0 ? DOT_ACTIVE : DOT_IDLE}"></button>
    `).join('') : '';
}

function setupCarouselPagination(gridId, dotsId) {
    const grid = document.getElementById(gridId);
    const dotsContainer = document.getElementById(dotsId);
    if (!grid || !dotsContainer) return;

    renderCarouselDots(gridId, dotsId);

    dotsContainer.addEventListener('click', (e) => {
        const dot = e.target.closest('.carousel-dot');
        if (!dot) return;
        const card = visibleCards(grid)[Number(dot.dataset.slide)];
        if (card) {
            card.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', inline: 'center', block: 'nearest' });
        }
    });

    let scrollTimeout;
    grid.addEventListener('scroll', () => {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
            const cards = visibleCards(grid);
            if (!cards.length) return;

            const gridRect = grid.getBoundingClientRect();
            const gridCenter = gridRect.left + gridRect.width / 2;

            let closestIdx = 0;
            let minDistance = Infinity;
            cards.forEach((card, idx) => {
                const cardRect = card.getBoundingClientRect();
                const distance = Math.abs(gridCenter - (cardRect.left + cardRect.width / 2));
                if (distance < minDistance) {
                    minDistance = distance;
                    closestIdx = idx;
                }
            });

            dotsContainer.querySelectorAll('.carousel-dot').forEach((dot, idx) => {
                dot.className = idx === closestIdx ? DOT_ACTIVE : DOT_IDLE;
            });
        }, 30);
    }, { passive: true });
}

/**
 * Project case-study modal (native <dialog>)
 * - prev/next buttons and ←/→ keys cycle through every project
 * - the URL becomes #project/<id> so a case study can be shared;
 *   opening that URL lands directly on the project
 */
const ALL_PROJECTS = () => [...FEATURED_PROJECTS, ...INTERNSHIP_PROJECTS];
let currentProjectId = null;

function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

function projectHash(id) {
    return `#project/${id}`;
}

function initProjectModal() {
    const modal = document.getElementById('project-modal');
    if (!modal) return;

    document.getElementById('modal-close-btn')?.addEventListener('click', closeProjectModal);
    document.getElementById('modal-prev')?.addEventListener('click', () => stepProject(-1));
    document.getElementById('modal-next')?.addEventListener('click', () => stepProject(1));
    document.getElementById('modal-copy-link')?.addEventListener('click', () => {
        const url = `${location.origin}${location.pathname}${projectHash(currentProjectId)}`;
        copyText(url, 'Project link copied');
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeProjectModal();
    });

    modal.addEventListener('keydown', (e) => {
        if (e.target.closest('input, textarea')) return;
        if (e.key === 'ArrowRight') { e.preventDefault(); stepProject(1); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); stepProject(-1); }
    });

    modal.addEventListener('close', () => {
        document.body.style.overflow = '';
        currentProjectId = null;
        if (location.hash.startsWith('#project/')) {
            history.replaceState(null, '', location.pathname + location.search);
        }
    });

    // Single delegated click handler for all project cards and buttons
    document.addEventListener('click', (e) => {
        const trigger = e.target.closest('[data-project-id]');
        if (!trigger) return;
        const projId = trigger.getAttribute('data-project-id');
        if (projId) openProjectModal(projId);
    });

    // Deep link: #project/<id>
    const openFromHash = () => {
        const match = location.hash.match(/^#project\/([\w-]+)$/);
        if (match) openProjectModal(match[1]);
    };
    window.addEventListener('hashchange', openFromHash);
    openFromHash();
}

function stepProject(direction) {
    const list = ALL_PROJECTS();
    const idx = list.findIndex(p => p.id === currentProjectId);
    if (idx === -1) return;
    const next = list[(idx + direction + list.length) % list.length];
    openProjectModal(next.id);
}

function setSection(boxId, textId, value) {
    const box = document.getElementById(boxId);
    const text = document.getElementById(textId);
    if (!box || !text) return;
    box.hidden = !value;
    text.textContent = value || '';
}

function openProjectModal(projectId) {
    const list = ALL_PROJECTS();
    const index = list.findIndex(p => p.id === projectId);
    const project = list[index];
    const modal = document.getElementById('project-modal');
    if (!project || !modal) return;

    currentProjectId = project.id;
    const $ = (id) => document.getElementById(id);

    const badge = $('modal-category-badge');
    if (badge) {
        badge.textContent = project.company ? `INDUSTRY EXPERIENCE // ${project.company.toUpperCase()}` : 'FEATURED PROJECT';
    }
    if ($('modal-counter')) $('modal-counter').textContent = `${String(index + 1).padStart(2, '0')} / ${String(list.length).padStart(2, '0')}`;
    if ($('modal-date-badge')) $('modal-date-badge').textContent = project.date;

    const image = $('modal-image');
    if (image) {
        image.src = project.image;
        image.alt = project.title;
    }

    if ($('modal-title')) $('modal-title').textContent = project.title;

    const subtitle = $('modal-subtitle');
    if (subtitle) {
        subtitle.textContent = project.company ? `Company: ${project.company} | Role: ${project.role}` : '';
        subtitle.classList.toggle('hidden', !project.company);
    }

    if ($('modal-description')) $('modal-description').textContent = project.fullDesc;

    const cs = project.caseStudy || {};
    setSection('modal-challenge-box', 'modal-challenge', cs.challenge);
    setSection('modal-outcome-box', 'modal-outcome', cs.outcome);
    const approachBox = $('modal-approach-box');
    const approach = $('modal-approach');
    if (approachBox && approach) {
        const steps = cs.approach || [];
        approachBox.hidden = steps.length === 0;
        approach.innerHTML = steps.map(step => `<li>${escapeHtml(step)}</li>`).join('');
    }
    // Challenge alone shouldn't stretch half-width
    $('modal-challenge-box')?.classList.toggle('md:col-span-2', !cs.outcome);
    $('modal-outcome-box')?.classList.toggle('md:col-span-2', !cs.challenge);

    const techTags = $('modal-tech-tags');
    if (techTags) {
        techTags.innerHTML = project.technologies.map(tech =>
            `<span class="px-2.5 py-1 bg-surface-variant/50 border border-primary-fixed/30 text-primary-fixed font-label-mono text-[11px] rounded">${escapeHtml(tech)}</span>`
        ).join('');
    }

    const linksContainer = $('modal-links-container');
    const linksButtons = $('modal-links-buttons');
    if (linksContainer && linksButtons) {
        const links = project.links || [];
        linksButtons.innerHTML = links.map(link => `
            <a href="${escapeHtml(link.url)}" target="_blank" rel="noopener" class="bg-primary-fixed text-[#080d02] font-bold font-label-mono text-[12px] px-4 py-2.5 rounded hover:glow-primary transition-all flex items-center gap-2">
                <span class="material-symbols-outlined text-[16px]">${escapeHtml(link.icon || 'open_in_new')}</span>
                <span>${escapeHtml(link.label)}</span>
            </a>
        `).join('');
        linksContainer.classList.toggle('hidden', links.length === 0);
    }

    const prev = list[(index - 1 + list.length) % list.length];
    const next = list[(index + 1) % list.length];
    if ($('modal-prev-title')) $('modal-prev-title').textContent = prev.title.split(' — ')[0];
    if ($('modal-next-title')) $('modal-next-title').textContent = next.title.split(' — ')[0];

    $('modal-scroll')?.scrollTo(0, 0);
    if (location.hash !== projectHash(project.id)) {
        history.replaceState(null, '', projectHash(project.id));
    }

    document.body.style.overflow = 'hidden';
    if (!modal.open) modal.showModal();
}

function closeProjectModal() {
    const modal = document.getElementById('project-modal');
    if (modal && modal.open) modal.close();
}

window.openProjectModal = openProjectModal;
window.closeProjectModal = closeProjectModal;

/**
 * Clipboard helper with toast feedback (toast UI lives in features.js)
 */
function copyText(text, message) {
    const done = () => window.showToast?.(message || 'Copied to clipboard');
    if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(text).then(done, () => window.prompt('Copy this:', text));
    } else {
        window.prompt('Copy this:', text);
    }
}
window.copyText = copyText;

/**
 * Interactive Contact Form Handling (Formspree async fetch submission)
 */
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');
    const submitBtn = document.getElementById('contact-submit-btn');

    if (!contactForm) return;

    const defaultBtnHtml = submitBtn ? submitBtn.innerHTML : '';

    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const name = document.getElementById('contact-name').value.trim();
        const email = document.getElementById('contact-email').value.trim();
        const message = document.getElementById('contact-message').value.trim();

        if (!name || !email || !message) {
            showStatus('> ERROR: Please fill in all required fields.', 'bg-red-950/60', 'text-red-400', 'border-red-500/40');
            return;
        }

        const endpoint = contactForm.getAttribute('action') || '';
        if (!endpoint || endpoint.includes('YOUR_FORMSPREE_ID')) {
            showStatus(
                '> CONFIG_REQUIRED: Form endpoint is not configured yet. Please email schavishka979@gmail.com directly.',
                'bg-red-950/60',
                'text-red-400',
                'border-red-500/40'
            );
            return;
        }

        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = `<span class="material-symbols-outlined text-[18px] animate-spin">sync</span> <span>TRANSMITTING...</span>`;
        }

        try {
            const response = await fetch(endpoint, {
                method: 'POST',
                body: new FormData(contactForm),
                headers: {
                    Accept: 'application/json'
                }
            });

            if (response.ok) {
                showStatus(
                    '> TRANSMISSION_SUCCESSFUL: Your message has been sent. I will get back to you soon.',
                    'bg-primary-fixed/10',
                    'text-primary-fixed',
                    'border-primary-fixed/40'
                );
                contactForm.reset();

                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = `<span class="material-symbols-outlined text-[18px]">check_circle</span> <span>MESSAGE SENT</span>`;
                    setTimeout(() => {
                        submitBtn.innerHTML = defaultBtnHtml;
                    }, 3000);
                }
            } else {
                const data = await response.json().catch(() => null);
                const errMsg = data && Array.isArray(data.errors)
                    ? data.errors.map(err => err.message).join(', ')
                    : 'Unable to send message right now.';
                throw new Error(errMsg);
            }
        } catch (err) {
            showStatus(
                `> TRANSMISSION_FAILED: ${err.message} Please email schavishka979@gmail.com directly.`,
                'bg-red-950/60',
                'text-red-400',
                'border-red-500/40'
            );
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.innerHTML = defaultBtnHtml;
            }
        }
    });

    function showStatus(text, bgClass, textClass, borderClass) {
        if (!formStatus) return;
        formStatus.className = `p-3.5 rounded font-label-mono text-[12px] border ${bgClass} ${textClass} ${borderClass} transition-all duration-300`;
        formStatus.textContent = text;
        formStatus.classList.remove('hidden');
    }
}

/**
 * High-performance IntersectionObserver AOS Scroll Animation Engine
 * Adds html.js only when JS + IntersectionObserver run and reduced motion is off.
 */
function initAOS() {
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
        return;
    }

    const aosElements = document.querySelectorAll('[data-aos]');
    if (!aosElements.length) return;

    document.documentElement.classList.add('js');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = parseInt(entry.target.getAttribute('data-aos-delay') || '0', 10);
                setTimeout(() => {
                    entry.target.classList.add('aos-animate');
                }, Number.isNaN(delay) ? 0 : delay);
                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        rootMargin: '0px 0px -40px 0px',
        threshold: 0.08
    });

    aosElements.forEach(el => observer.observe(el));
}
