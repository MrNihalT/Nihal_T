import { menuToggle } from '../interactions.js';

const APPS = [
    { id: 'projects', title: 'Projects', icon: 'folder' },
    { id: 'about', title: 'About', icon: 'doc' },
    { id: 'skills', title: 'Skills', icon: 'chip' },
    { id: 'experience', title: 'Experience', icon: 'case' },
    { id: 'contact', title: 'Contact', icon: 'mail' },
];

const DESKTOP_MQ = '(min-width: 1024px) and (min-height: 620px)';
const KEY_STEP = 16;
const KEY_STEP_LARGE = 64;
const MIN_VISIBLE = 96; // px of a dragged window that must stay on the desktop

const ICONS = {
    folder: '<path fill="#239beb" d="M1 5Q1 3 3 3H9L11 5H21Q23 5 23 7V18H1Z"/><rect x="2" y="6" width="20" height="10" rx="1" fill="#fff"/><rect x="1" y="7" width="22" height="14" rx="2" fill="#7dd6ff"/><path d="M1 11Q15 15 23 8V19Q23 21 21 21H3Q1 21 1 19Z" fill="#35b8fc" opacity=".68"/>',
    doc: '<path fill="#fff" d="M3 6h18v15H3z"/><path fill="#ffcd36" d="M3 3h18v5H3z"/><path d="M5 11h14M5 14h14M5 17h14" stroke="#d1d1d5"/>',
    chip: '<path fill="none" d="m8 7-5 5 5 5m8-10 5 5-5 5M14 4l-4 16" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
    case: '<rect x="3" y="7" width="18" height="13" rx="2" fill="#fff"/><path d="M9 7V5h6v2M3 12h18" fill="none" stroke="#fff" stroke-width="2"/><path d="M3 12h18M12 11v3" stroke="#915fdf" stroke-width="1.3"/>',
    mail: '<rect x="2.5" y="5" width="19" height="14" rx="2" fill="white"/><path d="M3 6l9 7 9-7" fill="none" stroke="#2385ef" stroke-width="1.4"/>',
    pdf: '<path fill="white" d="M4 1H15L20 6V23H4Z"/><path fill="#dbdde1" d="M15 1V6H20Z"/><rect x="2" y="11" width="18" height="8" rx="1" fill="#ef4236"/><text font-family="Arial" font-size="6" font-weight="700" x="5" y="17" fill="#fff">PDF</text>',
    globe: '<circle cx="12" cy="12" r="11" fill="white"/><circle cx="12" cy="12" r="10" fill="#2385f7"/><path d="M5 19l5-9 4 4" fill="white"/><path d="M10 10l9-5-5 9" fill="#ff494c"/>',
};

const CONTROL_ICONS = {
    minimize: '<path d="M3 11h8" stroke="currentColor" stroke-width="2"/>',
    maximize: '<rect x="2.5" y="2.5" width="9" height="9" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M2.5 3.5h9" stroke="currentColor" stroke-width="2"/>',
    close: '<path d="M3 3l8 8M11 3l-8 8" stroke="currentColor" stroke-width="2"/>',
    grip: '<path d="M7 1v12M1 7h12M7 1l-2 2M7 1l2 2M7 13l-2-2M7 13l2-2M1 7l2-2M1 7l2 2M13 7l-2-2M13 7l-2 2" stroke="currentColor" stroke-width="1.3" fill="none"/>',
};

const appIcon = (name, cls = 'os-pix') =>
    `<svg class="${cls} os-pix--${name}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICONS[name]}</svg>`;
const controlIcon = (name) => `<svg viewBox="0 0 14 14" aria-hidden="true" focusable="false">${CONTROL_ICONS[name]}</svg>`;

