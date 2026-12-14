/**
 * ==========================================================
 * SCRIPT.JS — Interaction, motion & content rendering
 * Content data lives in js/data.js (verbatim from original).
 * ==========================================================
 */
import { skillsData, projectsDetailData, certificatesData, roles } from './js/data.js';

const root = document.documentElement;
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

root.classList.add('anim');

/* ==========================================================
   1. CONTENT RENDERING (skills, certificates)
   ========================================================== */
const skillsContainer = $('#skills-container');
if (skillsContainer) {
    const tier = (label, list) => list.length ? `
        <div>
            <div class="skill-group-label">${label}</div>
            <div class="skill-tags-list">${list.map(s => `<span class="skill-tag">${s}</span>`).join('')}</div>
        </div>` : '';
    skillsContainer.innerHTML = skillsData.map((group, i) => `
        <div class="skill-category-card" data-reveal>
            <div class="skill-category-header">
                <span class="skill-no">${String(i + 1).padStart(2, '0')}</span>
                <span class="skill-ico"><i class="${group.icon}"></i></span>
                <h3>${group.category}</h3>
            </div>
            <div class="skill-badges-wrapper">
                ${tier('Working With', group.working)}
                ${tier('Exploring', group.exploring)}
                ${tier('Interested In', group.interested)}
            </div>
        </div>`).join('');
}

const certificatesGrid = $('#certificates-grid');
if (certificatesGrid) {
    certificatesGrid.innerHTML = certificatesData.map((cert, index) => `
        <div class="certificate-card" data-reveal>
            <div class="certificate-preview">
                <iframe src="${cert.file}#toolbar=0&navpanes=0&view=FitH" title="${cert.title} preview" loading="lazy"></iframe>
            </div>
            <div class="cert-meta">
                <div class="certificate-icon"><i class="fas fa-certificate"></i></div>
                <h3>${cert.title}</h3>
                <p class="certificate-issuer">${cert.issuer}</p>
                <p class="certificate-date">${cert.date}</p>
                <p class="certificate-desc">${cert.description}</p>
            </div>
            <button class="btn btn-secondary view-cert-btn" data-index="${index}">
                <i class="fas fa-eye"></i>
                View Certificate
            </button>
        </div>`).join('');
}

/* ==========================================================
   2. MODALS (project details + certificates) with focus handling
   ========================================================== */
