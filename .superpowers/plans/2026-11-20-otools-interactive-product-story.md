# OTools Interactive Product Story Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [x]`) syntax for tracking.

**Goal:** Add a polished, animated Chinese OTools story route at `/new/` while preserving the existing website.

**Architecture:** Add a nested VitePress route and a Vue component/style/data module colocated under `new/`. Draw the desktop, Panel, tabs, and plugin scenes in HTML/CSS; use Vue state plus scroll position for scene selection. Reuse the current VitePress/Vue stack and host source/metadata as the product reference.

**Tech Stack:** VitePress 1.6.4, Vue 3.5, TypeScript, CSS, and Node's built-in test runner.

**Spec:** `.superpowers/specs/2026-11-20-otools-interactive-product-story-design.md`

## Global Constraints

- All implementation files stay in `otools-website/new/`; do not modify host code or existing website pages/theme.
- Route is `/new/`; the current home page and other routes remain intact.
- Add no dependencies.
- Label visual sample data as illustrative; never imply devices or records are live.
- Support keyboard scene selection, responsive layouts, and `prefers-reduced-motion`.

## Review Focus

- Route/home regressions: generated `/new/` content and existing home output are asserted by `story-route.test.mjs`.
- Scene order and invalid indices: asserted by `story-data.test.mjs`.
- Motion cleanup, page visibility, pause, and reduced-motion: inspect event lifecycle and media styles; use manual browser checks.
- Narrow viewport clipping: inspect at mobile width and check document scroll width against viewport width.
- Demo content authenticity: inspect copy and marks identifying demonstration data.

## File Structure

- `new/index.md` — VitePress route metadata and local story component import.
- `new/NewProductStory.vue` — isolated page structure, navigation, hero and closing links.
- `new/PanelDemo.vue` / `new/PluginSurface.vue` — desktop/Panel/Tabs simulator and host-like plugin view.
- `new/PluginStories.vue` / `new/MarketPreview.vue` / `new/StoryIcon.vue` — scroll-driven plugin scenes, animated market sample, and SVG controls.
- `new/panel-model.mjs` — deterministic search, Panel/Tabs state machine, and autoplay frames.
- `new/panel-model.test.mjs` — search, panel switching, tabs, chapter states, and marketplace sequence tests.
- `new/experience.css` — page-owned responsive styling and motion/accessibility rules.
- `new/story-data.mjs` — hero/plugin scene content and pure index wrapping helper.
- `new/story-data.test.mjs` — unit tests for scene order/completeness and index wrapping.
- `new/story-route.test.mjs` — post-build route/home/CSS smoke test.

## Tasks

### Task 1: Add the isolated route

**Files:**
- Create: `new/index.md`
- Test: `new/story-route.test.mjs`

- [x] Create the smoke test first; assert generated `.vitepress/dist/new/index.html` exists, has a unique story title and required scene labels, generated CSS contains the reduced-motion query, and existing `.vitepress/dist/index.html` retains its original title.
- [x] Run `node --test new/story-route.test.mjs` from the website root and confirm failure because `/new/` has not yet been built.
- [x] Add the route markdown with Chinese title/description, `layout: false`, and a local `<script setup>` import of `NewProductStory.vue`; the custom page provides its own navigation and footer.
- [x] Run `npm run docs:build`; run the route test and verify both the new route and existing homepage output.

### Task 2: Implement tested scene data and animated product story

**Files:**
- Create: `new/story-data.mjs`
- Create: `new/story-data.test.mjs`
- Create: `new/NewProductStory.vue`
- Create: `new/experience.css`
- Test: `new/story-data.test.mjs`, `new/story-route.test.mjs`, VitePress build and manual viewport/interaction checks.

- [x] Add scene data tests first; assert four hero steps in the order search, open Git, switch plugin, Tabs; assert showcase scenes for market, Git, DBM, and Android Mirror; assert wrapping at `-1`, `length`, and zero-length input.
- [x] Run `node --test new/story-data.test.mjs` and confirm the missing module causes the expected failure.
- [x] Implement immutable scene content and `wrapSceneIndex(index, length)` in `new/story-data.mjs`; run the data tests and confirm they pass.
- [x] Build semantic Vue sections for the intro, Mac-like desktop, host-inspired Panel/search/switcher/open modes/tab row, plugin showcase scenes, labeled scene controls and closing links to existing overview/features/docs.
- [x] Add pause/play/replay and direct scene controls. Keep scene content selectable when playback is paused or reduced motion is requested.
- [x] Update active feature from both scrolling and explicit controls; use passive scroll listener/RAF and clean up listeners and timers on unmount. Pause timed motion when document is hidden.
- [x] Implement desktop/Panel/plugin mockups, responsive stacking, scene transitions, visible demo-data label, focus styles and reduced-motion overrides in `new/experience.css`.
- [x] Run `npm run docs:build` and both Node test files; confirm there are no VitePress SSR, import, CSS, or test failures.
- [x] Build the site and inspect `/new/` in headless Chrome at desktop and mobile sizes; exercise Panel search/open/switch/Tabs, plugin scenes and marketplace install simulation, narrow overflow, network/console output and reduced-motion behavior; confirm `/` remains unchanged.

