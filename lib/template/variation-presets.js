/**
 * variation-presets.js — what each design is allowed to vary, and how.
 *
 * For every design that supports generative UI:
 *   tokens    colour role → the design's own CSS custom property
 *   theme     the role that becomes <meta name="theme-color">
 *   curated   hand-checked palettes (always valid, also the fallback)
 *   generate  a palette recipe in OKLCH that keeps the design's identity
 *   contrast  [fg, bg, minimum, adjust] pairs that must pass WCAG; `adjust`
 *             names which side may move (the other is fixed or literal)
 *   layout    dimension → curated options (first option = the safe default)
 *   type      typography presets (CSS custom properties)
 *   motion    motion presets (CSS custom properties)
 *
 * Nothing here is an arbitrary value: options are designed compositions the
 * stylesheets implement and the layout validator checks.
 *
 * Depth and Terminal use fixed palettes and layouts.
 */
import { oklch, hue, pick, range } from './palette-generator.js';

const WHITE = '#ffffff';
const BLACK = '#000000';

/** Name a hue for palette labels (shown in the design dock's tooltip). */
function hueName(h) {
    const names = [[15, 'red'], [45, 'orange'], [75, 'amber'], [105, 'yellow'], [135, 'lime'], [165, 'green'], [195, 'teal'], [225, 'cyan'], [255, 'blue'], [285, 'indigo'], [315, 'violet'], [345, 'pink']];
    const hh = hue.wrap(h);
    return (names.find(([max]) => hh < max) ?? [0, 'red'])[1];
}

