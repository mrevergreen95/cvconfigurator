# CV Configurator — projectcontext

## Product intent & doel
- B2B-demo: interactieve **CV-ketel & hybride warmtepomp adviseur** voor Nederlandse installatiebedrijven, merkneutraal (Intergas, Remeha, Nefit Bosch, Vaillant, ATAG + advies).
- Eén interactieve homepage met 5-fasen configurator (Situatie → Woning → Warm water → Installatie → Voorstel), dynamische route op basis van antwoorden.
- Webdash v17-architectuur: LeadForm.astro-engine, floating labels, progressive disclosure contactblokken, Webdash Cloudflare webhook-leadrouter, WhatsApp-modal + handoff, foto-upload met canvas-compressie (max 1200px, JPEG 0.8), demoMode standaard aan.

## Technische basis
- Astro 5 static output, Tailwind CSS 4 via @tailwindcss/vite, `@`-alias naar `./src`.
- Vlaggen centraal in `src/lib/data.ts` → `company`: `showConfiguratorPrices: false`, `enableHybrid`, `enableUrgentCallback`, `enableMaintenance`, `enableSmartThermostat`, `enableBrandPreference`, `demoMode: true`, `brands`.
- `showConfiguratorPrices: false` → alleen adviesprofiel + offerte-CTA; `true` → bandbreedte incl. btw; complexe situaties (verplaatsing, VvE-afvoer, collectieve verwarming, onbekende plek) → "Prijs na technische beoordeling".
- Studio-achtergronden exclusief: `/hero-cv.webp`, `/configurator/cv-zolder.webp`, `/configurator/cv-berging.webp`, `/configurator/cv-buiten.webp`, `/configurator/cv-comfort.webp` (1280×720). Nog niet lokaal aanwezig; `scripts/compress-images.mjs` haalt ze bij predev/prebuild op via `RAW_BASE = 'https://raw.githubusercontent.com/mrevergreen95/cvconfigurator/main/public/'` met RIFF/WEBP-validatie en herstelprocedure.
- 2.5D-studio: `viewBox="0 0 800 450"`, ketel cx=400/cy=195 (148×225), buitenunit x=255–545, voeten y≈368, muur/bestrating-overgang y=335; unieke SVG-id-prefixes per instantie (`${uid}-...`); functies `buildBoilerSVG()`, `buildOutdoorUnitSVG()`, `buildThermostatSVG()`, `updateHeatingStudio()`, `renderHeatingSummary()`, `getActiveHeatingSteps()` in `src/components/LeadForm.astro`.

## Visuele identiteit
- Primary #F97316 (hover #EA580C), dark navy #0F2239, secundair navy #173653, achtergrond #F4F7FA, success/hybride accent #059669, tekst #152538.
- Beeldmerk: gestileerde oranje vlam + ketelsilhouet op navy badge; woordmerk "CV Configurator" (CV navy + Configurator oranje).
- Font: Inter (400/600/800).

## Payload-contract (Webdash)
- `vraag1_tekst: 'Gewenste oplossing'`, `vraag2_tekst: 'Woning'`, `vraag3_tekst: 'Warmwatercomfort'`; volledige configuratie in `omschrijving`; `foto_naam` default `ketel.jpg`; `foto_base64: null` bij tekst; `uitvoertermijn: 'Spoed'` bij spoedflow; één JSON POST via `company.webhook`; demoMode → lokale gemarkeerde voorbeeldaanvraag zonder POST; productiemodus: offline queue `lead_offline_queue`, successcherm met WhatsApp-bevestiging (`data-wa-direct`), Bel direct, Nieuwe aanvraag (volledige reset).

## Status
- Alle bestanden herschreven naar CV-context; build en typecheck draaien via npm scripts; kwaliteitstest: 15 routes doorlopen, 5 breakpoints.
