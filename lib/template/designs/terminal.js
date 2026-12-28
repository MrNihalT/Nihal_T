/**
 * Design 07 — Terminal.
 * The portfolio as a shell session. The page loads with a session already
 * run (whoami, projects, about, skills, experience, contact), so every
 * section is readable without typing. The prompt at the bottom accepts a
 * small, honest set of commands that print portfolio information; nothing
 * is executed on any machine, and the input stays in the browser.
 *
 * Keyboard: Enter runs, ↑/↓ walk the history, Tab completes, ⌘K or Ctrl+L clears.
 * The section tabs and help output provide touch shortcuts.
 */

const promptFor = (c, h) => `<span class="tm-ps1">${h.esc(c.person.firstName.toLowerCase())}@MacBook-Pro <span class="tm-ps1__path">~</span> %</span>`;

let navigateImpl = null;

/* ---------- Output builders (shared by the pre-run session and live commands) ---------- */

function aboutOut(c, h) {
    return `
        ${c.person.about.map((p) => `<p>${h.esc(p)}</p>`).join('')}
        <dl class="tm-kv">
            <div><dt>role</dt><dd>${h.esc(c.person.role)} · ${h.esc(c.person.focus)}</dd></div>
            <div><dt>location</dt><dd>${h.esc(c.person.location)}</dd></div>
            <div><dt>status</dt><dd class="tm-ok">${h.esc(c.person.status)}</dd></div>
            <div><dt>more</dt><dd>${h.link({ href: c.aboutHref, text: 'about/', cls: 'tm-link' })} · ${h.link({ href: c.achievementsHref, text: 'achievements/', cls: 'tm-link' })}</dd></div>
        </dl>`;
}

function projectsOut(c, h, { headingLevel = 3, short = false } = {}) {
    if (short) return `<ul class="tm-files">${c.projects.map(p =>
        `<li><a href="${h.esc(p.caseStudy)}" class="tm-link">${h.esc(p.name)}</a><span class="tm-dim">${h.esc(p.kicker)}</span></li>`
    ).join('')}</ul><a class="tm-link" href="${h.esc(c.caseStudiesHref)}">All case studies ↗</a>`;
    const H = `h${headingLevel}`;
    return `
        <p class="tm-dim">${c.projects.length} projects</p>
        <ol class="tm-projects">${c.projects
            .map(
                (p, i) => `
            <li class="tm-project">
                <span class="tm-project__n" aria-hidden="true">${String(i + 1).padStart(2, ' ')}</span>
                <${H} class="tm-project__name"><a href="${h.esc(p.caseStudy)}">${h.esc(p.name)}</a></${H}>
                <span class="tm-project__kind">${h.esc(p.kicker)}</span>
                <p class="tm-project__summary">${h.esc(p.summary)}</p>
                <p class="tm-project__links">${h.projectLinksHTML(p, { cls: 'tm-link' })}<button type="button" class="tm-inline" data-run="open ${h.esc(p.slug)}">open ${h.esc(p.slug)}</button></p>
            </li>`
            )
            .join('')}</ol>`;
}

