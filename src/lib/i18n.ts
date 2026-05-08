/**
 * i18n: NL (default) + EN.
 * Every visible string lives here. Components consume via the useT() hook.
 * Kept as a single typed dict so missing keys are caught at compile time.
 */

export const LOCALES = ["nl", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "nl";

type Dict = {
  // Nav
  navCaseStudy: string;
  navFirstMonth: string;
  navTrack: string;
  navContact: string;
  navForBol: string;

  // Hero
  heroBadge: string;
  heroTitleLine1: string;
  heroTitleHighlight: string;
  heroTitleLine2: string;
  heroLead: string;
  heroCtaPrimary: string;
  heroCtaSecondary: string;
  heroAvailable: string;
  heroAvailableSubject: string;
  heroLocation: string;

  // Workflow
  workflowEyebrow: string;
  workflowTitle: string;
  workflowIntro: string;
  workflowToggleCurrent: string;
  workflowToggleRedesigned: string;
  workflowLegendAuto: string;
  workflowLegendAutoAI: string;
  workflowLegendHuman: string;
  workflowLegendDecision: string;
  workflowLegendExternal: string;
  workflowLegendPain: string;
  workflowSelectedStep: string;
  workflowOutcomesTitle: string;
  workflowKeyShifts: string;
  workflowStaysHuman: string;
  workflowStaysHumanBody: string;

  // Track Record
  trackEyebrow: string;
  trackTitle: string;
  trackIntro: string;
  trackAppStore: string;
  trackPlayStore: string;
  trackWebsite: string;
  trackComingSoon: string;
  trackOffline: string;
  trackLinkedinCta: string;

  // Track: Now (current Talpa roles)
  trackNowEyebrow: string;
  trackNowTitle: string;
  trackNowSubtitle: string;
  trackNowRoles: {
    title: string;
    period: string;
    body: string;
  }[];

  // Track: Built (solo apps section header)
  trackBuiltEyebrow: string;
  trackBuiltTitle: string;
  trackBuiltSubtitle: string;

  // Track: Earlier (compact roles)
  trackEarlierEyebrow: string;
  trackEarlierTitle: string;
  trackEarlierSubtitle: string;
  trackEarlierRoles: {
    org: string;
    title: string;
    period: string;
    body: string;
  }[];

  // Project: Tap Early
  tapEarlyTagline: string;
  tapEarlyOneLine: string;

  // Project: Slentr
  slentrTagline: string;
  slentrOneLine: string;

  // Project: DealPing
  dealPingTagline: string;
  dealPingOneLine: string;
  dealPingOfflineReason: string;

  // Contact
  contactEyebrow: string;
  contactTitle: string;
  contactBody: string;
  contactCta: string;
  contactEmailSubject: string;
  contactSecondary: string;

  // Workflow steps — current
  cur1: string;
  cur1Note: string;
  cur2: string;
  cur2Note: string;
  cur3: string;
  cur3Pain: string;
  cur4: string;
  cur4Pain: string;
  cur5: string;
  cur5Pain: string;
  cur6: string;
  cur7: string;
  cur7Pain: string;
  cur8: string;
  cur8Pain: string;

  // Workflow steps — redesigned
  rd1: string;
  rd2: string;
  rd2Note: string;
  rd3: string;
  rd3Note: string;
  rd4: string;
  rd4Note: string;
  rd5: string;
  rd5Note: string;
  rd6: string;
  rd6Note: string;
  rd7: string;
  rd7Note: string;
  rd8: string;
  rd8Note: string;
  rd9: string;
  rd9Note: string;

  // Key shifts
  shifts: { from: string; to: string }[];

  // Outcome metrics
  realMetrics: { name: string; target: string }[];

  // First 30 days
  firstMonthEyebrow: string;
  firstMonthTitle: string;
  firstMonthIntro: string;
  firstMonthWeeks: { label: string; title: string; body: string }[];
};

export const DICT: Record<Locale, Dict> = {
  nl: {
    navCaseStudy: "Casus",
    navFirstMonth: "30 dagen",
    navTrack: "Ervaring",
    navContact: "Contact",
    navForBol: "bij bol",

    heroBadge: "Sollicitatie · Product Manager AI Efficiency · bol",
    heroTitleLine1: "Geen CV, maar een site op maat",
    heroTitleHighlight: "voor bol.",
    heroTitleLine2: "",
    heroLead:
      "Dag, bol. Ik ben Melvin.\n\nDe afgelopen achttien jaar heb ik in de media gewerkt, met de laatste jaren steeds meer de focus op project management en AI. Bij Talpa leid ik een AI-project en ben ik AI Expert voor de hele organisatie. Het afgelopen jaar bouwde ik drie eigen apps, waarvan er twee live staan.\n\nAan de hand van een zelfbedachte usecase wil ik jullie laten zien hoe ik te werk ga.",
    heroCtaPrimary: "Bekijk de case",
    heroCtaSecondary: "Neem contact op",
    heroAvailable: "Beschikbaar voor gesprek",
    heroAvailableSubject: "Gesprek over de PM AI Efficiency-rol",
    heroLocation: "Utrecht",

    workflowEyebrow: "Case (speculatief)",
    workflowTitle: "Een voorbeeldcase: betere productinformatie met AI",
    workflowIntro:
      "Ik ken het interne proces bij bol nog niet — dat is precies waarom ik begin met kijken en luisteren. Dit is hoe ik het onderstaande (fictieve) probleem zou aanvliegen.",
    workflowToggleCurrent: "Hoe het nu gaat",
    workflowToggleRedesigned: "Hoe ik het zou aanpakken",
    workflowLegendAuto: "Geautomatiseerd",
    workflowLegendAutoAI: "Geautomatiseerd / AI",
    workflowLegendHuman: "Mens",
    workflowLegendDecision: "Beslismoment",
    workflowLegendExternal: "Partner",
    workflowLegendPain: "Pijnpunt",
    workflowSelectedStep: "Geselecteerde stap",
    workflowOutcomesTitle: "Wanneer is dit echt beter?",
    workflowKeyShifts: "De belangrijkste verschuivingen",
    workflowStaysHuman: "Wat bij mensen blijft",
    workflowStaysHumanBody:
      "Twijfelgevallen, specifieke partners en producten met hoge impact. Daar wil je een specifiek oordeel, niet alleen snelheid.",

    trackEyebrow: "Ervaring",
    trackTitle: "Wat ik nu doe en wat me hier heeft gebracht.",
    trackIntro:
      "Achttien jaar media betekent: veel volume, veel belangen. Ik ben gewend om te achterhalen wat echt belangrijk is, mensen mee te krijgen en dingen af te maken. Dat doe ik nu bij Talpa in een AI-context — en in mijn eigen apps na werktijd.",
    trackAppStore: "App Store",
    trackPlayStore: "Play Store",
    trackWebsite: "Website",
    trackComingSoon: "Binnenkort",
    trackOffline: "Niet meer online",
    trackLinkedinCta: "Volledige werkgeschiedenis op LinkedIn",

    trackNowEyebrow: "Nu",
    trackNowTitle: "Nu bij Talpa Network",
    trackNowSubtitle:
      "Product, AI en operatie komen hier dagelijks samen.",
    trackNowRoles: [
      {
        title: "Product Manager — NICAM-classificatie",
        period: "2025 – lopend",
        body: "Ik overzie het proces rond een AI-tool die Kijkwijzer-classificaties voor het Talpa-aanbod automatiseert. Met externe partijen, data science, legal en programmacollega's werk ik aan iets dat daadwerkelijk in productie moet, niet alleen goed klinkt in een demo.",
      },
      {
        title: "AI Expert",
        period: "okt 2025 – nu",
        body: "Ik help collega's bepalen waar AI echt helpt, waar het tekortschiet en waar we naartoe gaan. AI is 'here to stay' en de uitdaging is niet alleen technisch maar vooral de bereidheid tot adoptie.",
      },
      {
        title: "Senior Filmprogrammer / Buyer",
        period: "dec 2021 – nu (~4 jaar)",
        body: "Ik programmeer ongeveer 1.300 films per jaar en sluit deals met distributeurs. Veel afwegingen, beslissingen met meetbaar resultaat.",
      },
    ],

    trackBuiltEyebrow: "Zelf gebouwd",
    trackBuiltTitle: "Drie eigen apps en tools.",
    trackBuiltSubtitle:
      "Drie apps het afgelopen jaar — naast een fulltime baan.",

    trackEarlierEyebrow: "Daarvoor",
    trackEarlierTitle: "De ervaring die ik meeneem.",
    trackEarlierSubtitle:
      "Achttien jaar in media en productachtig werk: plannen, kiezen, afstemmen en leveren.",
    trackEarlierRoles: [
      {
        org: "NPO",
        title: "Head of Film Acquisitions",
        period: "2012 – 2017 (5 jr)",
        body: "Verantwoordelijk voor inkoop en programmering van buitenlandse fictie op NPO 1, 2, 3 en NPO Plus.",
      },
      {
        org: "De Microclub",
        title: "Founder, programmer, marketeer",
        period: "2017 – nu (8+ jr)",
        body: "Eigen dance-eventserie voor 23+ in de vroege avond. Van idee tot programmering, marketing en uitvoering.",
      },
      {
        org: "TipDo",
        title: "Co-founder",
        period: "2021 – 2023 (2 jr)",
        body: "Aanbevelingsapp voor films, series, boeken en podcasts. Mijn eerste echte productrol als oprichter.",
      },
    ],

    tapEarlyTagline: "AI-coach voor BJJ-beoefenaars",
    tapEarlyOneLine:
      "Een persoonlijke trainingscoach voor Brazilian Jiu-Jitsu, met advies dat rekening houdt met je trainingshistorie, weekfocus en wedstrijden.",

    slentrTagline: "Thematische stadswandelingen, voor jou samengesteld",
    slentrOneLine:
      "Een wandelapp die persoonlijke routes maakt rond thema's zoals groen, eten, architectuur of kindvriendelijke plekken.",

    dealPingTagline: "Prijstracker voor webshops",
    dealPingOneLine:
      "Een prijstracker voor producten bij webshops zoals bol.com, Coolblue, Amazon.nl en MediaMarkt, met een e-mail of WhatsApp-bericht zodra de prijs daalt.",
    dealPingOfflineReason:
      "Stopgezet omdat scrapen op schaal juridisch en technisch te veel hobbels gaf — maar het werkte.",

    contactEyebrow: "Volgende stap",
    contactTitle: "Wil je weten of ik bij bol pas? Dat ontdekken we het best in een gesprek van 30 minuten.",
    contactBody:
      "Deze site laat zien hoe ik denk. In gesprek merk je sneller hoe ik samenwerk.",
    contactCta: "Stuur me een e-mail",
    contactEmailSubject: "Sollicitatie PM AI Efficiency",
    contactSecondary: "Of bel me op 06-48073048",

    cur1: "Partner dient product in",
    cur1Note: "Vrije tekst, wisselende beelden en veel categorie-regels.",
    cur2: "Eerste automatische check",
    cur2Note: "Een deel valt af. De rest gaat door.",
    cur3: "Productvermelding gaat de wachtrij in",
    cur3Pain: "Makkelijke en moeilijke gevallen lopen door elkaar.",
    cur4: "Beoordelaar bekijkt het product",
    cur4Pain: "Een deel van de regels zit alleen in hoofden, dus beoordelingen verschillen soms.",
    cur5: "Goedkeuren, afkeuren of wijzigen",
    cur5Pain: "Afwijzingen helpen partners niet altijd verder.",
    cur6: "Partner krijgt bericht",
    cur7: "Partner past aan",
    cur7Pain: "Veel heen en weer.",
    cur8: "Handmatige steekproef later",
    cur8Pain: "Problemen na livegang komen laat boven water.",

    rd1: "Partner dient product in",
    rd2: "Vast formulier per categorie",
    rd2Note: "Maak input eenduidig voordat je automatiseert.",
    rd3: "Triage: goed, fout of mens nodig",
    rd3Note: "Bij lage zekerheid kijkt altijd een mens mee.",
    rd4: "Controle met onderbouwing",
    rd4Note: "Bij elke beslissing zie je waarom — ook achteraf.",
    rd5: "Optionele tekstsuggesties",
    rd5Note: "Alleen suggesties — de partner houdt de regie.",
    rd6: "Mens kijkt naar twijfelgevallen",
    rd6Note: "Met context van AI, niet vanaf nul.",
    rd7: "Concrete afwijzing + één klik opnieuw",
    rd7Note: "Minder heen en weer.",
    rd8: "Live catalogus wordt actief gemonitord",
    rd8Note: "Problemen eerder zien.",
    rd9: "Correcties verbeteren de volgende versie",
    rd9Note: "Leren van menselijk oordeel.",

    shifts: [
      { from: "Vrije invoer", to: "Vaste velden" },
      { from: "Eén wachtrij", to: "Slimme triage" },
      { from: "Alles handmatig lezen", to: "Alleen twijfelgevallen" },
      { from: "Standaard afwijzing", to: "Uitlegbare beslissing" },
    ],

    realMetrics: [
      {
        name: "Sneller live",
        target:
          "Partners wachten nu soms dagen op een beslissing. Minder wachttijd betekent meer vertrouwen.",
      },
      {
        name: "Minder rondes",
        target:
          "Een afwijzing zonder uitleg leidt tot gokken. Gerichte feedback maakt de tweede inzending direct bruikbaar.",
      },
      {
        name: "Mensen houden grip",
        target:
          "AI maakt de makkelijke beslissingen. De lastige blijven bij mensen die de context kennen.",
      },
    ],

    firstMonthEyebrow: "Eerste 30 dagen",
    firstMonthTitle: "Eerst begrijpen. Dan pas bouwen.",
    firstMonthIntro:
      "Ik zou niet beginnen met bouwen. Ik zou beginnen met begrijpen — waar verlies je tijd, kwaliteit en vertrouwen?",
    firstMonthWeeks: [
      {
        label: "Week 1",
        title: "Meelopen",
        body: "Zien hoe het werk echt verloopt — inclusief de uitzonderingen, wachtmomenten en kleine omwegen die nergens staan.",
      },
      {
        label: "Week 2",
        title: "Patronen vinden",
        body: "Afwijzingen, bezwaren en extra rondes per categorie ordenen. Waar zit de meeste tijd in?",
      },
      {
        label: "Week 3",
        title: "Voorbeelden vastleggen",
        body: "Met de mensen die het werk doen bepalen wat goed, fout en twijfel is.",
      },
      {
        label: "Week 4",
        title: "Kleine pilot kiezen",
        body: "Een afgebakende flow met duidelijke grenzen, menselijke controle en een nulmeting.",
      },
    ],
  },

  en: {
    navCaseStudy: "Case study",
    navFirstMonth: "30 days",
    navTrack: "Track record",
    navContact: "Contact",
    navForBol: "at bol",

    heroBadge: "Application · Product Manager AI Efficiency · bol",
    heroTitleLine1: "Not a CV — a site made",
    heroTitleHighlight: "for bol.",
    heroTitleLine2: "",
    heroLead:
      "Hi, bol. I'm Melvin.\n\nOver the past eighteen years I've worked in media, with the focus shifting more and more towards project management and AI in recent years. At Talpa I lead an AI project and I'm AI Expert for the whole organisation. Over the past year I built three apps of my own; two are live today.\n\nUsing an example case I came up with myself, I want to show you how I work.",
    heroCtaPrimary: "See the case",
    heroCtaSecondary: "Get in touch",
    heroAvailable: "Available for interview",
    heroAvailableSubject: "Chat about the PM AI Efficiency role",
    heroLocation: "Utrecht",

    workflowEyebrow: "Case (speculative)",
    workflowTitle: "A sample case: better product information with AI",
    workflowIntro:
      "I don't know bol's internal process yet — which is exactly why I'd start by watching and listening. Here's how I'd approach the (fictional) problem below.",
    workflowToggleCurrent: "How it works today",
    workflowToggleRedesigned: "How I would approach it",
    workflowLegendAuto: "Automated",
    workflowLegendAutoAI: "Automated / AI",
    workflowLegendHuman: "Human",
    workflowLegendDecision: "Decision",
    workflowLegendExternal: "Partner",
    workflowLegendPain: "Pain point",
    workflowSelectedStep: "Selected step",
    workflowOutcomesTitle: "When is this actually better?",
    workflowKeyShifts: "The key shifts",
    workflowStaysHuman: "What stays human",
    workflowStaysHumanBody:
      "Ambiguous cases, specific partners and high-impact products. That's where you want a specific judgement, not just speed.",

    trackEyebrow: "Track record",
    trackTitle: "What I do today — and what got me here.",
    trackIntro:
      "Eighteen years in media means: lots of volume, lots of stakeholders. I'm used to figuring out what really matters, getting people on board, and finishing things. That's what I do today at Talpa in an AI context — and in my own apps after hours.",
    trackAppStore: "App Store",
    trackPlayStore: "Play Store",
    trackWebsite: "Website",
    trackComingSoon: "Coming soon",
    trackOffline: "No longer online",
    trackLinkedinCta: "Full work history on LinkedIn",

    trackNowEyebrow: "Now",
    trackNowTitle: "Now at Talpa Network",
    trackNowSubtitle:
      "Where product, AI and operations come together daily.",
    trackNowRoles: [
      {
        title: "Product Manager — NICAM classification",
        period: "2025 – ongoing",
        body: "I oversee the process around an AI tool that automates Kijkwijzer classifications across the Talpa catalogue. Working with external partners, data science, legal and programming colleagues, the goal is something that actually has to run in production — not just sound good in a demo.",
      },
      {
        title: "AI Expert",
        period: "Oct 2025 – present",
        body: "I help colleagues figure out where AI really helps, where it falls short, and where we're heading. AI is here to stay — the challenge isn't just technical, it's mostly people's willingness to adopt it.",
      },
      {
        title: "Senior Filmprogrammer / Buyer",
        period: "Dec 2021 – present (~4 yrs)",
        body: "I schedule around 1,300 films per year and close deals with distributors. Many trade-offs, decisions with measurable results.",
      },
    ],

    trackBuiltEyebrow: "Built solo",
    trackBuiltTitle: "Three apps and tools of my own.",
    trackBuiltSubtitle:
      "Three apps over the past year — alongside a full-time job.",

    trackEarlierEyebrow: "Before that",
    trackEarlierTitle: "The experience I bring.",
    trackEarlierSubtitle:
      "Eighteen years in media and product-like work: planning, deciding, aligning and shipping.",
    trackEarlierRoles: [
      {
        org: "NPO",
        title: "Head of Film Acquisitions",
        period: "2012 – 2017 (5 yrs)",
        body: "Responsible for acquisition and scheduling of foreign fiction across NPO 1, 2, 3 and NPO Plus.",
      },
      {
        org: "De Microclub",
        title: "Founder, programmer, marketer",
        period: "2017 – present (8+ yrs)",
        body: "My own early-evening dance event series for 23+. From idea to programming, marketing and execution.",
      },
      {
        org: "TipDo",
        title: "Co-founder",
        period: "2021 – 2023 (2 yrs)",
        body: "Recommendation app for movies, series, books and podcasts. My first proper product role as a founder.",
      },
    ],

    tapEarlyTagline: "AI coaching app for BJJ athletes",
    tapEarlyOneLine:
      "A personal training coach for Brazilian Jiu-Jitsu, with advice that takes training history, weekly focus and competitions into account.",

    slentrTagline: "Thematic city walks, made for you",
    slentrOneLine:
      "A walking app that creates personal city routes around themes like nature, food, architecture or child-friendly places.",

    dealPingTagline: "Price tracker for webshops",
    dealPingOneLine:
      "A price tracker for products at shops like bol.com, Coolblue, Amazon.nl and MediaMarkt, with an email or WhatsApp alert when the price drops.",
    dealPingOfflineReason:
      "Shut down because scraping at scale ran into too many legal and technical hurdles — but it worked.",

    contactEyebrow: "Next step",
    contactTitle: "Want to know if I'd fit at bol? The best way to find out is a 30-minute conversation.",
    contactBody:
      "This site shows how I think. A conversation shows how I work with people.",
    contactCta: "Email me",
    contactEmailSubject: "Application PM AI Efficiency",
    contactSecondary: "Or call me on +31 6 4807 3048",

    cur1: "Partner submits product",
    cur1Note: "Free text, mixed images and many category rules.",
    cur2: "Basic automatic checks",
    cur2Note: "Some bad submissions are caught. The rest moves on.",
    cur3: "Listing enters the queue",
    cur3Pain: "Easy and hard cases are mixed together.",
    cur4: "Reviewer assesses the listing",
    cur4Pain: "Some rules live in people's heads; judgement can vary.",
    cur5: "Approve, reject or change",
    cur5Pain: "Rejections do not always help partners move forward.",
    cur6: "Partner is notified",
    cur7: "Partner edits",
    cur7Pain: "Lots of back and forth.",
    cur8: "Manual sample later",
    cur8Pain: "Post-launch issues surface late.",

    rd1: "Partner submits product",
    rd2: "Fixed form per category",
    rd2Note: "Make input consistent before automating.",
    rd3: "Triage: good, bad or human needed",
    rd3Note: "Low confidence always goes to a human.",
    rd4: "Reasoned check",
    rd4Note: "Every decision shows why — even after the fact.",
    rd5: "Optional text suggestions",
    rd5Note: "Suggestions only — the partner stays in control.",
    rd6: "Human reviews ambiguous cases",
    rd6Note: "With context from AI, not from scratch.",
    rd7: "Concrete rejection + one-click resubmit",
    rd7Note: "Less back and forth.",
    rd8: "Live catalog stays monitored",
    rd8Note: "Issues are spotted earlier.",
    rd9: "Corrections improve the next version",
    rd9Note: "Learn from human judgement.",

    shifts: [
      { from: "Free-form input", to: "Fixed fields" },
      { from: "One queue", to: "Smart triage" },
      { from: "Read everything manually", to: "Only ambiguous cases" },
      { from: "Template rejection", to: "Actionable feedback" },
    ],

    realMetrics: [
      {
        name: "Faster to live",
        target:
          "Partners sometimes wait days for a decision. Less waiting means more trust.",
      },
      {
        name: "Fewer rounds",
        target:
          "A rejection without explanation forces guessing. Targeted feedback makes the second submission usable straight away.",
      },
      {
        name: "People stay in control",
        target:
          "AI handles the easy calls. The hard ones stay with people who know the context.",
      },
    ],

    firstMonthEyebrow: "First 30 days",
    firstMonthTitle: "Understand first. Build second.",
    firstMonthIntro:
      "I wouldn't start by building. I'd start by understanding — where are you losing time, quality and trust?",
    firstMonthWeeks: [
      {
        label: "Week 1",
        title: "Shadow the work",
        body: "See how the process really runs: queues, exceptions and workarounds.",
      },
      {
        label: "Week 2",
        title: "Find patterns",
        body: "Cluster rejections, appeals and rework. Where is the real pain?",
      },
      {
        label: "Week 3",
        title: "Collect examples",
        body: "With the people doing the work, define good, bad and ambiguous cases.",
      },
      {
        label: "Week 4",
        title: "Pick a small pilot",
        body: "Choose one bounded flow with clear limits, human checks and a baseline.",
      },
    ],
  },
};
