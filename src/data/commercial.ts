import {
  accountPlans,
  getCompany,
  type Priority,
} from "./business-plan";

/** FX used for NVIDIA USD list → NOK planning. Update when FX moves. */
export const USD_NOK = 10.5;

export type EdgeSku =
  | "nano"
  | "orin_nano"
  | "agx_orin"
  | "thor_t4000"
  | "thor_t5000";

export type EdgeCatalogItem = {
  sku: EdgeSku;
  label: string;
  nvidiaListUsd: number;
  nvidiaNote: string;
  /** Landed COGS in NOK: module/kit + carrier + PSU + industrial case (ex VAT). */
  cogsNok: number;
  /** Customer HW sell-through (ex VAT), ~35% markup on landed. */
  sellNok: number;
  camerasPerUnit: string;
  when: string;
};

/**
 * Hardware you must buy to deliver IRIS.
 * NVIDIA list prices as of late 2026 (post July 2026 Jetson price hike).
 * Single-unit distributor prices are used for COGS — not 1KU volume.
 */
export const edgeCatalog: EdgeCatalogItem[] = [
  {
    sku: "nano",
    label: "Jetson Nano",
    nvidiaListUsd: 199,
    nvidiaNote:
      "Nano-modul ~199 USD (1KU+ etter prisøkning). Dev-kit EOL — bruk modul + carrier. Anbefalt kun for veldig små proof-of-concepts; Orin Nano er etterfølger for nye design.",
    cogsNok: Math.round(450 * USD_NOK), // modul + carrier + PSU + case
    sellNok: Math.round(450 * USD_NOK * 1.35),
    camerasPerUnit: "1–4 @ lav FPS",
    when: "Mini-POC / demo-kit hos kunde",
  },
  {
    sku: "orin_nano",
    label: "Jetson Orin Nano (Super)",
    nvidiaListUsd: 399,
    nvidiaNote:
      "Orin Nano Super developer kit list ~249–399 USD. Produksjonsmodul + industri-enclosure høyere.",
    cogsNok: Math.round(550 * USD_NOK),
    sellNok: Math.round(550 * USD_NOK * 1.35),
    camerasPerUnit: "2–8",
    when: "Små anlegg / én linje-pilot",
  },
  {
    sku: "agx_orin",
    label: "Jetson AGX Orin 64GB",
    nvidiaListUsd: 3499,
    nvidiaNote:
      "AGX Orin 64GB developer kit 3 499 USD (NVIDIA Marketplace 2026). Modul 64GB 1KU+ ~2 999 USD — enkeltstykk + carrier typisk høyere.",
    cogsNok: Math.round(4200 * USD_NOK),
    sellNok: Math.round(4200 * USD_NOK * 1.35),
    camerasPerUnit: "8–25 (IRIS default)",
    when: "Standard plant edge — jam + overspill + brann/røyk",
  },
  {
    sku: "thor_t4000",
    label: "Jetson Thor T4000",
    nvidiaListUsd: 2999,
    nvidiaNote:
      "T4000 modul 2 999 USD (1KU+). Enkeltstykk/distributor + carrier budsjetteres høyere (~4 500 USD landed).",
    cogsNok: Math.round(4500 * USD_NOK),
    sellNok: Math.round(4500 * USD_NOK * 1.35),
    camerasPerUnit: "15–40",
    when: "Tung prosess / flere skills samtidig",
  },
  {
    sku: "thor_t5000",
    label: "Jetson Thor T5000 / AGX Thor",
    nvidiaListUsd: 5499,
    nvidiaNote:
      "AGX Thor developer kit 5 499 USD. T5000 modul 4 999 USD (1KU+). Flagship multi-site hub.",
    cogsNok: Math.round(6500 * USD_NOK),
    sellNok: Math.round(6500 * USD_NOK * 1.35),
    camerasPerUnit: "25–60+",
    when: "Konsern-hub / mange strømmer (f.eks. Lerøy flåte-node)",
  },
];

export const edgeBySku = Object.fromEntries(
  edgeCatalog.map((e) => [e.sku, e])
) as Record<EdgeSku, EdgeCatalogItem>;

/** Shared commercial rates (ex VAT, NOK). */
export const rates = {
  cameraSellNok: 5_500,
  cameraCogsNok: 3_200,
  /** Share of cameras sold by us vs customer-owned. */
  cameraAttachRate: 0.6,
  installPerCameraNok: 4_500,
  softwarePerCameraYearNok: 22_000,
  pilotServicesNok: 85_000,
  /** Delivery cost share of services (people/travel). */
  servicesCogsRatio: 0.4,
  winProb: { A: 0.4, B: 0.25, C: 0.15 } as Record<Priority, number>,
};

