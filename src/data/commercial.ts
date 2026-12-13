import {
  accountPlans,
  getCompany,
  type Priority,
} from "./business-plan";

/**
 * Simple commercial model — same starting point as Veolia PET
 * brann/røyk-prosjektet (prosjektplan IRIS, ex MVA).
 *
 * Per site:
 * - Etablering 60 000
 * - Årlig lisens + SLA 26 400 (inntil 6 kameraer)
 * - NVIDIA Jetson 50 000 (kunde kjøper 1 per site)
 *
 * Spectr selger ikke kameraer.
 */
export const sitePackage = {
  etableringNok: 60_000,
  lisensYearNok: 26_400,
  /** Max cameras covered by the standard fire/smoke license line. */
  camerasIncluded: 6,
  jetsonSellNok: 50_000,
  /** Spectr landed cost estimate for the Jetson the customer buys. */
  jetsonCogsNok: 42_000,
  /** Internal delivery cost estimate against etablering. */
  etableringCogsRatio: 0.35,
  pilotDays: 14,
  winProb: { A: 0.4, B: 0.25, C: 0.15 } as Record<Priority, number>,
} as const;

/** @deprecated alias — UI/header still mention rates */
export const rates = {
  ...sitePackage,
  pilotCustomerPriceNok: 0,
  softwarePerCameraYearNok: Math.round(
    sitePackage.lisensYearNok / sitePackage.camerasIncluded
  ),
};

export type AccountCommercial = {
  companyId: string;
  /** Sites in low / base / high roll-out. */
  sitesLow: number;
  sitesBase: number;
  sitesHigh: number;
  /** Already invoiced / paid (ex MVA), e.g. Veolia 59k. */
  paidToDateNok?: number;
  /** Short label for the active deal. */
  project?: string;
  notes: string;
};