function projectOut(p, h) {
    const links = h.projectLinks(p);
    return `
        <div class="tm-detail">
            <p class="tm-detail__title">${h.esc(p.name)} <span class="tm-dim">— ${h.esc(p.kicker)}</span></p>
            <p>${h.esc(p.summary)}</p>
            <dl class="tm-kv">
                <div><dt>stack</dt><dd>${p.stack.map((t) => h.esc(t)).join(', ')}</dd></div>
                ${links.map((l) => `<div><dt>${h.esc(l.label.toLowerCase())}</dt><dd>${h.link({ href: l.href, text: l.href.replace(/^https?:\/\//, ''), external: l.external, sr: l.sr, cls: 'tm-link' })}</dd></div>`).join('')}
            </dl>
            ${links.some((l) => l.external) ? '' : '<p class="tm-warn">client project: no public repository or demo</p>'}
        </div>`;
}

function skillsOut(c, h) {
    return `<ul class="tm-tree">${c.skills
        .map(
            (g, gi) => `<li><span class="tm-tree__branch" aria-hidden="true">${gi === c.skills.length - 1 ? '└──' : '├──'}</span> <strong>${h.esc(g.group)}</strong>
                <ul>${g.items.map((s, i) => `<li><span class="tm-tree__branch" aria-hidden="true">${gi === c.skills.length - 1 ? '    ' : '│   '}${i === g.items.length - 1 ? '└──' : '├──'}</span> ${h.esc(s)}</li>`).join('')}</ul></li>`
        )
        .join('')}</ul>`;
}

function experienceOut(c, h, { headingLevel = 3 } = {}) {
    const H = `h${headingLevel}`;
    const job = (date, title, org, lines) => `
        <li class="tm-log">
            <p class="tm-log__date">${date}</p>
            <${H} class="tm-log__title">${title} <span class="tm-dim">@ ${org}</span></${H}>
            <ul>${lines.map((l) => `<li>${l}</li>`).join('')}</ul>
        </li>`;
    return `<ol class="tm-logs">
        ${c.experience.map((e) => job(h.dateRange(e), h.esc(e.role), h.esc(e.org), e.bullets.map((b) => h.rich(b)))).join('')}
        ${c.education.map((e) => job('education', h.esc(e.title), h.esc(e.org), e.meta.map((m) => h.esc(m)))).join('')}
    </ol><h3 class="tm-events">Hackathons &amp; achievements</h3><ol class="tm-logs">
        ${c.achievements.map((e) => job(h.esc(e.date.label), h.esc(e.title), h.esc(e.org), [h.esc(e.meta[1])])).join('')}
    </ol>`;
}

function contactOut(c, h) {
    return `<p>${h.link({ href: h.mailto(c.contact.email), text: c.contact.email, cls: 'tm-link' })}</p>
        <p>${h.socialLinksHTML(c.socials, { cls: 'tm-link' })}</p>`;
}

const COMMANDS = [
    { name: 'help', about: 'list the commands this shell knows' },
    { name: 'about', about: 'who I am and what I work on' },
    { name: 'projects', about: 'all projects, with links' },
    { name: 'open', args: '<name>', about: 'one project in full by name or number' },
    { name: 'skills', about: 'skills, grouped' },
    { name: 'experience', about: 'work, education, hackathons and achievements' },
    { name: 'contact', about: 'email and profiles' },
    { name: 'resume', about: 'link to the PDF résumé' },
    { name: 'clear', about: 'clear the screen (⌘K or Ctrl+L)' },
];

function helpOut(h, c) {
    return `
        <p class="tm-dim">Available commands</p>
        <dl class="tm-help">${COMMANDS.map((cmd) => `<div><dt><button type="button" class="tm-inline" data-run="${cmd.name}${cmd.args && c.projects.length ? ' ' + c.projects[0].slug : ''}">${cmd.name}</button>${cmd.args ? ` <span class="tm-dim">${h.esc(cmd.args)}</span>` : ''}</dt><dd>${h.esc(cmd.about)}</dd></div>`).join('')}</dl>
        <p class="tm-dim">↑/↓ history · Tab completes · ⌘K or Ctrl+L clears</p>`;
}

/* ---------- Render ---------- */

export function render(c, h) {
    const example = c.projects.find(p => p.slug === 'regretmap') ?? c.projects[0];
    const { person } = c;
    const windows = h.sections.map(s => `<li><a href="#${s.id}">${h.esc(s.label)}</a></li>`).join('');
    const block = (id, cmd, title, body) => `
        <section id="${id}" class="tm-block" aria-labelledby="${id}-title">
            <p class="tm-cmd">${promptFor(c, h)} <span class="tm-cmd__text">${h.esc(cmd)}</span></p>
            <h2 id="${id}-title" class="tm-heading">${h.esc(title)}</h2>
            <div class="tm-out">${body}</div>
        </section>`;

    return `
<div class="tm-desktop">
    <button class="tm-launch" type="button" hidden>Open Terminal</button>
    <div class="tm">
    <header class="tm-status">
        <div class="tm-lights">
            <button type="button" data-window="close" aria-label="Close Terminal"></button>
            <button type="button" data-window="minimize" aria-label="Minimize Terminal" aria-pressed="false"></button>
            <button type="button" data-window="zoom" aria-label="Zoom Terminal" aria-pressed="false"></button>
        </div>
        <span class="tm-title"><svg aria-hidden="true" width="17" height="14" viewBox="0 0 17 14"><path fill="#60a0d8" d="M0 2Q0 1 1 1H6L8 3H16Q17 3 17 4V12H0Z"/><rect y="4" width="17" height="9" rx="1.4" fill="#96d5ff"/></svg>${h.esc(person.firstName.toLowerCase())} — -zsh<span class="tm-size" aria-hidden="true"></span></span>
    </header>
    <nav class="tm-windows" aria-label="Sections"><ul>${windows}</ul></nav>
    <main id="main" class="tm-screen" tabindex="0" aria-label="Terminal output">
        <section class="tm-block tm-block--motd" aria-labelledby="hero-title">
            <p class="tm-cmd">${promptFor(c, h)} <span class="tm-cmd__text">whoami</span></p>
            <h1 id="hero-title" class="tm-name">${h.esc(person.name)}</h1>
            <p class="tm-role">${h.esc(person.role)} · ${h.esc(person.focus)}</p>
            <p class="tm-dim">${h.esc(c.education[0]?.org || person.location)}</p>
            <p class="tm-guide">Type <button type="button" class="tm-inline" data-run="help">help</button> for commands${example ? ` or <button type="button" class="tm-inline" data-run="open ${example.slug}">open ${example.slug}</button> to inspect a project` : ""}.</p>
        </section>
        ${block('projects', 'ls projects', 'Projects', projectsOut(c, h, { short: true }))}
        ${block('about', 'cat about.md', 'About', aboutOut(c, h))}
        ${block('skills', 'skills', 'Skills', skillsOut(c, h))}
        ${block('experience', 'experience', 'Experience', experienceOut(c, h))}
        <div class="tm-block">${h.highlights(c)}</div>
        ${block('contact', 'contact', 'Contact', contactOut(c, h))}
        <div class="tm-live" aria-live="polite"></div>
    </main>
        <form class="tm-prompt" autocomplete="off">
            <label for="tm-input">${promptFor(c, h)}<span class="visually-hidden"> Enter a command, for example help</span></label>
            <span class="tm-cursor" aria-hidden="true"></span>
            <input id="tm-input" class="tm-input" type="text" placeholder=" " spellcheck="false" autocapitalize="off" autocorrect="off" enterkeyhint="go" aria-describedby="tm-input-hint">
            <p id="tm-input-hint" class="visually-hidden">Commands: ${COMMANDS.map((c2) => c2.name).join(', ')}. Up and down arrows walk the history.</p>
        </form>
    </div>
</div>`;
}

/* ---------- Shell ---------- */

export function init(root, ctx) {
    const { content: c, helpers: h } = ctx;
    const input = root.querySelector('#tm-input');
    const live = root.querySelector('.tm-live');
    const form = root.querySelector('.tm-prompt');
    const blocks = [...root.querySelectorAll('.tm-block')];
    const history = [];
    let cursor = -1;
    const opts = { signal: ctx.signal };

    const terminal = root.querySelector('.tm');
    const screen = root.querySelector('.tm-screen');
    const launcher = root.querySelector('.tm-launch');
    const minimize = root.querySelector('[data-window="minimize"]');
    const zoom = root.querySelector('[data-window="zoom"]');
    function restoreWindow() {
        launcher.hidden = true;
        terminal.hidden = false;
        terminal.classList.remove('is-minimized');
        minimize.setAttribute('aria-pressed', 'false');
        minimize.setAttribute('aria-label', 'Minimize Terminal');
    }
    launcher.addEventListener('click', () => {
        restoreWindow();
        input.focus();
    }, opts);
    root.querySelector('[data-window="close"]').addEventListener('click', () => {
        terminal.hidden = true;
        launcher.hidden = false;
        launcher.focus();
    }, opts);
    minimize.addEventListener('click', () => {
        if (terminal.classList.contains('is-minimized')) return restoreWindow();
        terminal.classList.add('is-minimized');
        minimize.setAttribute('aria-pressed', 'true');
        minimize.setAttribute('aria-label', 'Restore Terminal');
    }, opts);
    zoom.addEventListener('click', () => {
        restoreWindow();
        zoom.setAttribute('aria-pressed', String(terminal.classList.toggle('is-zoomed')));
    }, opts);
    const size = root.querySelector('.tm-size');
    const dimensions = new ResizeObserver(([{contentRect}]) => {
        const cell = root.querySelector('.tm-cursor').getBoundingClientRect().width;
        if (!cell || !contentRect.height) return;
        const rows = Math.floor(contentRect.height / parseFloat(getComputedStyle(screen).lineHeight));
        size.textContent = ` — ${Math.floor(contentRect.width / cell)}×${rows}`;
    });
    dimensions.observe(screen);
    ctx.onCleanup(() => dimensions.disconnect());

    const findProject = (q) => {
        const s = q.trim().toLowerCase();
        if (!s) return null;
        const n = Number(s);
        if (Number.isInteger(n) && n >= 1 && n <= c.projects.length) return c.projects[n - 1];
        return c.projects.find((p) => p.slug === s || p.name.toLowerCase() === s) ?? c.projects.find((p) => p.name.toLowerCase().startsWith(s) || p.slug.startsWith(s));
    };

    function run(raw, { focusInput = false } = {}) {
        const line = raw.trim();
        if (!line) return;
        history.push(line);
        cursor = history.length;
        const [cmd, ...rest] = line.split(/\s+/);
        const arg = rest.join(' ');
        let out;
        switch (cmd.toLowerCase()) {
            case 'help': out = helpOut(h, c); break;
            case 'whoami': out = h.esc(c.person.name + ' · ' + c.person.role + ' · ' + c.person.focus); break;
            case 'about': out = aboutOut(c, h); break;
            case 'projects': case 'ls':
                if (/^(--short|-s)$/.test(arg) || (cmd === 'ls' && (!arg || /^projects\/?$/.test(arg)))) {
                    out = projectsOut(c, h, { headingLevel: 4, short: true });
                    break;
                }
                out = arg ? (findProject(arg) ? projectOut(findProject(arg), h) : `<p class="tm-err">no project matches “${h.esc(arg)}”. Try <button type="button" class="tm-inline" data-run="projects">projects</button>.</p>`) : projectsOut(c, h, { headingLevel: 4 });
                break;
            case 'open': case 'cat': {
                if (cmd === 'cat' && /^(about|readme)(\.md)?$/i.test(arg)) {
                    out = aboutOut(c, h);
                    break;
                }
                const p = findProject(arg);
                out = p ? projectOut(p, h) : `<p class="tm-err">${arg ? `no project matches “${h.esc(arg)}”` : 'open needs a project name'}. Names: ${c.projects.map((x) => `<button type="button" class="tm-inline" data-run="open ${x.slug}">${x.slug}</button>`).join(' ')}</p>`;
                break;
            }
            case 'skills': out = skillsOut(c, h); break;
            case 'experience': case 'history': out = experienceOut(c, h, { headingLevel: 4 }); break;
            case 'contact': out = contactOut(c, h); break;
            case 'resume': out = `<p>${h.link({ href: c.person.resume.href, text: c.person.resume.label, cls: 'tm-link' })}</p>`; break;
            case 'clear':
                input.value = '';
                live.replaceChildren();
                blocks.forEach((b) => (b.hidden = true));
                live.insertAdjacentHTML('beforeend', `<p class="tm-dim tm-cleared">Screen cleared. Select a section above to restore the session.</p>`);
                if (focusInput) input.focus({ preventScroll: true });
                screen.scrollTop = 0;
                return;
            case 'sudo':
                out = `<p class="tm-err">nice try. This shell has no superuser, and no real system behind it.</p>`;
                break;
            default:
                out = `<p class="tm-err">command not found: ${h.esc(cmd)}. Try <button type="button" class="tm-inline" data-run="help">help</button>.</p>`;
        }
        const entry = document.createElement('div');
        entry.className = 'tm-entry';
        entry.innerHTML = `<p class="tm-cmd">${promptFor(c, h)} <span class="tm-cmd__text">${h.esc(line)}</span></p><div class="tm-out">${out}</div>`;
        live.append(entry);
        // Keyboard-initiated: output appears instantly, no animation.
        screen.scrollTop = entry.offsetTop - 16;
        if (focusInput) input.focus({ preventScroll: true });
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const v = input.value;
        input.value = '';
        run(v, { focusInput: true });
    }, opts);

    input.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowUp' && history.length) {
            e.preventDefault();
            cursor = Math.max(0, cursor - 1);
            input.value = history[cursor] ?? '';
        } else if (e.key === 'ArrowDown' && history.length) {
            e.preventDefault();
            cursor = Math.min(history.length, cursor + 1);
            input.value = history[cursor] ?? '';
        } else if (e.key === 'Tab' && input.value.trim()) {
            const v = input.value.trimStart().toLowerCase();
            const [cmd, arg] = v.split(/\s+/, 2);
            let match;
            if (arg !== undefined && ['open', 'cat', 'projects'].includes(cmd)) {
                const p = c.projects.find((x) => x.slug.startsWith(arg));
                if (p) match = `${cmd} ${p.slug}`;
            } else {
                const m = COMMANDS.find((x) => x.name.startsWith(cmd));
                if (m) match = m.name + (m.args ? ' ' : '');
            }
            if (match) {
                e.preventDefault();
                input.value = match;
            }
        } else if ((e.key === 'l' && e.ctrlKey) || (e.key === 'k' && e.metaKey)) {
            e.preventDefault();
            run('clear', { focusInput: true });
        }
    }, opts);

    // Commands in the transcript and help output.
    root.addEventListener('click', (e) => {
        const b = e.target.closest('[data-run]');
        if (!b) return;
        run(b.dataset.run);
    }, opts);

    // Clicking empty screen space puts the caret in the prompt (fine pointers only, so taps still scroll).
    root.querySelector('.tm-screen').addEventListener('click', (e) => {
        if (!ctx.finePointer || e.target.closest('a, button, input, [data-run]') || window.getSelection()?.toString()) return;
        input.focus({ preventScroll: true });
    }, opts);

    // After `clear`, the section links bring the session back.
    const restore = () => {
        restoreWindow();
        blocks.forEach(b => (b.hidden = false));
        live.querySelector('.tm-cleared')?.remove();
    };
    root.querySelector('.tm-windows').addEventListener('click', restore, opts);
    navigateImpl = restore;
    ctx.onCleanup(() => (navigateImpl = null));
}

export function navigate(id) {
    navigateImpl?.(id);
}
