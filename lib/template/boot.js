import { registry } from './design-registry.js';

export function bootPortfolio(isCase) {
    const root = document.documentElement;
    root.dataset.page = isCase ? 'case' : 'home';
    const siteRoot = new URL('/portfolio/', location.origin);
    var STORAGE_KEY = 'portfolio:lastDesign';
    // If the engine never finishes (blocked module, very old browser), show the
    // static fallback content instead of a blank page.
    var FAILSAFE_MS = 4000;

    if (!registry || !registry.designs || !registry.designs.length) return;

    function byId(id) {
        for (var i = 0; i < registry.designs.length; i++) {
            if (registry.designs[i].id === id) return registry.designs[i];
        }
        return null;
    }

    function readLast() {
        try { return window.sessionStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
    }

    function remember(id) {
        try { window.sessionStorage.setItem(STORAGE_KEY, id); } catch (e) { /* storage blocked: repeats become possible, nothing breaks */ }
    }

    // Uniform integer in [0, max). crypto when available, Math.random otherwise.
    // This is variety, not security.
    function randomIndex(max) {
        if (window.crypto && window.crypto.getRandomValues) {
            var buf = new Uint32Array(1);
            var limit = Math.floor(0x100000000 / max) * max; // reject the biased tail
            do { window.crypto.getRandomValues(buf); } while (buf[0] >= limit);
            return buf[0] % max;
        }
        return Math.floor(Math.random() * max);
    }

    // Random design that is not `excludeId` (when there is more than one).
    function pick(excludeId) {
        var pool = registry.designs.filter(function (d) { return d.id !== excludeId; });
        if (!pool.length) pool = registry.designs;
        return pool[randomIndex(pool.length)];
    }

    function navigationType() {
        try {
            var entry = window.performance.getEntriesByType('navigation')[0];
            if (entry) return entry.type; // navigate | reload | back_forward | prerender
        } catch (e) { /* fall through */ }
        return 'navigate';
    }

    function cameFromThisSite() {
        try { return !!document.referrer && new URL(document.referrer).origin === window.location.origin; } catch (e) { return false; }
    }

    /** Keep the current design when moving between pages of this site; re-roll on refresh. */
    function shouldKeep(last) {
        if (!last || !byId(last)) return false;
        var type = navigationType();
        if (type === 'reload') return false;
        if (type === 'back_forward') return true;
        return cameFromThisSite();
    }

    function requested() {
        try {
            var id = new URLSearchParams(window.location.search).get('design');
            return id ? byId(id) : null;
        } catch (e) {
            return null;
        }
    }

    // Local @font-face rules are provided by the Next.js application.
    function fontsSettled(design, capMs) {
        root.getBoundingClientRect();
        return Promise.race([document.fonts.ready, new Promise(resolve => setTimeout(resolve, capMs))]);
    }

    /**
     * Start loading a design stylesheet. With `inactive`, it downloads under
     * media="print" (fetched, but not applied) so it can't restyle the current
     * design before the engine swaps it in.
     */
    function loadStylesheet(design, inactive) {

        var path = isCase ? design.caseStylesheet : design.stylesheet;
        var link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = new URL(path, siteRoot).href;
        link.setAttribute('data-design-css', design.id);
        if (inactive) link.media = 'print';
        var ready = new Promise(function (resolve, reject) {
            link.addEventListener('load', function () { resolve(link); }, { once: true });
            link.addEventListener('error', function () { reject(new Error('Stylesheet failed: ' + path)); }, { once: true });
        });
        // The engine awaits `ready` later; mark it handled now so an early
        // failure isn't reported as an unhandled rejection before then.
        ready.catch(function () {});
        document.head.appendChild(link);
        return { link: link, ready: ready };
    }

    var last = readLast();
    var forced = requested();
    var kept = !forced && shouldKeep(last);
    var firstVisit = !byId(last) && !forced;
    var initial = forced || (firstVisit ? byId(registry.defaultId) : kept ? byId(last) : pick(last));
    remember(initial.id);

    root.setAttribute('data-design', initial.id);
    root.classList.add('js', 'is-design-loading');

    var initialStyles = loadStylesheet(initial, false);

    var failsafe = window.setTimeout(function () {
        root.classList.remove('is-design-loading');
    }, FAILSAFE_MS);

    return {
        initial: initial,
        firstVisit,
        // true when the visitor followed a link inside the site: the visit's
        // design and generated variation are kept rather than re-rolled.
        kept: kept,
        isCase: isCase,
        siteRoot: siteRoot.href,
        initialStyles: initialStyles,
        byId: byId,
        pick: pick,
        remember: remember,
        loadStylesheet: loadStylesheet,
        fontsSettled: fontsSettled,
        cancelFailsafe: function () { window.clearTimeout(failsafe); },
    };
}
