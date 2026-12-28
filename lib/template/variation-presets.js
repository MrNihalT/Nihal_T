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
 * Desktop OS and Terminal use fixed palettes and layouts.
 */
import { oklch, hue, pick, range } from './palette-generator.js';

const WHITE = '#ffffff';

/** Name a hue for palette labels (shown in the design dock's tooltip). */
function hueName(h) {
    const names = [[15, 'red'], [45, 'orange'], [75, 'amber'], [105, 'yellow'], [135, 'lime'], [165, 'green'], [195, 'teal'], [225, 'cyan'], [255, 'blue'], [285, 'indigo'], [315, 'violet'], [345, 'pink']];
    const hh = hue.wrap(h);
    return (names.find(([max]) => hh < max) ?? [0, 'red'])[1];
}

export const PRESETS = {
    /* ------------------------------------------------------------------ */
    generative: {
        tokens: { bg: '--g-bg', ink: '--g-ink', a: '--g-a', b: '--g-b', c: '--g-c' },
        theme: 'bg', // role used for <meta name="theme-color">
        curated: [
            { name: 'Signal', roles: { bg: '#f4f1ea', ink: '#16161d', a: '#e8492a', b: '#2f5dff', c: '#ffc53d' } },
            { name: 'Night', roles: { bg: '#14141b', ink: '#f2efe8', a: '#ffd166', b: '#c93a5c', c: '#06d6a0' } },
            { name: 'Clay', roles: { bg: '#f6eee2', ink: '#1d1b16', a: '#d14e26', b: '#14807e', c: '#f2b705' } },
        ],
        // More expressive: a triad or split-complementary set on a light or dark ground.
        generate(rand) {
            const h = range(rand, 0, 360);
            const dark = rand() < 0.25;
            const strategy = rand() < 0.5 ? 'triad' : 'split';
            const [ha, hb, hc] = strategy === 'triad' ? hue.triad(h) : [h, ...hue.split(h, 35)];
            return {
                name: `${strategy === 'triad' ? 'Triad' : 'Split'} from ${hueName(h)}${dark ? ', night' : ''}`,
                roles: {
                    bg: dark ? oklch(0.18, 0.02, h) : oklch(0.965, 0.012, h),
                    ink: dark ? oklch(0.95, 0.01, h) : oklch(0.19, 0.02, h),
                    a: oklch(0.66, 0.19, ha),
                    b: oklch(0.55, 0.2, hb),
                    c: oklch(0.83, 0.15, hc),
                },
            };
        },
        contrast: [['ink', 'bg', 12, 'fg'], ['a', 'bg', 3, 'fg'], ['#16161d', 'c', 4.5, 'bg'], [WHITE, 'b', 3, 'bg']],
        layout: { composition: ['left', 'right', 'stack'], grid: ['four', 'three'], tile: ['60', '48', '72'] },
        type: [
            { name: 'Syne 800', vars: { '--gn-name-scale': '1' } },
            { name: 'Syne 800, larger', vars: { '--gn-name-scale': '1.08' } },
        ],
        motion: [
            { name: 'turn', vars: { '--gn-turn-ms': '900ms' } },
            { name: 'slow turn', vars: { '--gn-turn-ms': '1400ms' } },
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
