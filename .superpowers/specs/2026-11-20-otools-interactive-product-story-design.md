# OTools Interactive Product Story — Design

## Intent

Build a new Chinese-language product-story page at `/new/` in the existing VitePress website. It should introduce OTools through a realistic, browser-rendered Mac desktop and OTools interface, with the hero emphasizing Panel search, opening and switching plugins, and tabs; subsequent animated scenes showcase plugins such as the marketplace, Git, DBM, and Android Mirror. Keep the current website home and all existing routes intact.

## Goals

- Add a self-contained `/new/` route that fits the existing VitePress build and navigation shell.
- Draw the desktop, Panel, plugin surfaces, tabs, and transitions in HTML/CSS/Vue rather than relying on a static Mac screenshot.
- Use the host application's actual component structure and plugin metadata as the source of truth; clearly present sample repository/device/database content as demonstration data.
- Make the hero understandable at a glance, then use a scroll-driven, selectable feature sequence for plugin vignettes.
- Support responsive layouts, keyboard-operable scene selection, and `prefers-reduced-motion`.
- Do not change the current home page, host application, dependencies, or publish configuration.

## Non-goals

- Replacing or redirecting the current site home page.
- Connecting the promotional mock desktop to the local OTools application or live devices/databases.
- Claiming that fabricated sample records, devices, or plugin activity are real.
- Copying AndroMeld's proprietary artwork or implementation. Its supplied URL was not reachable during discovery; only the caller's broad request to use it as inspiration informs the story format.

## Constraints and source of truth

- Website: VitePress 1.6.4, Vue 3.5, existing theme and installed dependencies.
- Route: `otools-website/new/index.md` → `/new/` (`cleanUrls` is enabled). All page code and tests live under `otools-website/new/`; the existing VitePress theme is not modified.
- Host UI references: `otools/src/platform/ui/panel/Panel.vue`, `PanelPluginCard.vue`, `PanelPluginSwitcher.vue`, `PanelOpenModeSwitch.vue`, `OTabs.vue`, and the built-in Git / DBM / scrcpy manifests and docs.
- All new assets and implementation files stay in `otools-website`; do not alter the host repository or its existing working-tree changes.

## Approaches considered

1. **Native VitePress/Vue page with a CSS-drawn desktop and timed/scroll feature scenes (chosen).** Reuses the current toolchain, allows believable HTML controls and accessible interactions, is responsive, and requires no new dependencies. Plugin mock content remains explicitly illustrative.
2. **A standalone static HTML microsite under `new/`.** Offers more visual isolation, but duplicates VitePress routing/theme/build behavior and risks differing deployment output.
3. **A montage of genuine screenshots/video.** Could appear more immediately literal, but no complete approved captures exist for all requested flows; it is less responsive and less accessible, and entails documenting more of the app's states before it can be credible.

## Experience outline

1. Intro: concise Chinese promise, visible scroll cue, and a framed macOS-like desktop with a small dock/menu bar and a centered OTools window.
2. Panel hero: the OTools Panel expands; a search query filters a realistic plugin list; Git opens in Panel; a switcher changes to another opened plugin; a compact tab row illustrates opening and changing Tabs. Keep text callouts beside the desktop, not over essential controls.
3. Plugin story: distinct selectable/scroll-driven scenes for the plugin market, Git, DBM, and Android Mirror, plus a rotating/stacked showcase of other existing plugins. Each scene uses custom HTML/CSS mock controls rather than implying live application state.
4. Closing: a simple return-to-product/download action only if an existing trustworthy destination is known; otherwise link to existing overview/features and documentation routes.

## Motion and interaction

- Initial hero sequence may run once or loop slowly; visible pause/replay control is provided.
- Feature scenes follow the current scroll position and also expose buttons/links with accessible names so scenes can be selected without scrolling.
- Pause time-based motion while the page is hidden; clean up timers and scroll listeners.
- Under reduced motion, disable nonessential transitions and present the hero and feature panels in stable states.
- On narrow screens, collapse the side narrative above/below the desktop, keep controls within the viewport, and avoid horizontal overflow.

## Validation

- Run `npm run docs:build` from `otools-website` and confirm the `/new/` output exists while the existing home route still builds.
- Run the local VitePress server and inspect desktop/mobile screenshots, the sequence, keyboard controls, and reduced-motion presentation.
- Confirm the website repo diff is limited to the new route and dedicated new-page component/style files; host-app worktree remains untouched.

## Hero code workspaces — clarification resumed 2026-11-21

The user's last request in session 14 explicitly replaces the Hero's screenshot-backed plugin surfaces with code-rendered interfaces. This restores the original HTML/CSS/Vue intent, not a redesign of the landing page. Use three existing Hero plugins (Git, DBM, Android Mirror) plus the existing code-rendered market. Follow the actual plugin sources for navigation, panes, tools and visual hierarchy; use small, explicitly labeled browser-only fixtures and real local UI state. Native operations are not connected or implied. Keep the current 16:10 desktop, Panel/Tabs controls, full launcher catalog and the separate lower plugin story untouched. No dependency additions, host edits, publication or commits.

Approaches: importing the full plugin apps would pull native bridge / Element Plus dependencies into a documentation page; embedded remote apps would need runtime services and be unreliable offline; continued screenshots contradict the request. Focused local Vue workspaces are the selected continuation of the existing approved approach. Git supports file selection, staging and history; DBM supports tables, filters, sorting and structure view; Android Mirror supports device selection, pause/resume, rotation, home/back and a file pane. Persist workspace state while switching opened Panel plugins; closing and reopening may reset it. No screenshot fallback in the Hero, including non-demo catalog entries (honest unavailable state instead).
