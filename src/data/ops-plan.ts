import { companies, type PlantContact } from "./plant-managers";
import { getAccountPlan, gtm, type Priority } from "./business-plan";
import { getAccountRevenue } from "./commercial";

export type OpsWhen = "now" | "next" | "later";

export type OpsTodo = {
  id: string;
  companyId: string;
  when: OpsWhen;
  /** What you must do. */
  action: string;
  /** Who to contact — name as in plantManagers when possible. */
  contactName: string;
};

export type OpsPhase = {
  id: string;
  title: string;
  goal: string;
  steps: string[];
};

/** Master operational plan — how the whole pipeline runs. */
export const opsPhases: OpsPhase[] = [
  {
    id: "deliver",
    title: "1. Lever kunde",
    goal: "Fetsund brann/røyk i drift — referanse for resten.",
    steps: [
      "Fullfør Veolia PET Norge-leveranse (fakturert 59k + 60k + 44,4k i år).",
      "Kjøp Jetson (40–75k) · Echo i oppstart 120k.",
      "Dokumenter KPI/clips til bruk mot Sverige/RecyPET.",
    ],
  },
  {
    id: "open-a",
    title: "2. Åpne prioritet A",
    goal: "Kort mail / ring → 14 dagers pilot → site-pris.",
    steps: [
      "Stena Holtskogen (Fossum), Sirkula (Fjerdingen), snacks/plast A-kontoer.",
      "Veolia PET Sverige via Beck når Fetsund er klar.",
      "Samme mail-mal: kamera + smerte (jam/søl/røyk).",
    ],
  },
  {
    id: "convert",
    title: "3. Konverter",
    goal: "Oppstart 120k (Echo 55k) + 3 700/mnd årlig.",
    steps: [
      "Jetson kjøpes av Spectr.",
      "Speil til søsteranlegg (multisite) etter hub OK.",
    ],
  },
  {
    id: "b-c",
    title: "4. B- og C-bølge",
    goal: "RecyPET, Isola, Hoff, Lerøy m.fl. når A ruller.",
    steps: [
      "Hold RecyPET/Ostendarp varm etter SE.",
      "Én fabrikk først på flåte-kontoer (Hoff, Isola, Lerøy).",
    ],
  },
];

/**
 * Concrete todos — ordered roughly by when to do them.
 * contactName should match a plantManagers[].name when possible.
 */
