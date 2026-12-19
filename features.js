/**
 * Portfolio feature modules (loaded after script.js, shares its globals:
 * FEATURED_PROJECTS, INTERNSHIP_PROJECTS, openProjectModal, copyText,
 * refreshCarouselDots, prefersReducedMotion).
 *
 *  1. Toasts + copy buttons
 *  2. Command palette (Ctrl/⌘ + K)
 *  3. Project filters (View Transitions when supported)
 *  4. Interactive hero terminal
 *  5. Experience timeline progress
 *  6. Live GitHub widget
 *  7. Polish: scroll progress, sliding nav indicator, count-up, card spotlight
 */
(function () {
    'use strict';

    // Contact details are read from the page so they live in one place (index.html)
    const mailLink = () => document.querySelector('a[href^="mailto:"]');
    const contactEmail = () => (mailLink()?.getAttribute('href') || '').replace(/^mailto:/, '').split('?')[0];
    const linkedinUrl = () => document.querySelector('a[href*="linkedin.com/in/"]')?.href || 'https://linkedin.com';
    const GITHUB_USER = 'CodeVoyagerXX';
    const CV_URL = 'ChavishkaSilvaCV.pdf';
    const IS_MAC = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
    const reducedMotion = () => typeof prefersReducedMotion === 'function' && prefersReducedMotion();
    const allProjects = () => [...FEATURED_PROJECTS, ...INTERNSHIP_PROJECTS];

    const SECTIONS = [
        { id: 'hero', label: 'Home', icon: 'home' },
        { id: 'skills', label: 'Skills', icon: 'code' },
        { id: 'projects', label: 'Projects', icon: 'folder_open' },
        { id: 'github-widget', label: 'GitHub activity', icon: 'monitoring' },
        { id: 'experience', label: 'Experience', icon: 'work_history' },
        { id: 'about', label: 'About', icon: 'person' },
        { id: 'contact', label: 'Contact', icon: 'mail' }
    ];

    const esc = (v) => String(v ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

    function scrollToSection(id) {
        const el = document.getElementById(id);
        if (!el) return;
        const offset = window.innerWidth < 640 ? 100 : 120;
        window.scrollTo({
            top: el.getBoundingClientRect().top + window.scrollY - offset,
            behavior: reducedMotion() ? 'auto' : 'smooth'
        });
    }

    function downloadCV() {
        const a = document.createElement('a');
        a.href = CV_URL;
        a.download = CV_URL;
        document.body.appendChild(a);
        a.click();
        a.remove();
    }

    const openExternal = (url) => window.open(url, '_blank', 'noopener');

    document.addEventListener('DOMContentLoaded', () => {
        initToastsAndCopy();
        initCommandPalette();
        initProjectFilters();
        initInteractiveTerminal();
        initTimeline();
        initGitHubWidget();
        initScrollProgress();
        initNavIndicator();
        initCountUp();
        initCardSpotlight();
    });

    /* ======================================================================
     * 1. TOASTS + COPY BUTTONS
     * ==================================================================== */
    function initToastsAndCopy() {
        const root = document.getElementById('toast-root');

        window.showToast = (message, icon = 'check_circle') => {
            if (!root) return;
            const toast = document.createElement('div');
            toast.className = 'toast';
            toast.innerHTML = `<span class="material-symbols-outlined text-[18px]">${esc(icon)}</span><span>${esc(message)}</span>`;
            root.appendChild(toast);
            requestAnimationFrame(() => toast.classList.add('is-visible'));
            setTimeout(() => {
                toast.classList.remove('is-visible');
                setTimeout(() => toast.remove(), 300);
            }, 2400);
        };

        document.addEventListener('click', (e) => {
            const btn = e.target.closest('[data-copy]');
            if (!btn) return;
            e.preventDefault();
            copyText(btn.dataset.copy, btn.dataset.copyMessage || 'Copied');
        });
    }

    /* ======================================================================
     * 2. COMMAND PALETTE
     * ==================================================================== */
    function initCommandPalette() {
        const dialog = document.getElementById('cmdk');
        const input = document.getElementById('cmdk-input');
        const list = document.getElementById('cmdk-list');
        if (!dialog || !input || !list) return;

        document.querySelectorAll('[data-shortcut-label]').forEach(el => {
            el.textContent = IS_MAC ? '⌘K' : 'Ctrl K';
        });

        const commands = [
            ...SECTIONS.map(sec => ({
                group: 'Navigate', icon: sec.icon, label: `Go to ${sec.label}`, keywords: sec.id,
                run: () => scrollToSection(sec.id)
            })),
            ...allProjects().map(p => ({
                group: 'Projects', icon: p.company ? 'domain' : 'deployed_code', label: p.title.split(' — ')[0],
                hint: p.company ? p.company : p.date,
                keywords: [p.title, ...(p.technologies || []), ...(p.tags || [])].join(' '),
                run: () => openProjectModal(p.id)
            })),
            ...['Full-Stack', 'Frontend', 'Backend', 'Real-time', 'Cloud', 'WordPress/PHP'].map(tag => ({
                group: 'Filter', icon: 'filter_alt', label: `Show ${tag} projects`, keywords: `filter ${tag}`,
                run: () => { window.applyProjectFilter?.(tag); scrollToSection('projects'); }
            })),
            { group: 'Actions', icon: 'content_copy', label: 'Copy email address', hint: contactEmail(), keywords: 'mail contact', run: () => copyText(contactEmail(), 'Email copied') },
            { group: 'Actions', icon: 'download', label: 'Download CV (PDF)', keywords: 'resume cv pdf', run: downloadCV },
            { group: 'Actions', icon: 'send', label: 'Send a message', keywords: 'contact hire email form', run: () => { scrollToSection('contact'); setTimeout(() => document.getElementById('contact-name')?.focus({ preventScroll: true }), 600); } },
            { group: 'Actions', icon: 'terminal', label: 'Open the interactive terminal', keywords: 'shell cli console', run: () => { scrollToSection('playground'); setTimeout(() => document.getElementById('term-input')?.focus({ preventScroll: true }), 500); } },
            { group: 'Links', icon: 'code', label: 'GitHub profile', hint: `@${GITHUB_USER}`, keywords: 'github repos', run: () => openExternal(`https://github.com/${GITHUB_USER}`) },
            { group: 'Links', icon: 'work', label: 'LinkedIn profile', keywords: 'linkedin', run: () => openExternal(linkedinUrl()) }
        ];

        let results = [];
        let active = 0;

        function score(cmd, q) {
            if (!q) return 1;
            const label = cmd.label.toLowerCase();
            const hay = `${label} ${(cmd.keywords || '').toLowerCase()} ${(cmd.hint || '').toLowerCase()}`;
            const terms = q.split(/\s+/).filter(Boolean);
            if (!terms.every(t => hay.includes(t))) return 0;
            if (label.startsWith(q)) return 4;
            if (label.includes(q)) return 3;
            return terms.some(t => label.split(/\W+/).some(w => w.startsWith(t))) ? 2 : 1;
        }

        function render() {
            const q = input.value.trim().toLowerCase();
            results = commands
                .map((cmd, order) => ({ cmd, s: score(cmd, q), order }))
                .filter(r => r.s > 0)
                .sort((a, b) => (q ? b.s - a.s : 0) || a.order - b.order)
                .map(r => r.cmd);
            active = Math.min(active, Math.max(results.length - 1, 0));

            if (!results.length) {
                list.innerHTML = `<li class="cmdk-empty">&gt; command not found: ${esc(input.value)}</li>`;
                input.removeAttribute('aria-activedescendant');
                return;
            }

            let lastGroup = null;
            list.innerHTML = results.map((cmd, i) => {
                const heading = !q && cmd.group !== lastGroup ? `<li class="cmdk-group" role="presentation">${esc(cmd.group)}</li>` : '';
                lastGroup = cmd.group;
                return `${heading}<li id="cmdk-opt-${i}" role="option" data-index="${i}" aria-selected="${i === active}" class="cmdk-item${i === active ? ' is-active' : ''}">
                    <span class="material-symbols-outlined text-[18px]">${esc(cmd.icon)}</span>
                    <span class="cmdk-label">${esc(cmd.label)}</span>
                    ${cmd.hint ? `<span class="cmdk-hint">${esc(cmd.hint)}</span>` : ''}
                </li>`;
            }).join('');
            input.setAttribute('aria-activedescendant', `cmdk-opt-${active}`);
            list.querySelector('.is-active')?.scrollIntoView({ block: 'nearest' });
        }

        function setActive(i) {
            if (!results.length) return;
            active = (i + results.length) % results.length;
            render();
        }

        function runActive(index = active) {
            const cmd = results[index];
            if (!cmd) return;
            dialog.close();
            setTimeout(cmd.run, 60);
        }

        function open() {
            if (dialog.open) return;
            const projectModal = document.getElementById('project-modal');
            if (projectModal?.open) projectModal.close();
            input.value = '';
            active = 0;
            render();
            dialog.showModal();
            input.focus();
        }

        window.openCommandPalette = open;

        document.addEventListener('keydown', (e) => {
            const typing = e.target.closest?.('input, textarea, select, [contenteditable]');
            if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) {
                e.preventDefault();
                dialog.open ? dialog.close() : open();
            } else if (e.key === '/' && !typing && !dialog.open) {
                e.preventDefault();
                open();
            }
        });

        document.addEventListener('click', (e) => {
            if (e.target.closest('[data-open-palette]')) open();
        });

        input.addEventListener('input', () => { active = 0; render(); });
        input.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowDown') { e.preventDefault(); setActive(active + 1); }
            else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(active - 1); }
            else if (e.key === 'Enter') { e.preventDefault(); runActive(); }
        });

        list.addEventListener('click', (e) => {
            const item = e.target.closest('.cmdk-item');
            if (item) runActive(Number(item.dataset.index));
        });
        list.addEventListener('mousemove', (e) => {
            const item = e.target.closest('.cmdk-item');
            if (item && Number(item.dataset.index) !== active) {
                active = Number(item.dataset.index);
                list.querySelectorAll('.cmdk-item').forEach(el => {
                    const on = Number(el.dataset.index) === active;
                    el.classList.toggle('is-active', on);
                    el.setAttribute('aria-selected', on);
                });
            }
        });

        dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
    }

    /* ======================================================================
     * 3. PROJECT FILTERS
     * ==================================================================== */
    function initProjectFilters() {
        const bar = document.getElementById('project-filters');
        if (!bar) return;

        const projects = allProjects();
        const tags = ['All', 'Full-Stack', 'AI', 'Frontend', 'Backend', 'Real-time', 'Cloud', 'WordPress/PHP']
            .filter(tag => tag === 'All' || projects.some(p => (p.tags || []).includes(tag)));
        const count = (tag) => tag === 'All' ? projects.length : projects.filter(p => (p.tags || []).includes(tag)).length;

        bar.innerHTML = tags.map(tag => `
            <button type="button" class="filter-chip${tag === 'All' ? ' is-active' : ''}" data-filter="${esc(tag)}" aria-pressed="${tag === 'All'}">
                ${esc(tag)} <span class="filter-count">${count(tag)}</span>
            </button>`).join('');

        let current = 'All';

        function apply(tag) {
            if (!tags.includes(tag)) tag = 'All';
            current = tag;

            const update = () => {
                bar.querySelectorAll('.filter-chip').forEach(chip => {
                    const on = chip.dataset.filter === tag;
                    chip.classList.toggle('is-active', on);
                    chip.setAttribute('aria-pressed', on);
                });
                [['featured-projects-grid', 'project-filter-empty'], ['internship-projects-grid', 'internship-filter-empty']].forEach(([gridId, emptyId]) => {
                    const grid = document.getElementById(gridId);
                    if (!grid) return;
                    let shown = 0;
                    grid.querySelectorAll('article').forEach(card => {
                        const match = tag === 'All' || (card.dataset.tags || '').split('|').includes(tag);
                        card.hidden = !match;
                        if (match) {
                            shown++;
                            card.classList.add('aos-animate'); // never leave a filtered-in card invisible
                        }
                    });
                    const empty = document.getElementById(emptyId);
                    if (empty) empty.hidden = shown > 0;
                    grid.scrollLeft = 0;
                });
                window.refreshCarouselDots?.();
            };

            if (document.startViewTransition && !reducedMotion()) {
                document.startViewTransition(update);
            } else {
                update();
            }
        }

        window.applyProjectFilter = apply;
        window.getProjectFilterTags = () => tags.slice(1);

        bar.addEventListener('click', (e) => {
            const chip = e.target.closest('.filter-chip');
            if (chip && chip.dataset.filter !== current) apply(chip.dataset.filter);
        });
    }

    /* ======================================================================
     * 4. INTERACTIVE TERMINAL
     * ==================================================================== */
    function initInteractiveTerminal() {
        const shell = document.getElementById('term-shell');
        const output = document.getElementById('term-output');
        const form = document.getElementById('term-form');
        const input = document.getElementById('term-input');
        if (!shell || !output || !form || !input) return;

        const history = [];
        let historyIndex = -1;
        const projects = allProjects();

        const line = (html, cls = '') => {
            const div = document.createElement('div');
            div.className = `term-out ${cls}`;
            div.innerHTML = html;
            output.appendChild(div);
        };
        const hl = (text) => `<span class="text-primary-fixed">${esc(text)}</span>`;
        const dim = (text) => `<span class="text-outline">${esc(text)}</span>`;

        const COMMANDS = {
            help: {
                desc: 'list available commands',
                run: () => {
                    Object.entries(COMMANDS).forEach(([name, c]) => {
                        if (!c.hidden) line(`${hl(name.padEnd(10))} ${dim(c.desc)}`);
                    });
                    line(dim('tip: Tab autocompletes, ↑/↓ browse history, Ctrl/⌘+K opens the command palette'));
                }
            },
            whoami: {
                desc: 'who is behind this terminal',
                run: () => line('Chavishka Silva: Full-Stack Developer · BEng (Hons) Software Engineering @ University of Westminster (2027) · 1 year industry experience at Uvexzon.')
            },
            skills: {
                desc: 'core tech stack',
                run: () => {
                    line(`${hl('languages ')} JavaScript/TypeScript, Python, Java, PHP`);
                    line(`${hl('frameworks')} React, Next.js, Node.js, Express, FastAPI, Spring Boot, Socket.io`);
                    line(`${hl('data/cloud')} PostgreSQL, MySQL, MongoDB, Redis, Supabase, AWS, Docker`);
                }
            },
            projects: {
                desc: 'list projects (then: open <n>)',
                run: () => projects.forEach((p, i) => line(`${hl(String(i + 1).padStart(2, '0'))}  ${esc(p.title.split(' — ')[0])} ${dim(`[${p.id}]`)}`))
            },
            open: {
                desc: 'open a project case study: open <n|id>',
                run: (arg) => {
                    if (!arg) return line('usage: open <number|id>  (see: projects)', 'is-error');
                    const n = Number(arg);
                    const p = Number.isInteger(n) ? projects[n - 1] : projects.find(x => x.id === arg.toLowerCase());
                    if (!p) return line(`open: no such project: ${esc(arg)}`, 'is-error');
                    line(`opening ${hl(p.title.split(' — ')[0])}…`);
                    setTimeout(() => openProjectModal(p.id), 250);
                }
            },
            filter: {
                desc: 'filter project cards: filter <tag>',
                run: (arg) => {
                    const tags = window.getProjectFilterTags?.() || [];
                    const wanted = (arg || '').toLowerCase();
                    const tag = wanted === 'all' ? 'All' : tags.find(t => t.toLowerCase() === wanted);
                    if (!tag) return line(`usage: filter <${['all', ...tags].join('|')}>`, 'is-error');
                    window.applyProjectFilter(tag);
                    line(`filter set to ${hl(tag)}`);
                    setTimeout(() => scrollToSection('projects'), 300);
                }
            },
            goto: {
                desc: 'scroll to a section: goto <section>',
                run: (arg) => {
                    const wanted = (arg || '').toLowerCase();
                    const sec = SECTIONS.find(s => s.id === wanted || s.label.toLowerCase().split(' ')[0] === wanted);
                    if (!sec) return line(`usage: goto <${SECTIONS.map(s => s.label.toLowerCase().split(' ')[0]).join('|')}>`, 'is-error');
                    scrollToSection(sec.id);
                }
            },
            contact: {
                desc: 'how to reach me',
                run: () => {
                    line(`${hl('email   ')} ${esc(contactEmail())} ${dim('(copied to clipboard)')}`);
                    line(`${hl('linkedin')} ${esc(linkedinUrl().replace(/^https?:\/\/(www\.)?/, ''))}`);
                    line(`${hl('github  ')} github.com/${GITHUB_USER}`);
                    copyText(contactEmail(), 'Email copied');
                }
            },
            cv: { desc: 'download my CV (PDF)', run: () => { line('downloading ChavishkaSilvaCV.pdf…'); downloadCV(); } },
            github: { desc: 'open GitHub profile', run: () => { line('opening github…'); openExternal(`https://github.com/${GITHUB_USER}`); } },
            linkedin: { desc: 'open LinkedIn profile', run: () => { line('opening linkedin…'); openExternal(linkedinUrl()); } },
            ls: {
                desc: 'list files',
                run: () => line(`${hl('about.md')}  ${hl('skills.json')}  ${hl('projects/')}  ${hl('ChavishkaSilvaCV.pdf')}`)
            },
            cat: {
                desc: 'print a file: cat <file>', hidden: true,
                run: (arg) => {
                    const files = { 'about.md': 'whoami', 'skills.json': 'skills', 'projects': 'projects', 'projects/': 'projects', 'chavishkasilvacv.pdf': 'cv' };
                    const target = files[(arg || '').toLowerCase()];
                    if (!target) return line(`cat: ${esc(arg || '')}: No such file`, 'is-error');
                    COMMANDS[target].run();
                }
            },
            date: { desc: 'current date', hidden: true, run: () => line(esc(new Date().toString())) },
            history: { desc: 'command history', hidden: true, run: () => history.forEach((h, i) => line(`${dim(String(i + 1).padStart(3))}  ${esc(h)}`)) },
            sudo: {
                desc: 'try: sudo hire-me', hidden: true,
                run: (arg) => {
                    if ((arg || '').startsWith('hire')) {
                        line('[sudo] permission granted. Redirecting to contact form…', 'is-success');
                        setTimeout(() => scrollToSection('contact'), 500);
                    } else {
                        line('nice try. (hint: sudo hire-me)', 'is-error');
                    }
                }
            },
            clear: { desc: 'clear the terminal', run: () => { output.innerHTML = ''; } }
        };

        function execute(raw) {
            const value = raw.trim();
            line(`<span class="term-prompt">chavishka@dev:~$</span> ${esc(value)}`, 'is-echo');
            if (value) {
                history.push(value);
                historyIndex = history.length;
                const [name, ...rest] = value.split(/\s+/);
                const cmd = COMMANDS[name.toLowerCase()];
                if (cmd) cmd.run(rest.join(' '));
                else line(`command not found: ${esc(name)}. Type ${hl('help')}.`, 'is-error');
            }
            output.scrollTop = output.scrollHeight;
        }

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            execute(input.value);
            input.value = '';
        });

        input.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowUp' && history.length) {
                e.preventDefault();
                historyIndex = Math.max(0, historyIndex - 1);
                input.value = history[historyIndex];
            } else if (e.key === 'ArrowDown' && history.length) {
                e.preventDefault();
                historyIndex = Math.min(history.length, historyIndex + 1);
                input.value = history[historyIndex] || '';
            } else if (e.key === 'Tab' && input.value) {
                e.preventDefault();
                const parts = input.value.split(/\s+/);
                const first = parts[0].toLowerCase();
                const pool = parts.length > 1
                    ? (first === 'open' ? projects.map(p => p.id)
                        : first === 'filter' ? ['all', ...(window.getProjectFilterTags?.() || [])]
                        : first === 'goto' ? SECTIONS.map(s => s.label.toLowerCase().split(' ')[0]) : [])
                    : Object.keys(COMMANDS);
                const last = parts[parts.length - 1].toLowerCase();
                const matches = pool.filter(opt => opt.toLowerCase().startsWith(last));
                if (matches.length === 1) {
                    parts[parts.length - 1] = matches[0];
                    input.value = parts.join(' ') + (parts.length === 1 ? ' ' : '');
                } else if (matches.length > 1) {
                    line(dim(matches.join('  ')));
                    output.scrollTop = output.scrollHeight;
                }
            }
        });

        // Clicking anywhere in the terminal window focuses the prompt
        shell.closest('.glass-panel')?.addEventListener('click', (e) => {
            if (!e.target.closest('a, button') && !window.getSelection()?.toString()) {
                input.focus({ preventScroll: true });
            }
        });

        line(`${dim('session ready. type')} ${hl('help')} ${dim('or try')} ${hl('projects')}${dim(',')} ${hl('open 1')}${dim(',')} ${hl('sudo hire-me')}`);
    }

    /* ======================================================================
     * 5. EXPERIENCE TIMELINE
     * ==================================================================== */
    function initTimeline() {
        const timeline = document.getElementById('exp-timeline');
        if (!timeline) return;
        const items = Array.from(timeline.querySelectorAll('.timeline-item'));
        let ticking = false;

        function update() {
            ticking = false;
            const rect = timeline.getBoundingClientRect();
            const anchor = window.innerHeight * 0.6;
            const progress = Math.min(1, Math.max(0, (anchor - rect.top) / rect.height));
            timeline.style.setProperty('--progress', progress.toFixed(4));
            items.forEach(item => {
                item.classList.toggle('is-reached', item.getBoundingClientRect().top + 28 < anchor);
            });
        }

        const onScroll = () => {
            if (!ticking) {
                ticking = true;
                requestAnimationFrame(update);
            }
        };

        new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                window.addEventListener('scroll', onScroll, { passive: true });
                update();
            } else {
                window.removeEventListener('scroll', onScroll);
            }
        }, { rootMargin: '200px 0px' }).observe(timeline);
        window.addEventListener('resize', onScroll, { passive: true });
        update();
    }

    /* ======================================================================
     * 6. GITHUB WIDGET (public REST API, cached 1h in localStorage)
     * ==================================================================== */
    function initGitHubWidget() {
        const widget = document.getElementById('github-widget');
        const statsEl = document.getElementById('gh-stats');
        const langsEl = document.getElementById('gh-langs');
        if (!widget || !statsEl || !langsEl) return;
        const errorEl = document.getElementById('gh-error') || langsEl;

        const CACHE_KEY = `gh_cache_${GITHUB_USER}`;
        const CACHE_TTL = 60 * 60 * 1000;
        const LANG_COLORS = {
            JavaScript: '#f1e05a', TypeScript: '#3178c6', Python: '#3572A5', Java: '#b07219', PHP: '#4F5D95',
            HTML: '#e34c26', CSS: '#663399', 'Jupyter Notebook': '#DA5B0B', Shell: '#89e051', Dart: '#00B4AB',
            'C#': '#178600', 'C++': '#f34b7d', C: '#555555', Go: '#00ADD8', Kotlin: '#A97BFF', Vue: '#41b883'
        };
        const langColor = (name) => LANG_COLORS[name] || '#9bd900';

        const skeleton = () => {
            statsEl.innerHTML = Array.from({ length: 4 }, () => '<div class="gh-stat skeleton"></div>').join('');
        };

        async function fetchData() {
            try {
                const cached = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null');
                if (cached && Date.now() - cached.at < CACHE_TTL) return cached.data;
            } catch { /* ignore broken cache */ }

            const api = (path) => fetch(`https://api.github.com${path}`, { headers: { Accept: 'application/vnd.github+json' } })
                .then(r => { if (!r.ok) throw new Error(`GitHub API ${r.status}`); return r.json(); });
            const [user, repos] = await Promise.all([
                api(`/users/${GITHUB_USER}`),
                api(`/users/${GITHUB_USER}/repos?per_page=100&sort=pushed`)
            ]);
            const data = {
                user: { public_repos: user.public_repos, followers: user.followers, created_at: user.created_at },
                repos: repos.map(r => ({
                    name: r.name, html_url: r.html_url, description: r.description, language: r.language,
                    stargazers_count: r.stargazers_count, forks_count: r.forks_count, pushed_at: r.pushed_at, fork: r.fork
                }))
            };
            try { localStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), data })); } catch { /* storage blocked */ }
            return data;
        }

        function render({ user, repos }) {
            const own = repos.filter(r => !r.fork);
            const stars = own.reduce((sum, r) => sum + r.stargazers_count, 0);

            const languageCount = new Set(own.map(r => r.language).filter(Boolean)).size;
            const stats = [
                { label: 'Public repos', value: user.public_repos, icon: 'folder_code' },
                // A "0 stars" tile undersells the profile, so show languages until stars arrive
                stars > 0
                    ? { label: 'Total stars', value: stars, icon: 'star' }
                    : { label: 'Languages used', value: languageCount, icon: 'translate' },
                { label: 'Followers', value: user.followers, icon: 'group' },
                { label: 'On GitHub since', value: new Date(user.created_at).getFullYear(), icon: 'calendar_month', raw: true }
            ];
            statsEl.innerHTML = stats.map(s => `
                <div class="gh-stat">
                    <span class="material-symbols-outlined text-primary-fixed text-[18px]">${s.icon}</span>
                    <div class="gh-stat-value" ${s.raw ? '' : `data-count="${Number(s.value) || 0}"`}>${esc(s.value)}</div>
                    <div class="gh-stat-label">${esc(s.label)}</div>
                </div>`).join('');
            animateCounts(statsEl);

            const langCounts = {};
            own.forEach(r => { if (r.language) langCounts[r.language] = (langCounts[r.language] || 0) + 1; });
            const total = Object.values(langCounts).reduce((a, b) => a + b, 0);
            const langs = Object.entries(langCounts).sort((a, b) => b[1] - a[1]).slice(0, 6);
            langsEl.innerHTML = total ? `
                <div class="gh-lang-bar" role="img" aria-label="Languages across public repositories">
                    ${langs.map(([name, n]) => `<span style="width:${(n / total) * 100}%;background:${langColor(name)}" title="${esc(name)}"></span>`).join('')}
                </div>
                <div class="gh-lang-legend">
                    ${langs.map(([name, n]) => `<span><i style="background:${langColor(name)}"></i>${esc(name)} <b>${Math.round((n / total) * 100)}%</b></span>`).join('')}
                </div>` : '';
        }

        function renderError() {
            statsEl.innerHTML = '';
            langsEl.innerHTML = '';
            errorEl.innerHTML = `
                <div class="gh-repo glass-card">
                    <p class="font-label-mono text-[12px] text-on-surface-variant">&gt; ERR: couldn't reach the GitHub API right now (it may be rate-limited).</p>
                    <a href="https://github.com/${GITHUB_USER}" target="_blank" rel="noopener" class="inline-flex items-center gap-1 mt-3 font-label-mono text-[12px] text-primary-fixed hover:underline">View repositories on GitHub <span class="material-symbols-outlined text-[14px]">open_in_new</span></a>
                </div>`;
        }

        // Only call the API when the widget is about to scroll into view
        new IntersectionObserver((entries, obs) => {
            if (!entries[0].isIntersecting) return;
            obs.disconnect();
            skeleton();
            fetchData().then(render).catch(renderError);
        }, { rootMargin: '400px 0px' }).observe(widget);
    }

    /* ======================================================================
     * 7. POLISH
     * ==================================================================== */
    function initScrollProgress() {
        const bar = document.getElementById('scroll-progress');
        if (!bar) return;
        let ticking = false;
        const update = () => {
            ticking = false;
            const max = document.documentElement.scrollHeight - window.innerHeight;
            bar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
        };
        window.addEventListener('scroll', () => {
            if (!ticking) { ticking = true; requestAnimationFrame(update); }
        }, { passive: true });
        window.addEventListener('resize', update, { passive: true });
        update();
    }

    function initNavIndicator() {
        const container = document.getElementById('nav-links');
        const indicator = document.getElementById('nav-indicator');
        if (!container || !indicator) return;
        let currentId = 'hero';

        const move = () => {
            const link = container.querySelector(`a[href="#${currentId}"]`);
            if (!link || !container.offsetParent) {
                indicator.style.opacity = '0';
                return;
            }
            indicator.style.opacity = '1';
            indicator.style.width = `${link.offsetWidth}px`;
            indicator.style.transform = `translateX(${link.offsetLeft}px)`;
        };

        document.addEventListener('section:change', (e) => {
            currentId = e.detail.id;
            move();
        });
        window.addEventListener('resize', move, { passive: true });
        document.fonts?.ready.then(move);
        move();
    }

    function animateCounts(scope) {
        scope.querySelectorAll('[data-count]').forEach(el => {
            const target = Number(el.dataset.count);
            const suffix = el.dataset.suffix || '';
            if (!Number.isFinite(target) || reducedMotion()) {
                el.textContent = `${el.dataset.count}${suffix}`;
                return;
            }
            const duration = 1200;
            const start = performance.now();
            const tick = (now) => {
                const t = Math.min(1, (now - start) / duration);
                const eased = 1 - Math.pow(1 - t, 3);
                el.textContent = `${Math.round(target * eased)}${suffix}`;
                if (t < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
        });
    }

    function initCountUp() {
        const targets = document.querySelectorAll('#hero [data-count]');
        if (!targets.length) return;
        const obs = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                obs.unobserve(entry.target);
                animateCounts(entry.target.parentElement);
            });
        }, { threshold: 0.6 });
        targets.forEach(el => obs.observe(el));
    }

    function initCardSpotlight() {
        if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
        document.addEventListener('pointermove', (e) => {
            const card = e.target.closest?.('.glass-card');
            if (!card) return;
            const rect = card.getBoundingClientRect();
            card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
            card.style.setProperty('--my', `${e.clientY - rect.top}px`);
        }, { passive: true });
    }
})();