export type AccountCommercial = {
  companyId: string;
  camerasLow: number;
  camerasBase: number;
  camerasHigh: number;
  edgeSku: EdgeSku;
  edgeCountBase: number;
  /** Optional second SKU for hybrid fleets (e.g. Thor hub + Orin sites). */
  secondaryEdgeSku?: EdgeSku;
  secondaryEdgeCount?: number;
  notes: string;
};

export const accountCommercials: AccountCommercial[] = [
  {
    companyId: "maarud",
    camerasLow: 8,
    camerasBase: 14,
    camerasHigh: 20,
    edgeSku: "agx_orin",
    edgeCountBase: 1,
    notes: "Én AGX Orin for full fabrikk; Nano kun til desk-demo.",
  },
  {
    companyId: "sorlandschips",
    camerasLow: 4,
    camerasBase: 8,
    camerasHigh: 12,
    edgeSku: "orin_nano",
    edgeCountBase: 1,
    notes: "Start Orin Nano; oppgrader til AGX Orin ved full jam+røyk.",
  },
  {
    companyId: "plasto",
    camerasLow: 6,
    camerasBase: 10,
    camerasHigh: 15,
    edgeSku: "agx_orin",
    edgeCountBase: 1,
    notes: "Ubemannet natt → AGX Orin for jam + brann samtidig.",
  },
  {
    companyId: "fibo",
    camerasLow: 6,
    camerasBase: 11,
    camerasHigh: 16,
    edgeSku: "agx_orin",
    edgeCountBase: 1,
    notes: "Standard plant edge.",
  },
  {
    companyId: "glamox",
    camerasLow: 10,
    camerasBase: 18,
    camerasHigh: 25,
    edgeSku: "agx_orin",
    edgeCountBase: 1,
    notes: "Montasje + lakk; AGX Orin. Thor hvis hele Molde-campus.",
  },
  {
    companyId: "returkraft",
    camerasLow: 6,
    camerasBase: 12,
    camerasHigh: 20,
    edgeSku: "agx_orin",
    edgeCountBase: 1,
    notes: "Bunker/mottak — AGX Orin; Thor hvis multi-anlegg Agder senere.",
  },
  {
    companyId: "isola",
    camerasLow: 12,
    camerasBase: 20,
    camerasHigh: 30,
    edgeSku: "agx_orin",
    edgeCountBase: 2,
    notes: "Én AGX Orin per fabrikk (Eidanger + Notodden).",
  },
  {
    companyId: "hoff",
    camerasLow: 16,
    camerasBase: 32,
    camerasHigh: 50,
    edgeSku: "agx_orin",
    edgeCountBase: 3,
    secondaryEdgeSku: "orin_nano",
    secondaryEdgeCount: 1,
    notes: "3× AGX Orin på hovedfabrikker + Orin Nano på minste site.",
  },
  {
    companyId: "verdalskalk",
    camerasLow: 12,
    camerasBase: 22,
    camerasHigh: 40,
    edgeSku: "agx_orin",
    edgeCountBase: 2,
    notes: "Tromsdalen + Hylla/havn — 2 edges; utendørs-kameraer driver volum.",
  },
  {
    companyId: "leroy",
    camerasLow: 30,
    camerasBase: 60,
    camerasHigh: 120,
    edgeSku: "thor_t5000",
    edgeCountBase: 1,
    secondaryEdgeSku: "agx_orin",
    secondaryEdgeCount: 3,
    notes:
      "1× Thor T5000 som region-hub + 3× AGX Orin på Austevoll/Hitra/Skjervøy (base). Upside = flere whitefish-sites.",
  },
  {
    companyId: "oslo-reg",
    camerasLow: 12,
    camerasBase: 24,
    camerasHigh: 40,
    edgeSku: "agx_orin",
    edgeCountBase: 2,
    notes: "REG sortering + Celsio WtE — to separate edges/avtaler.",
  },
  {
    companyId: "finnfjord",
    camerasLow: 8,
    camerasBase: 16,
    camerasHigh: 25,
    edgeSku: "thor_t4000",
    edgeCountBase: 1,
    notes: "Tung smelte/energi — Thor T4000; Nano kun lab.",
  },
  {
    companyId: "stena",
    camerasLow: 16,
    camerasBase: 36,
    camerasHigh: 80,
    edgeSku: "agx_orin",
    edgeCountBase: 2,
    secondaryEdgeSku: "thor_t4000",
    secondaryEdgeCount: 1,
    notes:
      "2× AGX Orin (Holtskogen + Skien) + 1× Thor T4000 som batteri/shredder-hub i base. Upside = flere filialer.",
  },
  {
    companyId: "franzefoss",
    camerasLow: 10,
    camerasBase: 20,
    camerasHigh: 40,
    edgeSku: "agx_orin",
    edgeCountBase: 2,
    secondaryEdgeSku: "orin_nano",
    secondaryEdgeCount: 1,
    notes:
      "2× AGX Orin på hovedverk + Orin Nano på minste site. Koordiner med Verdalskalk-flåte.",
  },
  {
    companyId: "sirkula",
    camerasLow: 4,
    camerasBase: 10,
    camerasHigh: 18,
    edgeSku: "agx_orin",
    edgeCountBase: 1,
    notes: "Én AGX Orin på Heggvin; Orin Nano mulig på mindre stasjon senere.",
  },
];

