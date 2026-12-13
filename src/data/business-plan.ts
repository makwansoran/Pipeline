import { companies, type CompanyRecord } from "./plant-managers";

export type UseCase = "jam" | "overspill" | "fire_smoke";

export type Priority = "A" | "B" | "C";

export type MultisitePlan = {
  hubSite: string;
  expansionSites: string[];
  playbook: string;
  year2Sites: string;
};

export type AccountPlan = {
  companyId: string;
  priority: Priority;
  /** One short paragraph: what we do here. */
  thesis: string;
  plantReality: string;
  useCases: {
    id: UseCase;
    fit: "primary" | "secondary" | "low";
    angle: string;
  }[];
  entryContact: string;
  buyingCommittee: string[];
  offer: string;
  pilotScope: string;
  successMetric: string;
  objections: string[];
  nextStep: string;
  estimatedCameras: string;
  multisite: MultisitePlan;
};

export type GtmPlan = {
  product: string;
  offerSummary: string;
  icp: string[];
  valueProps: { title: string; body: string }[];
  packaging: { name: string; includes: string; when: string }[];
  salesMotion: string[];
  pipelineOrder: string[];
  assumptions: string[];
};

export const useCaseLabel: Record<UseCase, string> = {
  jam: "Jam / stopp",
  overspill: "Overspill",
  fire_smoke: "Brann / røyk",
};

export const priorityLabel: Record<Priority, string> = {
  A: "Prioritet A",
  B: "Prioritet B",
  C: "Prioritet C",
};

export const gtm: GtmPlan = {
  product: "Spectr IRIS",
  offerSummary:
    "Samme pris på alle sites: oppstart 120k (inkl. Echo 55k) + 3 700 kr/mnd (faktureres årlig). Jetson 40–75k kjøpes av Spectr. Kundens kameraer. Gratis 14-dagers pilot.",
  icp: [
    "Prosess-/gjenvinningsanlegg med kameraer",
    "Jam, søl eller brann/røyk som faktisk smerte",
    "Fabrikksjef / driftssjef som kan si ja til pilot",
  ],
  valueProps: [
    {
      title: "Brann / røyk",
      body: "Lokal deteksjon på eksisterende kameraer → varsel til crew. Second line of defense — ikke erstatning for FG-anlegg.",
    },
    {
      title: "Jam / stopp",
      body: "Ser stille stopp på linje før noen ringer.",
    },
    {
      title: "Overspill",
      body: "Søl/overløp i mottak og overføringer.",
    },
  ],
  packaging: [
    {
      name: "Gratis pilot — 14 dager",
      includes: "Test på kundens kameraer",
      when: "Før betalt avtale",
    },
    {
      name: "Site-pris",
      includes: "Oppstart 120k (Echo 55k) + 3 700/mnd årlig · Jetson COGS 40–75k",
      when: "Etter pilot / direkte på kunde",
    },
    {
      name: "Multisite",
      includes: "Samme pakke × neste anlegg i konsernet",
      when: "Etter hub fungerer",
    },
  ],
  salesMotion: [
    "1. Kort mail til fabrikksjef — 1 spørsmål om kamera + smerte.",
    "2. 14 dagers gratis pilot.",
    "3. Site-pris: 120k oppstart + 3 700/mnd (årlig faktura).",
    "4. Speil til søsteranlegg.",
  ],
  pipelineOrder: [
    "veolia-pet-norge",
    "veolia-pet-sverige",
    "recypet",
    "interzero",
    "rdbplastic",
    "novelis",
    "reconomy",
    "cyclife",
    "heidelberg",
    "prezero",
    "prezero-deutschland",
    "currenta",
    "kloeckner",
    "sk-tes",
    "stena",
    "sirkula",
    "maarud",
    "sorlandschips",
    "plasto",
    "fibo",
    "glamox",
    "returkraft",
    "isola",
    "hoff",
    "verdalskalk",
    "franzefoss",
    "leroy",
    "oslo-reg",
    "finnfjord",
  ],
  assumptions: [
    "Oppstart 120 000 / site inkl. Echo 55 000 (ex MVA).",
    "Lisens 3 700 / mnd, faktureres årlig (44 400 / år).",
    "Jetson 40–75k kjøpes av Spectr (COGS).",
    "Kameraer eies av kunde — Spectr selger ikke kamera.",
    "Pilot gratis 14 dager.",
    "Veolia PET Norge, Veolia PET Sverige og RecyPET er tre egne kontoer.",
  ],
};

