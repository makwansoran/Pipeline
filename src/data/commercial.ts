import {
  accountPlans,
  getCompany,
  type Priority,
} from "./business-plan";

/**
 * Spectr site price model (ex MVA):
 * - Oppstart 120 000 / site (inkl. Echo 55 000)
 * - Lisens 3 700 / mnd, faktureres årlig (= 44 400 / år)
 * - Jetson 40–75k kjøpt av Spectr (COGS, ikke kundefaktura)
 * - Kameraer selges ikke
 */
export const sitePackage = {
  oppstartNok: 120_000,
  echoSellNok: 55_000,
  /** Echo BOM estimate inside the 55k line. */
  echoCogsNok: 28_000,
  lisensMonthNok: 3_700,
  /** 3 700 × 12 — faktureres årlig. */
  lisensYearNok: 3_700 * 12,
  camerasIncluded: 6,
  jetsonCogsLowNok: 40_000,
  jetsonCogsBaseNok: 55_000,
  jetsonCogsHighNok: 75_000,
  /** Remaining oppstart after Echo sell — delivery/setup cost ratio. */
  oppstartDeliveryCogsRatio: 0.3,
  pilotDays: 14,
  winProb: { A: 0.4, B: 0.25, C: 0.15 } as Record<Priority, number>,
} as const;

/** Customer-facing year-1 revenue per site (no Jetson — we buy that). */
export function revenuePerSiteYear1(): number {
  return sitePackage.oppstartNok + sitePackage.lisensYearNok;
}

/** What the customer buys for one operating site (ex MVA). */
export const sitePackageLines = [
  {
    id: "oppstart",
    label: "Oppstart",
    detail: `inkl. Echo ${sitePackage.echoSellNok.toLocaleString("nb-NO")} kr`,
    amountNok: sitePackage.oppstartNok,
  },
  {
    id: "lisens",
    label: "Lisens år 1",
    detail: `${sitePackage.lisensMonthNok.toLocaleString("nb-NO")} kr/mnd · faktureres årlig`,
    amountNok: sitePackage.lisensYearNok,
  },
] as const;

export const sitePackageIncludes = [
  `Inntil ${sitePackage.camerasIncluded} kamera (kunden eier kameraene)`,
  "Echo-edge inkludert i oppstart",
  `Jetson kjøpes av Spectr (COGS ${sitePackage.jetsonCogsLowNok / 1000}–${sitePackage.jetsonCogsHighNok / 1000}k — ikke på faktura)`,
  `${sitePackage.pilotDays} dagers gratis pilot før kjøp`,
] as const;

export const rates = {
  ...sitePackage,
  pilotCustomerPriceNok: 0,
  softwarePerCameraYearNok: Math.round(
    sitePackage.lisensYearNok / sitePackage.camerasIncluded
  ),
};

export type AccountCommercial = {
  companyId: string;
  sitesLow: number;
  sitesBase: number;
  sitesHigh: number;
  paidToDateNok?: number;
  project?: string;
  notes: string;
  /**
   * Optional live-customer override (only set when actual invoices differ
   * from the standard site package). Year 1 = fakturert i år; recurring = neste år+.
   */
  invoiceOverride?: {
    year1Nok: number;
    recurringYearNok: number;
    lines: { label: string; amountNok: number }[];
  };
};

/** Veolia PET Norge — faktura i år (ikke standard 120k-pakke). */
const veoliaPetNorgeInvoice = {
  year1Nok: 59_000 + 60_000 + 44_400, // 163 400
  recurringYearNok: 44_400,
  lines: [
    { label: "Faktura 1", amountNok: 59_000 },
    { label: "Faktura 2", amountNok: 60_000 },
    { label: "Lisens år 1", amountNok: 44_400 },
  ],
} as const;