export const opsTodos: OpsTodo[] = [
  // NOW — Veolia Norge
  {
    id: "vpn-1",
    companyId: "veolia-pet-norge",
    when: "now",
    action: "Kjør Fetsund brann/røyk-leveranse (oppsett, soner, akseptanse)",
    contactName: "Torben Beck",
  },
  {
    id: "vpn-2",
    companyId: "veolia-pet-norge",
    when: "now",
    action: "Bestill/kjøp Jetson til Fetsund (40–75k COGS)",
    contactName: "Torben Beck",
  },
  {
    id: "vpn-3",
    companyId: "veolia-pet-norge",
    when: "now",
    action: "Oppdater faktiske inntekter/scope når tall er klare",
    contactName: "Torben Beck",
  },
  // NOW — Stena / Sirkula
  {
    id: "stena-1",
    companyId: "stena",
    when: "now",
    action: "Send kort mail: kamera på Holtskogen + jam/brann-smerte",
    contactName: "Tom Roger Fossum",
  },
  {
    id: "sirk-1",
    companyId: "sirkula",
    when: "now",
    action: "Ring/epost — Heggvin brann/jam, foreslå 14 dagers pilot",
    contactName: "Stig Fjerdingen",
  },
  {
    id: "maarud-1",
    companyId: "maarud",
    when: "now",
    action: "Kort mail — kamera på linje + jam/overspill",
    contactName: "My Moen",
  },
  {
    id: "sorchips-1",
    companyId: "sorlandschips",
    when: "now",
    action: "Kort mail — Mjåvann jam/overspill",
    contactName: "Eivind Jokumsen",
  },
  {
    id: "plasto-1",
    companyId: "plasto",
    when: "now",
    action: "Mail — ubemannet natt, jam + brann",
    contactName: "Per Johnny Døving",
  },
  {
    id: "fibo-1",
    companyId: "fibo",
    when: "now",
    action: "Mail — jam mot MES/OEE",
    contactName: "Gunnar Gabrielsen",
  },
  // NEXT — Veolia Sverige + remaining A/B
  {
    id: "vps-1",
    companyId: "veolia-pet-sverige",
    when: "next",
    action: "Be Beck om intro til Norrköping plant lead",
    contactName: "Torben Beck",
  },
  {
    id: "vps-2",
    companyId: "veolia-pet-sverige",
    when: "next",
    action: "Book survey/pilot Norrköping med Fetsund-clips",
    contactName: "Plant / site lead Norrköping",
  },
  {
    id: "stena-2",
    companyId: "stena",
    when: "next",
    action: "Etter Holtskogen: Skien shredder",
    contactName: "Snorre Kolseth",
  },
  {
    id: "stena-3",
    companyId: "stena",
    when: "next",
    action: "Etter Holtskogen: Battery Center (brann)",
    contactName: "Kristoffer Appelgren",
  },
  {
    id: "sirk-2",
    companyId: "sirkula",
    when: "next",
    action: "Koble inn AD ved anskaffelse",
    contactName: "Grethe Olsbye",
  },
  {
    id: "glamox-1",
    companyId: "glamox",
    when: "next",
    action: "Mail — Molde jam + lakk-brann",
    contactName: "Christer Alexander Bjørshol",
  },
  {
    id: "retur-1",
    companyId: "returkraft",
    when: "next",
    action: "Mail — bunker/mottak brann-røyk",
    contactName: "Tore Jan Hodnemyr",
  },
  {
    id: "isola-1",
    companyId: "isola",
    when: "next",
    action: "Mail — velg Eidanger eller Notodden som hub",
    contactName: "Morten Schelver",
  },
  {
    id: "isola-2",
    companyId: "isola",
    when: "next",
    action: "Parallelt: Notodden Platon-fabrikk",
    contactName: "Thor Haakon Dale",
  },
  {
    id: "hoff-1",
    companyId: "hoff",
    when: "next",
    action: "Mail — Gjøvik hub-pilot",
    contactName: "Frode Lien",
  },
  {
    id: "hoff-2",
    companyId: "hoff",
    when: "next",
    action: "Etter Gjøvik: Jæren",
    contactName: "Tove Fjørtoft",
  },
  // LATER
  {
    id: "recy-1",
    companyId: "recypet",
    when: "later",
    action: "Hold Ostendarp varm — RecyPET etter NO+SE",
    contactName: "Jan Ostendarp",
  },
  {
    id: "verd-1",
    companyId: "verdalskalk",
    when: "later",
    action: "Kontakt Tromsdalen + koordiner Franzefoss",
    contactName: "Kjell Ivar Nonset",
  },
  {
    id: "franz-1",
    companyId: "franzefoss",
    when: "later",
    action: "Intro til Eek om felles maskinsyn-standard",
    contactName: "Hanne Markussen Eek",
  },
  {
    id: "franz-2",
    companyId: "franzefoss",
    when: "later",
    action: "Pilot Ballangen eller Hole",
    contactName: "Bent Hugo Jakobsen",
  },
  {
    id: "leroy-1",
    companyId: "leroy",
    when: "later",
    action: "Velg Austevoll eller Hitra — kort mail",
    contactName: "Per Kristian Bjånesøy",
  },
  {
    id: "leroy-2",
    companyId: "leroy",
    when: "later",
    action: "Hitra / Midt-industri",
    contactName: "Pål Kleven",
  },
  {
    id: "oslo-1",
    companyId: "oslo-reg",
    when: "later",
    action: "Intro / assessment Klemetsrud",
    contactName: "Mads Thore Oudmayer",
  },
  {
    id: "finn-1",
    companyId: "finnfjord",
    when: "later",
    action: "Finn driftskontakt via Wintervoll",
    contactName: "Ikke bekreftet",
  },
  {
    id: "stena-4",
    companyId: "stena",
    when: "later",
    action: "Hommelvik i flåte",
    contactName: "Ole Marius Forsland",
  },
];

export const whenLabel: Record<OpsWhen, string> = {
  now: "Nå",
  next: "Neste",
  later: "Senere",
};

export function findContact(
  companyId: string,
  contactName: string
): PlantContact | undefined {
  const company = companies.find((c) => c.id === companyId);
  if (!company) return undefined;
  const exact = company.plantManagers.find((p) => p.name === contactName);
  if (exact) return exact;
  // Cross-company (e.g. Beck for Sverige intro)
  for (const c of companies) {
    const p = c.plantManagers.find((x) => x.name === contactName);
    if (p) return p;
  }
  return undefined;
}

export type EnrichedTodo = OpsTodo & {
  brand: string;
  priority: Priority;
  contact?: PlantContact;
  revenueYear1: number;
};

export function getEnrichedTodos(): EnrichedTodo[] {
  return opsTodos.map((t) => {
    const plan = getAccountPlan(t.companyId);
    const company = companies.find((c) => c.id === t.companyId);
    const rev = getAccountRevenue(t.companyId);
    return {
      ...t,
      brand: company?.brand ?? t.companyId,
      priority: plan?.priority ?? "C",
      contact: findContact(t.companyId, t.contactName),
      revenueYear1: rev?.base.revenueYear1 ?? 0,
    };
  });
}

export function getTodosForCompany(companyId: string): EnrichedTodo[] {
  return getEnrichedTodos().filter((t) => t.companyId === companyId);
}

export function opsSummary() {
  const all = getEnrichedTodos();
  return {
    now: all.filter((t) => t.when === "now").length,
    next: all.filter((t) => t.when === "next").length,
    later: all.filter((t) => t.when === "later").length,
    total: all.length,
    accounts: gtm.pipelineOrder.length,
  };
}