export const accountCommercials: AccountCommercial[] = [
  {
    companyId: "veolia-pet",
    sitesLow: 1,
    sitesBase: 2,
    sitesHigh: 3,
    paidToDateNok: 59_000,
    project: "Brann/røyk IRIS — Fetsund (nytt) → Norrköping",
    notes:
      "Betalt hittil 59 000 kr. Nytt brann/røyk: etablering 60k + lisens 26,4k/år + Jetson 50k/site. Levering ca. 17–20 jan. Speil samme pakke til Norrköping.",
  },
  {
    companyId: "stena",
    sitesLow: 1,
    sitesBase: 3,
    sitesHigh: 5,
    project: "Holtskogen → Skien / batteri",
    notes: "Samme site-pakke som Veolia. Hub Holtskogen, deretter shredder/batteri.",
  },
  {
    companyId: "sirkula",
    sitesLow: 1,
    sitesBase: 1,
    sitesHigh: 3,
    project: "Heggvin brann/jam",
    notes: "Samme pakke. Start Heggvin, deretter stasjoner.",
  },
  {
    companyId: "maarud",
    sitesLow: 1,
    sitesBase: 1,
    sitesHigh: 2,
    project: "Disenå chips-linje",
    notes: "Samme pakke. Eventuelt Intersnack-søster senere.",
  },
  {
    companyId: "sorlandschips",
    sitesLow: 1,
    sitesBase: 1,
    sitesHigh: 2,
    project: "Mjåvann",
    notes: "Samme pakke.",
  },
  {
    companyId: "plasto",
    sitesLow: 1,
    sitesBase: 1,
    sitesHigh: 1,
    project: "Åndalsnes ubemannet",
    notes: "Samme pakke.",
  },
  {
    companyId: "fibo",
    sitesLow: 1,
    sitesBase: 1,
    sitesHigh: 1,
    project: "Lyngdal",
    notes: "Samme pakke.",
  },
  {
    companyId: "glamox",
    sitesLow: 1,
    sitesBase: 1,
    sitesHigh: 2,
    project: "Molde",
    notes: "Samme pakke. Speil til annen Glamox-fabrikk.",
  },
  {
    companyId: "returkraft",
    sitesLow: 1,
    sitesBase: 1,
    sitesHigh: 2,
    project: "Kristiansand bunker/røyk",
    notes: "Samme pakke.",
  },
  {
    companyId: "isola",
    sitesLow: 1,
    sitesBase: 2,
    sitesHigh: 3,
    project: "Eidanger / Notodden",
    notes: "Samme pakke × fabrikk.",
  },
  {
    companyId: "hoff",
    sitesLow: 1,
    sitesBase: 2,
    sitesHigh: 4,
    project: "Gjøvik → Jæren / Sundnes",
    notes: "Samme pakke × fabrikk.",
  },
  {
    companyId: "verdalskalk",
    sitesLow: 1,
    sitesBase: 2,
    sitesHigh: 3,
    project: "Tromsdalen + Hylla",
    notes: "Samme pakke. Flåte med Franzefoss.",
  },
  {
    companyId: "franzefoss",
    sitesLow: 1,
    sitesBase: 2,
    sitesHigh: 3,
    project: "Ballangen / Hole → Eydehavn",
    notes: "Samme pakke. Flåte med Verdalskalk.",
  },
  {
    companyId: "leroy",
    sitesLow: 1,
    sitesBase: 3,
    sitesHigh: 6,
    project: "Austevoll/Hitra → flåte",
    notes: "Samme pakke × fabrikk.",
  },
  {
    companyId: "oslo-reg",
    sitesLow: 1,
    sitesBase: 2,
    sitesHigh: 3,
    project: "Klemetsrud → Haraldrud/Celsio",
    notes: "Samme pakke.",
  },
  {
    companyId: "finnfjord",
    sitesLow: 1,
    sitesBase: 1,
    sitesHigh: 1,
    project: "Finnsnes",
    notes: "Samme pakke.",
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
    etablering: number;
    lisens: number;
    jetsonSell: number;
    jetsonCogs: number;
    etableringCogs: number;
    paidToDate: number;
  };
};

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

  const etablering = sitePackage.etableringNok * sites;
  const lisens = sitePackage.lisensYearNok * sites;
  const jetsonSell = sitePackage.jetsonSellNok * sites;
  const jetsonCogs = sitePackage.jetsonCogsNok * sites;
  const etableringCogs = Math.round(
    etablering * sitePackage.etableringCogsRatio
  );
  const paidToDate = ac.paidToDateNok ?? 0;

  // Year-1 new contract value (package). Paid-to-date shown separately in UI.
  const revenueYear1 = etablering + lisens + jetsonSell;
  const revenueYear3Cumulative = revenueYear1 + lisens * 2;
  const cogsYear1 = jetsonCogs + etableringCogs;
  const grossMarginYear1 =
    revenueYear1 === 0 ? 0 : (revenueYear1 - cogsYear1) / revenueYear1;

  return {
    sites,
    cameras: sitePackage.camerasIncluded * sites,
    revenueYear1,
    revenueYear3Cumulative,
    cogsYear1,
    grossMarginYear1,
    hardwareCogsYear1: jetsonCogs,
    softwareYear1: lisens,
    breakdown: {
      etablering,
      lisens,
      jetsonSell,
      jetsonCogs,
      etableringCogs,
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
  /** Cash already received (ex MVA). */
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
  const low = buildScenario(ac, "low");
  const base = buildScenario(ac, "base");
  const high = buildScenario(ac, "high");
  const winProb =
    company.relationship === "customer" ? 1 : sitePackage.winProb[plan.priority];
  return {
    companyId: ac.companyId,
    brand: company.brand,
    priority: plan.priority,
    winProb,
    commercial: ac,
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
  return `${scenario.sites} site${scenario.sites === 1 ? "" : "s"} · Jetson ×${scenario.sites} · inntil ${scenario.cameras} cams`;
}

/** Back-compat for older UI imports */
export function describeCompute(scenario: DealScenario): string {
  return describePackage(scenario);
}

export function edgeLabel(_sku: string): string {
  return "NVIDIA Jetson (50 kNOK/site)";
}