### Task 3: Verify scope and final artifacts

**Files:**
- Review: `otools-website/new/` and hidden planning docs.

- [x] Inspect the website git diff; confirm no pre-existing website file or theme was modified outside `new/` (only the hidden design/plan documents may be additional).
- [x] Confirm OTools host status is unchanged from its initial worktree state.
- [x] Re-run `npm run docs:build` and `node --test new/*.test.mjs`; check `.vitepress/dist/new/index.html` and `.vitepress/dist/index.html` exist and include the expected new and existing page titles. Verify the host worktree status hash still matches the pre-task snapshot.

## Resumed QA — 2026-11-21

- Reconnected using the external client's browser controls and opened the existing local `/new/` route; did not restart the design or change the existing homepage.
- Verified Panel plugin mode hides the open-destination switch, returning home restores it, and the Tabs ArrowRight/End keys update both selection and keyboard focus.
- Reproduced a remaining keyboard defect: deleting the last Tab returned to Panel but left focus on `BODY` because `.otx-tab-home` had been removed.
- Added two failing focus-target regression tests, then made the close-key handler derive its focus target from the updated state. Rechecked in the browser: deleting the last Tab now focuses the input labeled `搜索功能或打开插件`; deleting a Tab with remaining siblings focuses the active remaining Tab.
- Narrow viewport check: `innerWidth = 389`, `documentElement.scrollWidth = 389`; no completed image had `naturalWidth = 0`. The browser console reported no warnings/errors during this focused QA. This resumption did not repeat the previously completed desktop/full-story checks.
- Fresh verification after the implementation change: `npm run docs:build` exited 0 and `node --test new/*.test.mjs` passed 19/19. Existing Tailwind content-pattern/CSS-minifier warnings remain outside this change's scope.
- Scope evidence: `git diff --quiet` passes in the website repo; all additions remain under `new/` and `.superpowers/`. No host-source writes, commits, pushes, releases, or deployments were performed. The earlier host-state hash checklist is not fresh evidence for this resumption because unrelated parallel host changes may exist.

## Continued QA and playback repair — 2026-11-21

- Recovered session 12's pending state without replacing the existing homepage or editing the OTools host. The existing `/new/` dev page is served at `http://127.0.0.1:5173/new/`.
- Baseline verification: all 27 existing tests passed; the VitePress production build exited 0.
- Browser checks confirmed the left switcher retains both Git and DBM entries after choosing 首页; choosing Git restores its screenshot workspace. Returning home focuses the search input, and Panel plugin mode has no native macOS titlebar.
- Found and reproduced a playback defect: after a manual switch, clicking 播放演示 advanced the chapter while the workspace remained on the manual state. DOM evidence showed `manualWhilePlaying: true` alongside the running-playback control.
- Added `resuming playback after manual tab switching restores the animated workspace` against the actual compiled Vue component. RED: expected the animated DBM tab but still received the manually selected Git tab. Fixed `togglePlayback` to leave manual mode when resuming, preserving the current frame index and the reduced-motion guard. GREEN: 28/28 tests passed.
- Browser recheck after HMR confirmed `manualWhilePlaying: false`, running playback, and the animated DBM selection. No claim is made that the SSR regression test alone proves later timer progression.
- Completed the Panel marketplace interaction: searching `market`, opening its catalog, viewing PDFCraft details, and selecting 安装插件 produced the `PDFCraft 已安装 / 网页演示` confirmation. This was only the local webpage simulation, not a real installation.
- Layout measurements: at 465px viewport, document scroll width was 465px and the Panel market measured 388×195px; at a later 846px viewport, document scroll width was 846px. Completed-image checks reported no zero-natural-width images. All 15 referenced showcase logo/screenshot URLs returned HTTP 200 with the expected SVG/WebP MIME type.
- The existing browser console retained older `/new/.svg` errors from before the logo repair; reading after marker 35 during this continuation returned no new warnings/errors. This is not a claim that the full historical console buffer was empty.
- Fresh post-fix verification: `npm run docs:build` exited 0; `node --test new/*.test.mjs` passed 28/28 against the rebuilt output. Existing Tailwind content-pattern and CSS-minifier warnings remain outside this change's scope.
- A bounded independent review of the playback fix and its regression test found no important findings or deferred minors.
- This continuation changed only `new/PanelDemo.vue`, `new/panel-fidelity.test.mjs`, and this plan log. Existing tracked website files remain unchanged (`git diff --quiet` exits 0). Host status changed independently during the session, so a stable host-status hash is not asserted; no commands in this continuation wrote host source. No commits, pushes, releases, or deployments were performed.

