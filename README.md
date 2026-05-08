# Melvin Bruhn — sollicitatiesite voor PM AI Efficiency @ bol

Een interactieve case study, geen cv. Single-page Next.js app — tweetalig
NL/EN — die laat zien hoe ik de rol zou aanvliegen via drie dingen:

1. **Een speculatief, end-to-end herontwerp** van bol's
   cataloguskwaliteit-proces: van huidige situatie naar agent-specificatie,
   veiligheid en meetbare uitkomsten.
2. **Een eerste-30-dagen plan** met aannames om te toetsen en een
   resultaatkaart per stakeholder (partner, beoordelaar, operations,
   klant, bol).
3. **Een ervaringsectie** die mijn huidige AI-werk bij Talpa, zelfgebouwde
   apps en eerdere operationele rollen koppelt aan wat bol zoekt:
   processen begrijpen, scherpe keuzes maken en AI pas inzetten waar het
   waarde toevoegt.

## Tweetalig

Standaardtaal is Nederlands. De toggle (NL/EN) staat rechtsboven. De
voorkeur wordt opgeslagen in een cookie zodat de server bij elke pageload
de juiste taal rendert (geen FOUC of hydration mismatch). Alle zichtbare
strings leven in één dictionary in `src/lib/i18n.ts`.

## Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS v4 met bol-stijl design tokens (`bol-blue`, `bol-yellow`,
  ronde radii)
- Cookies voor language persistence
- Geen database, geen analytics, geen auth

## Lokaal draaien

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

Voor Vercel hoef je meestal geen lokale env vars te zetten. `SITE_URL` is
alleen nodig bij een custom domein buiten Vercel.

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
    Nav.tsx               # sticky nav + NL/EN toggle
    Hero.tsx              # bol-style hero met cirkels en gele CTA
    WorkflowCaseStudy.tsx # 4-stage interactieve case study, visuele flow
    FirstMonthPlan.tsx    # eerste 30 dagen + aannames + resultaatkaart
    TrackRecord.tsx       # huidige rollen + apps + eerdere rollen
    Contact.tsx           # bol-blauw outro met yellow CTA
    LocaleProvider.tsx    # i18n context, cookie-backed
    Icons.tsx             # SVG icon set (geen externe library)
  lib/
    i18n.ts               # NL + EN dictionaries (single source of truth)
    workflow-visual.ts    # workflow steps met type + icon per node
public/
  melvin.jpg
  slentr.png
  tap-early.png
```

## De UI vertalen of aanpassen

Alle zichtbare strings leven in `src/lib/i18n.ts` onder `DICT.nl` en
`DICT.en`. TypeScript dwingt af dat beide talen dezelfde keys hebben.
