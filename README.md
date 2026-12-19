# Behavioral Grid

Behavioral-interview prep workshop — sibling to DP Grid, Algo Grid, and Design Grid under 718labs.

**Live:** https://718labs.github.io/behavioral-grid/

## Four parts

1. **Story Inventory** — CRUD stories tagged by 12 interview themes, with a coverage matrix that highlights gaps (amber) and thin themes. Seeds with 3 clearly-labeled fictional example stories.
2. **STAR Builder** — Situation/Task/Action/Result with forcing prompts, live word counts, 300–450 word target band, shape flags (Action too thin, Result missing numbers, Situation too long), cheat-sheet export (.md download / clipboard).
3. **Practice** — ~40 questions mapped to themes, count-up timer with 2–3 minute sweet-spot zones, optional microphone recording with playback (local blob only, graceful fallback), interviewer follow-ups, 1–5 self-score rubric with session history.
4. **Company Lenses** — Amazon's 16 Leadership Principles, Google, and Meta signals mapped to your stories by theme, with manual assignment and uncovered-principle highlighting.

## Privacy

Everything is stored in the browser's localStorage. No account, no upload, no tracking, zero external requests. Recordings exist only as in-tab blob URLs. JSON import/export for backup and device moves.

## Deploy

Static site, relative paths, no build step. Push to `718labs/behavioral-grid`, GitHub Pages from `main` root. Note: favicon is SVG-only in source — add PNG data-URI treatment at deploy for Safari, as with the sibling sites.
