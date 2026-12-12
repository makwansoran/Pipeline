import {
  accountPlans,
  getCompany,
  type Priority,
} from "./business-plan";

/** FX used for NVIDIA USD list → NOK planning. Update when FX moves. */
export const USD_NOK = 10.5;

/**
 * Spectr sells software (IRIS) + Echo hardware.
 * Cameras are always the customer's existing plant cameras — never sold by Spectr.
 *
 * Compute path (spectr.no + product reality):
 * - Echo has a Raspberry Pi on board → can run vision models for 1–2 cameras.
 * - Larger sites: Echo + NVIDIA Jetson for IRIS (AGX Orin default on spectr.no/iris).
 */
export type ComputeSku =
  | "echo_rpi"
  | "nano"
  | "orin_nano"
  | "agx_orin"
  | "thor_t4000"
  | "thor_t5000";

export type HardwareCatalogItem = {
  sku: ComputeSku;
  label: string;
  kind: "echo" | "jetson";
  nvidiaListUsd?: number;
  note: string;
  /** Landed COGS in NOK (ex VAT). */
  cogsNok: number;
  /** Customer sell-through (ex VAT). */
  sellNok: number;
  camerasSupported: string;
  when: string;
};

export const hardwareCatalog: HardwareCatalogItem[] = [
  {
    sku: "echo_rpi",
    label: "Echo (RPi on-board)",
    kind: "echo",
    note:
      "Spectr Echo: radio bridge (VHF/UHF/DMR) + agentic voice. Raspberry Pi inside runs vision for 1–2 customer cameras. See spectr.no/echo.",
    // Planning assumption — no public list price; radio+Pi+chassis BOM + margin.
    cogsNok: 28_000,
    sellNok: 65_000,
    camerasSupported: "1–2 (vision on RPi) + radio for any IRIS site",
    when: "All deals include Echo. Solo compute when only 1–2 cameras.",
  },
  {
    sku: "nano",
    label: "Jetson Nano",
    kind: "jetson",
    nvidiaListUsd: 199,
    note:
      "Legacy / POC Jetson. Early Spectr builds used Nano; prefer Orin for new IRIS plants. Module ~199 USD + carrier.",
    cogsNok: Math.round(450 * USD_NOK),
    sellNok: Math.round(450 * USD_NOK * 1.35),
    camerasSupported: "1–4 @ lav load",
    when: "Kun spesielle POC — Echo RPi dekker 1–2 cams.",
  },
  {
    sku: "orin_nano",
    label: "Jetson Orin Nano (Super)",
    kind: "jetson",
    nvidiaListUsd: 399,
    note: "Mellomnivå IRIS-compute når Echo RPi ikke strekker til, men full AGX Orin er overkill.",
    cogsNok: Math.round(550 * USD_NOK),
    sellNok: Math.round(550 * USD_NOK * 1.35),
    camerasSupported: "3–8",
    when: "Små anlegg over 2 kameraer",
  },
  {
    sku: "agx_orin",
    label: "Jetson AGX Orin 64GB",
    kind: "jetson",
    nvidiaListUsd: 3499,
    note:
      "IRIS default on spectr.no/iris — «Every plant gets its own on-site computer … Jetson AGX Orin». Kit ~3 499 USD (2026).",
    cogsNok: Math.round(4200 * USD_NOK),
    sellNok: Math.round(4200 * USD_NOK * 1.35),
    camerasSupported: "8–25",
    when: "Standard plant IRIS + Echo",
  },
  {
    sku: "thor_t4000",
    label: "Jetson Thor T4000",
    kind: "jetson",
    nvidiaListUsd: 2999,
    note: "Tung multi-stream / flere skills. 1KU+ ~2 999 USD; enkeltstykk + carrier høyere.",
    cogsNok: Math.round(4500 * USD_NOK),
    sellNok: Math.round(4500 * USD_NOK * 1.35),
    camerasSupported: "15–40",
    when: "Store / tunge anlegg",
  },
  {
    sku: "thor_t5000",
    label: "Jetson Thor T5000",
    kind: "jetson",
    nvidiaListUsd: 5499,
    note: "Flagship hub. AGX Thor kit ~5 499 USD.",
    cogsNok: Math.round(6500 * USD_NOK),
    sellNok: Math.round(6500 * USD_NOK * 1.35),
    camerasSupported: "25–60+",
    when: "Konsern-hub / mange strømmer",
  },
];

