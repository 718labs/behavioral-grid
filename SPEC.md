# Behavioral Grid — SPEC

Live: https://718labs.github.io/behavioral-grid/

## Purpose / audience
Behavioral-interview prep workshop. Audience: candidates (incl. Formation fellows) preparing stories and answers. Everything private: nothing leaves the browser.

## Feature set (as built)
1. Story Inventory — CRUD stories tagged by 12 interview themes, coverage matrix highlighting gaps/thin themes, 3 clearly-labeled fictional seed stories.
2. STAR Builder — Situation/Task/Action/Result with forcing prompts, live word counts, 300–450 word target band, shape flags, cheat-sheet export (.md / clipboard).
3. Practice — ~40 questions mapped to themes, count-up timer with 2–3 minute sweet-spot zones, optional microphone recording with playback (local blob only, graceful fallback), interviewer follow-ups, 1–5 self-score rubric with session history.
4. Company Lenses — Amazon 16 Leadership Principles, Google and Meta signals mapped to stories by theme, manual assignment, uncovered-principle highlighting.
- JSON import/export for backup and device moves.

## Design / UX rules (718labs family)
- Responsive, modern, clean design; phone-first.
- Dark Grid family look where applicable; PNG favicon/apple-touch-icon (Safari ignores SVG-only favicons).
- No horizontal scrolling for code/content on a 360px phone; short code lines (<=41 chars) where code is shown.
- Content voice: plain, specific, no AI tells. Banned: "wearing a costume", "wearing [x]'s clothes", "in disguise" and that cute-metaphor family; verbal tics ("here's the thing", "the whole ___", "sit with that"); em-dash overuse; antithesis as a default move.

## Tech constraints
- Static site, vanilla JS, no build step, zero external requests.
- Deploy: GitHub Pages from `main` root under 718labs; relative paths only.
- Asset cache-busting: `index.html` loads `style.css` and `app.js` with a shared `?v=YYYYMMDD-<short-sha>` query (currently `?v=20261223-2f9e191`). **Bump that version in `index.html` whenever `style.css` or `app.js` changes**, so browsers never serve stale CSS/JS.

## Privacy / storage (hard rule)
localStorage only, key `behavioralgrid.v1`. No account, no upload, no tracking, zero external requests. Recordings exist only as in-tab blob URLs. Known persistence limits: clearing site data, per-device, private mode, Safari eviction — JSON export/import is the mitigation. Backend upgrade is Akito's call, pending.

## Monetization stance
Free. Possible paid layer: cohort licensing, synced accounts (requires backend decision above). Not built.

## Open / next
- Persistence/backend decision pending. PNG favicon treatment for Safari.