## Panel catalog and Mac screen follow-up — 2026-11-21

This follows session 13's three requested adjustments, not a redesign. Reuse the Vue route rather than replacing it with a screenshot or live catalog: screenshots lose interaction, a client-side market fetch can fail or omit unpublished standalone plugins, and the static combined inventory can be searched offline. Keep the tracked homepage, host source, plugin repos, deployment, and Git branches untouched.

- [x] Pin the regressions: the switcher has an accessible name but no visible count; recently used and full icon grids exist; representative standalone/game/market entries can be searched and opened; selected cards retain working real assets in production; the desktop CSS specifies 16:10 and the mobile layout remains usable.
- [x] Snapshot plugin manifests and the official marketplace in `new/plugin-catalog.mjs`. Deduplicate by pack ID; exclude the plugin template, keep actual Git/DBM/etc. tour mappings, and preserve actual names/aliases. Reuse website logos or copy missing official assets into `public/new/plugin-logos/`; no client-side requests to sibling repositories or the market.
- [x] Bind the full catalog to the Panel home and its search, preserve the existing illustrative workspace for curated plugins, and show a clear fallback for other plugins. Keep the shorter, icon-only switcher and enough time to see the fully open home; pause the tour when a visitor interacts with or scrolls the grid.
- [x] Size the frame to 16:10 on desktop with a small-screen minimum, keep both windows separate from the Dock, and anchor the animated cursor to the actual control rather than its old frame coordinates.
- [x] Build and run all tests; visually check desktop/mobile and exercise search, scroll, switcher, Tabs, and resumed playback in the browser. Keep the pre-existing work uncommitted.

Verification and snapshot notes:
- Merged the official marketplace response (87 IDs) and three local manifest locations (88 manifests before deduplication), plus the registered Novella Studio manifest retrieved at the superproject-pinned revision. This produced 102 real plugin pack IDs, plus one marketplace shortcut. The scaffolding template is not a plugin entry.
- Reused 45 matching website assets. Bundled 57 additional original logos under `public/new/plugin-logos/` (two PNG thumbnails resized to 128 px; the rest SVG). For market-only entries, used their published artwork; if direct raw GitHub was unavailable, fetched the same release ref via the GitHub contents API. The website has no runtime dependency on those endpoints.
- On the same 846 px browser viewport, the desktop frame went from 778.31 × 389.16 px to 778.31 × 486.44 px. At 1440 px the desktop measures 1180 × 737.5 px. Mobile QA revealed that an automatic width plus the minimum height widened the frame beyond the viewport; pinned the CSS regression, then gave the frame an explicit 100% width.
- Browser QA passed at widths 320, 390, 465, 680, 681, 846, and 1440 px: the desktop is within the viewport, the Panel and Tabs do not cover the Dock, the catalog scrolls to the final entry, all 103 launcher logos decode, and the cursor stays on the correct control after resizing. Verified V2EX search and reopening from the switcher, mobile Tabs keyboard navigation, and pause-on-scroll/resuming playback; no browser runtime errors in the checks. Inspected desktop and mobile catalog screenshots.
- Final `npm run docs:build` exited 0, `node --test new/*.test.mjs` passed 36/36, and the local preview at `/new/` returned 200. The previous Tailwind and CSS-minification warnings remain. No homepage or host edits, commits, pushes, or deployment.

## Workflow showcase layout follow-up — 2026-11-21

The current desktop list is 763.88 px tall at a 1440 px viewport while the preview is 582.89 px, leaving about 181 px of unused space under the preview. Keep the existing scenes and interactions. Compact the cards and let the two columns share a row height instead of simply enlarging the preview by the whole gap. When there is not room for both columns, show the preview above a 2×2 card grid. Keep the original image fitting and the hero untouched.

- [x] Reproduce and verify browser geometry: top and bottom aligned on wide screens; preview first on tablet/mobile, without hidden controls or horizontal overflow.
- [x] Adjust only the showcase CSS and positional copy. Preserve existing selection, autoplay, market interaction, and page assets.
- [x] Build the static site and run the existing tests, browser viewport regression, and scene switching checks.

- Browser regression: RED at 1440 px (763.88 px list vs. 582.89 px stage), then GREEN (both 592.28 px). Side-by-side edges aligned at 1161, 1280, 1440, and 1920 px; stacked preview and 2×2 cards at 320, 390, 680, 846, 1024, and 1160 px. No horizontal overflow in those viewports. Inspected screenshots at 1440 and 390 px.
- Verified four scene selectors at 1440, 1024, and 390 px. Also verified marketplace detail → simulated install → resume autoplay → Git at 1440 px. Build passed; 37/37 tests passed. Existing CSS/Tailwind warnings remain. No homepage, hero, or host code changes; no deployment.
