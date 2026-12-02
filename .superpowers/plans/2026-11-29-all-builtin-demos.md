# All Built-in Plugin Demos Implementation Plan

> **For agentic workers:** Use executing-plans inline; preserve current branch and uncommitted work.

**Goal:** Every one of the 49 approved built-in projects opens a code-drawn locally interactive core workflow.
**Architecture:** Registry + domain-specific Vue SFCs, small shared shell, local fixture state, no host runtime imports.
**Tech Stack:** Vue 3, VitePress, Node test runner, SVG, existing dependencies.
**Spec:** .superpowers/specs/2026-11-29-all-builtin-demos-design.md

## Global constraints
49 only; keep Git/DBM/Android/market and lower story; no network/native side effects, dependencies, commits or publish. Honest simulation labels. Preserve instance lifecycle. Do not build a generic card placeholder per plugin.

## Review focus
- All manifest packids covered and launcher aliases mapped correctly.
- Actions really update the rendered interface; terminal cannot execute shell code.
- Empty/invalid content gives feedback, user text is never unsafe HTML.
- State separated between plugins/Panel/Tabs and survives switches.
- Dense controls scroll at narrow widths and all have accessible names.

### Task 1: Registry, test harness and shell
- [x] Add manifest-complete registry and new failing SFC tests for all new workflows and host entries.
- [x] Implement registry, shell and launcher additions with exact source references.

### Task 2: Development/network/system simulations
- [x] Implement distinct HTTP/MQTT/capture/terminal/FTP/tunnel/remote/service/container/VM/disk/OS workflows.
- [x] Run domain tests, validate empty/invalid inputs and local-only execution.

### Task 3: Editor/AI/graphic/media simulations
- [x] Implement Markdown, notes, writing, resume, translation, TTS, image/canvas, diagram, audio, GIF, recording, stamp and utility workflows.
- [x] Run per-plugin interactions and registry completeness tests.

### Task 4: Integrate, style and verify
- [x] Connect lazy domain renderers through PluginSurface without changing existing demos.
- [x] Add responsive styles and regression tests for unknown IDs and preserved state.
- [x] Run full suite, production build, full suite; try browser QA; record results and limitations.

## Scope amendment — independent plugin previews

The user expanded the scope after the built-in preview work was complete. The website now includes local interactive previews for every remaining plugin in `new/plugin-catalog.mjs`, plus eight standalone plugin repositories that were present in the workspace but missing from the catalog.

- [x] Add the independent plugin registry and cover every catalog entry outside the built-in registry.
- [x] Add local interactive independent workspaces with domain-specific sample views and isolated state.
- [x] Register Concat, GitHub, ImageHost, Kaka Sticker, Body Care, RSCode, SpaceLens, and Wish Book with bundled logos.
- [x] Add offline and unsafe-rendering regression checks for independent previews.
- [x] Verify the expanded launcher and all plugin surfaces through the full test suite and local browser QA.
