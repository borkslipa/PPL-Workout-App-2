# Project memory

## Product intent & audience

- Workout tracker app ("PPL 45 — Workout Tracker"), push/pull/legs style training.
- Users track sets, reps, weights, rest timers, and personal records (PRs) during workouts.

## Brand personality & voice

- Energetic, vibrant, fitness-forward; bright and lively rather than dark/moody.

## Visual design & UX direction

- Light, vibrant theme: soft blue-white background washed with vivid blue, cyan, and green glows.
- White cards on light surfaces with soft blue shadows; dark text for readability.
- Bold blue-to-cyan-to-green gradients on selected workout day, bottom nav, and primary "Finish & Save" button.
- Colorful feedback: completed sets glow green, PR badges bright orange, rest-timer banner saturated blue-to-cyan, progress bars with rainbow-blue shimmer.
- Typography: Outfit for UI text; JetBrains Mono for timers, weights, numeric readouts.
- Micro-animations retained: PR tag pop-in, sliding banners, glowing timer states (green running, red overtime).
- Responsive: theme-color meta matches light theme on mobile.

## Decisions, constraints & rationale

- Styles centralized in `index.css` (not embedded in `App.tsx`) so theme refreshes don't touch logic.
- User explicitly moved from the earlier dark/glow theme to a light vibrant look — dark theme is deprecated; don't reintroduce it.
- Rest timer end alert: three-note chime via Web Audio API (generated in-app, no audio files) combined with existing vibration, so users hear it when the phone is down. Requires prior user interaction with the page to play (browser autoplay policy).
- iOS limitation: physical mute/silent switch silences web audio; vibration remains the fallback alert.
- Visual changes kept strictly presentational; app logic unchanged (build verified).

## Open questions & assumptions

- User may want to dial specific colors up/down after previewing the vibrant refresh.
- Chime sound/style (single beep vs. current three-note chime) may need tuning based on user feedback.