let lastFocus = null;
function openModal(overlay) {
    lastFocus = document.activeElement;
    overlay.classList.remove('hidden');
    document.body.classList.add('no-scroll');
    const close = $('.modal-close', overlay);
    if (close) close.focus({ preventScroll: true });
}
function closeModal(overlay) {
    overlay.classList.add('hidden');
    if (!$$('.modal-overlay').some(m => !m.classList.contains('hidden'))) document.body.classList.remove('no-scroll');
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
}
$$('.modal-overlay').forEach(ov => {
    ov.addEventListener('click', e => { if (e.target === ov) closeModal(ov); });
    $('.modal-close', ov).addEventListener('click', () => closeModal(ov));
});
document.addEventListener('keydown', e => {
    const open = $$('.modal-overlay').find(m => !m.classList.contains('hidden'));
    if (!open) return;
    if (e.key === 'Escape') return closeModal(open);
    if (e.key === 'Tab') {
        const f = $$('button, a[href], iframe, [tabindex]:not([tabindex="-1"])', open).filter(el => el.offsetParent !== null);
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
});

const projectModal = $('#project-modal');
const modalBody = $('#modal-body-content');
function openProject(id) {
    const p = projectsDetailData[id];
    if (!p || !projectModal) return;
    modalBody.innerHTML = `
        <span class="project-category mono">${p.category}</span>
        <h2 class="modal-inner-title">${p.name}</h2>
        <p class="modal-text">${p.description}</p>

        <h4 class="modal-section-title">The Problem</h4>
        <p class="modal-text">${p.problem}</p>

        <h4 class="modal-section-title">The Solution</h4>
        <p class="modal-text">${p.solution}</p>

        <h4 class="modal-section-title">Key Features</h4>
        <ul class="modal-list">${p.keyFeatures.map(f => `<li>${f}</li>`).join('')}</ul>

        <h4 class="modal-section-title">Technology Stack</h4>
        <div class="project-tech-stack" style="margin-bottom:0">${p.techStack.map(t => `<span class="tech-badge">${t}</span>`).join('')}</div>

        <h4 class="modal-section-title">What I Learned</h4>
        <p class="modal-text">${p.whatILearned}</p>

        <div class="modal-actions">
            <a href="${p.github}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary"><i class="fab fa-github"></i> GitHub Code</a>
            ${p.liveUrl ? `<a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary"><i class="fas fa-external-link-alt"></i> Live Demo</a>` : ''}
        </div>`;
    projectModal.scrollTop = 0;
    $('.modal-content', projectModal).scrollTop = 0;
    openModal(projectModal);
}
$$('.open-modal-btn').forEach(btn => btn.addEventListener('click', () => openProject(btn.dataset.id)));
// Project artwork is also a click target (mouse convenience; the Details button covers keyboard)
$$('.project-card').forEach(card => {
    const vis = $('.project-visual', card);
    if (vis) vis.addEventListener('click', () => openProject(card.dataset.projectId));
});

const certModal = $('#certificate-modal');
const certBody = $('#cert-modal-body');
$$('.view-cert-btn').forEach(btn => btn.addEventListener('click', () => {
    const cert = certificatesData[btn.dataset.index];
    if (!cert || !certModal) return;
    certBody.innerHTML = `
        <h2 class="modal-inner-title">${cert.title}</h2>
        <p class="modal-text">Issued by: <strong>${cert.issuer}</strong> • ${cert.date}</p>
        <div class="cert-preview-frame">
            <iframe src="${cert.file}" title="${cert.title}"></iframe>
        </div>
        <div class="modal-actions">
            <a href="${cert.file}" target="_blank" rel="noopener noreferrer" class="btn btn-primary"><i class="fas fa-external-link-alt"></i> Open Certificate</a>
        </div>`;
    openModal(certModal);
}));

/* ==========================================================
   3. NAVIGATION, SCROLL PROGRESS, ACTIVE SECTION
   ========================================================== */
const header = $('#header');
const hamburger = $('#hamburger');
const navLinks = $('#nav-links');
const navItems = $$('.nav-link');
const progress = $('#scroll-progress');

function setMenu(open) {
    navLinks.classList.toggle('active', open);
    hamburger.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('no-scroll', open);
}
hamburger.addEventListener('click', () => setMenu(!navLinks.classList.contains('active')));
navItems.forEach(a => a.addEventListener('click', () => setMenu(false)));
$$('.nav-links-foot a').forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && navLinks.classList.contains('active')) setMenu(false); });
window.matchMedia('(min-width: 981px)').addEventListener('change', e => { if (e.matches) setMenu(false); });

let ticking = false;
function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
        const y = window.scrollY;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        header.classList.toggle('scrolled', y > 24);
        progress.style.transform = `scaleX(${max > 0 ? clamp(y / max, 0, 1) : 0})`;
        ticking = false;
    });
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

const sectionIO = new IntersectionObserver(entries => {
    entries.forEach(en => {
        if (!en.isIntersecting) return;
        const id = en.target.id;
        navItems.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${id}`));
    });
}, { rootMargin: '-45% 0px -50% 0px' });
$$('main section[id]').forEach(s => sectionIO.observe(s));

/* ==========================================================
   4. SCROLL REVEALS
   ========================================================== */
