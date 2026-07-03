# Dental Chart · Psychosomatics of Teeth

<!-- badges:start -->
| [![CI](https://img.shields.io/github/actions/workflow/status/IvanBBaev/dental-psychosomatics/deploy.yml?branch=main&style=flat-square&logo=githubactions&logoColor=white&label=CI)](https://github.com/IvanBBaev/dental-psychosomatics/actions/workflows/deploy.yml) | [![last commit](https://img.shields.io/github/last-commit/IvanBBaev/dental-psychosomatics?style=flat-square&logo=git&logoColor=white&label=last%20commit)](https://github.com/IvanBBaev/dental-psychosomatics/commits/main) | [![built with TypeScript](https://img.shields.io/badge/built%20with-TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org) |
| :--: | :--: | :--: |
<!-- badges:end -->


An interactive visualization of both jaws as a realistic dental chart (occlusal
odontogram). Every tooth is clickable and reveals its **psychosomatic meaning** —
which aspect of life, thoughts and feelings it corresponds to — plus sections on
teeth/gum conditions and on jaw & bite symbolism.

**Live:** https://ivanbbaev.github.io/dental-psychosomatics/

## Stack
React 19 + TypeScript + Vite. No UI/runtime dependencies beyond React.

## Languages
Fully localized: **Bulgarian, English, German, French, Italian, Spanish.** The
language is switchable in the header and persisted in `localStorage`.

## Getting started
Requires Node 18+ (the pinned version lives in `.nvmrc`):

```bash
nvm use            # → 22.x
npm install
npm run dev        # http://localhost:5173
```

Other commands:

```bash
npm run build      # tsc --noEmit + production build into dist/
npm run preview    # serve dist/ on http://localhost:4173
```

## Deployment
Pushing to `main` triggers a GitHub Actions workflow
(`.github/workflows/deploy.yml`) that builds the app and publishes `dist/` to
GitHub Pages. The Vite `base` is set to `/dental-psychosomatics/` for production.

## Structure
- `src/data/types.ts` — language-independent structure (tooth types, the `Strings`
  shape).
- `src/i18n/` — one resource file per language (`bg`, `en`, `de`, `fr`, `it`, `es`)
  plus the `LanguageProvider` / `useI18n` context.
- `src/lib/geometry.ts` — occlusal layout: two horseshoe arches, anatomical chewing
  surfaces, the filled gum/palate, FDI numbering.
- `src/components/ToothChart.tsx` — the SVG chart (clickable teeth, gum, labels).
- `src/components/DetailPanel.tsx` — the meaning panel for the selected tooth.
- `src/components/InfoSections.tsx` — teeth/gum conditions and bite symbolism.

## Convention
Shown from the **patient's own perspective**: the left side of the chart is your
left side (Yin ☾ — feminine / past), the right is your right (Yang ☉ — masculine /
future). Upper jaw = spirit, lower jaw = body.

> The content is an esoteric/psychosomatic interpretation of a provided text —
> not a medical diagnosis or advice.

## Support

This app is built and maintained in my own time. If it's useful to you, please
consider supporting its continued development — every tip is genuinely appreciated.

- **[GitHub Sponsors](https://github.com/sponsors/IvanBBaev)** — one-off or
  recurring, with no platform fee taken out (the preferred option).
- **[Ko-fi](https://ko-fi.com/ivanbbaev)** — quick one-off support; it also
  accepts **PayPal**, so it's the fallback for anyone without a GitHub account.
- **[Donate (Donatree)](https://donatr.ee/ivanbbaev/)** — a no-account donation
  page (card, PayPal and more) for a one-off tip.

[![Sponsor on GitHub](https://img.shields.io/badge/Sponsor-GitHub-ea4aaa?style=flat-square&logo=githubsponsors&logoColor=white)](https://github.com/sponsors/IvanBBaev)
[![Support on Ko-fi](https://img.shields.io/badge/Ko--fi-Support-ff5e5b?style=flat-square&logo=kofi&logoColor=white)](https://ko-fi.com/ivanbbaev)
[![Donate via Donatree](https://img.shields.io/badge/Donate-Donatree-22c55e?style=flat-square&logo=liberapay&logoColor=white)](https://donatr.ee/ivanbbaev/)
