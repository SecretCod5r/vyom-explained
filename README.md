# Vyom, Explained. — The Anti-Portfolio

An interactive editorial website and marketing experiment built with React, TypeScript, and Vite.

## Quick Setup & Local Preview

```bash
npm install
npm run dev       # Development server on http://localhost:5173
npm run build     # Production type-check & bundle to dist/
npm run preview   # Preview production build on http://localhost:4173
```

## Architecture & Content Separation

- `src/styles/tokens.css` — Colour system (sampled notebook orange `#C25B21`, archival paper cream `#F3ECDC`, stamp blue `#22389C`, highlighter yellow `#F6D743`, and Chapter 5-quarantined correction red `#CE3B26`), typographic scale, and spacing tokens.
- `src/styles/global.css` — 12-column editorial grid, tactile paper grain, artefact framing, and responsive recomposition rules.
- `src/data/siteConfig.ts` — Site metadata, contact links, Spotify URL, and chapter index definitions.
- `src/data/resumeData.ts` — Verified CV data powering the Folded Corner recruiter express sheet.
- `src/data/bigFourData.ts` — Structured evidence tags (`[V]`, `[R1]`, `[R2]`, `[T]`, `[I]`, `[H]`), AI conflict log, and redaction disclosures for Chapter 7.
- `src/chapters/` — Bespoke chapter compositions (no shared chapter card template).
- `src/components/` — `FoldedCorner`, `QuestionsNavigator`, `ScepticMargin`, `HighlightableSentence`, `NotFoundPage`.
- `src/utils/analytics.ts` & `src/hooks/useLocalTelemetry.ts` — Local-only active reading timer (pauses when hidden), honest chapter reach observer, and consent-gated telemetry adapter.
- `FACTUAL_VERIFICATION_CHECKLIST.md` — Internal checklist tracking unconfirmed numbers, client permissions, and Big Four report verification tasks.

## Replacing Assets & Updating Copy

1. **Photographs (`public/assets/`):** Replace `desk-night.jpg`, `zensick-os-desk.jpg`, `zensick-cafe.jpg`, or `notebook-zensick-skit.jpg` with updated upright photographs of the same filenames, or update the `<img src>` paths inside `Chapter1Origin.tsx`, `Chapter2Zensick.tsx`, and `Chapter6Archive.tsx`.
2. **Downloadable Resume PDF (`public/assets/Vyom-Resume.pdf`):** Replace this file with any updated public resume PDF (keep personal phone numbers omitted unless intentionally made public).
3. **Copy & Figures:** Edit `src/data/resumeData.ts`, `src/data/bigFourData.ts`, or the relevant chapter file inside `src/chapters/`.

## Deployment Notes

- `index.html` currently includes `<meta name="robots" content="noindex, nofollow" />` so staging previews are not indexed before your final sign-off. Remove or switch to `index, follow` when ready for public launch, and add `<link rel="canonical" href="https://your-domain/" />`.
- Do not deploy publicly until items in `FACTUAL_VERIFICATION_CHECKLIST.md` are reviewed and cleared.
