/**
 * DEV_ARCHITECT - Cyber Portfolio Script
 * Consolidated interactive scripts and event listeners.
 */

// ==========================================
// FEATURED & INTERNSHIP PROJECTS DATA
// ==========================================
const FEATURED_PROJECTS = [
    {
        id: "sobaa",
        title: "Sobaa — Live Cricket Scoring & Tournament Management System",
        category: "Featured Project",
        date: "August 2026",
        shortDesc: "Real-time Next.js cricket platform for tournament management, match administration, and live fan updates with interactive scoring console.",
        fullDesc: "Built a real-time Next.js cricket platform for tournament management, match administration, and live fan updates. Developed an interactive scoring console with ball-by-ball tracking, over management, undo support, and live statistics. Engineered a Node.js/Express backend using Prisma, PostgreSQL, JWT, and Socket.io for instant viewer synchronization.",
        technologies: ["Next.js", "Node.js", "Express", "TypeScript", "PostgreSQL", "Prisma", "Socket.io", "Docker"],
        image: "images/sobaa_cricket_app.png",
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
        image: "images/sanction_guard_app_1787601943937.png",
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
        image: "images/tourism_itinerary_app_1787601896158.png",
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
        image: "images/event_ticketing_app_1787601994705.png",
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
        image: "images/gold_price_monitor_app.png",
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
        image: "images/exotic_aqua_app.png",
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
        image: "images/uea_website_app.png",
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
        image: "images/wit_blog_app.png",
        links: []
    }
];

document.addEventListener('DOMContentLoaded', () => {
    console.log('DEV_ARCHITECT System Initialized.');

    // ==========================================
    // 0. PRELOADER BOOT ANIMATION
    // ==========================================
    initPreloader();

    // ==========================================
    // 1. TERMINAL TYPEWRITER EFFECT
    // ==========================================
    initTypewriter();

    // ==========================================
    // 2. NAVBAR SCROLL & ACTIVE LINK TRACKER
    // ==========================================
    initNavScrollTracker();

    // ==========================================
    // 3. SMOOTH SCROLLING FOR NAVIGATION LINKS
    // ==========================================
    initSmoothScroll();

    // ==========================================
    // 4. FEATURED & INTERNSHIP PROJECTS MODULE
    // ==========================================
    initProjectsModule();

    // ==========================================
    // 5. PROJECT DETAILS MODAL LISTENERS
    // ==========================================
    initProjectModal();

    // ==========================================
    // 6. CONTACT FORM HANDLING
    // ==========================================
    initContactForm();

    // ==========================================
    // 7. AOS SCROLL REVEAL ANIMATIONS
    // ==========================================
    initAOS();
});

let isFontLoaded = false;

function markFontsLoaded() {
    isFontLoaded = true;
    document.documentElement.classList.add('fonts-loaded');
}

if ('fonts' in document) {
    document.fonts.ready.then(markFontsLoaded);
} else {
    markFontsLoaded();
}

window.addEventListener('load', markFontsLoaded);

/**
 * Preloader Boot Animation Sequence
 */
function initPreloader() {
    const preloader = document.getElementById('cyber-preloader');
    const progressBar = document.getElementById('loader-progress-bar');
    const percentText = document.getElementById('loader-percentage');
    const statusText = document.getElementById('loader-status-text');

    if (!preloader) return;

    const bootMessages = [
        "> MOUNTING_CORE_MODULES...",
        "> INITIALIZING_FULLSTACK_ENGINE...",
        "> LOADING_PROJECT_NODES...",
        "> SYNCING_ICON_FONTS...",
        "> SYSTEM_READY_WELCOME"
    ];

    let progress = 0;
    let messageIndex = 0;

    const interval = setInterval(() => {
        // Hold at 88% until web fonts and icons finish loading
        if (progress < 88 || isFontLoaded) {
            progress += Math.floor(Math.random() * 5) + 3;
        }

        if (progress > 100) progress = 100;

        if (progressBar) progressBar.style.width = `${progress}%`;
        if (percentText) percentText.textContent = `${progress}%`;

        const msgThreshold = Math.floor((progress / 100) * (bootMessages.length - 1));
        if (msgThreshold !== messageIndex && msgThreshold < bootMessages.length) {
            messageIndex = msgThreshold;
            if (statusText) statusText.textContent = bootMessages[messageIndex];
        }

        if (progress >= 100 && isFontLoaded) {
            clearInterval(interval);
            setTimeout(() => {
                preloader.classList.add('opacity-0', 'pointer-events-none');
                setTimeout(() => {
                    preloader.style.display = 'none';
                }, 600);
            }, 300);
        }
    }, 55);
}