export const accountCommercials: AccountCommercial[] = [
  {
    companyId: "veolia-pet-norge",
    sitesLow: 1,
    sitesBase: 1,
    sitesHigh: 1,
    paidToDateNok: veoliaPetNorgeInvoice.year1Nok,
    project: "Brann/røyk IRIS — Fetsund",
    notes:
      "Fakturert i år: 59k + 60k + 44,4k lisens = 163,4k. Neste år: kun 44,4k lisens.",
    invoiceOverride: { ...veoliaPetNorgeInvoice, lines: [...veoliaPetNorgeInvoice.lines] },
  },
  {
    companyId: "veolia-pet-sverige",
    sitesLow: 1,
    sitesBase: 1,
    sitesHigh: 1,
    project: "Brann/røyk IRIS — Norrköping",
    notes: "Samme site-pris. Speil Fetsund. Intro via Beck.",
  },
  {
    companyId: "recypet",
    sitesLow: 1,
    sitesBase: 1,
    sitesHigh: 1,
    project: "Brann/røyk IRIS — Frauenfeld",
    notes: "Samme site-pris. Etter Norge + Sverige.",
  },
  {
    companyId: "stena",
    sitesLow: 1,
    sitesBase: 3,
    sitesHigh: 5,
    project: "Holtskogen → Skien / batteri",
    notes: "Samme pris-modell. Hub Holtskogen.",
  },
  {
    companyId: "sirkula",
    sitesLow: 1,
    sitesBase: 1,
    sitesHigh: 3,
    project: "Heggvin brann/jam",
    notes: "Samme pris-modell.",
  },
  {
    companyId: "maarud",
    sitesLow: 1,
    sitesBase: 1,
    sitesHigh: 2,
    project: "Disenå",
    notes: "Samme pris-modell.",
  },
  {
    companyId: "sorlandschips",
    sitesLow: 1,
    sitesBase: 1,
    sitesHigh: 2,
    project: "Mjåvann",
    notes: "Samme pris-modell.",
  },
  {
    companyId: "plasto",
    sitesLow: 1,
    sitesBase: 1,
    sitesHigh: 1,
    project: "Åndalsnes",
    notes: "Samme pris-modell.",
  },
  {
    companyId: "fibo",
    sitesLow: 1,
    sitesBase: 1,
    sitesHigh: 1,
    project: "Lyngdal",
    notes: "Samme pris-modell.",
  },
  {
    companyId: "glamox",
    sitesLow: 1,
    sitesBase: 1,
    sitesHigh: 2,
    project: "Molde",
    notes: "Samme pris-modell.",
  },
  {
    companyId: "returkraft",
    sitesLow: 1,
    sitesBase: 1,
    sitesHigh: 2,
    project: "Kristiansand",
    notes: "Samme pris-modell.",
  },
  {
    companyId: "isola",
    sitesLow: 1,
    sitesBase: 2,
    sitesHigh: 3,
    project: "Eidanger / Notodden",
    notes: "Samme pris-modell × fabrikk.",
  },
  {
    companyId: "hoff",
    sitesLow: 1,
    sitesBase: 2,
    sitesHigh: 4,
    project: "Gjøvik → flåte",
    notes: "Samme pris-modell × fabrikk.",
  },
  {
    companyId: "verdalskalk",
    sitesLow: 1,
    sitesBase: 2,
    sitesHigh: 3,
    project: "Tromsdalen + Hylla",
    notes: "Samme pris-modell.",
  },
  {
    companyId: "franzefoss",
    sitesLow: 1,
    sitesBase: 2,
    sitesHigh: 3,
    project: "Ballangen / Hole",
    notes: "Samme pris-modell.",
  },
  {
    companyId: "leroy",
    sitesLow: 1,
    sitesBase: 3,
    sitesHigh: 6,
    project: "Austevoll/Hitra → flåte",
    notes: "Samme pris-modell × fabrikk.",
  },
  {
    companyId: "oslo-reg",
    sitesLow: 1,
    sitesBase: 2,
    sitesHigh: 3,
    project: "Klemetsrud → Haraldrud",
    notes: "Samme pris-modell.",
  },
  {
    companyId: "finnfjord",
    sitesLow: 1,
    sitesBase: 1,
    sitesHigh: 1,
    project: "Finnsnes",
    notes: "Samme pris-modell.",
  },
  {
    companyId: "interzero",
    sitesLow: 1,
    sitesBase: 2,
    sitesHigh: 4,
    project: "Liebenau → Eisenhüttenstadt / sortering",
    notes: "Samme pris-modell × site.",
  },
  {
    companyId: "rdbplastic",
    sitesLow: 1,
    sitesBase: 1,
    sitesHigh: 2,
    project: "Material Supplies / Liebenau-kjede",
    notes: "Koordiner med Interzero — samme pris-modell.",
  },
  {
    companyId: "novelis",
    sitesLow: 1,
    sitesBase: 2,
    sitesHigh: 3,
    project: "Latchford → Nachterstedt",
    notes: "Samme pris-modell × recycling site.",
  },
  {
    companyId: "reconomy",
    sitesLow: 1,
    sitesBase: 2,
    sitesHigh: 2,
    project: "Kettering → Corby",
    notes: "Eurokey under Reconomy. Samme pris-modell.",
  },
  {
    companyId: "cyclife",
    sitesLow: 1,
    sitesBase: 1,
    sitesHigh: 2,
    project: "Nyköping → Workington",
    notes: "Samme pris-modell — strengere HMS.",
  },
  {
    companyId: "heidelberg",
    sitesLow: 1,
    sitesBase: 1,
    sitesHigh: 2,
    project: "Brevik → Kjøpsvik",
    notes: "Samme pris-modell.",
  },
  {
    companyId: "feld",
    sitesLow: 1,
    sitesBase: 1,
    sitesHigh: 2,
    project: "Oer / DE",
    notes: "Neu CRM import. Samme pris-modell.",
  },
  {
    companyId: "igw",
    sitesLow: 1,
    sitesBase: 1,
    sitesHigh: 2,
    project: "Herrenberg",
    notes: "Neu CRM import. Samme pris-modell.",
  },
  {
    companyId: "helios",
    sitesLow: 1,
    sitesBase: 1,
    sitesHigh: 2,
    project: "Rosenheim",
    notes: "Neu CRM import. Samme pris-modell.",
  },
  {
    companyId: "prezero",
    sitesLow: 1,
    sitesBase: 2,
    sitesHigh: 4,
    project: "Hamm",
    notes: "Neu CRM import. Samme pris-modell.",
  },
  {
    companyId: "abp",
    sitesLow: 1,
    sitesBase: 1,
    sitesHigh: 2,
    project: "Magdeburg",
    notes: "Neu CRM import. Samme pris-modell.",
  },
  {
    companyId: "aumund",
    sitesLow: 1,
    sitesBase: 2,
    sitesHigh: 4,
    project: "Rheinberg",
    notes: "Neu CRM import. Samme pris-modell.",
  },
  {
    companyId: "brr",
    sitesLow: 1,
    sitesBase: 1,
    sitesHigh: 2,
    project: "Herne",
    notes: "Neu CRM import. Samme pris-modell.",
  },
  {
    companyId: "kraftanlagen",
    sitesLow: 1,
    sitesBase: 1,
    sitesHigh: 2,
    project: "Heidelberg",
    notes: "Neu CRM import. Samme pris-modell.",
  },
  {
    companyId: "stadler",
    sitesLow: 1,
    sitesBase: 1,
    sitesHigh: 2,
    project: "Bottrop",
    notes: "Neu CRM import. Samme pris-modell.",
  },
  {
    companyId: "terberg",
    sitesLow: 1,
    sitesBase: 1,
    sitesHigh: 2,
    project: "Emstek",
    notes: "Neu CRM import. Samme pris-modell.",
  },
  {
    companyId: "thiele",
    sitesLow: 1,
    sitesBase: 1,
    sitesHigh: 2,
    project: "Iserlohn",
    notes: "Neu CRM import. Samme pris-modell.",
  },
  {
    companyId: "hubtex",
    sitesLow: 1,
    sitesBase: 1,
    sitesHigh: 2,
    project: "Fulda",
    notes: "Neu CRM import. Samme pris-modell.",
  },
  {
    companyId: "hannen-stein",
    sitesLow: 1,
    sitesBase: 1,
    sitesHigh: 2,
    project: "Krefeld",
    notes: "Neu CRM import. Samme pris-modell.",
  },
  {
    companyId: "eceon",
    sitesLow: 1,
    sitesBase: 1,
    sitesHigh: 2,
    project: "Köln",
    notes: "Neu CRM import. Samme pris-modell.",
  },
  {
    companyId: "kordel",
    sitesLow: 1,
    sitesBase: 1,
    sitesHigh: 2,
    project: "Olfen",
    notes: "Neu CRM import. Samme pris-modell.",
  },
  {
    companyId: "meier-ratio",
    sitesLow: 1,
    sitesBase: 1,
    sitesHigh: 2,
    project: "Dessau",
    notes: "Neu CRM import. Samme pris-modell.",
  },
  {
    companyId: "viastore",
    sitesLow: 1,
    sitesBase: 1,
    sitesHigh: 2,
    project: "Stuttgart",
    notes: "Neu CRM import. Samme pris-modell.",
  },
  {
    companyId: "jost",
    sitesLow: 1,
    sitesBase: 1,
    sitesHigh: 2,
    project: "Neu-Isenburg",
    notes: "Neu CRM import. Samme pris-modell.",
  },
  {
    companyId: "franken-sohn",
    sitesLow: 1,
    sitesBase: 1,
    sitesHigh: 2,
    project: "Emden",
    notes: "Neu CRM import. Samme pris-modell.",
  },
  {
    companyId: "columbus-mckinnon",
    sitesLow: 1,
    sitesBase: 1,
    sitesHigh: 2,
    project: "Wuppertal",
    notes: "Neu CRM import. Samme pris-modell.",
  },
  {
    companyId: "seh",
    sitesLow: 1,
    sitesBase: 1,
    sitesHigh: 2,
    project: "Hannover",
    notes: "Neu CRM import. Samme pris-modell.",
  },
  {
    companyId: "kasto",
    sitesLow: 1,
    sitesBase: 1,
    sitesHigh: 2,
    project: "Achern",
    notes: "Neu CRM import. Samme pris-modell.",
  },
  {
    companyId: "hpc",
    sitesLow: 1,
    sitesBase: 1,
    sitesHigh: 2,
    project: "Harburg (Schwaben)",
    notes: "Neu CRM import. Samme pris-modell.",
  },
  {
    companyId: "currenta",
    sitesLow: 1,
    sitesBase: 2,
    sitesHigh: 4,
    project: "Leverkusen",
    notes: "Neu CRM import. Samme pris-modell.",
  },
  {
    companyId: "ssi-schaefer",
    sitesLow: 1,
    sitesBase: 2,
    sitesHigh: 4,
    project: "Malmö / SE",
    notes: "Neu CRM import. Samme pris-modell.",
  },
  {
    companyId: "coperion",
    sitesLow: 1,
    sitesBase: 1,
    sitesHigh: 2,
    project: "Weingarten",
    notes: "Neu CRM import. Samme pris-modell.",
  },
  {
    companyId: "element-logic",
    sitesLow: 1,
    sitesBase: 1,
    sitesHigh: 2,
    project: "Kløfta / NO",
    notes: "Neu CRM import. Samme pris-modell.",
  },
  {
    companyId: "k-hartwall",
    sitesLow: 1,
    sitesBase: 1,
    sitesHigh: 2,
    project: "Helsinki",
    notes: "Neu CRM import. Samme pris-modell.",
  },
  {
    companyId: "newcold",
    sitesLow: 1,
    sitesBase: 2,
    sitesHigh: 4,
    project: "Helsingborg / SE",
    notes: "Neu CRM import. Samme pris-modell.",
  },
  {
    companyId: "kloeckner",
    sitesLow: 1,
    sitesBase: 2,
    sitesHigh: 4,
    project: "Düsseldorf",
    notes: "Neu CRM import. Samme pris-modell.",
  },
  {
    companyId: "toyota-mh",
    sitesLow: 1,
    sitesBase: 1,
    sitesHigh: 2,
    project: "Deutschland",
    notes: "Neu CRM import. Samme pris-modell.",
  },
  {
    companyId: "wfe-ennepe",
    sitesLow: 1,
    sitesBase: 1,
    sitesHigh: 2,
    project: "Ennepe-Ruhr",
    notes: "Neu CRM import. Samme pris-modell.",
  },
  {
    companyId: "berlin-consult",
    sitesLow: 1,
    sitesBase: 1,
    sitesHigh: 2,
    project: "Berlin",
    notes: "Neu CRM import. Samme pris-modell.",
  },
  {
    companyId: "lpr",
    sitesLow: 1,
    sitesBase: 1,
    sitesHigh: 2,
    project: "Europa",
    notes: "Neu CRM import. Samme pris-modell.",
  },
];

