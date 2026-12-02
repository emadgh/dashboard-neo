# Design System — Soft Monochrome / Restrained Liquid Glass

> A reference-driven visual specification for web applications. Apply this design language to the product's actual features rather than copying the music player literally.

## 1. Design intent

Build a calm, sculptural, predominantly monochrome interface that feels like translucent, satin-finished glass floating in front of an architectural surface. The reference combines **frosted glass, subtle liquid-glass edge highlights, soft environmental lighting, and flat black controls**. It is not a glossy glass demo, a neon glassmorphism dashboard, or a neumorphic interface.

- Use neutral whites, silver, graphite, and near-black. Color is reserved for meaningful semantic states when necessary.
- Prioritize legibility, tactile simplicity, generous curvature, and very few competing elements.
- Separate the textured environment from the functional interface. Texture belongs behind the glass, never directly underneath reading text without diffusion.
- Give glass its physical character through transmission, broad tonal variation, thin specular rims, and soft contact shadows. Avoid excessive blur, rainbow reflections, and strong lens distortion.
- Use a maximum of two substantial nested glass layers in a normal view. Ordinary buttons, inputs, and list rows should remain visually quiet.

## 2. Reference geometry

The supplied reference measures 880 × 1100 px. The following dimensions are approximate visual measurements, not original source-code values. CSS pixels below are the starting point for an equivalent reference-scale rendering; adapt them responsively.

| Element | Approximate reference geometry | Implementation target |
|---|---|---|
| Outer floating panel | x:224, y:276, w:432, h:548 | width 432px; radius 58–60px |
| Inner glass surface | x:236, y:438, w:408, h:372 | inset 12px; radius 40–42px |
| Outer panel top controls | centered above the inner surface | centered flex layouts; 12px gaps |
| Status pill | w:182, h:26 | 26px high; fully rounded |
| Primary capsule | w:132, h:48 | 48px high; 24px radius |
| Secondary capsule | w:72, h:48 | 48px high; fully rounded |
| Main circular control | diameter 48px | 48px hit area |
| Small circular action | diameter 26px | 26px visual; at least 44px hit area where practical |
| Thumbnail | 54 × 54 | radius 18px |
| Vertical background ribs | roughly 25px pitch | 24–28px pitch |
| Inner content inset | roughly 26–28px | 26px desktop, 18–22px small screens |

The main panel is horizontally and vertically centered. Its footprint is approximately 49% of the reference width and 50% of its height. This composition is appropriate for a compact tool, dialog, or focused workspace; larger applications should use a wider shell, not stretch the music-player proportions blindly.

## 3. Design tokens

Use CSS custom properties as the single source of truth. These are implementation estimates derived from the visual reference; the rendered color of glass also depends on what sits behind it.

```css
:root {
  color-scheme: light;

  /* Solid neutrals */
  --ink: #0a0a0a;
  --ink-hover: #242424;
  --ink-pressed: #000000;
  --text: #121212;
  --text-secondary: #555956;
  --text-muted: #686b69;
  --on-ink: #ffffff;
  --canvas: #bfc1c0;
  --surface-solid: #dedfdd;
  --surface-nested-solid: #e2e3e1;
  --track: rgb(10 10 10 / 18%);
  --divider: rgb(10 10 10 / 9%);
  --focus: #343838;

  /* Glass material */
  --glass-top: rgb(255 255 255 / 54%);
  --glass-bottom: rgb(215 217 215 / 29%);
  --glass-base: rgb(226 228 226 / 42%);
  --glass-inner: rgb(248 249 248 / 22%);
  --glass-rim: rgb(255 255 255 / 70%);
  --glass-rim-low: rgb(255 255 255 / 32%);
  --glass-blur: 24px;
  --glass-saturation: 0.85;
  --inner-blur: 10px;

  /* Geometry */
  --radius-shell: 60px;
  --radius-panel: 42px;
  --radius-card: 26px;
  --radius-input: 16px;
  --radius-thumbnail: 18px;
  --radius-pill: 999px;
  --border-width: 1px;
  --shell-width: 432px;
  --shell-inset: 12px;
  --control-size: 48px;
  --rib-pitch: 25px;

  /* Spacing */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-7: 28px;
  --space-8: 32px;
  --space-10: 40px;
  --space-12: 48px;

  /* Type */
  --font-ui: -apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", sans-serif;
  --font-mono: ui-monospace, "SFMono-Regular", Consolas, monospace;
  --font-xs: 12px;
  --font-sm: 13px;
  --font-base: 15px;
  --font-md: 16px;
  --font-lg: 20px;
  --font-xl: 26px;

  /* Motion and depth */
  --ease: cubic-bezier(0.2, 0.75, 0.25, 1);
  --duration-fast: 120ms;
  --duration-normal: 220ms;
  --duration-slow: 360ms;
  --shadow-shell: 0 24px 48px -16px rgb(0 0 0 / 35%),
                  0 8px 18px -8px rgb(0 0 0 / 23%);
  --shadow-inner: inset 0 1px 0 rgb(255 255 255 / 40%);
}
```