function windowShell(app, h, body, { statusText = '' } = {}) {
    return `
    <section id="${app.id}" class="os-window" data-window="${app.id}" aria-labelledby="${app.id}-title" tabindex="-1">
        <div class="os-titlebar" data-drag-handle>
            ${appIcon(app.icon, 'os-pix os-pix--title')}
            <h2 id="${app.id}-title" class="os-title">${h.esc(app.title)}</h2>
            <div class="os-controls">
                <button type="button" class="os-ctl os-ctl--grip" data-action="move" aria-label="Move ${h.esc(app.title)} window with arrow keys">${controlIcon('grip')}</button>
                <button type="button" class="os-ctl" data-action="minimize" aria-label="Minimize ${h.esc(app.title)}">${controlIcon('minimize')}</button>
                <button type="button" class="os-ctl os-ctl--max" data-action="maximize" aria-label="Maximize ${h.esc(app.title)}" aria-pressed="false">${controlIcon('maximize')}</button>
                <button type="button" class="os-ctl" data-action="close" aria-label="Close ${h.esc(app.title)}">${controlIcon('close')}</button>
            </div>
        </div>
        <div class="os-window__body">${body}</div>
        ${statusText ? `<p class="os-status">${statusText}</p>` : ''}
    </section>`;
}

export function render(c, h) {
    const { person } = c;
    const app = (id) => APPS.find((a) => a.id === id);

    const projectRows = c.projects
        .map(
            (p) => `
        <li class="os-file">
            ${appIcon(p.source ? 'folder' : 'case')}
            <div class="os-file__main">
                <h3 class="os-file__name"><a href="${h.esc(p.caseStudy)}">${h.esc(p.name)}</a></h3>
                <p class="os-file__kind">${h.esc(p.kicker)}</p>
                <p class="os-file__summary">${h.esc(p.summary)}</p>
                <p class="os-file__stack"><span class="visually-hidden">Tech stack: </span>${p.stack.map((t) => h.esc(t)).join(' · ')}</p>
                <p class="os-file__links">${h.projectLinksHTML(p, { cls: 'os-btn' })}</p>
            </div>
        </li>`
        )
        .join('');

    const projects = windowShell(
        app('projects'),
        h,
        `<div class="os-toolbar"><span>Nihal T</span><span aria-hidden="true">›</span>${appIcon('folder')} Projects</div>
         <ul class="os-files">${projectRows}</ul>
         <p class="os-after"><a class="os-btn" href="${h.esc(c.caseStudiesHref)}">Open all case studies</a></p>
         ${h.freelanceShowcase(c)}`,
        { statusText: `${c.projects.length} projects · ${c.freelance.length} freelance sites` }
    );

    const about = windowShell(
        app('about'),
        h,
        `<div class="os-about">
            <figure class="os-inset os-about__photo">${h.portrait(person.portrait, { sizes: '160px' })}</figure>
            <div class="os-about__text">
                <h1 id="hero-title">${h.esc(person.name)}</h1>
                <p class="os-role">${h.esc(person.role)} · ${h.esc(person.focus)}</p>
                <p class="os-place">${h.esc(person.location)}</p>
                <p class="os-about__tagline">${h.esc(person.tagline)}</p>
                <div class="os-actions">
                    <a class="os-btn os-primary" href="${h.esc(person.resume.href)}" type="application/pdf">Résumé ↗</a>
                    <a class="os-btn" href="${h.esc(c.aboutHref)}">Full profile</a>
                </div>
            </div>
        </div>
        ${h.githubCard()}`,
        { statusText: person.status }
    );

    const skills = windowShell(
        app('skills'),
        h,
        `<div class="os-groups">${c.skills
            .map(
                (g) => `
            <div class="os-group">
                <h3 class="os-group__title">${h.esc(g.group)}</h3>
                <ul>${g.items.map((s) => `<li><span class="os-check" aria-hidden="true"></span>${h.esc(s)}</li>`).join('')}</ul>
            </div>`
            )
            .join('')}</div>`
    );

    const experience = windowShell(
        app('experience'),
        h,
        `<ol class="os-log">${c.experience
            .map(
                (e) => `
            <li class="os-log__entry">
                <p class="os-log__date">${h.dateRange(e)}</p>
                <h3>${h.esc(e.role)}</h3>
                <p class="os-log__org">${h.esc(e.org)}</p>
                <ul>${e.bullets.map((b) => `<li>${h.rich(b)}</li>`).join('')}</ul>
            </li>`
            )
            .join('')}</ol>
         <h3 class="os-subhead">Education</h3>
         <ul class="os-log">${c.education
             .map(
                 (e) => `
            <li class="os-log__entry">
                <p class="os-log__date">${h.esc(e.org)}</p>
                <h4>${h.esc(e.title)}</h4>
                ${e.meta.map((m) => `<p>${h.esc(m)}</p>`).join('')}
            </li>`
             )
             .join('')}</ul>
         <h3 class="os-subhead">Hackathons &amp; achievements</h3>
         <ul class="os-log">${c.achievements
             .map(
                 (e) => `
            <li class="os-log__entry">
                <p class="os-log__date">${h.esc(e.org)}</p>
                <h4>${h.esc(e.title)}</h4>
                ${e.meta.map((m) => `<p>${h.esc(m)}</p>`).join('')}
            </li>`
             )
             .join('')}</ul>
         <p class="os-more"><a href="${h.esc(c.achievementsHref)}">Achievements and certificates</a> · <a href="${h.esc(c.aboutHref)}">Full profile</a></p>`
    );

    const mail = windowShell(
        app('contact'),
        h,
        `<div class="os-mail">
            ${h.contactCard(c, { design: 'os' })}
        </div>`
    );

    const menu = APPS.map(a => `<a href="#${a.id}" data-open="${a.id}">${a.title}</a>`).join('');
    const startItems = APPS.map(
        (a) => `<li><a href="#${a.id}" data-open="${a.id}">${appIcon(a.icon)}${h.esc(a.title)}</a></li>`
    ).join('');

    const tasks = APPS.map(
        (a) => `<li><button type="button" class="os-task" data-task="${a.id}" aria-pressed="false">${appIcon(a.icon)}<span>${h.esc(a.title)}</span></button></li>`
    ).join('');

    return `
<div class="os">
    <header class="os-menubar">
        <button type="button" class="os-start" aria-expanded="false" aria-controls="os-startmenu" aria-label="Open portfolio menu">
          <img src="/taj.jpg" alt="" width="22" height="22"/> ${h.esc(person.name)}
        </button>
        <div class="os-startmenu" id="os-startmenu">
            <ul>
                ${startItems}
                <li><a href="${h.esc(person.resume.href)}" type="application/pdf">${appIcon('pdf')}Résumé (PDF)</a></li>
                <li><a href="${h.esc(c.caseStudiesHref)}">${appIcon('globe')}All case studies</a></li>
            </ul>
        </div>
        <nav class="os-links" aria-label="Windows">${menu}</nav>
        <p class="os-tray"><span>Kerala, India</span> <time class="os-clock" title="Asia/Kolkata · UTC+05:30"></time></p>
    </header>
    <div class="os-desktop">
        <nav class="os-icons" aria-label="Desktop shortcuts">
          <a class="os-icon" href="${h.esc(person.resume.href)}" type="application/pdf">${appIcon('pdf')}Résumé.pdf</a>
          <a class="os-icon" href="${h.esc(c.caseStudiesHref)}">${appIcon('folder')}Case studies</a>
          <a class="os-icon" href="${h.esc(c.achievementsHref)}">${appIcon('folder')}Hackathons</a>
        </nav>
        <main id="main" class="os-windows" tabindex="-1">
            ${about}${projects}${skills}${experience}${mail}
        </main>
    </div>
    <footer class="os-taskbar">
        <ul class="os-tasks" aria-label="Apps">${tasks}</ul>
    </footer>
</div>`;
}