export type DealScenario = {
  sites: number;
  cameras: number;
  revenueYear1: number;
  revenueYear3Cumulative: number;
  cogsYear1: number;
  grossMarginYear1: number;
  hardwareCogsYear1: number;
  softwareYear1: number;
  breakdown: {
    oppstart: number;
    echoSell: number;
    lisens: number;
    jetsonCogs: number;
    echoCogs: number;
    deliveryCogs: number;
    paidToDate: number;
  };
};

function jetsonCogsFor(scale: "low" | "base" | "high"): number {
  if (scale === "low") return sitePackage.jetsonCogsLowNok;
  if (scale === "high") return sitePackage.jetsonCogsHighNok;
  return sitePackage.jetsonCogsBaseNok;
}

export function buildScenario(
  ac: AccountCommercial,
  scale: "low" | "base" | "high"
): DealScenario {
  const sites =
    scale === "low"
      ? ac.sitesLow
      : scale === "high"
        ? ac.sitesHigh
        : ac.sitesBase;

  const lisensYear = sitePackage.lisensMonthNok * 12;
  const oppstart = sitePackage.oppstartNok * sites;
  const echoSell = sitePackage.echoSellNok * sites;
  const lisens = lisensYear * sites;
  const jetsonCogs = jetsonCogsFor(scale) * sites;
  const echoCogs = sitePackage.echoCogsNok * sites;
  const deliveryCogs = Math.round(
    (sitePackage.oppstartNok - sitePackage.echoSellNok) *
      sitePackage.oppstartDeliveryCogsRatio *
      sites
  );
  const paidToDate = ac.paidToDateNok ?? 0;

  // Live-customer invoice override (e.g. Veolia PET Norge) — leave others on site package.
  if (ac.invoiceOverride) {
    const revenueYear1 = ac.invoiceOverride.year1Nok;
    const recurring = ac.invoiceOverride.recurringYearNok;
    const oneOff = ac.invoiceOverride.lines
      .filter((l) => l.amountNok !== recurring)
      .reduce((n, l) => n + l.amountNok, 0);
    const revenueYear3Cumulative = revenueYear1 + recurring * 2;
    const cogsYear1 = jetsonCogs + echoCogs + deliveryCogs;
    const grossMarginYear1 =
      revenueYear1 === 0 ? 0 : (revenueYear1 - cogsYear1) / revenueYear1;
    return {
      sites,
      cameras: sitePackage.camerasIncluded * sites,
      revenueYear1,
      revenueYear3Cumulative,
      cogsYear1,
      grossMarginYear1,
      hardwareCogsYear1: jetsonCogs + echoCogs,
      softwareYear1: recurring,
      breakdown: {
        oppstart: oneOff,
        echoSell: 0,
        lisens: recurring,
        jetsonCogs,
        echoCogs,
        deliveryCogs,
        paidToDate,
      },
    };
  }

  const revenueYear1 = oppstart + lisens;
  const revenueYear3Cumulative = revenueYear1 + lisens * 2;
  const cogsYear1 = jetsonCogs + echoCogs + deliveryCogs;
  const grossMarginYear1 =
    revenueYear1 === 0 ? 0 : (revenueYear1 - cogsYear1) / revenueYear1;

  return {
    sites,
    cameras: sitePackage.camerasIncluded * sites,
    revenueYear1,
    revenueYear3Cumulative,
    cogsYear1,
    grossMarginYear1,
    hardwareCogsYear1: jetsonCogs + echoCogs,
    softwareYear1: lisens,
    breakdown: {
      oppstart,
      echoSell,
      lisens,
      jetsonCogs,
      echoCogs,
      deliveryCogs,
      paidToDate,
    },
  };
}