## 4. Material and layer architecture

Render the scene back-to-front:

1. **Environment:** softly illuminated silver/charcoal vertical ribbed surface, or a low-frequency neutral gradient in productivity mode.
2. **Contact shadow:** a wide diffuse graphite shadow under the floating shell, strongest near its lower edge.
3. **Primary glass:** semi-opaque milky material with blur, broad upper highlight, and darker lower transmission.
4. **Specular rim:** a single one-pixel directional outline with a brighter upper edge. Keep it attached to the perimeter; do not make a large glowing halo.
5. **Nested glass:** slightly brighter, thinner-looking surface inside the shell. Its outline separates it from the shell without a thick divider or heavy drop shadow.
6. **Content:** crisp solid ink typography, icons, and controls above all optical effects.

The impression of liquid glass should be subtle. Real refraction would require a separately implemented optical layer (e.g. shader or displacement filter). The default CSS material is an optical approximation: blur and directional highlights, not physically accurate refraction. Do not distort text or apply `filter: blur()` to an entire content container.

### 4.1 Environmental backdrop — ribbed silver glass

The reference shows narrow vertical ribs with asymmetric lighting, a broad bright upper-right area, darker left-middle region, and a deep graphite region toward the lower-right. The effect is closer to fluted architectural glass than uniform pinstripes.

```css
*, *::before, *::after { box-sizing: border-box; }
html, body { min-height: 100%; margin: 0; }
body {
  font-family: var(--font-ui);
  font-size: var(--font-base);
  line-height: 1.45;
  color: var(--text);
  background: var(--canvas);
}
button, input, select, textarea { font: inherit; }

.app-scene {
  position: relative;
  min-height: 100vh;
  min-height: 100dvh;
  display: grid;
  place-items: center;
  padding: clamp(16px, 4vw, 48px);
  isolation: isolate;
}
.app-scene::before,
.app-scene::after {
  content: "";
  position: fixed;
  inset: 0;
  pointer-events: none;
}
.app-scene::before {
  z-index: -2;
  background:
    radial-gradient(ellipse at 77% 22%, #f5f5f4 0%, transparent 48%),
    radial-gradient(ellipse at 9% 36%, #202627 0%, transparent 42%),
    radial-gradient(ellipse at 78% 84%, #262c2d 0%, transparent 48%),
    radial-gradient(ellipse at 19% 88%, #dadcdb 0%, transparent 45%),
    linear-gradient(120deg, #a4a8a7, #dedfdd 53%, #898d8b);
}
.app-scene::after {
  z-index: -1;
  background: repeating-linear-gradient(90deg,
    rgb(255 255 255 / 29%) 0px,
    rgb(255 255 255 / 12%) 4px,
    rgb(0 0 0 / 7%) 14px,
    rgb(0 0 0 / 29%) 24px,
    rgb(255 255 255 / 29%) var(--rib-pitch));
  mix-blend-mode: soft-light;
  opacity: 0.92;
}
/* Quiet alternative for dense forms, long reading and data tables. */
.app-scene[data-backdrop="quiet"]::after { opacity: 0; }
.app-scene[data-backdrop="quiet"]::before {
  background: radial-gradient(ellipse at 70% 15%, #eeeeec, #aeb2b0 100%);
}
```

The procedural backdrop approximates the reference; it does not recreate its exact optical rib deformation. Optional monochrome fine noise can be added behind the shell at 1–2% opacity. Never add visible grain above text.

### 4.2 Floating shell and nested surface