/** @deprecated use hardwareCatalog — kept as alias for older imports */
export const edgeCatalog = hardwareCatalog;

export const hardwareBySku = Object.fromEntries(
  hardwareCatalog.map((e) => [e.sku, e])
) as Record<ComputeSku, HardwareCatalogItem>;

/** @deprecated */
export const edgeBySku = hardwareBySku;

export type EdgeSku = ComputeSku;

/** Shared commercial rates (ex VAT, NOK). Spectr does not sell cameras. */
export const rates = {
  /** IRIS software license per customer camera stream / year. */
  softwarePerCameraYearNok: 22_000,
  /** Site integration / commissioning (per connected camera), billed after pilot converts. */
  integrationPerCameraNok: 3_500,
  /** Customer-facing pilot is free. */
  pilotCustomerPriceNok: 0,
  pilotDays: 14,
  /**
   * Internal cost Spectr absorbs during free pilot (travel/setup) — not billed.
   * Kept low; full integration billed on conversion.
   */
  pilotAbsorbedCogsNok: 25_000,
  servicesCogsRatio: 0.4,
  winProb: { A: 0.4, B: 0.25, C: 0.15 } as Record<Priority, number>,
};

export type AccountCommercial = {
  companyId: string;
  /** Customer-owned cameras IRIS/Echo will connect to (not sold). */
  camerasLow: number;
  camerasBase: number;
  camerasHigh: number;
  /** Echo units sold (almost always ≥1). */
  echoCountBase: number;
  /**
   * Extra Jetson compute when camerasBase > 2.
   * Omit / empty for Echo-only (1–2 cam) sites.
   */
  jetsonSku?: Exclude<ComputeSku, "echo_rpi">;
  jetsonCountBase?: number;
  secondaryJetsonSku?: Exclude<ComputeSku, "echo_rpi">;
  secondaryJetsonCount?: number;
  notes: string;
};