/**
 * Terminal Typewriter Animation Effect
 * Types out the initial setup code block char-by-char with HTML tag preservation.
 */
function initTypewriter() {
    const terminal = document.getElementById('typewriter-text');
    if (!terminal) return;

    const fullHtml = terminal.innerHTML;
    terminal.innerHTML = '<span class="blinking-cursor"></span>';

    let i = 0;
    let isTag = false;
    let currentText = '';
    let isEntity = false;

    function typeWriter() {
        if (i < fullHtml.length) {
            const char = fullHtml.charAt(i);
            currentText += char;

            if (char === '<') isTag = true;
            if (char === '>') isTag = false;
            if (char === '&' && !isTag) isEntity = true;
            if (char === ';' && isEntity) isEntity = false;

            terminal.innerHTML = currentText + '<span class="blinking-cursor"></span>';
            i++;

            let delay = 0;
            if (!isTag && !isEntity) {
                delay = Math.random() * 20 + 10;
                if (char === '\n') delay = 180;
            }

            if (isTag || isEntity) {
                typeWriter();
            } else {
                setTimeout(typeWriter, delay);
            }
        } else {
            terminal.innerHTML = currentText + '<span class="blinking-cursor"></span>';
        }
    }

    // Delay start for natural loading experience
    setTimeout(typeWriter, 600);
}

/**
 * Navbar Scroll Effect & Active Section Highlighting
 */