```css
.glass-shell,
.glass-panel {
  position: relative;
  min-width: 0;
  border: var(--border-width) solid var(--glass-rim-low);
  background-clip: padding-box;
}
.glass-shell {
  width: min(100%, var(--shell-width));
  padding: var(--shell-inset);
  border-radius: var(--radius-shell);
  background:
    linear-gradient(165deg, var(--glass-top), var(--glass-bottom)),
    var(--glass-base);
  -webkit-backdrop-filter: blur(var(--glass-blur)) saturate(var(--glass-saturation));
  backdrop-filter: blur(var(--glass-blur)) saturate(var(--glass-saturation));
  box-shadow: var(--shadow-shell),
              inset 0 1px 0 rgb(255 255 255 / 72%),
              inset 0 -1px 0 rgb(255 255 255 / 22%);
}
.glass-shell::before,
.glass-panel::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: 1px;
  pointer-events: none;
  background: linear-gradient(145deg,
    rgb(255 255 255 / 90%) 0%,
    rgb(255 255 255 / 42%) 28%,
    rgb(255 255 255 / 12%) 57%,
    rgb(255 255 255 / 58%) 100%);
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
}
.glass-panel {
  border-radius: var(--radius-panel);
  padding: 26px;
  background: linear-gradient(160deg,
    rgb(255 255 255 / 36%), rgb(255 255 255 / 9%)), var(--glass-inner);
  box-shadow: var(--shadow-inner);
}
/* Nested backdrop blur is optional; the parent is already frosted. */
.glass-panel[data-optical="extra"] {
  -webkit-backdrop-filter: blur(var(--inner-blur));
  backdrop-filter: blur(var(--inner-blur));
}
.glass-shell--workspace {
  --shell-width: 1120px;
  --radius-shell: 40px;
  --radius-panel: 28px;
  --shell-inset: 16px;
}
@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  .glass-shell { background: var(--surface-solid); }
  .glass-panel { background: var(--surface-nested-solid); }
}
```

Do not set `overflow: hidden` on the entire shell just to contain reflections: it may clip keyboard focus rings, menus, and popovers. Clip only local decorative or scrolling layers when necessary.

## 5. Typography and iconography

Use a neutral system sans-serif with a compact, slightly soft contemporary appearance. SF-like typography in the reference is an impression, not a confirmed font identification. Use the system stack above; Inter is an optional web font if already licensed and available.

| Role | Size / line-height | Weight | Color |
|---|---|---|---|
| App title | 26 / 32px | 600 | text |
| Section heading | 20 / 26px | 600 | text |
| Item title | 16 / 22px | 550–600 | text |
| Primary body and controls | 15 / 22px | 400–500 | text |
| Supporting text | 13–14 / 20px | 400 | text-secondary |
| Status capsule | 13 / 18px | 500 | text |
| Time / numeric metadata | 12 / 16px | 400 | text-muted |

Use tabular numerals for time, counters, and data. Avoid all-caps labels, dramatic tracking, heavy type, and multicolored icons. Use simple monochrome SVG icons, typically 18–22px, with 1.5–2px rounded strokes; filled play/pause and other familiar media glyphs are acceptable. Place icons on a consistent grid and provide accessible names for icon-only buttons.

For Persian or Arabic content, retain the same scale and color hierarchy, use a readable local font such as Vazirmatn if available, set `dir="rtl"` at the appropriate scope, and use logical CSS properties. Keep timecodes, color codes, and other technical values LTR when needed.

## 6. Component rules and CSS

### 6.1 Buttons and capsules

Black capsules are the dominant visual anchor. The reference uses an opaque black primary action, a soft gray secondary action, and compact black circular actions. Do not make every control glassy.

```css
.btn {
  min-height: var(--control-size);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding-inline: 24px;
  border: 1px solid transparent;
  border-radius: var(--radius-pill);
  font-weight: 500;
  line-height: 1.2;
  cursor: pointer;
  touch-action: manipulation;
  transition: background-color var(--duration-fast) var(--ease),
              transform var(--duration-fast) var(--ease),
              box-shadow var(--duration-fast) var(--ease);
}
.btn--primary { background: var(--ink); color: var(--on-ink); }
.btn--primary:hover:not(:disabled) { background: var(--ink-hover); }
.btn--secondary {
  color: var(--text);
  background: rgb(10 10 10 / 11%);
  border-color: rgb(10 10 10 / 8%);
}
.btn--secondary:hover:not(:disabled) { background: rgb(10 10 10 / 17%); }
.btn--ghost { color: var(--text); background: transparent; padding-inline: 12px; }
.btn--ghost:hover:not(:disabled) { background: rgb(10 10 10 / 6%); }
.btn--icon { width: var(--control-size); padding: 0; aspect-ratio: 1; }
.btn:active:not(:disabled) { transform: scale(0.97); }
.btn:disabled { opacity: 0.42; cursor: not-allowed; }
:where(button, a, input, select, textarea, [tabindex]):focus-visible {
  outline: 2px solid var(--focus);
  outline-offset: 3px;
}
.status-pill {
  display: inline-flex;
  align-items: center;
  min-height: 26px;
  padding: 4px 14px;
  border-radius: var(--radius-pill);
  background: rgb(10 10 10 / 12%);
  font-size: var(--font-sm);
  font-weight: 500;
  line-height: 18px;
  color: var(--text);
}
.mini-action {
  width: 44px; height: 44px; padding: 0;
  display: grid; place-items: center;
  border: 0; border-radius: 50%; background: transparent;
  color: var(--on-ink); cursor: pointer;
}
.mini-action__glyph {
  width: 26px; height: 26px; border-radius: 50%;
  display: grid; place-items: center; background: var(--ink);
}
.mini-action:hover .mini-action__glyph { background: var(--ink-hover); }
```