export const accountCommercials: AccountCommercial[] = [
  {
    companyId: "stena",
    camerasLow: 16,
    camerasBase: 36,
    camerasHigh: 80,
    echoCountBase: 3,
    jetsonSku: "agx_orin",
    jetsonCountBase: 2,
    secondaryJetsonSku: "thor_t4000",
    secondaryJetsonCount: 1,
    notes:
      "Kunde-kameraer. 3× Echo + 2× AGX Orin + Thor-hub. Holtskogen/Skien/batteri.",
  },
  {
    companyId: "sirkula",
    camerasLow: 2,
    camerasBase: 6,
    camerasHigh: 12,
    echoCountBase: 1,
    jetsonSku: "agx_orin",
    jetsonCountBase: 1,
    notes:
      "Starter gjerne Echo+RPi på 1–2 soner; AGX Orin når Heggvin skaleres. Kunde-kameraer.",
  },
  {
    companyId: "maarud",
    camerasLow: 8,
    camerasBase: 14,
    camerasHigh: 20,
    echoCountBase: 1,
    jetsonSku: "agx_orin",
    jetsonCountBase: 1,
    notes: "1× Echo + 1× AGX Orin. Kameraer på anlegg — Spectr selger ikke kamera.",
  },
  {
    companyId: "sorlandschips",
    camerasLow: 2,
    camerasBase: 6,
    camerasHigh: 10,
    echoCountBase: 1,
    jetsonSku: "orin_nano",
    jetsonCountBase: 1,
    notes:
      "Pilot kan starte Echo-only (1–2 cams på RPi); Orin Nano når >2 strømmer.",
  },
  {
    companyId: "plasto",
    camerasLow: 4,
    camerasBase: 8,
    camerasHigh: 12,
    echoCountBase: 1,
    jetsonSku: "agx_orin",
    jetsonCountBase: 1,
    notes: "Echo + AGX Orin for ubemannet natt (jam + brann).",
  },
  {
    companyId: "fibo",
    camerasLow: 6,
    camerasBase: 10,
    camerasHigh: 14,
    echoCountBase: 1,
    jetsonSku: "agx_orin",
    jetsonCountBase: 1,
    notes: "Echo + AGX Orin. Kunde-kameraer inn i IRIS.",
  },
  {
    companyId: "glamox",
    camerasLow: 10,
    camerasBase: 16,
    camerasHigh: 24,
    echoCountBase: 1,
    jetsonSku: "agx_orin",
    jetsonCountBase: 1,
    notes: "Echo + AGX Orin (montasje + lakk).",
  },
  {
    companyId: "returkraft",
    camerasLow: 6,
    camerasBase: 10,
    camerasHigh: 16,
    echoCountBase: 1,
    jetsonSku: "agx_orin",
    jetsonCountBase: 1,
    notes: "Echo + AGX Orin for bunker/mottak brann-røyk.",
  },
  {
    companyId: "isola",
    camerasLow: 10,
    camerasBase: 16,
    camerasHigh: 24,
    echoCountBase: 2,
    jetsonSku: "agx_orin",
    jetsonCountBase: 2,
    notes: "Echo + AGX Orin per fabrikk (Eidanger, Notodden).",
  },
  {
    companyId: "hoff",
    camerasLow: 12,
    camerasBase: 24,
    camerasHigh: 40,
    echoCountBase: 3,
    jetsonSku: "agx_orin",
    jetsonCountBase: 3,
    notes: "Echo + AGX Orin per hovedfabrikk. Multi-site SW på kunde-kameraer.",
  },
  {
    companyId: "verdalskalk",
    camerasLow: 10,
    camerasBase: 18,
    camerasHigh: 30,
    echoCountBase: 2,
    jetsonSku: "agx_orin",
    jetsonCountBase: 2,
    notes: "Echo + AGX Orin. Flåte med Franzefoss.",
  },
  {
    companyId: "franzefoss",
    camerasLow: 8,
    camerasBase: 16,
    camerasHigh: 28,
    echoCountBase: 2,
    jetsonSku: "agx_orin",
    jetsonCountBase: 2,
    notes: "Echo + AGX Orin på verk. Koordiner Verdalskalk.",
  },
  {
    companyId: "leroy",
    camerasLow: 24,
    camerasBase: 48,
    camerasHigh: 90,
    echoCountBase: 4,
    jetsonSku: "thor_t5000",
    jetsonCountBase: 1,
    secondaryJetsonSku: "agx_orin",
    secondaryJetsonCount: 3,
    notes: "Echo-flåte + Thor-hub + AGX Orin per site. Kun SW + HW — ikke kamera.",
  },
  {
    companyId: "oslo-reg",
    camerasLow: 10,
    camerasBase: 18,
    camerasHigh: 30,
    echoCountBase: 2,
    jetsonSku: "agx_orin",
    jetsonCountBase: 2,
    notes: "REG + Celsio: Echo + AGX Orin hver. Kommunale kameraer.",
  },
  {
    companyId: "finnfjord",
    camerasLow: 6,
    camerasBase: 12,
    camerasHigh: 20,
    echoCountBase: 1,
    jetsonSku: "thor_t4000",
    jetsonCountBase: 1,
    notes: "Echo + Thor T4000. Kunde-kameraer.",
  },
  {
    companyId: "veolia-pet-norge",
    camerasLow: 6,
    camerasBase: 12,
    camerasHigh: 20,
    echoCountBase: 1,
    jetsonSku: "agx_orin",
    jetsonCountBase: 1,
    notes:
      "CLOSA KUNDE (Fetsund). Placeholder-kameraer/HW til du gir faktiske inntekter og scope — tallene her er ikke endelige.",
  },
  {
    companyId: "veolia-pet-svenska",
    camerasLow: 8,
    camerasBase: 14,
    camerasHigh: 24,
    echoCountBase: 1,
    jetsonSku: "agx_orin",
    jetsonCountBase: 1,
    notes:
      "Neste site etter Fetsund. Echo + AGX Orin. Speil Norge-oppsett; kunde-kameraer.",
  },
];

export type DealScenario = {
  cameras: number;
  echoCount: number;
  jetsonUnits: { sku: ComputeSku; count: number }[];
  revenueYear1: number;
  revenueYear3Cumulative: number;
  cogsYear1: number;
  grossMarginYear1: number;
  hardwareCogsYear1: number;
  softwareYear1: number;
  breakdown: {
    echoSell: number;
    jetsonSell: number;
    integration: number;
    /** Always 0 — pilot is gratis 14 dager. */
    pilot: number;
    software: number;
    echoCogs: number;
    jetsonCogs: number;
    servicesCogs: number;
    pilotAbsorbedCogs: number;
  };
};