function initNavScrollTracker() {
    const navbar = document.querySelector('nav');
    const sections = document.querySelectorAll('section[id]');
    const desktopNavLinks = document.querySelectorAll('nav:not(#mobile-bottom-nav) a[href^="#"]:not(.bg-primary-fixed)');
    const mobileNavItems = document.querySelectorAll('.mobile-nav-item');

    function updateActiveLinks() {
        // Sticky Navbar Depth Shadow
        if (window.scrollY > 40) {
            if (navbar) navbar.classList.add('shadow-[0_0_30px_rgba(182,255,0,0.15)]');
        } else {
            if (navbar) navbar.classList.remove('shadow-[0_0_30px_rgba(182,255,0,0.15)]');
        }

        // Active Link Highlighting
        let currentSectionId = 'hero';
        const scrollPosition = window.scrollY + 220;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        // Update Desktop Links
        desktopNavLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href === `#${currentSectionId}`) {
                link.classList.add('text-primary-fixed', 'border-b-2', 'border-primary-fixed');
                link.classList.remove('text-on-surface-variant');
            } else if (href.startsWith('#')) {
                link.classList.remove('text-primary-fixed', 'border-b-2', 'border-primary-fixed');
                link.classList.add('text-on-surface-variant');
            }
        });

        // Update Mobile Bottom Nav Links
        mobileNavItems.forEach(item => {
            const href = item.getAttribute('href');
            const targetId = href ? href.substring(1) : '';

            // Match section id or profile/about alias
            const isMatch = (targetId === currentSectionId) || (targetId === 'about' && currentSectionId === 'hero');

            if (isMatch) {
                item.classList.add('text-primary-fixed', 'bg-primary-fixed/15', 'border', 'border-primary-fixed/30', 'shadow-[0_0_12px_rgba(177,248,0,0.2)]');
                item.classList.remove('text-on-surface-variant/70');
            } else {
                item.classList.remove('text-primary-fixed', 'bg-primary-fixed/15', 'border', 'border-primary-fixed/30', 'shadow-[0_0_12px_rgba(177,248,0,0.2)]');
                item.classList.add('text-on-surface-variant/70');
            }
        });
    }

    window.addEventListener('scroll', updateActiveLinks);
    updateActiveLinks();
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

                // 120px for mobile (< 640px), 140px for larger screens (>= 640px)
                const headerOffset = window.innerWidth < 640 ? 120 : 140;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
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
            <article class="glass-card rounded-lg overflow-hidden group relative flex flex-col h-[460px] sm:h-full border border-white/10 hover:border-primary-fixed/50 transition-all duration-300 cursor-pointer w-[86%] sm:w-full flex-shrink-0 snap-center" data-project-id="${proj.id}" onclick="openProjectModal('${proj.id}')" ${idx === 0 ? 'data-aos="fade-up" data-aos-delay="100"' : ''}>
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
                        <button type="button" data-project-id="${proj.id}" onclick="event.stopPropagation(); openProjectModal('${proj.id}')" class="w-full bg-surface-variant/40 hover:bg-primary-fixed hover:text-[#080d02] text-primary-fixed font-label-mono text-[11px] py-2 px-3 rounded border border-primary-fixed/30 transition-all flex items-center justify-center gap-1.5 font-bold">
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
            <article class="glass-card rounded-lg overflow-hidden group relative flex flex-col h-[460px] sm:h-full border border-primary-fixed/30 hover:border-primary-fixed transition-all duration-300 cursor-pointer w-[86%] sm:w-full flex-shrink-0 snap-center" data-project-id="${proj.id}" onclick="openProjectModal('${proj.id}')" ${idx === 0 ? 'data-aos="fade-up" data-aos-delay="100"' : ''}>
                <div class="scan-line"></div>
                <div class="relative h-44 sm:h-48 md:h-52 w-full overflow-hidden border-b border-white/10 bg-surface-container-lowest">
                    <div class="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                    <img class="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700 ease-out" alt="${proj.title}" src="${proj.image}" />
                    <div class="absolute top-3 left-3 z-20 flex gap-2 flex-wrap">
                        <span class="bg-primary-fixed text-[#080d02] font-label-mono text-[9px] font-bold px-2 py-0.5 rounded-sm shadow">UVEXZON INTERNSHIP</span>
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
                        <button type="button" data-project-id="${proj.id}" onclick="event.stopPropagation(); openProjectModal('${proj.id}')" class="w-full bg-primary-fixed/10 hover:bg-primary-fixed hover:text-[#080d02] text-primary-fixed font-label-mono text-[11px] py-2 px-3 rounded border border-primary-fixed/40 transition-all flex items-center justify-center gap-1.5 font-bold">
                            <span>View Industry Contribution</span>
                            <span class="material-symbols-outlined text-[14px]">arrow_forward</span>
                        </button>
                    </div>
                </div>
            </article>
        `).join('');
    }

    // Initialize carousel pagination dots & scroll sync
    initCarouselDots();
}

/**
 * Render pagination dots and attach scroll listeners for mobile carousels
 */
function initCarouselDots() {
    setupCarouselPagination('featured-projects-grid', 'featured-carousel-dots', FEATURED_PROJECTS.length);
    setupCarouselPagination('internship-projects-grid', 'internship-carousel-dots', INTERNSHIP_PROJECTS.length);
}

function setupCarouselPagination(gridId, dotsId, itemLength) {
    const grid = document.getElementById(gridId);
    const dotsContainer = document.getElementById(dotsId);
    if (!grid || !dotsContainer) return;

    // Build dots
    dotsContainer.innerHTML = Array.from({ length: itemLength }, (_, idx) => `
        <button type="button" aria-label="Go to project slide ${idx + 1}" data-slide="${idx}" class="carousel-dot ${idx === 0 ? 'active h-2 w-6 bg-primary-fixed shadow-[0_0_8px_rgba(177,248,0,0.5)]' : 'h-2 w-2 bg-white/20 hover:bg-white/40'} rounded-full transition-all duration-300 cursor-pointer"></button>
    `).join('');

    const dots = dotsContainer.querySelectorAll('.carousel-dot');

    // Click dot to scroll to card
    dots.forEach((dot, idx) => {
        dot.addEventListener('click', () => {
            const cards = grid.querySelectorAll('article');
            if (cards[idx]) {
                cards[idx].scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
            }
        });
    });

    // Update active dot on horizontal scroll
    let scrollTimeout;
    grid.addEventListener('scroll', () => {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
            const cards = grid.querySelectorAll('article');
            if (!cards.length) return;

            const gridRect = grid.getBoundingClientRect();
            const gridCenter = gridRect.left + gridRect.width / 2;

            let closestIdx = 0;
            let minDistance = Infinity;

            cards.forEach((card, idx) => {
                const cardRect = card.getBoundingClientRect();
                const cardCenter = cardRect.left + cardRect.width / 2;
                const distance = Math.abs(gridCenter - cardCenter);

                if (distance < minDistance) {
                    minDistance = distance;
                    closestIdx = idx;
                }
            });

            dots.forEach((dot, idx) => {
                if (idx === closestIdx) {
                    dot.className = 'carousel-dot active h-2 w-6 bg-primary-fixed shadow-[0_0_8px_rgba(177,248,0,0.5)] rounded-full transition-all duration-300 cursor-pointer';
                } else {
                    dot.className = 'carousel-dot h-2 w-2 bg-white/20 hover:bg-white/40 rounded-full transition-all duration-300 cursor-pointer';
                }
            });
        }, 30);
    }, { passive: true });
}

/**
 * Initialize Project Modal Event Listeners (Close button, Click Outside, Escape Key)
 */
function initProjectModal() {
    const modal = document.getElementById('project-modal');
    const closeBtn = document.getElementById('modal-close-btn');

    if (closeBtn) {
        closeBtn.addEventListener('click', closeProjectModal);
    }

    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeProjectModal();
            }
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeProjectModal();
        }
    });

    // Global click delegation for project triggers
    document.addEventListener('click', (e) => {
        const trigger = e.target.closest('[data-project-id]');
        if (trigger) {
            const projId = trigger.getAttribute('data-project-id');
            if (projId) {
                openProjectModal(projId);
            }
        }
    });
}

/**
 * Open Project Details Modal Popup
 */
function openProjectModal(projectId) {
    const allProjects = [...FEATURED_PROJECTS, ...INTERNSHIP_PROJECTS];
    const project = allProjects.find(p => p.id === projectId);
    if (!project) return;

    const modal = document.getElementById('project-modal');
    const modalCard = document.getElementById('project-modal-card');
    const categoryBadge = document.getElementById('modal-category-badge');
    const dateBadge = document.getElementById('modal-date-badge');
    const image = document.getElementById('modal-image');
    const title = document.getElementById('modal-title');
    const subtitle = document.getElementById('modal-subtitle');
    const description = document.getElementById('modal-description');
    const techTags = document.getElementById('modal-tech-tags');
    const linksContainer = document.getElementById('modal-links-container');
    const linksButtons = document.getElementById('modal-links-buttons');

    if (!modal) return;

    // Set category badge
    if (categoryBadge) {
        if (project.company) {
            categoryBadge.textContent = `INDUSTRY EXPERIENCE // ${project.company.toUpperCase()}`;
            categoryBadge.className = "font-label-mono text-[10px] sm:text-caption text-primary-fixed bg-primary-fixed/15 px-2.5 py-0.5 rounded border border-primary-fixed/40 font-bold uppercase";
        } else {
            categoryBadge.textContent = "FEATURED PROJECT";
            categoryBadge.className = "font-label-mono text-[10px] sm:text-caption text-primary-fixed bg-primary-fixed/10 px-2.5 py-0.5 rounded border border-primary-fixed/30 font-bold uppercase";
        }
    }

    if (dateBadge) dateBadge.textContent = project.date;

    if (image) {
        image.src = project.image;
        image.alt = project.title;
    }

    if (title) title.textContent = project.title;

    if (subtitle) {
        if (project.company) {
            subtitle.textContent = `Company: ${project.company} | Role: ${project.role}`;
            subtitle.classList.remove('hidden');
        } else {
            subtitle.classList.add('hidden');
        }
    }

    if (description) description.textContent = project.fullDesc;

    if (techTags) {
        techTags.innerHTML = project.technologies.map(tech =>
            `<span class="px-2.5 py-1 bg-surface-variant/50 border border-primary-fixed/30 text-primary-fixed font-label-mono text-[11px] rounded">${tech}</span>`
        ).join('');
    }

    if (linksContainer && linksButtons) {
        if (project.links && project.links.length > 0) {
            linksButtons.innerHTML = project.links.map(link => `
                <a href="${link.url}" target="_blank" rel="noopener" class="bg-primary-fixed text-[#080d02] font-bold font-label-mono text-[12px] px-4 py-2.5 rounded hover:glow-primary transition-all flex items-center gap-2">
                    <span class="material-symbols-outlined text-[16px]">${link.icon || 'open_in_new'}</span>
                    <span>${link.label}</span>
                </a>
            `).join('');
            linksContainer.classList.remove('hidden');
        } else {
            linksContainer.classList.add('hidden');
        }
    }

    // Show modal with animation and flex centering
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';

    setTimeout(() => {
        modal.classList.remove('opacity-0', 'pointer-events-none');
        if (modalCard) {
            modalCard.classList.remove('scale-95');
            modalCard.classList.add('scale-100');
        }
    }, 10);
}