### 6.2 Top control area

```css
.shell-header {
  display: grid;
  justify-items: center;
  gap: 20px;
  padding: 0 8px 20px;
}
.shell-menu {
  border: 0; background: transparent; color: var(--ink);
  display: grid; place-items: center;
  min-width: 44px; min-height: 32px;
  border-radius: var(--radius-pill); cursor: pointer;
  margin-block-end: -4px;
}
.control-group { display: flex; gap: 12px; align-items: center; justify-content: center; flex-wrap: wrap; }
```

The small three-dot control is a functional overflow menu if used. Do not add a decorative menu that performs no action. A compact workspace can instead use a short title, status, and a primary/secondary action pair.

### 6.3 Inputs and selectors (web-app extension)

These components are not shown in the reference; extrapolate the same quiet material rather than importing a generic colorful UI kit.

```css
.field { display: grid; gap: 6px; min-width: 0; }
.field-label { font-size: 13px; font-weight: 500; }
.input {
  width: 100%; min-width: 0; min-height: 44px;
  padding: 10px 14px;
  border: 1px solid rgb(0 0 0 / 12%);
  border-radius: var(--radius-input);
  background: rgb(255 255 255 / 28%);
  color: var(--text);
  transition: background-color var(--duration-fast) var(--ease);
}
.input::placeholder { color: var(--text-muted); }
.input:focus { background: rgb(255 255 255 / 55%); }
.input[aria-invalid="true"] { border-color: #9c3030; }
.segmented {
  display: inline-flex; gap: 4px; padding: 4px;
  border-radius: var(--radius-pill);
  background: rgb(0 0 0 / 9%);
}
.segmented .btn { min-height: 36px; padding-inline: 16px; }
.segmented .btn[aria-pressed="true"] { background: var(--ink); color: white; }
```

### 6.4 Progress, sliders, and numeric readouts

A reference progress line is approximately 4px high with a solid black filled portion, a low-contrast neutral remainder, and no prominent knob. Interactive sliders can reveal or retain an accessible thumb; do not replace real controls with decorative bars.

```css
.progress {
  display: block; width: 100%; height: 4px;
  border: 0; border-radius: var(--radius-pill);
  overflow: hidden; background: var(--track);
  color: var(--ink); accent-color: var(--ink);
}
progress.progress::-webkit-progress-bar { background: var(--track); }
progress.progress::-webkit-progress-value { background: var(--ink); border-radius: 999px; }
progress.progress::-moz-progress-bar { background: var(--ink); border-radius: 999px; }
.range { width: 100%; min-height: 44px; accent-color: var(--ink); }
.numeric-meta {
  display: flex; justify-content: space-between;
  color: var(--text-muted); font-size: 12px;
  font-variant-numeric: tabular-nums;
}
```

### 6.5 Lists, cards, and scrolling

Use single-line rows and calm spacing rather than individually frosted cards. Reference list rows are around 40px apart; adapt to a 44px minimum interactive row when touch matters. The bottom item in the reference fades into the glass, suggesting a scrollable queue. This is a local visual treatment, not a global transparency rule.

