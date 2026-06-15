/* ╔══════════════════════════════════════════════════════╗
   ║        DATA ANALYST PORTFOLIO – INTERACTIONS        ║
   ╚══════════════════════════════════════════════════════╝ */

document.addEventListener('DOMContentLoaded', () => {

    /* ═══════════ NAVBAR SCROLL ═══════════ */
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
        // Add scrolled class
        navbar.classList.toggle('scrolled', window.scrollY > 50);

        // Highlight active nav link
        let current = '';
        sections.forEach(section => {
            const top = section.offsetTop - 120;
            if (window.scrollY >= top) current = section.getAttribute('id');
        });
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) link.classList.add('active');
        });
    });
    /* ═══════════ CODE TABS ═══════════ */
    const codeTabs = document.querySelectorAll('.code-tab');
    const codeContents = document.querySelectorAll('.code-content');

    codeTabs.forEach(tab => {
        tab.addEventListener('click', () => {

            const target = tab.dataset.tab;
            const targetEl = document.getElementById(target);

            if (!targetEl) return;

            // reset tabs
            codeTabs.forEach(t => t.classList.remove('active'));
            codeContents.forEach(c => c.classList.remove('active'));

            // activate current
            tab.classList.add('active');
            targetEl.classList.add('active');
        });
    });

    /* ═══════════ MOBILE MENU ═══════════ */
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navLinks');

    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('open');
    });
    navMenu.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('open');
        });
    });

    /* ═══════════ COUNTER ANIMATION ═══════════ */
    const counters = document.querySelectorAll('.stat-number');
    let counterDone = false;

    function animateCounters() {
        if (counterDone) return;
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const duration = 1500;
            const start = performance.now();

            function step(now) {
                const elapsed = now - start;
                const progress = Math.min(elapsed / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
                counter.textContent = Math.floor(eased * target);
                if (progress < 1) requestAnimationFrame(step);
                else counter.textContent = target;
            }
            requestAnimationFrame(step);
        });
        counterDone = true;
    }

    // Trigger counters when hero is visible
    const heroObserver = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting) animateCounters();
    }, { threshold: 0.5 });
    const heroSection = document.getElementById('hero');
    if (heroSection) heroObserver.observe(heroSection);

    /* ═══════════ SKILL BARS ANIMATION ═══════════ */
    const skillFills = document.querySelectorAll('.skill-fill');
    const skillObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const fill = entry.target;
                fill.style.width = fill.getAttribute('data-width') + '%';
                skillObserver.unobserve(fill);
            }
        });
    }, { threshold: 0.3 });
    skillFills.forEach(f => skillObserver.observe(f));

    /* ═══════════ PROJECT TABS FILTER ═══════════ */
    const tabs = document.querySelectorAll('.tab');
    const cards = document.querySelectorAll('.project-card');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Activate tab
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const filter = tab.getAttribute('data-filter');

            cards.forEach(card => {
                const categories = card.getAttribute('data-category');
                if (filter === 'all' || categories.includes(filter)) {
                    card.classList.remove('hidden');
                    card.style.position = 'relative';
                } else {
                    card.classList.add('hidden');
                    // After transition, remove from flow
                    setTimeout(() => {
                        if (card.classList.contains('hidden')) card.style.position = 'absolute';
                    }, 350);
                }
            });
        });
    });

    /* ═══════════ SCROLL REVEAL ═══════════ */
    const revealTargets = document.querySelectorAll(
        '.highlight-card, .skill-card, .project-card, .contact-card, .contact-form, .about-text'
    );
    revealTargets.forEach(el => el.classList.add('reveal'));

    const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    revealTargets.forEach(el => revealObserver.observe(el));

    /* ═══════════ CONTACT FORM (demo) ═══════════ */
    const form = document.getElementById('contactForm');
    form.addEventListener('submit', e => {
        e.preventDefault();
        const btn = form.querySelector('button[type="submit"]');
        const origText = btn.textContent;
        btn.textContent = '✓ Message envoyé !';
        btn.style.background = 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)';
        setTimeout(() => {
            btn.textContent = origText;
            btn.style.background = '';
            form.reset();
        }, 2500);
    });

});

