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
        "> LOADING_NEURAL_WEIGHTS...",
        "> INITIALIZING_PROJECT_NODES...",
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