function jetsonUnitsFor(
  ac: AccountCommercial,
  scale: "low" | "base" | "high",
  cameras: number
): { sku: ComputeSku; count: number }[] {
  // 1–2 cameras: Echo RPi runs models — no Jetson required.
  if (cameras <= 2) return [];

  const units: { sku: ComputeSku; count: number }[] = [];
  if (ac.jetsonSku && ac.jetsonCountBase) {
    const n = Math.max(
      1,
      Math.round(
        ac.jetsonCountBase *
          (scale === "low" ? 0.7 : scale === "high" ? 1.2 : 1)
      )
    );
    units.push({ sku: ac.jetsonSku, count: n });
  }
  if (ac.secondaryJetsonSku && ac.secondaryJetsonCount && scale !== "low") {
    const n = Math.max(
      1,
      Math.round(
        ac.secondaryJetsonCount * (scale === "high" ? 1.2 : 1)
      )
    );
    units.push({ sku: ac.secondaryJetsonSku, count: n });
  }
  // Fallback if somehow >2 cams but no jetson configured
  if (units.length === 0) {
    units.push({ sku: "agx_orin", count: 1 });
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

  const echoCount = Math.max(
    1,
    Math.round(
      ac.echoCountBase *
        (scale === "low" ? 0.7 : scale === "high" ? 1.2 : 1)
    )
  );

  const jetsonUnits = jetsonUnitsFor(ac, scale, cameras);
  const echo = hardwareBySku.echo_rpi;

  let jetsonSell = 0;
  let jetsonCogs = 0;
  for (const u of jetsonUnits) {
    const item = hardwareBySku[u.sku];
    jetsonSell += item.sellNok * u.count;
    jetsonCogs += item.cogsNok * u.count;
  }

  const echoSell = echo.sellNok * echoCount;
  const echoCogs = echo.cogsNok * echoCount;
  const integration = Math.round(
    cameras * rates.integrationPerCameraNok * 0.7
  );
  const pilot = rates.pilotCustomerPriceNok; // gratis
  const pilotAbsorbedCogs = rates.pilotAbsorbedCogsNok;
  const software = cameras * rates.softwarePerCameraYearNok;
  const servicesCogs =
    Math.round(integration * rates.servicesCogsRatio) + pilotAbsorbedCogs;

  // Year-1 = paid conversion after free 14-day pilot (no pilot fee).
  const revenueYear1 = echoSell + jetsonSell + integration + software;
  const revenueYear3Cumulative = revenueYear1 + software * 2;
  const cogsYear1 = echoCogs + jetsonCogs + servicesCogs;
  const grossMarginYear1 =
    revenueYear1 === 0 ? 0 : (revenueYear1 - cogsYear1) / revenueYear1;

  return {
    cameras,
    echoCount,
    jetsonUnits,
    revenueYear1,
    revenueYear3Cumulative,
    cogsYear1,
    grossMarginYear1,
    hardwareCogsYear1: echoCogs + jetsonCogs,
    softwareYear1: software,
    breakdown: {
      echoSell,
      jetsonSell,
      integration,
      pilot,
      software,
      echoCogs,
      jetsonCogs,
      servicesCogs,
      pilotAbsorbedCogs,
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
  // Closed customers count at 100 %; pipeline uses priority win-rates.
  const winProb =
    company.relationship === "customer" ? 1 : rates.winProb[plan.priority];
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
  const expectedHardwareBuy = sum(
    (a) => a.base.hardwareCogsYear1 * a.winProb
  );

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

export function edgeLabel(sku: ComputeSku): string {
  return hardwareBySku[sku].label;
}

export function describeCompute(scenario: DealScenario): string {
  const parts = [`${scenario.echoCount}× Echo`];
  for (const u of scenario.jetsonUnits) {
    parts.push(`${u.count}× ${edgeLabel(u.sku)}`);
  }
  if (scenario.cameras <= 2 && scenario.jetsonUnits.length === 0) {
    parts.push("(vision på Echo RPi)");
  }
  return parts.join(" + ");
}