const revealIO = new IntersectionObserver(entries => {
    const vis = entries.filter(e => e.isIntersecting);
    vis.forEach((en, i) => {
        en.target.style.setProperty('--d', `${Math.min(i * 0.09, 0.45)}s`);
        en.target.classList.add('in');
        revealIO.unobserve(en.target);
    });
}, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
$$('[data-reveal]').forEach(el => revealIO.observe(el));

/* ==========================================================
   5. HERO — rotating role headline
   ========================================================== */
const typed = $('#typed-text');
if (typed) {
    let ri = 0, ci = roles[0].length, deleting = true;
    if (reduced) {
        setInterval(() => { ri = (ri + 1) % roles.length; typed.textContent = roles[ri]; }, 3200);
    } else {
        const tick = () => {
            const cur = roles[ri];
            let delay;
            if (deleting) { ci--; delay = 42; } else { ci++; delay = 85; }
            typed.textContent = cur.substring(0, ci);
            if (!deleting && ci === cur.length) { deleting = true; delay = 2200; }
            else if (deleting && ci === 0) { deleting = false; ri = (ri + 1) % roles.length; delay = 380; }
            setTimeout(tick, delay);
        };
        setTimeout(tick, 3400);
    }
}

/* ==========================================================
   6. THEME TOGGLE (light paper / dark charcoal — same identity)
   ========================================================== */
const themeToggle = $('#theme-toggle');
const themeMeta = $('meta[name="theme-color"]');
let hero = null;
function applyThemeUI() {
    const dark = root.getAttribute('data-theme') === 'dark';
    themeToggle.innerHTML = `<i class="fas fa-${dark ? 'sun' : 'moon'}" aria-hidden="true"></i>`;
    themeToggle.setAttribute('aria-pressed', String(dark));
    if (themeMeta) themeMeta.setAttribute('content', dark ? '#121110' : '#f5f2ec');
    if (hero) hero.setTheme(dark);
}
themeToggle.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('portfolio-theme', next); } catch (e) {}
    applyThemeUI();
});
applyThemeUI();

/* ==========================================================
   7. CURSOR, MAGNETIC BUTTONS, 3D TILT
   ========================================================== */
if (finePointer && !reduced) {
    const cursor = $('#cursor'), label = $('#cursor-label');
    root.classList.add('has-cursor');
    let cx = -100, cy = -100, tx = -100, ty = -100;
    window.addEventListener('pointermove', e => { tx = e.clientX; ty = e.clientY; }, { passive: true });
    (function follow() {
        cx += (tx - cx) * 0.2; cy += (ty - cy) * 0.2;
        cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
        requestAnimationFrame(follow);
    })();
    const hoverSel = 'a, button, .project-visual, input, textarea, [data-cursor]';
    document.addEventListener('pointerover', e => {
        const t = e.target.closest(hoverSel);
        cursor.classList.toggle('view', !!(t && t.classList.contains('project-visual')));
        cursor.classList.toggle('hover', !!t && !t.classList.contains('project-visual'));
        label.textContent = t && t.classList.contains('project-visual') ? 'Details' : '';
    });
    document.addEventListener('pointerleave', () => { cursor.classList.remove('hover', 'view'); });

    // Magnetic
    $$('.magnetic').forEach(el => {
        el.addEventListener('pointermove', e => {
            const r = el.getBoundingClientRect();
            const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
            el.style.transform = `translate(${dx * 0.18}px, ${dy * 0.28}px)`;
        });
        el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });

    // Tilt
    $$('[data-tilt]').forEach(el => {
        const max = parseFloat(el.dataset.tilt) || 6;
        el.addEventListener('pointermove', e => {
            const r = el.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
            el.style.transform = `perspective(900px) rotateY(${px * max * 2}deg) rotateX(${-py * max * 2}deg)`;
        });
        el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });
}

/* ==========================================================
   8. CONTACT FORM (validation unchanged; dispatch still simulated)
   ========================================================== */