export function init(root, ctx) {
    const area = root.querySelector('.os-windows');
    const windows = new Map([...root.querySelectorAll('.os-window')].map((w) => [w.dataset.window, w]));
    const tasks = new Map([...root.querySelectorAll('.os-task')].map((b) => [b.dataset.task, b]));
    const mq = window.matchMedia(DESKTOP_MQ);
    const opts = { signal: ctx.signal };
    let z = 10;
    // Window state lives in JS; the DOM reflects it via classes.
    const state = new Map(
        [...windows.keys()].map((id) => [id, { open: true, minimized: false, maximized: false, x: 0, y: 0, w: 0, h: 0 }])
    );

    const isDesktop = () => mq.matches;

    function syncTask(id) {
        const s = state.get(id);
        const visible = s.open && !s.minimized;
        tasks.get(id)?.setAttribute('aria-pressed', String(visible));
        tasks.get(id)?.classList.toggle('is-closed', !s.open);
    }

    function apply(id) {
        const win = windows.get(id);
        const s = state.get(id);
        win.classList.toggle('is-closed', !s.open);
        win.classList.toggle('is-minimized', s.minimized);
        win.classList.toggle('is-maximized', s.maximized && isDesktop());
        win.querySelector('[data-action="maximize"]').setAttribute('aria-pressed', String(s.maximized));
        win.querySelector('[data-action="minimize"]').setAttribute('aria-expanded', String(!s.minimized));
        if (isDesktop() && !s.maximized) {
            win.style.transform = `translate3d(${s.x}px, ${s.y}px, 0)`;
            win.style.width = `${s.w}px`;
            win.style.height = s.h ? `${s.h}px` : '';
        } else {
            win.style.transform = '';
            win.style.width = '';
            win.style.height = '';
        }
        syncTask(id);
    }

    function front(id) {
        const win = windows.get(id);
        win.style.zIndex = String(++z);
        windows.forEach((w) => w.classList.toggle('is-active', w === win));
    }

    function isFront(id) {
        return windows.get(id).classList.contains('is-active');
    }

    function open(id, { focus = true } = {}) {
        const s = state.get(id);
        if (!s) return;
        s.open = true;
        s.minimized = false;
        apply(id);
        front(id);
        const win = windows.get(id);
        if (focus) win.focus({ preventScroll: true });
        if (!isDesktop()) win.scrollIntoView({ block: 'start', behavior: ctx.reducedMotion ? 'instant' : 'smooth' });
    }

    function minimize(id) {
        const s = state.get(id);
        s.minimized = !isDesktop() ? !s.minimized : true;
        apply(id);
        if (isDesktop()) tasks.get(id)?.focus();
    }

    function close(id) {
        const s = state.get(id);
        s.open = false;
        s.maximized = false;
        apply(id);
        if (isDesktop()) tasks.get(id)?.focus();
        else root.querySelector('.os-start').focus({preventScroll: true});
    }

    function toggleMax(id) {
        const s = state.get(id);
        s.maximized = !s.maximized;
        apply(id);
        front(id);
    }

    // Reserve space on the right for files and centre the two main windows.
    function layout() {
        const W = area.clientWidth;
        const H = area.clientHeight;
        const width = Math.min(W - 168, 1180);
        const left = Math.round((W - 100 - width) / 2);
        const plan = {
            about: [left, H * .085, width * .38, Math.min(656, H * .83)],
            projects: [left + width * .405, H * .06, width * .595, H * .88],
            skills: [W * .24, H * .14, Math.min(580, W * .5), H * .72],
            experience: [W * .3, H * .08, Math.min(700, W * .54), H * .84],
            contact: [(W - 560) / 2, H * .08, 560, Math.min(H * .88, 580)],
        };
        for (const [id, rect] of Object.entries(plan)) {
            const [x, y, w, h] = rect.map(Math.round);
            Object.assign(state.get(id), { x, y, w, h, minimized: false, open: id === 'about' || id === 'projects', maximized: false });
        }
    }

    function clamp(s) {
        const W = area.clientWidth;
        const H = area.clientHeight;
        s.x = Math.min(Math.max(s.x, MIN_VISIBLE - s.w), W - MIN_VISIBLE);
        s.y = Math.min(Math.max(s.y, 0), H - 40);
    }

    function setMode() {
        root.querySelector('.os').classList.toggle('is-desktop', isDesktop());
        if (isDesktop()) {
            layout();
        } else {
            state.forEach((s) => Object.assign(s, { open: true, minimized: false, maximized: false }));
        }
        state.forEach((_, id) => apply(id));
        front('about');
        front('projects');
    }

    setMode();
    mq.addEventListener('change', setMode, opts);

    // ---- Window controls ----
    area.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-action]');
        if (!btn) return;
        const id = btn.closest('.os-window').dataset.window;
        if (btn.dataset.action === 'minimize') minimize(id);
        else if (btn.dataset.action === 'maximize') toggleMax(id);
        else if (btn.dataset.action === 'close') close(id);
    }, opts);

    // Bring to front on interaction.
    area.addEventListener('pointerdown', (e) => {
        const win = e.target.closest('.os-window');
        if (win) front(win.dataset.window);
    }, opts);
    area.addEventListener('focusin', (e) => {
        const win = e.target.closest('.os-window');
        if (win && !isFront(win.dataset.window)) front(win.dataset.window);
    }, opts);

    // ---- Dragging (pointer, desktop mode only) ----
    let drag = null;
    area.addEventListener('pointerdown', (e) => {
        const handle = e.target.closest('[data-drag-handle]');
        if (!handle || !isDesktop() || e.button !== 0 || drag || e.target.closest('button')) return;
        const id = handle.closest('.os-window').dataset.window;
        const s = state.get(id);
        if (s.maximized) return;
        drag = { id, pointer: e.pointerId, sx: e.clientX, sy: e.clientY, ox: s.x, oy: s.y, el: windows.get(id) };
        handle.setPointerCapture(e.pointerId);
        drag.el.classList.add('is-dragging');
        e.preventDefault();
    }, opts);

    area.addEventListener('pointermove', (e) => {
        if (!drag || e.pointerId !== drag.pointer) return;
        const s = state.get(drag.id);
        s.x = drag.ox + e.clientX - drag.sx;
        s.y = drag.oy + e.clientY - drag.sy;
        clamp(s);
        drag.el.style.transform = `translate3d(${s.x}px, ${s.y}px, 0)`;
    }, opts);

    const endDrag = (e) => {
        if (!drag || e.pointerId !== drag.pointer) return;
        drag.el.classList.remove('is-dragging');
        drag = null;
    };
    area.addEventListener('pointerup', endDrag, opts);
    area.addEventListener('pointercancel', endDrag, opts);

    // Double-click a title bar to maximise/restore (desktop convention).
    area.addEventListener('dblclick', (e) => {
        const handle = e.target.closest('[data-drag-handle]');
        if (handle && isDesktop() && !e.target.closest('button')) toggleMax(handle.closest('.os-window').dataset.window);
    }, opts);

    // ---- Keyboard move: arrow keys on the grip button ----
    area.addEventListener('keydown', (e) => {
        const grip = e.target.closest('[data-action="move"]');
        if (!grip || !isDesktop()) return;
        const delta = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
        if (!delta) return;
        e.preventDefault();
        const id = grip.closest('.os-window').dataset.window;
        const s = state.get(id);
        if (s.maximized) return;
        const step = e.shiftKey ? KEY_STEP_LARGE : KEY_STEP;
        s.x += delta[0] * step;
        s.y += delta[1] * step;
        clamp(s);
        apply(id);
    }, opts);

    // ---- Taskbar ----
    root.querySelector('.os-tasks').addEventListener('click', (e) => {
        const btn = e.target.closest('[data-task]');
        if (!btn) return;
        const id = btn.dataset.task;
        const s = state.get(id);
        if (isDesktop() && s.open && !s.minimized && isFront(id)) minimize(id);
        else open(id);
    }, opts);

    // ---- Icons and Start menu links open windows (hash links still work without JS) ----
    root.addEventListener('click', (e) => {
        const link = e.target.closest('[data-open]');
        if (!link) return;
        e.preventDefault();
        const id = link.dataset.open;
        history.replaceState(null, '', `#${id}`);
        open(id);
    }, opts);

    menuToggle(root.querySelector('.os-start'), root.querySelector('.os-startmenu'), ctx);

    // ---- Clock ----
    const clock = root.querySelector('.os-clock');
    const formatter = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit" });
    let timer;
    const tick = () => {
        clearTimeout(timer);
        timer = setTimeout(tick, 60000 - Date.now() % 60000 + 30);
        const now = new Date();
        const label = formatter.format(now) + ' IST';
        if (clock.textContent === label) return;
        clock.textContent = label;
        clock.dateTime = now.toISOString();
    };
    tick();
    document.addEventListener('visibilitychange', tick, opts);
    ctx.onCleanup(() => clearTimeout(timer));

    // Re-fit windows after the viewport shrinks.
    window.addEventListener('resize', () => {
        if (!isDesktop()) return;
        state.forEach((s, id) => {
            s.w = Math.min(s.w, area.clientWidth);
            s.h = Math.min(s.h, area.clientHeight);
            s.x = Math.min(s.x, area.clientWidth - s.w);
            s.y = Math.min(s.y, area.clientHeight - s.h);
            clamp(s);
            apply(id);
        });
    }, { ...opts, passive: true });

    // Engine hook for #hash navigation.
    navigateImpl = (id) => {
        if (state.has(id)) open(id, { focus: true });
    };
    ctx.onCleanup(() => {
        navigateImpl = null;
    });
}

let navigateImpl = null;

export function navigate(id) {
    navigateImpl?.(id);
}