export type AccountRevenue = {
  companyId: string;
  brand: string;
  priority: Priority;
  winProb: number;
  commercial: AccountCommercial;
  low: DealScenario;
  base: DealScenario;
  high: DealScenario;
  expectedYear1: number;
  expectedYear3: number;
  paidToDateNok: number;
};

export function getAccountRevenue(
  companyId: string
): AccountRevenue | undefined {
  return portfolio.accounts.find((a) => a.companyId === companyId);
}

function buildAccountRevenue(ac: AccountCommercial): AccountRevenue {
  const plan = accountPlans.find((p) => p.companyId === ac.companyId)!;
  const company = getCompany(ac.companyId)!;
  // Pricing is per operating site — listed sites are the source of truth.
  const operated = Math.max(1, company.sites.length);
  const acSites: AccountCommercial = {
    ...ac,
    sitesLow: Math.min(ac.sitesLow, operated) || 1,
    sitesBase: operated,
    sitesHigh: Math.max(ac.sitesHigh, operated),
  };
  const low = buildScenario(acSites, "low");
  const base = buildScenario(acSites, "base");
  const high = buildScenario(acSites, "high");
  const winProb =
    company.relationship === "customer" ? 1 : sitePackage.winProb[plan.priority];
  return {
    companyId: ac.companyId,
    brand: company.brand,
    priority: plan.priority,
    winProb,
    commercial: acSites,
    low,
    base,
    high,
    expectedYear1: base.revenueYear1 * winProb,
    expectedYear3: base.revenueYear3Cumulative * winProb,
    paidToDateNok: ac.paidToDateNok ?? 0,
  };
}

