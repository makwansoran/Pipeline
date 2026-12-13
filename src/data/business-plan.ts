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
    "Samme pakke på alle sites: etablering 60k + årlig lisens 26,4k (inntil 6 cams) + Jetson 50k/site. Kundens kameraer. Gratis 14-dagers pilot. Veolia PET Fetsund er referanse (brann/røyk).",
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
      name: "Site-pakke (Veolia-mal)",
      includes: "Etablering 60k + lisens 26,4k/år + Jetson 50k",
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
    "3. Site-pakke: 60k + 26,4k/år + Jetson 50k.",
    "4. Speil til søsteranlegg.",
  ],
  pipelineOrder: [
    "veolia-pet",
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
    "Alle deals følger Veolia-malen: 60k etablering + 26,4k lisens/år + Jetson 50k/site (ex MVA).",
    "Kameraer eies av kunde — Spectr selger ikke kamera.",
    "Pilot gratis 14 dager.",
    "Veolia PET Fetsund: betalt 59k hittil; nytt brann/røyk-prosjekt på malen; neste Norrköping.",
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
    companyId: "veolia-pet",
    priority: "A",
    thesis:
      "Kunde. Fetsund har betalt 59k. Nytt brann/røyk-prosjekt (60k + 26,4k/år + Jetson 50k), levering ~17–20 jan. Deretter samme pakke til Norrköping.",
    plantReality:
      "Fetsund live. Norrköping neste. Frauenfeld senere. Torben Beck er nøkkel.",
    useCases: uc("fire_smoke", "jam"),
    entryContact: "Torben Beck (Fetsund)",
    buyingCommittee: ["Beck", "Veolia PET Germany", "Site lead Norrköping"],
    offer: "Brann/røyk site-pakke (Veolia-mal) + Jetson 50k",
    pilotScope: "Fetsund er kunde — ikke ny gratis-pilot. Norrköping: 14 dager gratis.",
    successMetric: "Fetsund i drift med SLA · Norrköping signert på samme pakke",
    objections: ["Svensk site / innkjøp", "Plant lead Norrköping ikke bekreftet"],
    nextStep: "Kjør Fetsund-leveranse · book Norrköping via Beck",
    estimatedCameras: "Inntil 6 per site",
    multisite: {
      hubSite: "Fetsund — LIVE",
      expansionSites: ["Norrköping (neste)", "Frauenfeld"],
      playbook: "Fetsund proof → samme pakke til Sverige → CH",
      year2Sites: "2–3",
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
    offer: "14 dagers pilot Holtskogen → site-pakke + Jetson 50k",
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
    offer: "14 dagers pilot → site-pakke + Jetson 50k",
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
