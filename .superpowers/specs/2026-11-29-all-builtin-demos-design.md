# All built-in plugin demos — approved direction 2026-11-29

## Intent and approved scope
The user chose 49 built-in projects: the 46 manifests currently in the host's plugins/ plus market, settings, developer entrypoints. Extend the existing /new/ simulated desktop; do not implement standalone marketplace apps. Preserve existing Git/DBM/Android demos, Panel/Tabs lifecycle, home page and lower showcase.

## Approach
Continue the approved local Vue/CSS simulations: reference each host plugin's source and manifest, reproduce its information hierarchy and an actionable core workflow. Reuse domain components (requests, service managers, editors, graphic canvases) only where appropriate, not a single generic list for all plugins. Reject full-app imports (native bridges/dependencies) and screenshot-only fallbacks (not interactive). Pure local fixtures: no network, native commands, filesystem, clipboard, downloads or paid generation. Label all fake connections/exports/actions as simulations. Generated text and audio waveforms are illustrative, not real model or synthesis results.

## Architecture and acceptance
A checked-in registry records exact built-in packids, labels, domain renderer, source reference and workflow. A shared small shell provides navigation/header/local notice; each domain draws actual feature-specific DOM/SVG with its own form/state. Distinct plugin instances retain state by existing keyed Panel/Tabs lifecycle; unmount on close resets. Native actions modify fixtures and always disclose simulation. Realistic editors/process views replace unsupported state for the 49 only. Settings/developer are added to launcher with unique IDs/logos. Existing market remains an interactive install simulation.

Every new registry entry must render without screenshots/placeholders and have a test proving a meaningful state/result change. Extra tests cover validation, empty input, invalid JSON/commands/URLs, terminal allowlist, escaped user content, independent state, and all 46-manifest parity. Runtime never imports the host; snapshot-only test/script crosschecks sources. No arbitrary eval, unsafe HTML, external media. No dependency changes, commits, worktrees, publication or branch changes. Shared CSS stays under new/; responsive overflow, keyboard controls and motion preferences remain supported.

## Coverage and remaining builder choices
Manifest audit is authoritative; host built-in IDs market/otools-config/otools-dev supplement it. Families are implementation organization, not visual uniformity. Pick small sample datasets and each plugin's core workflow from its existing source. No real operating-system side effects. UI and tests operate on the same domain state, not an unrelated test-only engine. Build and full tests are required. Browser screenshots and keyboard checks are required if a connection is available; report unavailability honestly.