function uc(
  primary: UseCase,
  secondary?: UseCase
): AccountPlan["useCases"] {
  const all: UseCase[] = ["jam", "overspill", "fire_smoke"];
  return all.map((id) => ({
    id,
    fit:
      id === primary ? "primary" : id === secondary ? "secondary" : "low",
    angle:
      id === primary
        ? "Hovedcase"
        : id === secondary
          ? "Sekundært"
          : "Lav prioritet her",
  }));
}

export const accountPlans: AccountPlan[] = [
  {
    companyId: "veolia-pet-norge",
    priority: "A",
    thesis:
      "Kunde Fetsund. Fakturert i år: 59k + 60k + 44,4k lisens (163,4k). Neste år: 44,4k lisens.",
    plantReality: "Fetsund. Torben Beck PM/DL.",
    useCases: uc("fire_smoke", "jam"),
    entryContact: "Torben Beck",
    buyingCommittee: ["Beck", "Veolia PET Germany"],
    offer: "Live — 59k + 60k + 44,4k i år; 44,4k/år deretter",
    pilotScope: "Allerede kunde — ingen ny gratis-pilot",
    successMetric: "Leveranse + SLA live",
    objections: ["Scope/inntekter å oppdatere fortløpende"],
    nextStep: "Kjør Fetsund-leveranse",
    estimatedCameras: "Inntil 6",
    multisite: {
      hubSite: "Fetsund — LIVE",
      expansionSites: [
        "Veolia PET Sverige (eget prospekt)",
        "RecyPET Frauenfeld (eget prospekt)",
      ],
      playbook: "Fetsund referanse → Sverige → RecyPET",
      year2Sites: "Denne site + 2 søstre",
    },
  },
  {
    companyId: "veolia-pet-sverige",
    priority: "A",
    thesis:
      "Neste etter Fetsund. Samme brann/røyk-case. Site-pris + gratis 14-dagers pilot.",
    plantReality: "Norrköping. Plant lead å bekrefte. Intro via Beck.",
    useCases: uc("fire_smoke", "jam"),
    entryContact: "Via Beck / Bockmühl → site lead Norrköping",
    buyingCommittee: ["Plant manager", "Veolia PET Germany"],
    offer: "14 dagers pilot → site-pris",
    pilotScope: "14 dager gratis",
    successMetric: "Speil Fetsund-KPI → betalt avtale",
    objections: ["Plant lead ikke bekreftet", "Svensk innkjøp"],
    nextStep: "Book Norrköping via Beck",
    estimatedCameras: "Inntil 6",
    multisite: {
      hubSite: "Norrköping",
      expansionSites: ["RecyPET Frauenfeld", "Andre Veolia PET Europe"],
      playbook: "Etter Fetsund-referanse → Norrköping → CH",
      year2Sites: "1 (+ RecyPET)",
    },
  },
  {
    companyId: "recypet",
    priority: "B",
    thesis:
      "Frauenfeld — site #3 i Veolia PET-kjeden etter Norge og Sverige.",
    plantReality: "RecyPET AG, Sveits. Ostendarp ledet modernisering.",
    useCases: uc("fire_smoke", "jam"),
    entryContact: "Via Bockmühl / Ostendarp",
    buyingCommittee: ["Plant manager", "Veolia PET Germany"],
    offer: "14 dagers pilot → site-pris (etter NO/SE)",
    pilotScope: "14 dager gratis",
    successMetric: "Signert etter Sverige",
    objections: ["Senere i køen", "CH innkjøp"],
    nextStep: "Vent på Fetsund + Norrköping — hold Ostendarp varm",
    estimatedCameras: "Inntil 6",
    multisite: {
      hubSite: "Frauenfeld",
      expansionSites: ["Andre Veolia PET Europe"],
      playbook: "NO + SE referanse → RecyPET",
      year2Sites: "1",
    },
  },
  {
    companyId: "stena",
    priority: "A",
    thesis:
      "Aktiv dialog. Holtskogen først (jam + brann), deretter Skien/batteri med samme site-pakke.",
    plantReality: "Fossum på Holtskogen. Flere filialer i Norge.",
    useCases: uc("jam", "fire_smoke"),
    entryContact: "Tom Roger Fossum",
    buyingCommittee: ["Fabrikksjef", "HMS", "Norsk driftsledelse"],
    offer: "14 dagers pilot Holtskogen → site-pris",
    pilotScope: "14 dager gratis på kundens kameraer",
    successMetric: "Pilot OK → betalt Holtskogen → site 2",
    objections: ["Konserninnkjøp", "Eksisterende kamera-leverandør"],
    nextStep: "Kort mail til Fossum",
    estimatedCameras: "Inntil 6 per site",
    multisite: {
      hubSite: "Holtskogen",
      expansionSites: ["Skien", "Battery Center", "Hommelvik"],
      playbook: "Holtskogen → norsk drift → neste filial",
      year2Sites: "3–5",
    },
  },
  {
    companyId: "sirkula",
    priority: "A",
    thesis: "Aktiv dialog. Heggvin brann/jam — samme pakke, deretter stasjoner.",
    plantReality: "Fjerdingen driftssjef. IKS / anskaffelse.",
    useCases: uc("fire_smoke", "jam"),
    entryContact: "Stig Fjerdingen",
    buyingCommittee: ["Driftssjef", "AD", "Anskaffelse"],
    offer: "14 dagers Heggvin-pilot → site-pakke",
    pilotScope: "14 dager gratis",
    successMetric: "Proof + champion før anbud",
    objections: ["Offentlig anskaffelse"],
    nextStep: "Ring/epost Fjerdingen",
    estimatedCameras: "Inntil 6",
    multisite: {
      hubSite: "Heggvin",
      expansionSites: ["Gjenvinningsstasjoner"],
      playbook: "Heggvin → stasjoner",
      year2Sites: "1–3",
    },
  },
  {
    companyId: "maarud",
    priority: "A",
    thesis: "Disenå — jam/overspill på chips-linje. Samme site-pakke.",
    plantReality: "My Moen fabrikksjef. Intersnack.",
    useCases: uc("jam", "overspill"),
    entryContact: "My Moen",
    buyingCommittee: ["Fabrikksjef", "Teknisk", "HMS"],
    offer: "14 dagers pilot → site-pris",
    pilotScope: "14 dager gratis",
    successMetric: "Raskere stopp-deteksjon",
    objections: ["Hygiene / sone"],
    nextStep: "Kort mail til My Moen",
    estimatedCameras: "Inntil 6",
    multisite: {
      hubSite: "Disenå",
      expansionSites: ["Intersnack-søstre"],
      playbook: "Disenå → nordisk ops",
      year2Sites: "1–2",
    },
  },
  {
    companyId: "sorlandschips",
    priority: "A",
    thesis: "Mjåvann — kompakt jam/overspill. Samme pakke.",
    plantReality: "Jokumsen fabrikksjef. Scandza.",
    useCases: uc("jam", "overspill"),
    entryContact: "Eivind Jokumsen",
    buyingCommittee: ["Fabrikksjef", "Produksjon"],
    offer: "14 dagers pilot → site-pakke",
    pilotScope: "14 dager gratis",
    successMetric: "Færre stoppminutter",
    objections: ["Kapasitet til å følge opp"],
    nextStep: "Kort mail til Jokumsen",
    estimatedCameras: "Inntil 6",
    multisite: {
      hubSite: "Mjåvann",
      expansionSites: ["Scandza-søstre"],
      playbook: "Mjåvann → gruppe",
      year2Sites: "1–2",
    },
  },
  {
    companyId: "plasto",
    priority: "A",
    thesis: "Ubemannet natt — jam + brann. Samme pakke.",
    plantReality: "Åndalsnes. Døving produksjonsleder.",
    useCases: uc("jam", "fire_smoke"),
    entryContact: "Per Johnny Døving",
    buyingCommittee: ["Produksjon", "Teknologi", "AD"],
    offer: "14 dagers pilot → site-pakke",
    pilotScope: "14 dager gratis",
    successMetric: "Alarm ved stopp uten folk på huset",
    objections: ["Allerede mye automasjon"],
    nextStep: "Mail til Døving",
    estimatedCameras: "Inntil 6",
    multisite: {
      hubSite: "Åndalsnes",
      expansionSites: ["Flere celler samme campus"],
      playbook: "1–2 celler → hele hallen",
      year2Sites: "1",
    },
  },
  {
    companyId: "fibo",
    priority: "A",
    thesis: "Lyngdal — jam mot MES/OEE. Samme pakke.",
    plantReality: "Gabrielsen fabrikksjef.",
    useCases: uc("jam", "overspill"),
    entryContact: "Gunnar Gabrielsen",
    buyingCommittee: ["Fabrikksjef", "Vedlikehold"],
    offer: "14 dagers pilot → site-pakke",
    pilotScope: "14 dager gratis",
    successMetric: "Forklaring på OEE-stopp",
    objections: ["MES-integrasjon"],
    nextStep: "Mail til Gabrielsen",
    estimatedCameras: "Inntil 6",
    multisite: {
      hubSite: "Lyngdal",
      expansionSites: ["Flere soner"],
      playbook: "Én linje → flere",
      year2Sites: "1",
    },
  },
  {
    companyId: "glamox",
    priority: "B",
    thesis: "Molde — jam + lakk-brann. Samme pakke.",
    plantReality: "Bjørshol fabrikksjef.",
    useCases: uc("jam", "fire_smoke"),
    entryContact: "Christer Bjørshol",
    buyingCommittee: ["Fabrikksjef", "HMS"],
    offer: "14 dagers pilot → site-pakke",
    pilotScope: "14 dager gratis",
    successMetric: "Pilot KPI → site 2",
    objections: ["Konsernprioritering"],
    nextStep: "Mail til Bjørshol",
    estimatedCameras: "Inntil 6",
    multisite: {
      hubSite: "Molde",
      expansionSites: ["Andre Glamox-fabrikker"],
      playbook: "Molde → konsern",
      year2Sites: "2",
    },
  },
  {
    companyId: "returkraft",
    priority: "B",
    thesis: "Bunker/mottak brann-røyk. Samme pakke.",
    plantReality: "Hodnemyr driftssjef. Kristiansand.",
    useCases: uc("fire_smoke", "jam"),
    entryContact: "Tore Jan Hodnemyr",
    buyingCommittee: ["Driftssjef", "HMS", "AD"],
    offer: "14 dagers pilot → site-pakke",
    pilotScope: "14 dager gratis",
    successMetric: "Lav FA + rask varsling",
    objections: ["Damp/støv"],
    nextStep: "Mail til Hodnemyr",
    estimatedCameras: "Inntil 6",
    multisite: {
      hubSite: "Kristiansand",
      expansionSites: ["Partner WtE"],
      playbook: "Referanse → eierkrets",
      year2Sites: "1–2",
    },
  },
  {
    companyId: "isola",
    priority: "B",
    thesis: "Én fabrikk først (Notodden/Eidanger), speil til søster. Samme pakke × site.",
    plantReality: "Schelver Eidanger · Dale Notodden.",
    useCases: uc("jam", "fire_smoke"),
    entryContact: "Morten Schelver eller Thor Haakon Dale",
    buyingCommittee: ["Fabrikksjef", "Teknisk"],
    offer: "14 dagers pilot → site-pakke × 2",
    pilotScope: "14 dager gratis på valgt fabrikk",
    successMetric: "Site 1 → beslutning site 2",
    objections: ["To fabrikker = to budsjett"],
    nextStep: "Mail til Schelver/Dale",
    estimatedCameras: "Inntil 6 per fabrikk",
    multisite: {
      hubSite: "Notodden eller Eidanger",
      expansionSites: ["Søsterfabrikk", "Skifer Rogne"],
      playbook: "Én fabrikk → Isola-standard",
      year2Sites: "2–3",
    },
  },
  {
    companyId: "hoff",
    priority: "B",
    thesis: "Gjøvik hub → Jæren/Sundnes. Samme pakke × fabrikk.",
    plantReality: "Frode Lien Gjøvik. Fire potetfabrikker.",
    useCases: uc("jam", "overspill"),
    entryContact: "Frode Lien",
    buyingCommittee: ["Fabrikksjef", "Produksjonsdirektør"],
    offer: "14 dagers Gjøvik-pilot → flåte",
    pilotScope: "14 dager gratis",
    successMetric: "Gjøvik OK → fabrikk 2",
    objections: ["Samvirke-budsjett"],
    nextStep: "Mail til Lien",
    estimatedCameras: "Inntil 6 per fabrikk",
    multisite: {
      hubSite: "Gjøvik",
      expansionSites: ["Jæren", "Sundnes", "Brumunddal"],
      playbook: "Gjøvik → HOFF-flåte",
      year2Sites: "3–4",
    },
  },
  {
    companyId: "verdalskalk",
    priority: "B",
    thesis: "Tromsdalen først, speil Hylla + Franzefoss. Samme pakke.",
    plantReality: "Franzefoss-konsern. Flere driftssjefer.",
    useCases: uc("overspill", "jam"),
    entryContact: "Kjell Ivar Nonset / Arnt Martin Storli",
    buyingCommittee: ["Driftssjefer", "DL", "Franzefoss"],
    offer: "14 dagers pilot → site-pakke",
    pilotScope: "14 dager gratis",
    successMetric: "Site 1 → Franzefoss-kobling",
    objections: ["Støv/vær"],
    nextStep: "Kontakt Nonset + koordiner Franzefoss",
    estimatedCameras: "Inntil 6 per verk",
    multisite: {
      hubSite: "Tromsdalen",
      expansionSites: ["Hylla", "Franzefoss-verk"],
      playbook: "Tromsdalen → konsernstandard",
      year2Sites: "2–3",
    },
  },
  {
    companyId: "franzefoss",
    priority: "B",
    thesis: "Ett verk (Ballangen/Hole) → Eydehavn + Verdalskalk. Samme pakke.",
    plantReality: "Eek DL. Driftssjefer per verk.",
    useCases: uc("overspill", "jam"),
    entryContact: "Bent Hugo Jakobsen eller Hans Martin Slåtsveen",
    buyingCommittee: ["Driftssjefer", "DL", "Verdalskalk"],
    offer: "14 dagers pilot → flåte",
    pilotScope: "14 dager gratis",
    successMetric: "Site 1 → site 2 / Verdalskalk",
    objections: ["Overlapp Verdalskalk-prospekt"],
    nextStep: "Intro til Eek om felles standard",
    estimatedCameras: "Inntil 6 per verk",
    multisite: {
      hubSite: "Ballangen eller Hole",
      expansionSites: ["Eydehavn", "Verdalskalk"],
      playbook: "Ett verk → konsern",
      year2Sites: "2–3",
    },
  },
  {
    companyId: "leroy",
    priority: "B",
    thesis: "Én fabrikk (Austevoll/Hitra) → Lerøy-flåte. Samme pakke × site.",
    plantReality: "Mange anlegg. Land én først.",
    useCases: uc("jam", "overspill"),
    entryContact: "Per Kristian Bjånesøy eller Pål Kleven",
    buyingCommittee: ["Fabrikksjef", "Produksjonsdirektør"],
    offer: "14 dagers pilot → flåte",
    pilotScope: "14 dager gratis",
    successMetric: "Én fabrikk → Lerøy Way",
    objections: ["Mange selskaper i ASA"],
    nextStep: "Velg Austevoll eller Hitra — kort mail",
    estimatedCameras: "Inntil 6 per fabrikk",
    multisite: {
      hubSite: "Austevoll eller Hitra",
      expansionSites: ["Søster", "Whitefish nord"],
      playbook: "Én fabrikk → Lerøy Way",
      year2Sites: "3–6",
    },
  },
  {
    companyId: "oslo-reg",
    priority: "C",
    thesis: "Klemetsrud først (begrenset), deretter Haraldrud/Celsio. Samme pakke.",
    plantReality: "Kommunalt / Celsio-relatert. Tregere beslutning.",
    useCases: uc("fire_smoke", "jam"),
    entryContact: "Mads Thore Oudmayer",
    buyingCommittee: ["Fabrikksjef", "Anskaffelse"],
    offer: "FoU/begrenset pilot → site-pakke",
    pilotScope: "14 dager gratis",
    successMetric: "Champion før anbud",
    objections: ["Offentlig anskaffelse"],
    nextStep: "Intro / assessment",
    estimatedCameras: "Inntil 6",
    multisite: {
      hubSite: "Klemetsrud",
      expansionSites: ["Haraldrud", "Celsio"],
      playbook: "REG → Oslo-flåte",
      year2Sites: "2–3",
    },
  },
  {
    companyId: "finnfjord",
    priority: "C",
    thesis: "Tungindustri — workshop først, deretter samme pakke.",
    plantReality: "Finnsnes. Uklar plant-manager.",
    useCases: uc("fire_smoke", "jam"),
    entryContact: "Via Wintervoll → driftskontakt",
    buyingCommittee: ["Drift", "HMS"],
    offer: "Workshop → 14 dagers pilot → site-pakke",
    pilotScope: "14 dager gratis",
    successMetric: "Navngitt driftskontakt + survey",
    objections: ["Uklar eierskap"],
    nextStep: "Finn driftskontakt",
    estimatedCameras: "Inntil 6",
    multisite: {
      hubSite: "Finnsnes",
      expansionSites: ["Flere soner"],
      playbook: "Én sone → verk",
      year2Sites: "1",
    },
  },
  {
    companyId: "interzero",
    priority: "A",
    thesis:
      "PET Liebenau + plastverk — speil Veolia-case. Brann/jam på sortering og pelletisering.",
    plantReality: "Felix Held MD · Heredia Liebenau · Thor Eisenhüttenstadt.",
    useCases: uc("fire_smoke", "jam"),
    entryContact: "Felix Held",
    buyingCommittee: ["Felix Held", "Plant managers"],
    offer: "14 dagers pilot Liebenau → site-pris → flåte",
    pilotScope: "14 dager gratis",
    successMetric: "Pilot OK → Eisenhüttenstadt / sortering",
    objections: ["Konserninnkjøp DE", "Overlapp RDB/Material Supplies"],
    nextStep: "Send e-post til Felix Held (felix.held@interzero.de)",
    estimatedCameras: "Inntil 6 per site",
    multisite: {
      hubSite: "Liebenau",
      expansionSites: ["Eisenhüttenstadt", "Sorteringsanlegg"],
      playbook: "Liebenau → Plastics Processing → Sorting",
      year2Sites: "2–4",
    },
  },
  {
    companyId: "rdbplastic",
    priority: "B",
    thesis:
      "Tidligere RDB — nå Interzero Material Supplies. Inngang til råstoff + Liebenau-kjede.",
    plantReality: "Katherine Buch GF (Duisburg). Aspmair Material Supplies.",
    useCases: uc("fire_smoke", "jam"),
    entryContact: "Katherine Buch",
    buyingCommittee: ["Katherine Buch", "Interzero"],
    offer: "14 dagers pilot → site (koordiner Interzero)",
    pilotScope: "14 dager gratis",
    successMetric: "Dialog med Buch + avklaring vs Interzero",
    objections: ["Samme konsern som Interzero — unngå dobbeltspor"],
    nextStep: "Send e-post til Katherine Buch (katherine.buch@rdb-plastics.com)",
    estimatedCameras: "Inntil 6",
    multisite: {
      hubSite: "Aukrug / Liebenau",
      expansionSites: ["Interzero-anlegg"],
      playbook: "Material Supplies → Interzero-flåte",
      year2Sites: "1–2",
    },
  },
  {
    companyId: "novelis",
    priority: "A",
    thesis:
      "Aluminium UBC — Latchford hub (Infinitum NO-feed). Brann/jam i shred/melt.",
    plantReality: "Sweeney Latchford · Grossmann Nachterstedt.",
    useCases: uc("fire_smoke", "jam"),
    entryContact: "Allan Sweeney",
    buyingCommittee: ["Plant manager", "Novelis Europe ops"],
    offer: "14 dagers pilot Latchford → site-pris",
    pilotScope: "14 dager gratis",
    successMetric: "Latchford → Nachterstedt",
    objections: ["Stor konsern", "Høy varme / støv"],
    nextStep: "Kort mail til Allan Sweeney",
    estimatedCameras: "Inntil 6 per site",
    multisite: {
      hubSite: "Latchford",
      expansionSites: ["Nachterstedt", "Voerde"],
      playbook: "Latchford → EU recycling fleet",
      year2Sites: "2–3",
    },
  },
  {
    companyId: "reconomy",
    priority: "A",
    thesis:
      "Eurokey Kettering + nytt Corby-anlegg — plast closed loop for retail.",
    plantReality: "Dirk Boxhammer MD/CEO (Bonn/Noventiz) · Bajwa Eurokey.",
    useCases: uc("jam", "fire_smoke"),
    entryContact: "Dirk Boxhammer",
    buyingCommittee: ["Dirk Boxhammer", "Eurokey ops"],
    offer: "14 dagers pilot → site-pris (Kettering/Corby)",
    pilotScope: "14 dager gratis",
    successMetric: "Dialog Boxhammer → site pilot",
    objections: ["UK/DE innkjøp", "Ny site i oppstart"],
    nextStep: "Send e-post til Dirk Boxhammer (dirk.boxhammer@noventiz.de)",
    estimatedCameras: "Inntil 6 per site",
    multisite: {
      hubSite: "Kettering",
      expansionSites: ["Corby"],
      playbook: "Sortering → pelletisering Corby",
      year2Sites: "2",
    },
  },
  {
    companyId: "cyclife",
    priority: "B",
    thesis:
      "Nyköping metallgjenvinning — jam/brann i segmentering/smelting. Nordisk hub.",
    plantReality: "Martin Hillenbrand COO · Studsvik/Nyköping. Streng HMS.",
    useCases: uc("fire_smoke", "jam"),
    entryContact: "Martin Hillenbrand",
    buyingCommittee: ["Martin Hillenbrand", "HMS", "EDF Cyclife"],
    offer: "Workshop → 14 dagers begrenset pilot → site",
    pilotScope: "14 dager gratis (etter klarering)",
    successMetric: "Dialog Hillenbrand + survey Nyköping",
    objections: ["Nukleær regulering", "Lang beslutning"],
    nextStep: "Send e-post til Martin Hillenbrand (martin.hillenbrand@cyclife.com)",
    estimatedCameras: "Inntil 6",
    multisite: {
      hubSite: "Nyköping",
      expansionSites: ["Workington", "CENTRACO"],
      playbook: "SE hub → UK/FR søstre",
      year2Sites: "1–2",
    },
  },
  {
    companyId: "heidelberg",
    priority: "A",
    thesis:
      "Brevik — jam/brann rundt mottak alternative brensler + CCS-site. Samme pakke.",
    plantReality: "Jakob Vikingsson fabrikksjef Brevik. Kjøpsvik søster.",
    useCases: uc("fire_smoke", "jam"),
    entryContact: "Jakob Vikingsson",
    buyingCommittee: ["Fabrikksjef", "HMS", "Konsern"],
    offer: "14 dagers pilot Brevik → site-pris → Kjøpsvik",
    pilotScope: "14 dager gratis",
    successMetric: "Brevik → Kjøpsvik",
    objections: ["Tungindustri HMS", "Konsernprioritering"],
    nextStep: "Kort mail til Vikingsson",
    estimatedCameras: "Inntil 6",
    multisite: {
      hubSite: "Brevik",
      expansionSites: ["Kjøpsvik"],
      playbook: "Brevik → norsk sementflåte",
      year2Sites: "2",
    },
  },
  {
    companyId: "prezero",
    priority: "A",
    thesis:
      "Film/fleksibel emballasje — brann/jam på sortering.",
    plantReality: "Gerald Weiss — COO PreZero International. Hamm, DE.",
    useCases: uc("fire_smoke", "jam"),
    entryContact: "Gerald Weiss",
    buyingCommittee: ["Gerald Weiss", "Drift"],
    offer: "Workshop / 14 dagers pilot → site-pakke",
    pilotScope: "14 dager gratis",
    successMetric: "Dialog + site survey",
    objections: ["Konserninnkjøp", "Koordiner vs PreZero Deutschland"],
    nextStep: "Send e-post til Gerald Weiss (gerald.weiss@prezero.com)",
    estimatedCameras: "Inntil 6",
    multisite: {
      hubSite: "Hamm",
      expansionSites: ["Flere sites ved fit"],
      playbook: "Én hub → speil",
      year2Sites: "1–2",
    },
  },
  {
    companyId: "prezero-deutschland",
    priority: "A",
    thesis:
      "PreZero DE — avfall, sortering og materialgjenvinning. CFO-kontor som inngang til anlegg.",
    plantReality:
      "Christine Houwing — Referentin CFO. prezero.de. Koordiner mot International.",
    useCases: uc("fire_smoke", "jam"),
    entryContact: "Christine Houwing",
    buyingCommittee: ["CFO-kontor", "Drift / plant"],
    offer: "14 dagers pilot på ett DE-anlegg → site-pakke → flåte",
    pilotScope: "14 dager gratis",
    successMetric: "Intro via Houwing → navngitt plant lead + survey",
    objections: ["CFO-referent — trenger driftskontakt", "Overlapp International"],
    nextStep:
      "Send e-post til Christine Houwing (christine.houwing@prezero.com)",
    estimatedCameras: "Inntil 6 per site",
    multisite: {
      hubSite: "Pilot-site DE (å avklare)",
      expansionSites: ["Flere PreZero DE-anlegg"],
      playbook: "CFO-intro → ett anlegg → DE-flåte",
      year2Sites: "2–4",
    },
  },
  {
    companyId: "currenta",
    priority: "A",
    thesis:
      "Chemiepark Leverkusen — brann/jam på tvers av sites.",
    plantReality: "Tim Hartmann — CEO. Leverkusen, NRW, DE.",
    useCases: uc("fire_smoke", "jam"),
    entryContact: "Tim Hartmann",
    buyingCommittee: ["Tim Hartmann", "Drift"],
    offer: "Workshop / 14 dagers pilot → site-pakke",
    pilotScope: "14 dager gratis",
    successMetric: "Dialog + site survey",
    objections: ["Ny konto — e-post mangler", "ICP-fit å verifisere"],
    nextStep: "Finn e-post / LinkedIn til Tim Hartmann",
    estimatedCameras: "Inntil 6",
    multisite: {
      hubSite: "Leverkusen",
      expansionSites: ["Flere sites ved fit"],
      playbook: "Én hub → speil",
      year2Sites: "1–2",
    },
  },
  {
    companyId: "kloeckner",
    priority: "A",
    thesis:
      "Stål/metall-prosessverk og lagre — jam/brann på skjæring, lager og materialflyt. Green steel-fokus.",
    plantReality:
      "Guido Kerkhoff — CEO. Düsseldorf HQ · Metals Europe / Americas-nettverk.",
    useCases: uc("jam", "fire_smoke"),
    entryContact: "Guido Kerkhoff",
    buyingCommittee: ["Guido Kerkhoff", "Site ops Europe"],
    offer: "14 dagers pilot på ett prosessverk → site-pakke → Europe-flåte",
    pilotScope: "14 dager gratis",
    successMetric: "Intro via CEO → navngitt plant lead + survey",
    objections: ["CEO-inngang — trenger driftskontakt", "Stor konsern"],
    nextStep:
      "Send e-post til Guido Kerkhoff (guido.kerkhoff@kloeckner.com)",
    estimatedCameras: "Inntil 6 per site",
    multisite: {
      hubSite: "Pilot prosessverk EU (å avklare)",
      expansionSites: ["Kloeckner Metals Europe", "Americas"],
      playbook: "CEO-intro → ett verk → Europe-flåte",
      year2Sites: "2–4",
    },
  },
  {
    companyId: "sk-tes",
    priority: "A",
    thesis:
      "Elektronikk- og batterigjenvinning — jam/brann på shred/sortering. Multisite EMEA.",
    plantReality:
      "Thomas Holberg — President EMEA. 40+ facilities. E-post å bekrefte.",
    useCases: uc("fire_smoke", "jam"),
    entryContact: "Thomas Holberg",
    buyingCommittee: ["Thomas Holberg", "Site ops EMEA"],
    offer: "14 dagers pilot på ett EMEA-anlegg → site-pakke → flåte",
    pilotScope: "14 dager gratis",
    successMetric: "Dialog Holberg → navngitt plant lead + survey",
    objections: ["E-post mangler", "Global konsern"],
    nextStep: "Finn e-post / LinkedIn til Thomas Holberg",
    estimatedCameras: "Inntil 6 per site",
    multisite: {
      hubSite: "EMEA pilot-site (å avklare)",
      expansionSites: ["Flere SK tes-anlegg"],
      playbook: "EMEA-intro → ett anlegg → flåte",
      year2Sites: "2–4",
    },
  },
];

export function getAccountPlan(companyId: string): AccountPlan | undefined {
  return accountPlans.find((p) => p.companyId === companyId);
}

export function getCompany(companyId: string): CompanyRecord | undefined {
  return companies.find((c) => c.id === companyId);
}

export function fitLabel(fit: "primary" | "secondary" | "low"): string {
  switch (fit) {
    case "primary":
      return "Primær";
    case "secondary":
      return "Sekundær";
    case "low":
      return "Lav";
  }
}