/**
 * Close Project Details Modal Popup
 */
function closeProjectModal() {
    const modal = document.getElementById('project-modal');
    const modalCard = document.getElementById('project-modal-card');
    if (!modal) return;

    modal.classList.add('opacity-0', 'pointer-events-none');
    if (modalCard) {
        modalCard.classList.remove('scale-100');
        modalCard.classList.add('scale-95');
    }

    setTimeout(() => {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        document.body.style.overflow = '';
    }, 300);
}

// Expose functions globally to ensure inline onclick handlers work smoothly
window.openProjectModal = openProjectModal;
window.closeProjectModal = closeProjectModal;

/**
 * Interactive Contact Form Handling
 */
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');
    const submitBtn = document.getElementById('contact-submit-btn');

    if (!contactForm) return;

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('contact-name').value.trim();
        const email = document.getElementById('contact-email').value.trim();
        const subject = document.getElementById('contact-subject').value;
        const message = document.getElementById('contact-message').value.trim();

        if (!name || !email || !message) {
            showStatus('> ERROR: Please fill in all required fields.', 'bg-red-950/60', 'text-red-400', 'border-red-500/40');
            return;
        }

        // Show sending state
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = `<span class="material-symbols-outlined text-[18px] animate-spin">sync</span> <span>TRANSMITTING...</span>`;
        }

        setTimeout(() => {
            // Construct mailto link as fallback backup for direct email client delivery
            const mailtoBody = encodeURIComponent(`Hello Chavishka,\n\nMy name is ${name} (${email}).\n\n${message}`);
            const mailtoSubject = encodeURIComponent(`[Portfolio Contact] ${subject}`);
            const mailtoUrl = `mailto:schavishka979@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;

            window.location.href = mailtoUrl;

            showStatus('> TRANSMISSION_SUCCESSFUL: Email client opened with your message payload.', 'bg-primary-fixed/10', 'text-primary-fixed', 'border-primary-fixed/40');

            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.innerHTML = `<span class="material-symbols-outlined text-[18px]">check_circle</span> <span>MESSAGE SENT</span>`;
                setTimeout(() => {
                    submitBtn.innerHTML = `<span class="material-symbols-outlined text-[18px]">send</span> <span>SEND MESSAGE</span>`;
                }, 3000);
            }

            contactForm.reset();
        }, 600);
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
 */
function initAOS() {
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -40px 0px',
        threshold: 0.08
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.getAttribute('data-aos-delay') || 0;
                setTimeout(() => {
                    entry.target.classList.add('aos-animate');
                }, parseInt(delay));
                // Option to animate once or continuously
                if (entry.target.getAttribute('data-aos-once') === 'true') {
                    observer.unobserve(entry.target);
                }
            }
        });
    }, observerOptions);

    document.querySelectorAll('[data-aos]').forEach(el => observer.observe(el));
}