export const portfolio = (() => {
  const accounts = accountCommercials.map(buildAccountRevenue);
  const sum = (fn: (a: AccountRevenue) => number) =>
    accounts.reduce((n, a) => n + fn(a), 0);

  const ifAllCloseYear1 = sum((a) => a.base.revenueYear1);
  const ifAllCloseYear3 = sum((a) => a.base.revenueYear3Cumulative);
  const ifAllCloseCogsYear1 = sum((a) => a.base.cogsYear1);
  const expectedYear1 = sum((a) => a.expectedYear1);
  const expectedYear3 = sum((a) => a.expectedYear3);
  const hardwareBuyYear1IfAll = sum((a) => a.base.hardwareCogsYear1);
  const expectedHardwareBuy = sum(
    (a) => a.base.hardwareCogsYear1 * a.winProb
  );
  const paidToDateTotal = sum((a) => a.paidToDateNok);

  return {
    accounts,
    sitePackage,
    rates,
    totals: {
      ifAllCloseYear1,
      ifAllCloseYear3,
      ifAllCloseCogsYear1,
      ifAllCloseGrossMargin:
        ifAllCloseYear1 === 0
          ? 0
          : (ifAllCloseYear1 - ifAllCloseCogsYear1) / ifAllCloseYear1,
      expectedYear1,
      expectedYear3,
      hardwareBuyYear1IfAll,
      expectedHardwareBuy,
      paidToDateTotal,
      upsideYear1: sum((a) => a.high.revenueYear1),
      conservativeYear1: sum((a) => a.low.revenueYear1 * a.winProb),
    },
  };
})();

export function formatNok(n: number): string {
  return new Intl.NumberFormat("nb-NO", {
    style: "currency",
    currency: "NOK",
    maximumFractionDigits: 0,
  }).format(Math.round(n));
}

export function formatNokMillions(n: number): string {
  const m = n / 1_000_000;
  return `${m.toLocaleString("nb-NO", { maximumFractionDigits: 1 })} MNOK`;
}

export function describePackage(scenario: DealScenario): string {
  return `${scenario.sites} site${scenario.sites === 1 ? "" : "s"} · Jetson COGS · inntil ${scenario.cameras} cams`;
}

export function describeCompute(scenario: DealScenario): string {
  return describePackage(scenario);
}

export function edgeLabel(_sku: string): string {
  return "NVIDIA Jetson (40–75 kNOK COGS)";
}
