# Melvin Bruhn — sollicitatiesite voor AI Consultant @ Team Rockstars IT

Een interactieve case study, geen cv. Single-page Next.js app —
tweetalig NL/EN — die laat zien hoe ik de AI Consultant-rol bij
Team Rockstars IT zou aanvliegen via drie dingen:

1. **Een speculatieve case** — een Nederlandse bank met versnipperde
   AI-initiatieven. Toggle tussen "hoe het er nu uitziet" (chaos) en
   "hoe ik het zou aanpakken" (use-case funnel met Copilot/kopen/maatwerk en
   guardrails). Plus een "wanneer is dit echt beter"-strook met
   concrete uitkomstcriteria.
2. **Een eerste-30-dagen plan** — meelopen, luisteren en pas dan
   adviseren. Vier weken: Rockademy/AI Innovation Lab, klant in,
   use-case discovery, PoC + governance scoping.
3. **Een ervaringsectie** — huidige Talpa-rollen (NICAM-classificatie,
   AI Expert, Filmprogrammer), drie zelfgebouwde apps (Tap Early,
   Slentr, DealPing) en eerdere rollen, gekoppeld aan wat de vacature
   vraagt: AI-keuzes maken, verbinden, en zelf bouwen waar nodig.

## Tweetalig

Standaardtaal is Nederlands. De toggle (NL/EN) staat rechtsboven. De
voorkeur wordt opgeslagen in een cookie (`melvin-rockstars-locale`)
zodat de server bij elke pageload de juiste taal rendert (geen FOUC of
hydration mismatch). Alle zichtbare strings leven in één dictionary
in `src/lib/i18n.ts`.

## Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS v4 met Team Rockstars-stijl design tokens
  (`rs-yellow`, `rs-black`, `rs-yellow-tint`)
- Cookies voor language persistence
- Geen database, geen analytics, geen auth

## Lokaal draaien

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

Voor Vercel hoef je meestal geen lokale env vars te zetten. `SITE_URL`
is alleen nodig bij een custom domein buiten Vercel.

## Deploy

Vercel-ready. Push naar GitHub en importeer de repo in Vercel. Geen
build-configuratie nodig.

## Structuur

```
src/
  app/
    page.tsx              # composeert alle secties
    layout.tsx            # metadata + cookie-based locale read
    globals.css           # design tokens + Tailwind v4 inline theme
    icon.tsx              # favicon (gegenereerd)
    opengraph-image.tsx   # OG image (gegenereerd)
  components/
    Nav.tsx               # sticky nav + Melvin★-logo + NL/EN toggle
    Hero.tsx              # geel/zwart hero met ster-motief en yellow CTA
    UseCaseFunnel.tsx     # speculatieve case: scattered ↔ focused funnel
    FirstMonthPlan.tsx    # eerste 30 dagen — vier weken
    TrackRecord.tsx       # huidige rollen + apps + eerdere rollen
    Contact.tsx           # zwart/geel outro met yellow CTA
    LocaleProvider.tsx    # i18n context, cookie-backed
    Icons.tsx             # SVG icon set (geen externe library)
  lib/
    i18n.ts               # NL + EN dictionaries (single source of truth)
    funnel-visual.ts      # funnel steps met type + icon per node
    site.ts               # canonical site URL resolver
public/
  melvin.jpg
  slentr.png
  tap-early.png
  dealping.svg
  talpa.svg
```

## De UI vertalen of aanpassen

Alle zichtbare strings leven in `src/lib/i18n.ts` onder `DICT.nl` en
`DICT.en`. TypeScript dwingt af dat beide talen dezelfde keys hebben.