```css
.item-list { list-style: none; padding: 0; margin: 0; }
.item-row {
  display: flex; align-items: center; justify-content: space-between;
  gap: 12px; min-height: 44px; padding-inline: 0;
  border-radius: 12px;
}
.item-row:hover { background: rgb(10 10 10 / 4%); }
.item-row__label { flex: 1; min-width: 0; overflow-wrap: anywhere; }
.thumbnail {
  flex: none; width: 54px; aspect-ratio: 1;
  border-radius: var(--radius-thumbnail);
  background: rgb(255 255 255 / 63%);
  border: 1px solid rgb(255 255 255 / 50%);
  object-fit: cover;
}
.scroll-region { overflow: auto; min-height: 0; scrollbar-width: thin; }
/* Optional on real overflow only; remove when focus enters or at scroll end. */
.scroll-region[data-can-scroll-down="true"]:not(:focus-within) {
  -webkit-mask-image: linear-gradient(#000 0%, #000 calc(100% - 24px), transparent 100%);
  mask-image: linear-gradient(#000 0%, #000 calc(100% - 24px), transparent 100%);
}
```

For tables, use a single higher-opacity inner surface, restrained horizontal separators, aligned tabular numbers, and subtle selected-row backgrounds. Use text labels and icons alongside semantic color; do not encode status with color alone.

## 7. Application layout patterns

**Compact tool / utility:** one centered 432px shell with a small header and a single main panel; appropriate for small generators, media controls, settings, and simple workflows.

**Editor / full workspace:** one wider shell (up to 1120–1280px), a clear top toolbar, and two flat sections or inner surfaces. A preview or canvas may occupy most of the available space. Use the quiet backdrop for data-heavy tools, and the ribbed backdrop for focused presentation. Do not place a separate glass card around every field.

**Navigation:** compact monochrome segmented controls or a simple sidebar inside the shell. Active tabs may be black capsules with white text. Inactive tabs are transparent or softly tinted. Avoid oversized colorful sidebars.

**Modal / popover:** use a more opaque variant of the same glass; a dark neutral scrim may separate modal content from the application. Render menus and popovers above the shell when necessary; keep their focus behavior intact.

```css
.workspace-grid {
  display: grid;
  grid-template-columns: minmax(240px, 0.8fr) minmax(0, 1.6fr);
  gap: 16px;
}
@media (max-width: 760px) {
  .workspace-grid { grid-template-columns: minmax(0, 1fr); }
}
@media (max-width: 480px) {
  :root { --radius-shell: 38px; --radius-panel: 28px; --shell-inset: 10px; }
  .app-scene { padding: 12px; align-items: safe center; }
  .glass-panel { padding: 20px; }
  .glass-shell--workspace { --radius-shell: 30px; --radius-panel: 22px; --shell-inset: 10px; }
  .shell-header { gap: 16px; padding-block-end: 16px; }
}
```

Allow the document to grow naturally when content exceeds viewport height. Do not force fixed-height centered dialogs that become inaccessible on small screens. Preserve a clear hierarchy at 320px width and at 200% zoom.

## 8. Interaction, accessibility, and performance