export type DealScenario = {
  cameras: number;
  edgeUnits: { sku: EdgeSku; count: number }[];
  revenueYear1: number;
  revenueYear3Cumulative: number;
  cogsYear1: number;
  grossMarginYear1: number;
  hardwareCogsYear1: number;
  softwareYear1: number;
  breakdown: {
    edgeSell: number;
    cameraSell: number;
    install: number;
    pilot: number;
    software: number;
    edgeCogs: number;
    cameraCogs: number;
    servicesCogs: number;
  };
};

function edgeUnitsFor(
  ac: AccountCommercial,
  scale: "low" | "base" | "high"
): { sku: EdgeSku; count: number }[] {
  const mult = scale === "low" ? 0.7 : scale === "high" ? 1.3 : 1;
  const primary = Math.max(
    1,
    Math.round(ac.edgeCountBase * (scale === "low" ? 0.7 : scale === "high" ? 1.2 : 1))
  );
  const units: { sku: EdgeSku; count: number }[] = [
    { sku: ac.edgeSku, count: primary },
  ];
  if (ac.secondaryEdgeSku && ac.secondaryEdgeCount) {
    const sec = Math.max(
      scale === "low" ? 0 : 1,
      Math.round(ac.secondaryEdgeCount * mult)
    );
    if (sec > 0) units.push({ sku: ac.secondaryEdgeSku, count: sec });
  }
  return units;
}

export function buildScenario(
  ac: AccountCommercial,
  scale: "low" | "base" | "high"
): DealScenario {
  const cameras =
    scale === "low"
      ? ac.camerasLow
      : scale === "high"
        ? ac.camerasHigh
        : ac.camerasBase;
  const edgeUnits = edgeUnitsFor(ac, scale);
  const soldCams = Math.round(cameras * rates.cameraAttachRate);

  let edgeSell = 0;
  let edgeCogs = 0;
  for (const u of edgeUnits) {
    const item = edgeBySku[u.sku];
    edgeSell += item.sellNok * u.count;
    edgeCogs += item.cogsNok * u.count;
  }

  const cameraSell = soldCams * rates.cameraSellNok;
  const cameraCogs = soldCams * rates.cameraCogsNok;
  const install = Math.round(cameras * rates.installPerCameraNok * 0.7);
  const pilot = rates.pilotServicesNok;
  const software = cameras * rates.softwarePerCameraYearNok;
  const servicesCogs = Math.round(
    (install + pilot) * rates.servicesCogsRatio
  );

  const revenueYear1 = edgeSell + cameraSell + install + pilot + software;
  const revenueYear3Cumulative = revenueYear1 + software * 2;
  const cogsYear1 = edgeCogs + cameraCogs + servicesCogs;
  const grossMarginYear1 =
    revenueYear1 === 0 ? 0 : (revenueYear1 - cogsYear1) / revenueYear1;

  return {
    cameras,
    edgeUnits,
    revenueYear1,
    revenueYear3Cumulative,
    cogsYear1,
    grossMarginYear1,
    hardwareCogsYear1: edgeCogs + cameraCogs,
    softwareYear1: software,
    breakdown: {
      edgeSell,
      cameraSell,
      install,
      pilot,
      software,
      edgeCogs,
      cameraCogs,
      servicesCogs,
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
};

export function getAccountRevenue(companyId: string): AccountRevenue | undefined {
  return portfolio.accounts.find((a) => a.companyId === companyId);
}

function buildAccountRevenue(ac: AccountCommercial): AccountRevenue {
  const plan = accountPlans.find((p) => p.companyId === ac.companyId)!;
  const company = getCompany(ac.companyId)!;
  const low = buildScenario(ac, "low");
  const base = buildScenario(ac, "base");
  const high = buildScenario(ac, "high");
  const winProb = rates.winProb[plan.priority];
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
  const expectedHardwareBuy =
    sum((a) => a.base.hardwareCogsYear1 * a.winProb);

  return {
    accounts,
    fx: USD_NOK,
    rates,
    totals: {
      ifAllCloseYear1,
      ifAllCloseYear3,
      ifAllCloseCogsYear1,
      ifAllCloseGrossMargin:
        (ifAllCloseYear1 - ifAllCloseCogsYear1) / ifAllCloseYear1,
      expectedYear1,
      expectedYear3,
      hardwareBuyYear1IfAll,
      expectedHardwareBuy,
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

export function edgeLabel(sku: EdgeSku): string {
  return edgeBySku[sku].label;
}