const contactForm = $('#contact-form');
if (contactForm) {
    const nameInput = $('#name'), emailInput = $('#email'), subjectInput = $('#subject'), messageInput = $('#message');
    const submitBtn = $('#submit-btn'), formFeedback = $('#form-feedback');
    [nameInput, emailInput, subjectInput, messageInput].forEach(i => i.addEventListener('input', () => i.parentElement.classList.remove('error')));

    contactForm.addEventListener('submit', e => {
        e.preventDefault();
        let isValid = true;
        $$('.form-group', contactForm).forEach(g => g.classList.remove('error'));
        formFeedback.className = 'form-feedback hidden';

        if (!nameInput.value.trim()) { nameInput.parentElement.classList.add('error'); isValid = false; }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())) { emailInput.parentElement.classList.add('error'); isValid = false; }
        if (!subjectInput.value.trim()) { subjectInput.parentElement.classList.add('error'); isValid = false; }
        if (!messageInput.value.trim()) { messageInput.parentElement.classList.add('error'); isValid = false; }

        if (!isValid) {
            const firstBad = $('.form-group.error input, .form-group.error textarea', contactForm);
            if (firstBad) firstBad.focus();
            return;
        }

        submitBtn.disabled = true;
        submitBtn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> Sending...`;

        /* NOTE FOR EMAILJS INTEGRATION (unchanged from original):
           const EMAILJS_SERVICE_ID = "YOUR_SERVICE_ID";
           const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";
           const EMAILJS_PUBLIC_KEY = "YOUR_PUBLIC_KEY";
           emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, contactForm, EMAILJS_PUBLIC_KEY)
        */
        setTimeout(() => {
            submitBtn.disabled = false;
            submitBtn.innerHTML = `<span class="btn-text-content">Send Message</span><i class="fas fa-paper-plane"></i>`;
            formFeedback.textContent = "Form validated successfully! Note: Configure real EmailJS credentials (EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, EMAILJS_PUBLIC_KEY) in script.js to enable live email delivery.";
            formFeedback.className = 'form-feedback success';
            contactForm.reset();
        }, 1200);
    });
}

/* ==========================================================
   9. BACK TO TOP
   ========================================================== */
const backToTop = $('#back-to-top');
if (backToTop) backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }));

/* ==========================================================
   10. LOADER → HERO ENTRANCE → 3D SCENE
   ========================================================== */
const loader = $('#loader'), loaderCount = $('#loader-count'), loaderBar = $('#loader-bar');
let revealed = false;
function reveal() {
    if (revealed) return;
    revealed = true;
    loader.classList.add('done');
    setTimeout(() => root.classList.add('ready'), reduced ? 0 : 450);
}
(function runLoader() {
    if (reduced) { loaderCount.textContent = '100'; return reveal(); }
    const t0 = performance.now();
    const minMs = 1100;
    let ready = false, p = 0;
    Promise.race([
        Promise.all([document.fonts ? document.fonts.ready : Promise.resolve(), new Promise(r => (document.readyState === 'complete' ? r() : window.addEventListener('load', r, { once: true })))]),
        new Promise(r => setTimeout(r, 3500))
    ]).then(() => { ready = true; });
    (function step(now) {
        const elapsed = now - t0;
        const target = ready ? 100 : Math.min(88, (elapsed / minMs) * 88);
        p += (target - p) * 0.14;
        if (ready && elapsed > minMs && p > 99) p = 100;
        const v = Math.round(p);
        loaderCount.textContent = String(v).padStart(3, '0');
        loaderBar.style.width = v + '%';
        if (p >= 100) return setTimeout(reveal, 180);
        requestAnimationFrame(step);
    })(t0);
})();

// 3D hero — loaded as a separate module so a failure can never break the page
import('./js/hero3d.js').then(mod => {
    const container = $('#hero-canvas');
    if (!container) return;
    hero = mod.initHero3D(container, { reducedMotion: reduced, isDark: root.getAttribute('data-theme') === 'dark' });
    if (hero) applyThemeUI();
}).catch(err => console.warn('3D hero unavailable:', err));
