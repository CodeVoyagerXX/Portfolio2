/**
 * DEV_ARCHITECT - Cyber Portfolio Script
 * Consolidated interactive scripts and event listeners.
 */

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
    // 4. CONTACT FORM HANDLING
    // ==========================================
    initContactForm();

    // ==========================================
    // 5. AOS SCROLL REVEAL ANIMATIONS
    // ==========================================
    initAOS();
});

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
        "> ESTABLISHING_ENCRYPTED_SESSION...",
        "> SYSTEM_READY_WELCOME"
    ];

    let progress = 0;
    let messageIndex = 0;

    const interval = setInterval(() => {
        progress += Math.floor(Math.random() * 5) + 2;
        if (progress > 100) progress = 100;

        if (progressBar) progressBar.style.width = `${progress}%`;
        if (percentText) percentText.textContent = `${progress}%`;

        const msgThreshold = Math.floor((progress / 100) * (bootMessages.length - 1));
        if (msgThreshold !== messageIndex && msgThreshold < bootMessages.length) {
            messageIndex = msgThreshold;
            if (statusText) statusText.textContent = bootMessages[messageIndex];
        }

        if (progress >= 100) {
            clearInterval(interval);
            setTimeout(() => {
                preloader.classList.add('opacity-0', 'pointer-events-none');
                setTimeout(() => {
                    preloader.style.display = 'none';
                }, 700);
            }, 400);
        }
    }, 65);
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
    const navLinks = document.querySelectorAll('nav a[href^="#"]:not(.bg-primary-fixed)');

    window.addEventListener('scroll', () => {
        // Sticky Navbar Depth Shadow
        if (window.scrollY > 40) {
            if (navbar) navbar.classList.add('shadow-[0_0_30px_rgba(182,255,0,0.15)]');
        } else {
            if (navbar) navbar.classList.remove('shadow-[0_0_30px_rgba(182,255,0,0.15)]');
        }

        // Active Link Highlighting
        let currentSectionId = '';
        const scrollPosition = window.scrollY + 200;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href === `#${currentSectionId}`) {
                link.classList.add('text-primary-fixed', 'border-b-2', 'border-primary-fixed');
                link.classList.remove('text-on-surface-variant');
            } else if (href.startsWith('#')) {
                link.classList.remove('text-primary-fixed', 'border-b-2', 'border-primary-fixed');
                link.classList.add('text-on-surface-variant');
            }
        });
    });
}

/**
 * Smooth Scrolling for Anchor Links
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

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
