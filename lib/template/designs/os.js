import { menuToggle } from '../interactions.js';

const APPS = [
    { id: 'projects', title: 'Projects', icon: 'folder', file: 'Projects' },
    { id: 'about', title: 'About', icon: 'doc', file: 'About me.txt' },
    { id: 'skills', title: 'Skills', icon: 'chip', file: 'Skills.json' },
    { id: 'experience', title: 'Experience', icon: 'case', file: 'Experience' },
    { id: 'contact', title: 'Contact', icon: 'mail', file: 'Contact.vcf' },
];

const DESKTOP_MQ = '(min-width: 1024px) and (min-height: 620px)';
const KEY_STEP = 16;
const KEY_STEP_LARGE = 64;
const MIN_VISIBLE = 96; // px of a dragged window that must stay on the desktop

const ICONS = {
    directory: '<path d="M1 5q0-2 2-2h6l2 2h10q2 0 2 2v12H1Z" fill="#de9219"/><path d="M1 4h8l2 2h11v13H1Z" fill="#ffcb41"/><path d="M3 7h18v11H3Z" fill="#fff9e8"/><path d="M1 10l22-2-1 12-20 1Z" fill="#ef9b0a"/><path d="M1 9l22-2-1 12-20 1Z" fill="#ffdb64"/><path d="M1 9l22-2v1L1 10Z" fill="#ffefab"/><path d="M2 18q14 0 21-9l-1 10-20 1Z" fill="#ffbf26"/>',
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
        ${statusText ? `<p class="os-status">${h.esc(statusText)}</p>` : ''}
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
        `<div class="os-toolbar"><span>${h.esc(person.name)}</span><span aria-hidden="true">›</span>${appIcon('folder')} Projects</div>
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
        ${h.githubCard(c)}`,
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

    const shortcuts = APPS.map(({ id, file, icon }) => {
        const graphic = icon === 'folder' || icon === 'case' ? 'directory' : icon;
        return `<a class="os-icon" href="#${id}" data-open="${id}" aria-controls="${id}">${appIcon(graphic)}<span>${h.esc(file)}</span></a>`;
    }).join('');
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
          <img src="${h.esc(person.portrait.src)}" alt="" width="22" height="22"/> ${h.esc(person.name)}
        </button>
        <div class="os-startmenu" id="os-startmenu">
            <ul>
                ${startItems}
                <li><a href="${h.esc(person.resume.href)}" type="application/pdf">${appIcon('pdf')}Résumé (PDF)</a></li>
                <li><a href="${h.esc(c.caseStudiesHref)}">${appIcon('globe')}All case studies</a></li>
            </ul>
        </div>
        <nav class="os-links" aria-label="Windows">${menu}</nav>
        <p class="os-tray"><span>${h.esc(person.location)}</span> <time class="os-clock" title="${h.esc(person.timeZone)}"></time></p>
    </header>
    <div class="os-desktop">
        <nav class="os-icons" aria-label="Desktop shortcuts">
          ${shortcuts}
          <a class="os-icon" href="${h.esc(person.resume.href)}" type="application/pdf">${appIcon('pdf')}<span>Résumé.pdf</span></a>
          <a class="os-icon" href="${h.esc(c.achievementsHref)}">${appIcon('directory')}<span>Hackathons</span></a>
          ${c.freelance.length ? `<a class="os-icon" href="#freelance" data-open="projects" data-section="freelance">${appIcon('directory')}<span>Freelance</span></a>` : ""}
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
    const icons = root.querySelector('.os-icons');
    let z = 10;
    // Window state lives in JS; the DOM reflects it via classes.
    const state = new Map(
        [...windows.keys()].map((id) => [id, { open: false, minimized: false, maximized: false, x: 0, y: 0, w: 0, h: 0 }])
    );

    const isDesktop = () => mq.matches;

    function syncTask(id) {
        const s = state.get(id);
        const visible = s.open && !s.minimized;
        tasks.get(id)?.setAttribute('aria-pressed', String(visible));
        icons.querySelector(`[aria-controls="${id}"]`)?.setAttribute('aria-expanded', String(visible));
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
        if (!isDesktop()) {
            state.forEach((other, key) => {
                other.open = false;
                apply(key);
            });
            icons.hidden = true;
        }
        s.open = true;
        s.minimized = false;
        apply(id);
        front(id);
        const win = windows.get(id);
        if (focus) win.focus({ preventScroll: true });
        if (!isDesktop()) window.scrollTo({ top: 0, behavior: 'instant' });
    }

    function dismiss(id, minimize) {
        const s = state.get(id);
        s.open = minimize;
        s.minimized = minimize;
        if (!minimize) s.maximized = false;
        apply(id);
        if (location.hash === '#' + id || (id === 'projects' && location.hash === '#freelance')) {
            history.replaceState(history.state, '', location.pathname + location.search);
        }
        if (isDesktop()) {
            tasks.get(id)?.focus();
        } else {
            icons.hidden = false;
            window.scrollTo({ top: 0, behavior: 'instant' });
            icons.querySelector(`[aria-controls="${id}"]`)?.focus({ preventScroll: true });
        }
    }

    function toggleMax(id) {
        const s = state.get(id);
        s.maximized = !s.maximized;
        apply(id);
        front(id);
    }

    // Keep the shortcut columns reachable beside the initial window positions.
    function layout() {
        const W = area.clientWidth;
        const H = area.clientHeight;
        const plan = {
            about: [480, 656, 0],
            projects: [760, 760, 1],
            skills: [580, 540, 2],
            experience: [700, 700, 3],
            contact: [560, 580, 4],
        };
        for (const [id, [width, height, offset]] of Object.entries(plan)) {
            const w = Math.min(W - 246, width);
            const h = Math.min(H - 48, height);
            const x = Math.max(224, Math.round((W - w) / 2) + offset * 16);
            const y = Math.round((H - h) / 2) + (offset - 2) * 9;
            Object.assign(state.get(id), { x, y, w, h });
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
        const active = [...state.keys()]
            .filter(id => state.get(id).open && !state.get(id).minimized)
            .sort((a, b) => Number(windows.get(b).style.zIndex) - Number(windows.get(a).style.zIndex))[0];
        icons.hidden = !isDesktop() && !!active;
        if (isDesktop()) layout();
        state.forEach((s, id) => {
            if (!isDesktop()) Object.assign(s, {open: id === active, minimized: false, maximized: false});
            apply(id);
        });
        if (active) front(active);
    }

    setMode();
    mq.addEventListener('change', setMode, opts);

    // ---- Window controls ----
    area.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-action]');
        if (!btn) return;
        const id = btn.closest('.os-window').dataset.window;
        if (btn.dataset.action === 'minimize') dismiss(id, true);
        else if (btn.dataset.action === 'maximize') toggleMax(id);
        else if (btn.dataset.action === 'close') dismiss(id, false);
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
        if (isDesktop() && s.open && !s.minimized && isFront(id)) dismiss(id, true);
        else open(id);
    }, opts);

    // ---- Icons and Start menu links open windows (hash links still work without JS) ----
    root.addEventListener('click', (e) => {
        const link = e.target.closest('[data-open]');
        if (!link) return;
        e.preventDefault();
        const id = link.dataset.open;
        const section = link.dataset.section;
        history.replaceState(history.state, '', `#${section || id}`);
        open(id);
        const body = windows.get(id).querySelector('.os-window__body');
        if (isDesktop()) body.scrollTop = section ? body.scrollHeight : 0;
        else if (section) root.querySelector('#' + section)?.scrollIntoView({ block: 'start', behavior: 'instant' });
    }, opts);

    menuToggle(root.querySelector('.os-start'), root.querySelector('.os-startmenu'), ctx);

    // ---- Clock ----
    const clock = root.querySelector('.os-clock');
    const formatter = new Intl.DateTimeFormat("en-GB", { timeZone: ctx.content.person.timeZone, hour: "2-digit", minute: "2-digit" });
    let timer;
    const tick = () => {
        clearTimeout(timer);
        timer = setTimeout(tick, 60000 - Date.now() % 60000 + 30);
        const now = new Date();
        const label = formatter.format(now) + ' ' + ctx.content.person.zoneLabel;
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
        if (id === 'freelance') open('projects');
        else if (state.has(id)) open(id);
    };
    ctx.onCleanup(() => {
        navigateImpl = null;
    });
}

let navigateImpl = null;

export function navigate(id) {
    navigateImpl?.(id);
}

export { enhanceCase } from "./finder.js";