- Hover: small neutral tonal change, not glow or exaggerated lift.
- Press: `scale(0.97)` on the control itself; never scale the entire app for ordinary interactions.
- Selected: black surface + white text, plus appropriate semantic state (`aria-pressed`, `aria-selected`, etc.).
- Opening: optional 180–260ms opacity/translate transition (4–8px vertical movement). Avoid constant moving reflections, excessive bounce, or cursor-following distortion.
- Focus: visible 2px outline with sufficient contrast against the real composited background. Use keyboard-accessible native elements.
- Text contrast: target at least 4.5:1 for normal text and 3:1 for large text and relevant non-text UI boundaries. Verify against the actual composited pixels, not token colors alone. Increase the material opacity when the backdrop reduces contrast.
- Use explicit labels for inputs; retain errors and important states in visible text. Aim for 44×44px hit areas while preserving the smaller visual glyphs of the reference.
- Do not use disabled styling for ordinary secondary content.
- Prefer static gradients and at most one or two local backdrop filters. Avoid per-row blur, animated blur radius, full-screen displacement filters, and continuous JS-driven lighting. Measure on mobile and low-powered devices.
- Provide an application-level `data-transparency="reduced"` option as well as solid fallbacks. Reduced-transparency preference support varies, so the application option is important.

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
[data-transparency="reduced"] .glass-shell,
.glass-shell[data-transparency="reduced"] {
  background: var(--surface-solid);
  -webkit-backdrop-filter: none;
  backdrop-filter: none;
}
[data-transparency="reduced"] .glass-panel {
  background: var(--surface-nested-solid);
  -webkit-backdrop-filter: none;
  backdrop-filter: none;
}
@media (prefers-reduced-transparency: reduce) {
  .glass-shell { background: var(--surface-solid); -webkit-backdrop-filter: none; backdrop-filter: none; }
  .glass-panel { background: var(--surface-nested-solid); -webkit-backdrop-filter: none; backdrop-filter: none; }
}
@media (forced-colors: active) {
  .app-scene::before, .app-scene::after, .glass-shell::before, .glass-panel::before { display: none; }
  .glass-shell, .glass-panel, .btn, .input { border: 1px solid CanvasText; box-shadow: none; }
  .glass-shell, .glass-panel { background: Canvas; -webkit-backdrop-filter: none; backdrop-filter: none; }
  .btn--primary { background: ButtonText; color: ButtonFace; }
  .scroll-region { mask-image: none !important; -webkit-mask-image: none !important; }
}
```

## 9. Minimal HTML composition

The following is structural markup for a generic web tool. Wire its controls to real application behavior; it is not a standalone functional demo. Copy the preceding CSS snippets into the project stylesheet in order. The workspace and compact variants share the same tokens.

```html
<main class="app-scene" data-backdrop="ribbed">
  <section class="glass-shell" aria-labelledby="tool-title">
    <header class="shell-header">
      <h1 id="tool-title" style="font-size:20px;margin:12px 0 0">Workspace</h1>
      <span class="status-pill" role="status">Ready</span>
      <div class="control-group">
        <button class="btn btn--primary" type="button">Generate</button>
        <button class="btn btn--secondary" type="button">Options</button>
      </div>
    </header>
    <section class="glass-panel" aria-labelledby="settings-title">
      <h2 id="settings-title" style="font-size:16px;margin:0 0 16px">Settings</h2>
      <div class="field">
        <label class="field-label" for="project-name">Name</label>
        <input class="input" id="project-name" type="text" placeholder="Untitled" />
      </div>
      <div class="field" style="margin-top:16px">
        <label class="field-label" for="intensity">Intensity</label>
        <input class="range" id="intensity" type="range" min="0" max="100" value="42" />
      </div>
      <div class="control-group" style="margin-top:20px">
        <button class="btn btn--secondary" type="button">Export</button>
      </div>
    </section>
  </section>
</main>
```

## 10. Design guardrails and acceptance criteria

Before shipping any new screen, confirm:

- [ ] The scene reads as silver, satin-frosted glass with restrained liquid-glass edges, not glossy plastic or a high-transparency window.
- [ ] The black primary action has clear visual priority. Secondary actions do not compete.
- [ ] The environment has broad, directional light and subtle rib depth rather than flat repetitive stripes or distracting texture.
- [ ] Glass surfaces share a coherent light direction; outlines remain around 1px and shadows remain soft and localized.
- [ ] Nested panels are limited, with consistent geometry and spacing. No uncontrolled stacking of transparent cards.
- [ ] Typography is solid and crisp, and reading contrast is validated against the actual background.
- [ ] Keyboard focus, hover, pressed, disabled, selected, loading, error, and empty states are implemented as appropriate to the app.
- [ ] Mobile widths, zoom, RTL if used, and solid-background/reduced-motion alternatives work without clipping or inaccessible controls.
- [ ] The design still functions without backdrop filtering, texture, custom fonts, or animation.
- [ ] Any added optical distortion affects only a noninteractive decorative layer, never text or hit targets.

### Avoid

Neon gradients, chromatic aberration, rainbow borders, thick glowing outlines, strong water-like refraction, glass on every control, heavy neumorphic double shadows, pure-white overexposed cards, excessively thin text, default colorful dashboard aesthetics, and unnecessary decorative motion.

### Implementation directive for coding agents

Use this document as the visual source of truth. Preserve the existing application's business logic and data model. Prefer reusable CSS primitives and semantic components; avoid scattering duplicated inline material values. Keep the backdrop independent from the application, and allow applications to select ribbed or quiet modes without changing component styles. Use the reference geometry as a starting point, not a fixed canvas. Where a design detail is absent from the source image, follow the extension rules above rather than inventing a competing visual language.

## 11. Source and fidelity note

Based on the supplied 880 × 1100 reference image. Palette, geometry, hierarchy, and lighting are inferred from the raster. Blur strengths, alpha values, CSS gradients, motion, responsive layout, form components, and accessibility rules are proposed implementation values, not recovered original CSS. No live browser screenshot comparison or contrast audit has been performed. Tune the procedural environment and composited surface contrast against the reference in the target application.