export const PRESETS = {
    /* ------------------------------------------------------------------ */
    brutalist: {
        tokens: { paper: '--br-paper', block: '--br-yellow', blockB: '--br-pink', blockC: '--br-cyan', hot: '--br-orange', deep: '--br-blue' },
        theme: 'block', // role used for <meta name="theme-color">
        curated: [
            { name: 'Yellow, pink, cyan', roles: { paper: '#fffdf5', block: '#fff200', blockB: '#ff9ed2', blockC: '#7ff0ff', hot: '#ff5c1a', deep: '#2433ff' } },
            { name: 'Lime and violet', roles: { paper: '#fbfdf3', block: '#c6ff3d', blockB: '#d9b8ff', blockC: '#ffd166', hot: '#ff7a1a', deep: '#5b1bd8' } },
            { name: 'Cyan and red', roles: { paper: '#f6fdff', block: '#5ff2ff', blockB: '#ffc2c2', blockC: '#fff38a', hot: '#ff4a3d', deep: '#0b3bd6' } },
        ],
        // Expressive: one loud light block colour, split-complementary partners, a deep contrast colour.
        generate(rand) {
            const h = pick(rand, [100, 92, 132, 195, 335, 70]);
            const [s1, s2] = hue.split(h, 30);
            return {
                name: `${hueName(h)} block`,
                roles: {
                    paper: oklch(0.985, 0.012, h),
                    block: oklch(range(rand, 0.89, 0.93), 0.19, h),
                    blockB: oklch(0.84, 0.11, s1),
                    blockC: oklch(0.88, 0.1, s2),
                    hot: oklch(0.7, 0.19, hue.wrap(h - 60)),
                    deep: oklch(0.45, 0.22, hue.wrap(h + 165)),
                },
            };
        },
        contrast: [
            [BLACK, 'paper', 12, 'bg'], [BLACK, 'block', 7, 'bg'], [BLACK, 'blockB', 7, 'bg'], [BLACK, 'blockC', 7, 'bg'],
            [BLACK, 'hot', 4.5, 'bg'], [WHITE, 'deep', 4.5, 'bg'], ['block', BLACK, 7, 'fg'],
        ],
        layout: { hero: ['offset', 'stack', 'split'], wall: ['asym', 'list', 'grid'] },
        type: [
            { name: 'Outfit 900', vars: { '--br-display-weight': '900', '--br-display-track': '-0.04em' } },
            { name: 'Outfit 800, tighter', vars: { '--br-display-weight': '800', '--br-display-track': '-0.055em' } },
        ],
        motion: [
            { name: 'slam', vars: { '--br-ticker-dur': '60s', '--br-ticker-dir': 'normal', '--reveal-dur': '420ms' } },
            { name: 'fast ticker, reversed', vars: { '--br-ticker-dur': '38s', '--br-ticker-dir': 'reverse', '--reveal-dur': '320ms' } },
        ],
    },

    /* ------------------------------------------------------------------ */
    // Retro OS: only era-appropriate desktop schemes (wallpaper + title bars), no generated hues.
    os: {
        tokens: { wall: '--os-wall', wallDark: '--os-wall-dark', title: '--os-navy', title2: '--os-navy-2' },
        theme: 'wall', // role used for <meta name="theme-color">
        curated: [
            { name: 'Teal', roles: { wall: '#0f7c7a', wallDark: '#0b5e5c', title: '#00007b', title2: '#1a5fb0' } },
            { name: 'Plum', roles: { wall: '#5e3f5e', wallDark: '#432c43', title: '#4f1f4f', title2: '#7a3f7a' } },
            { name: 'Spruce', roles: { wall: '#3b6b4c', wallDark: '#2b5038', title: '#1f4a2c', title2: '#3a6e4a' } },
            { name: 'Storm', roles: { wall: '#3e4c6a', wallDark: '#2c3750', title: '#1b2a4d', title2: '#44587f' } },
            { name: 'Marine', roles: { wall: '#1d5b78', wallDark: '#144259', title: '#003d66', title2: '#1d6596' } },
            { name: 'Brick', roles: { wall: '#7a3b2c', wallDark: '#5b2a1f', title: '#6a1d0f', title2: '#9a4430' } },
            { name: 'Slate', roles: { wall: '#4a5662', wallDark: '#363f48', title: '#283642', title2: '#566878' } },
            { name: 'Desert', roles: { wall: '#7c6446', wallDark: '#5c4a33', title: '#6b4a1a', title2: '#94703a' } },
        ],
        generate: null,
        contrast: [[WHITE, 'wall', 4.5, 'bg'], [WHITE, 'title', 4.5, 'bg'], [WHITE, 'title2', 4.5, 'bg']],
        layout: { icons: ['left', 'right'], front: ['projects', 'about'], open: ['two', 'three'] },
        type: [{ name: 'IBM Plex', vars: {} }],
        motion: [
            { name: 'zoom open', vars: { '--os-open-ms': '180' } },
            { name: 'instant open', vars: { '--os-open-ms': '0' } },
        ],
    },

    /* ------------------------------------------------------------------ */
    editorial: {
        tokens: { paper: '--ed-paper', paper2: '--ed-paper-2', ink: '--ed-ink', muted: '--ed-muted', hair: '--ed-hair', accent: '--ed-red' },
        theme: 'paper', // role used for <meta name="theme-color">
        curated: [
            { name: 'Oxblood on cream', roles: { paper: '#f3eee4', paper2: '#ebe4d6', ink: '#1d1a16', muted: '#5a5248', hair: '#cfc5b3', accent: '#8a2a1c' } },
            { name: 'Navy on newsprint', roles: { paper: '#efede6', paper2: '#e5e2d8', ink: '#16181d', muted: '#4f535c', hair: '#c9c6bb', accent: '#1d3a6e' } },
            { name: 'Forest on ivory', roles: { paper: '#f4f1e8', paper2: '#e9e5d8', ink: '#181b16', muted: '#4d5348', hair: '#ccc8b8', accent: '#24543a' } },
        ],
        // Sophisticated: tinted paper, ink from the same family, one deep accent.
        generate(rand) {
            const ph = pick(rand, [80, 70, 90, 220, 30, 140]);
            const ah = pick(rand, [28, 255, 155, 320, 55, 200]);
            const paper = oklch(range(rand, 0.955, 0.968), range(rand, 0.012, 0.024), ph);
            return {
                name: `${hueName(ah)} on ${hueName(ph)}-tinted paper`,
                roles: {
                    paper,
                    paper2: oklch(paper.L - 0.03, paper.C + 0.005, ph),
                    ink: oklch(0.21, 0.012, ph),
                    muted: oklch(0.45, 0.02, ph),
                    hair: oklch(0.83, 0.02, ph),
                    accent: oklch(0.43, 0.13, ah),
                },
            };
        },
        contrast: [['ink', 'paper', 7, 'fg'], ['muted', 'paper', 4.5, 'fg'], ['muted', 'paper2', 4.5, 'fg'], ['accent', 'paper', 4.5, 'fg'], ['accent', 'paper2', 4.5, 'fg']],
        layout: { cover: ['center', 'split', 'left'], stories: ['three', 'two', 'alternate'], lead: ['split', 'stacked'] },
        type: [
            { name: 'Bodoni 800', vars: { '--ed-head-weight': '800' } },
            { name: 'Bodoni 600', vars: { '--ed-head-weight': '600' } },
        ],
        motion: [
            { name: 'paced', vars: { '--reveal-dur': '900ms' } },
            { name: 'quiet', vars: { '--reveal-dur': '600ms' } },
        ],
    },

    /* ------------------------------------------------------------------ */
    // Blueprint: real drafting media, each with a slight hue drift.
    blueprint: {
        tokens: { vellum: '--bp-vellum', vellum2: '--bp-vellum-2', ink: '--bp-ink', graphite: '--bp-graphite', muted: '--bp-muted', pencil: '--bp-red' },
        theme: 'vellum', // role used for <meta name="theme-color">
        curated: [
            { name: 'Blue ink on vellum', medium: 'vellum', roles: { vellum: '#f2f1ea', vellum2: '#e9e8df', ink: '#1d4f91', graphite: '#22272e', muted: '#556070', pencil: '#c2410c' } },
            { name: 'Cyanotype', medium: 'cyanotype', roles: { vellum: '#1d4a86', vellum2: '#173c6e', ink: '#f2f6fb', graphite: '#eef3f9', muted: '#c4d3e6', pencil: '#ffd27a' } },
            { name: 'Sepia print', medium: 'sepia', roles: { vellum: '#efe6d2', vellum2: '#e5dac2', ink: '#5a3418', graphite: '#2b2219', muted: '#6a5747', pencil: '#a63a17' } },
            { name: 'Graphite on white', medium: 'graphite', roles: { vellum: '#fbfbf8', vellum2: '#efefea', ink: '#1f2329', graphite: '#1f2329', muted: '#585e68', pencil: '#1f55c7' } },
        ],
        generate(rand) {
            const medium = pick(rand, ['vellum', 'cyanotype', 'sepia', 'graphite']);
            const j = range(rand, -8, 8);
            const recipes = {
                vellum: () => ({ vellum: oklch(0.955, 0.01, 95 + j), vellum2: oklch(0.925, 0.012, 95 + j), ink: oklch(0.42, 0.13, 258 + j), graphite: oklch(0.26, 0.012, 258), muted: oklch(0.48, 0.03, 258), pencil: oklch(0.55, 0.17, 40 + j) }),
                cyanotype: () => ({ vellum: oklch(0.42, 0.11, 258 + j), vellum2: oklch(0.37, 0.1, 258 + j), ink: oklch(0.97, 0.01, 250), graphite: oklch(0.96, 0.01, 250), muted: oklch(0.86, 0.03, 250), pencil: oklch(0.88, 0.12, 85 + j) }),
                sepia: () => ({ vellum: oklch(0.925, 0.03, 82 + j), vellum2: oklch(0.89, 0.035, 82 + j), ink: oklch(0.37, 0.07, 50 + j), graphite: oklch(0.25, 0.02, 50), muted: oklch(0.47, 0.03, 50), pencil: oklch(0.5, 0.15, 32 + j) }),
                graphite: () => ({ vellum: oklch(0.985, 0.003, 95), vellum2: oklch(0.95, 0.004, 95), ink: oklch(0.24, 0.012, 260 + j), graphite: oklch(0.24, 0.012, 260 + j), muted: oklch(0.48, 0.015, 260), pencil: oklch(0.5, 0.19, 262 + j) }),
            };
            const label = { vellum: 'Blue ink on vellum', cyanotype: 'Cyanotype', sepia: 'Sepia print', graphite: 'Graphite on white' }[medium];
            return { name: `${label} (drift ${j >= 0 ? '+' : ''}${j.toFixed(0)}°)`, medium, roles: recipes[medium]() };
        },
        contrast: [['ink', 'vellum', 4.5, 'fg'], ['ink', 'vellum2', 4.5, 'fg'], ['graphite', 'vellum', 7, 'fg'], ['muted', 'vellum', 4.5, 'fg'], ['pencil', 'vellum', 4.5, 'fg']],
        layout: { orientation: ['horizontal', 'vertical'], cover: ['stacked', 'side'] },
        type: [
            { name: 'Archivo condensed', vars: { '--bp-stretch': '70%', '--bp-cover-stretch': '62%' } },
            { name: 'Archivo semi-condensed', vars: { '--bp-stretch': '82%', '--bp-cover-stretch': '75%' } },
        ],
        motion: [
            { name: 'ruled', vars: { '--bp-draw-ms': '1100ms' } },
            { name: 'quick draft', vars: { '--bp-draw-ms': '650ms' } },
        ],
    },

};
