# Hero Code Workspaces Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans inline. This resumes the previously approved product story; do not ask the user to restart design or create branches/worktrees.

**Goal:** Replace Hero plugin screenshots with code-rendered, locally interactive Git, DBM and Android Mirror workspaces.
**Architecture:** Focused Vue SFCs under `new/`, selected by `PluginSurface.vue`; keep opened Panel workspaces mounted independently just like Tabs. All content is explicitly demo data. No native/network bridge.
**Tech Stack:** Existing Vue 3 / VitePress / CSS / Node test runner, no added dependencies.
**Spec:** `.superpowers/specs/2026-11-20-otools-interactive-product-story-design.md` (Hero clarification).

## Global Constraints
- Keep homepage, lower showcase, 16:10 desktop, full catalog and host untouched.
- Use the actual host plugin sources as visual references, not screenshot delivery.
- Stay on the current branch; no commits, pushing or deployment.
- Retain keyboard controls, reduced motion, pause-on-interaction and responsive containment.

## Review Focus
- No screenshot fallback through legacy props or unsupported catalog entries (SSR tests).
- Workspace state leaks or resets during Panel/Tabs switches (component and browser checks).
- Filtering empty/mixed-case text and switching tables resets stale sort/filter state (component tests).
- Nested panes at 320–1920px and keyboard interactions (browser checks).
- Demo-only device or repository actions do not imply external effects (labels and code review).

### Task 1: Code workspaces and Hero integration
**Files:** Create `new/GitPreview.vue`, `new/DatabasePreview.vue`, `new/AndroidPreview.vue`, `new/workspaces.css`; modify `new/PluginSurface.vue`, `new/PanelDemo.vue`, `new/panel-model.mjs`, `new/plugin-catalog.mjs`, `new/experience.css`, `new/panel-fidelity.test.mjs`.
**Interfaces:** Previews have local state only; PluginSurface consumes `{ id, app }`. Existing launcher IDs remain `git`, `dbm`, `android-mirror`, `market`. Workspace CSS is route-owned and container responsive. Panel keeps keyed children mounted while their IDs remain open.
- [x] Extend real-SFC SSR tests: all three surfaces render DOM workspaces instead of images, unsupported IDs never use legacy screenshots; Git file/stage/history controls update content; DB table/filter/sort/structure update results including empty cases; Android pause/device/rotation/home/file controls update state.
- [x] Run `node --test new/panel-fidelity.test.mjs`, observe expected failures.
- [x] Implement the three source-informed Vue workspaces, route integration and responsive CSS. Remove Hero screenshot plumbing and preserve workspace instances when switching Panel plugins.
- [x] Run `node --test new/*.test.mjs` (all pass), `npm run docs:build` (success), then all tests again.
- [ ] Browser-check Panel/Tabs, state retention, all workspace interactions and 320/389/768/846/1024/1440/1920px; check reduced motion and console.
- [x] Fresh read-only review alongside final browser QA; fix important findings with failing regression tests.
