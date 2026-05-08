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

  // Funnel (uses former workflow* keys for minimal diff)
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

  // Funnel steps — scattered (current state at the client)
  cur1: string;
  cur1Note: string;
  cur2: string;
  cur2Pain: string;
  cur3: string;
  cur3Pain: string;
  cur4: string;
  cur4Pain: string;
  cur5: string;
  cur5Pain: string;
  cur6: string;
  cur6Pain: string;
  cur7: string;
  cur7Pain: string;

  // Funnel steps — focused (my approach)
  rd1: string;
  rd1Note: string;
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
    navForBol: "bij Team Rockstars",

    heroBadge: "Sollicitatie · AI Consultant · Team Rockstars IT",
    heroTitleLine1: "Geen CV, maar een site op maat",
    heroTitleHighlight: "voor Team Rockstars.",
    heroTitleLine2: "",
    heroLead:
      "Hoi, Team Rockstars. Ik ben Melvin.\n\nIk werk al achttien jaar in de media en de laatste jaren steeds meer op het snijvlak van project management, AI en business. Bij Talpa leid ik een AI-project en ben ik AI Expert voor de hele organisatie. Het afgelopen jaar bouwde ik daarnaast drie eigen apps, waarvan er twee live staan.\n\nAan de hand van een speculatieve case voor een bank laat ik zien hoe ik als AI Consultant orde zou scheppen in een wirwar van losse AI-initiatieven.",
    heroCtaPrimary: "Bekijk de case",
    heroCtaSecondary: "Neem contact op",
    heroAvailable: "Beschikbaar voor gesprek",
    heroAvailableSubject: "Gesprek over de AI Consultant-rol",
    heroLocation: "Utrecht",

    workflowEyebrow: "Case (speculatief)",
    workflowTitle:
      "Van versnipperde AI-initiatieven naar één geprioriteerde roadmap.",
    workflowIntro:
      "Stel: een Nederlandse bank heeft tientallen AI-ideeën verspreid over teams. PowerPoints, pilots, Copilots, sandboxes — geen prioritering, geen governance, geen adoptie. Een verzonnen klant, want ik wil de aanpak laten zien, niet doen alsof ik jullie sector al ken.",
    workflowToggleCurrent: "Hoe het er nu uitziet",
    workflowToggleRedesigned: "Hoe ik het zou aanpakken",
    workflowLegendAuto: "Analyse",
    workflowLegendAutoAI: "Analyse / AI",
    workflowLegendHuman: "Workshop",
    workflowLegendDecision: "Beslismoment",
    workflowLegendExternal: "Stakeholder",
    workflowLegendPain: "Pijnpunt",
    workflowSelectedStep: "Geselecteerde stap",
    workflowOutcomesTitle: "Wanneer is dit echt beter?",
    workflowKeyShifts: "De belangrijkste verschuivingen",
    workflowStaysHuman: "Wat menselijk blijft",
    workflowStaysHumanBody:
      "Strategische keuzes, ethiek en de gesprekken waarin business, IT en risk elkaar moeten verstaan. AI versnelt analyse en bouw — niet de cultuur waarin het gebruikt wordt.",

    trackEyebrow: "Ervaring",
    trackTitle: "Wat ik nu doe — en wat me hier brengt.",
    trackIntro:
      "Achttien jaar media betekent: veel volume, veel belangen, veel beslissen. Ik ben gewend om te achterhalen wat écht belangrijk is, mensen mee te krijgen en dingen af te maken. Dat doe ik nu bij Talpa in een AI-context — en in mijn eigen apps na werktijd.",
    trackAppStore: "App Store",
    trackPlayStore: "Play Store",
    trackWebsite: "Website",
    trackComingSoon: "Binnenkort",
    trackOffline: "Niet meer online",
    trackLinkedinCta: "Volledige werkgeschiedenis op LinkedIn",

    trackNowEyebrow: "Nu",
    trackNowTitle: "Nu bij Talpa Network",
    trackNowSubtitle:
      "Product, AI en advies komen hier dagelijks samen.",
    trackNowRoles: [
      {
        title: "Product Manager — NICAM-classificatie",
        period: "2025 – lopend",
        body: "Ik ben verantwoordelijk voor een AI-tool die Kijkwijzer-classificaties voor het Talpa-aanbod automatiseert. Ik weeg af waar Copilot of Azure OpenAI volstaat en waar maatwerk + evals nodig zijn, hou legal en compliance vroeg aangehaakt, en stuur op adoptie bij de collega's die er straks dagelijks mee werken.",
      },
      {
        title: "AI Expert",
        period: "okt 2025 – nu",
        body: "Aanspreekpunt voor AI-vragen vanuit alle disciplines: van marketing tot legal. Ik help focus aanbrengen, ontmasker hypes en wijs op wat realistisch is in 6, 12 en 24 maanden. Geen powerpoint-AI.",
      },
      {
        title: "Senior Filmprogrammer / Buyer",
        period: "dec 2021 – nu (~4 jr)",
        body: "1.300 films per jaar programmeren en deals sluiten met distributeurs. Veel afwegingen, beslissingen met meetbaar resultaat — en stakeholders die je elke dag moet meekrijgen.",
      },
    ],

    trackBuiltEyebrow: "Zelf gebouwd",
    trackBuiltTitle: "Drie eigen apps en tools.",
    trackBuiltSubtitle:
      "Drie apps het afgelopen jaar — naast een fulltime baan. Bewijs dat ik ook zelf de mouwen opstroop als de PoC dat vraagt.",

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
      "Een persoonlijke trainingscoach voor Brazilian Jiu-Jitsu. RAG over je eigen sessies, een LLM aan de voorkant en geheugen dat rekening houdt met je trainingshistorie, weekfocus en wedstrijden.",

    slentrTagline: "Thematische stadswandelingen, voor jou samengesteld",
    slentrOneLine:
      "Wandelapp die persoonlijke routes genereert rond thema's als groen, eten of architectuur. Toont waar AI helpt (route-generatie) en waar het niet hoort (kaart-data en navigatie blijven deterministisch).",

    dealPingTagline: "Prijstracker voor webshops",
    dealPingOneLine:
      "Prijstracker voor producten bij bol.com, Coolblue, Amazon.nl en MediaMarkt, met een e-mail- of WhatsApp-bericht zodra de prijs daalt.",
    dealPingOfflineReason:
      "Stopgezet omdat scrapen op schaal juridisch en technisch te veel hobbels gaf — een nuttige les in 'kun je het wel verantwoord laten draaien'.",

    contactEyebrow: "Volgende stap",
    contactTitle:
      "Wil je weten of ik bij Team Rockstars pas? Dat ontdekken we het best in een gesprek van 30 minuten.",
    contactBody:
      "Deze site laat zien hoe ik denk. In gesprek merk je sneller hoe ik samenwerk.",
    contactCta: "Stuur me een e-mail",
    contactEmailSubject: "Sollicitatie AI Consultant — Team Rockstars IT",
    contactSecondary: "Of bel me op 06-48073048",

    // Scattered — current state at the client
    cur1: "Strategie op een dia",
    cur1Note: "Ambitie zit in de board-deck, richting voor de teams ontbreekt.",
    cur2: "Teams starten zelf",
    cur2Pain: "Iedereen begint iets, niemand stopt of stuurt.",
    cur3: "Tools en Copilots ad hoc",
    cur3Pain: "Versnipperde licenties, geen architectuur- of dataschap-keuze.",
    cur4: "Pilots blijven hangen",
    cur4Pain: "De demo werkt — maar niemand zet de stap naar productie.",
    cur5: "Geen prioritering",
    cur5Pain: "Wat eerst? Welke business case telt eigenlijk?",
    cur6: "Compliance achteraf",
    cur6Pain: "Pas bij go-live komen legal, security en risk in beeld.",
    cur7: "Adoptie onduidelijk",
    cur7Pain: "Niemand weet wie wat gebruikt — of waarom collega's afhaken.",

    // Focused — my approach
    rd1: "Luisteren bij de business",
    rd1Note:
      "Eerst meelopen bij data, IT en business owners. Pas opschrijven als ik snap waar de pijn écht zit.",
    rd2: "Use-case inventaris",
    rd2Note:
      "Alle losse ideeën in één formaat: probleem, eigenaar, waarde, data, risico. Onvergelijkbare initiatieven worden vergelijkbaar.",
    rd3: "Workshop met scoring",
    rd3Note:
      "Waarde × haalbaarheid × risico, samen met de mensen die er straks mee moeten leven. Geen AI-jury — wel een eerlijk gesprek.",
    rd4: "Shortlist 10–12",
    rd4Note:
      "Per case een expliciete business owner. Geen owner? Dan schrap ik 'm — ook als-ie technisch sexy is.",
    rd5: "Copilot / kopen / maatwerk",
    rd5Note:
      "Per use-case een bewuste keuze. Niet automatisch maatwerk, niet automatisch Copilot — maar een keuze die je kunt verdedigen bij CFO en compliance.",
    rd6: "PoC met guardrails",
    rd6Note:
      "Python + LangChain als het past. Evals, kosten en security staan op gelijke hoogte met functionaliteit; geen demo zonder nulmeting.",
    rd7: "Roadmap + governance",
    rd7Note:
      "Wat doen we wel, wat doen we niet, en wie zegt daar straks 'ja' tegen. Inclusief simpele review-cadans.",
    rd8: "Adoptie vanaf dag 1",
    rd8Note:
      "Eindgebruikers zitten al in de scoping en de PoC. Training en change zijn geen sausje achteraf.",

    shifts: [
      { from: "Versnipperde initiatieven", to: "Eén funnel" },
      { from: "Tools eerst", to: "Use-case eerst" },
      { from: "Demo's stapelen", to: "Copilot vs. maatwerk scherp" },
      { from: "Adoptie als sausje", to: "Adoptie ingebakken" },
    ],

    realMetrics: [
      {
        name: "Van pilots naar productie",
        target:
          "Een PoC die niemand opvolgt is verspilling. Eén doorlopende keten van use-case tot productie, met expliciete go/no-go's.",
      },
      {
        name: "Copilot vs. maatwerk verdedigbaar",
        target:
          "Per use-case wéten we waarom het Copilot, een SaaS-tool of maatwerk wordt — en kunnen we het uitleggen aan compliance, CFO en het bouwteam.",
      },
      {
        name: "Adoptie vanaf dag 1",
        target:
          "Geen training-na-launch. Eindgebruikers zitten al in scoping en PoC, anders gaat het niet live. Anders bouw je iets goeds dat niemand gebruikt.",
      },
    ],

    firstMonthEyebrow: "Eerste 30 dagen",
    firstMonthTitle: "Eerst luisteren. Dan pas adviseren.",
    firstMonthIntro:
      "Als consultant ben je ingehuurd, geen redder. Mijn eerste 30 dagen gaan over context oppikken, vertrouwen winnen en bewijzen dat ik snap waar de pijn écht zit — voordat ik iets adviseer.",
    firstMonthWeeks: [
      {
        label: "Week 1",
        title: "Inwerken bij Team Rockstars",
        body: "De Rockademy en het AI Innovation Lab in. Aanpak, tools en netwerk leren kennen. Sparren met andere consultants over wat wél en niet werkt bij klanten.",
      },
      {
        label: "Week 2",
        title: "Bij de klant meelopen",
        body: "Sessies met business owners, IT, data en compliance. Vooral luisteren: welke ideeën leven, waar zit weerstand, wat is in een eerdere poging stuk gelopen?",
      },
      {
        label: "Week 3",
        title: "Use-case discovery",
        body: "Bestaande pilots en wensen in één formaat. Eerste scoring met de business: wat is waardevol, wat is haalbaar, wat is verstandig om te willen.",
      },
      {
        label: "Week 4",
        title: "PoC + governance scoping",
        body: "Eén shortlist, één PoC-voorstel inclusief Copilot/kopen/maatwerk-keuze, en de eerste lijnen voor governance en adoptie. Aftekenen door business, IT én compliance.",
      },
    ],
  },

  en: {
    navCaseStudy: "Case study",
    navFirstMonth: "30 days",
    navTrack: "Track record",
    navContact: "Contact",
    navForBol: "at Team Rockstars",

    heroBadge: "Application · AI Consultant · Team Rockstars IT",
    heroTitleLine1: "Not a CV — a site made",
    heroTitleHighlight: "for Team Rockstars.",
    heroTitleLine2: "",
    heroLead:
      "Hi, Team Rockstars. I'm Melvin.\n\nOver the past eighteen years I've worked in media, with the focus shifting more and more towards project management, AI and business. At Talpa I lead an AI project and I'm AI Expert for the whole organisation. Over the past year I built three apps of my own; two are live today.\n\nUsing a speculative case for a bank, I want to show how I would, as an AI Consultant, bring order to a tangle of scattered AI initiatives.",
    heroCtaPrimary: "See the case",
    heroCtaSecondary: "Get in touch",
    heroAvailable: "Available for interview",
    heroAvailableSubject: "Chat about the AI Consultant role",
    heroLocation: "Utrecht",

    workflowEyebrow: "Case (speculative)",
    workflowTitle:
      "From scattered AI initiatives to one prioritised roadmap.",
    workflowIntro:
      "Imagine: a Dutch bank with dozens of AI ideas spread across teams. PowerPoints, pilots, Copilots, sandboxes — no prioritisation, no governance, no adoption. A made-up client; the point is to show the approach, not pretend I already know your sector.",
    workflowToggleCurrent: "How it looks today",
    workflowToggleRedesigned: "How I would approach it",
    workflowLegendAuto: "Analysis",
    workflowLegendAutoAI: "Analysis / AI",
    workflowLegendHuman: "Workshop",
    workflowLegendDecision: "Decision",
    workflowLegendExternal: "Stakeholder",
    workflowLegendPain: "Pain point",
    workflowSelectedStep: "Selected step",
    workflowOutcomesTitle: "When is this actually better?",
    workflowKeyShifts: "The key shifts",
    workflowStaysHuman: "What stays human",
    workflowStaysHumanBody:
      "Strategic choices, ethics, and the conversations where business, IT and risk need to understand each other. AI accelerates analysis and building — not the culture using it.",

    trackEyebrow: "Track record",
    trackTitle: "What I do today — and what got me here.",
    trackIntro:
      "Eighteen years in media means: lots of volume, lots of stakeholders, lots of decisions. I'm used to figuring out what really matters, getting people on board, and finishing things. That's what I do today at Talpa in an AI context — and in my own apps after hours.",
    trackAppStore: "App Store",
    trackPlayStore: "Play Store",
    trackWebsite: "Website",
    trackComingSoon: "Coming soon",
    trackOffline: "No longer online",
    trackLinkedinCta: "Full work history on LinkedIn",

    trackNowEyebrow: "Now",
    trackNowTitle: "Now at Talpa Network",
    trackNowSubtitle:
      "Where product, AI and advisory work meet daily.",
    trackNowRoles: [
      {
        title: "Product Manager — NICAM classification",
        period: "2025 – ongoing",
        body: "I'm responsible for an AI tool that automates Kijkwijzer classifications across the Talpa catalogue. I weigh where Copilot or Azure OpenAI is enough and where custom + evals are needed, keep legal and compliance close from the start, and steer adoption with the schedulers who'll use it daily.",
      },
      {
        title: "AI Expert",
        period: "Oct 2025 – present",
        body: "Go-to person for AI questions across all disciplines, from marketing to legal. I help bring focus, debunk hype, and point out what's realistic in 6, 12 and 24 months. No PowerPoint-AI.",
      },
      {
        title: "Senior Filmprogrammer / Buyer",
        period: "Dec 2021 – present (~4 yrs)",
        body: "I schedule around 1,300 films per year and close deals with distributors. Many trade-offs, decisions with measurable results — and stakeholders you have to bring along every day.",
      },
    ],

    trackBuiltEyebrow: "Built solo",
    trackBuiltTitle: "Three apps and tools of my own.",
    trackBuiltSubtitle:
      "Three apps over the past year — alongside a full-time job. Proof I roll up my sleeves myself when the PoC asks for it.",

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
      "A personal training coach for Brazilian Jiu-Jitsu. RAG over your own sessions, an LLM at the front and memory that takes training history, weekly focus and competitions into account.",

    slentrTagline: "Thematic city walks, made for you",
    slentrOneLine:
      "A walking app that generates personal city routes around themes like nature, food or architecture. Shows where AI helps (route generation) and where it doesn't belong (map data and navigation stay deterministic).",

    dealPingTagline: "Price tracker for webshops",
    dealPingOneLine:
      "A price tracker for products at shops like bol.com, Coolblue, Amazon.nl and MediaMarkt, with an email or WhatsApp alert when the price drops.",
    dealPingOfflineReason:
      "Shut down because scraping at scale ran into too many legal and technical hurdles — a useful lesson in 'can you actually run this responsibly?'.",

    contactEyebrow: "Next step",
    contactTitle:
      "Want to know if I'd fit at Team Rockstars? The best way to find out is a 30-minute conversation.",
    contactBody:
      "This site shows how I think. A conversation shows how I work with people.",
    contactCta: "Email me",
    contactEmailSubject: "Application AI Consultant — Team Rockstars IT",
    contactSecondary: "Or call me on +31 6 4807 3048",

    cur1: "Strategy on a slide",
    cur1Note: "Ambition lives in the board deck, but teams lack direction.",
    cur2: "Teams start their own",
    cur2Pain: "Everyone begins something, no one stops or steers.",
    cur3: "Tools and Copilots ad hoc",
    cur3Pain: "Scattered licences, no architecture or data-stewardship choice.",
    cur4: "Pilots get stuck",
    cur4Pain: "The demo works — but no one takes the step to production.",
    cur5: "No prioritisation",
    cur5Pain: "What goes first? Which business case actually counts?",
    cur6: "Compliance after the fact",
    cur6Pain: "Legal, security and risk only show up at go-live.",
    cur7: "Adoption unclear",
    cur7Pain: "No one knows who uses what — or why colleagues drop off.",

    rd1: "Listen to the business",
    rd1Note:
      "Shadow data, IT and business owners first. Only write things down once I understand where the pain really is.",
    rd2: "Use-case inventory",
    rd2Note:
      "All loose ideas in one format: problem, owner, value, data, risk. Incomparable initiatives become comparable.",
    rd3: "Workshop with scoring",
    rd3Note:
      "Value × feasibility × risk, with the people who'll have to live with the result. No AI jury — an honest conversation.",
    rd4: "Shortlist 10–12",
    rd4Note:
      "An explicit business owner per case. No owner? I drop it — even if it's technically sexy.",
    rd5: "Copilot / Buy / Custom",
    rd5Note:
      "A deliberate choice per use-case. Not automatically custom, not automatically Copilot — but a choice you can defend to the CFO and compliance.",
    rd6: "PoC with guardrails",
    rd6Note:
      "Python + LangChain when it fits. Evals, cost and security carry the same weight as features; no demo without a baseline.",
    rd7: "Roadmap + governance",
    rd7Note:
      "What we'll do, what we won't, and who'll say yes to it later. Including a simple review cadence.",
    rd8: "Adoption from day 1",
    rd8Note:
      "End-users sit in scoping and PoC already. Training and change are not an afterthought.",

    shifts: [
      { from: "Scattered initiatives", to: "One funnel" },
      { from: "Tools first", to: "Use-case first" },
      { from: "Stacking demos", to: "Copilot vs. custom with reasons" },
      { from: "Adoption as garnish", to: "Adoption baked in" },
    ],

    realMetrics: [
      {
        name: "Pilots to production",
        target:
          "A PoC nobody follows up on is waste. One continuous chain from use-case to production, with explicit go/no-go gates.",
      },
      {
        name: "Copilot vs. custom defensible",
        target:
          "Per use-case we know why it becomes Copilot, a SaaS tool or custom — and we can explain it to compliance, CFO and the build team.",
      },
      {
        name: "Adoption from day 1",
        target:
          "No training-after-launch. End-users are already in scoping and PoC. Otherwise you build something good that nobody uses.",
      },
    ],

    firstMonthEyebrow: "First 30 days",
    firstMonthTitle: "Listen first. Advise second.",
    firstMonthIntro:
      "As a consultant you're hired, not the rescuer. My first 30 days are about picking up context, earning trust, and proving I understand where the real pain sits — before I advise anything.",
    firstMonthWeeks: [
      {
        label: "Week 1",
        title: "Onboarding at Team Rockstars",
        body: "Into the Rockademy and the AI Innovation Lab. Learn the approach, tools and network. Spar with other consultants on what does and doesn't work at clients.",
      },
      {
        label: "Week 2",
        title: "Shadow the client",
        body: "Sessions with business owners, IT, data and compliance. Mostly listen: which ideas are alive, where's the resistance, what failed in an earlier attempt?",
      },
      {
        label: "Week 3",
        title: "Use-case discovery",
        body: "Existing pilots and wishes in one format. First scoring with the business: what's valuable, what's feasible, what's wise to even want?",
      },
      {
        label: "Week 4",
        title: "PoC + governance scoping",
        body: "One shortlist, one PoC proposal including the Copilot/buy/custom choice, and the first lines for governance and adoption. Signed off by business, IT and compliance.",
      },
    ],
  },
};
