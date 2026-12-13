import fs from "fs";
import { companies, type PlantContact } from "../src/data/plant-managers";
import {
  useCaseLabel,
  getAccountPlan,
  type AccountPlan,
} from "../src/data/business-plan";
import { revenuePerSiteYear1, formatNok } from "../src/data/commercial";

/** One sellable site row: hub site + one contact + one year-1 package. */
type SiteRow = {
  site: string;
  company: string;
  sector: string;
  location: string;
  contact: string;
  title: string;
  email: string;
  phone: string;
  linkedin: string;
  pilot: string;
  saleYear1: string;
  useCase: string;
  nextStep: string;
  priority: string;
};

const sale = formatNok(revenuePerSiteYear1());

function esc(v: string | undefined | null): string {
  if (v === undefined || v === null) return "";
  return String(v).replace(/\r?\n/g, " ").replace(/\t/g, " ");
}

function norm(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function pickContact(
  managers: PlantContact[],
  plan: AccountPlan | undefined,
  hubSite: string,
): PlantContact | undefined {
  if (!managers.length) return undefined;

  const entry = plan?.entryContact ?? "";
  const entryFirst = entry.split(/[/,]/)[0]?.trim() ?? "";

  // Prefer contact whose name is in entryContact
  if (entryFirst) {
    const byName = managers.find((m) =>
      norm(entry).includes(norm(m.name.split(" ")[0] ?? "")),
    );
    if (byName) return byName;
    const byFull = managers.find((m) =>
      norm(entry).includes(norm(m.name)),
    );
    if (byFull) return byFull;
  }

  // Prefer contact matching hub site
  const hub = norm(hubSite);
  const bySite = managers.find((m) => {
    const ms = norm(m.site);
    return (
      ms.includes(hub) ||
      hub.includes(ms) ||
      hub.split(" ").some((w) => w.length > 3 && ms.includes(w))
    );
  });
  if (bySite) return bySite;

  // Skip pure HQ / konsern / Germany / innsamling when possible
  const plantish = managers.find(
    (m) =>
      !/konsern|germany|hq|overordnet|innsamling|styret/i.test(m.site) &&
      !/daglig leder|styrets/i.test(m.title),
  );
  return plantish ?? managers[0];
}

/** Canonical sellable hub per account — short site name for the sheet. */
const HUB_SITE: Record<string, string> = {
  maarud: "Disenå",
  returkraft: "Kristiansand",
  sorlandschips: "Mjåvann",
  verdalskalk: "Tromsdalen",
  plasto: "Åndalsnes",
  glamox: "Molde",
  fibo: "Lyngdal",
  isola: "Eidanger",
  finnfjord: "Finnsnes",
  hoff: "Gjøvik",
  leroy: "Austevoll",
  "oslo-reg": "Klemetsrud",
  sirkula: "Heggvin",
  franzefoss: "Ballangen",
  stena: "Holtskogen",
  "veolia-pet-norge": "Fetsund",
  "veolia-pet-sverige": "Norrköping",
  recypet: "Frauenfeld",
};

function hubFor(companyId: string, plan: AccountPlan | undefined, sites: string[]): string {
  if (HUB_SITE[companyId]) return HUB_SITE[companyId];
  const raw = plan?.multisite.hubSite ?? sites[0] ?? "";
  return raw
    .replace(/\s*[—–-].*$/, "")
    .replace(/\s+eller\s+.*/i, "")
    .replace(/\s*\(.*\)\s*$/, "")
    .trim() || sites[0] || raw;
}

function locationFor(
  companySites: string[],
  hub: string,
  address?: string,
): string {
  const nHub = norm(hub);
  const match = companySites.find((s) => {
    const ns = norm(s);
    return ns.includes(nHub) || nHub.includes(ns.split(" ")[0] ?? "");
  });
  if (match) return match;
  if (address) return address;
  return hub;
}

const rows: SiteRow[] = [];

for (const c of companies) {
  const plan = getAccountPlan(c.id);
  if (!plan) continue;

  const hub = hubFor(c.id, plan, c.sites);
  const contact = pickContact(c.plantManagers, plan, hub);

  const isCustomer =
    c.relationship === "customer" ||
    (plan.pilotScope?.toLowerCase().includes("ingen ny") ?? false);

  const pilot = isCustomer
    ? "Kunde — ingen ny gratis-pilot"
    : "Ikke gjennomført";

  const useCase = plan.useCases
    .filter((u) => u.fit === "primary" || u.fit === "secondary")
    .sort((a, b) => (a.fit === "primary" ? -1 : 1))
    .map((u) => useCaseLabel[u.id])
    .join("; ");

  rows.push({
    site: hub,
    company: c.brand,
    sector: c.sector,
    location: locationFor(c.sites, hub, c.address),
    contact: contact?.name ?? plan.entryContact.split(/[/,]/)[0]?.trim() ?? "",
    title: contact?.title ?? "",
    email: contact?.email ?? "",
    phone: contact?.phone ?? c.switchboard ?? "",
    linkedin: contact?.linkedin ?? "",
    pilot,
    saleYear1: sale,
    useCase,
    nextStep: plan.nextStep,
    priority: plan.priority,
  });
}

// Sort A → B → C, then site name
const order = { A: 0, B: 1, C: 2 } as const;
rows.sort(
  (a, b) =>
    order[a.priority as keyof typeof order] -
      order[b.priority as keyof typeof order] ||
    a.site.localeCompare(b.site, "nb"),
);

const headers = [
  "Site",
  "Selskap",
  "Hva de gjør",
  "Lokasjon",
  "Kontakt",
  "Tittel",
  "E-post",
  "Telefon",
  "LinkedIn",
  "Pilot 14 dager",
  "Salg år 1",
  "Use case",
  "Neste steg",
  "Prioritet",
];

const emptyRow = headers.map(() => "").join("\t");
const SPACER_ROWS = 5;

const dataLines: string[] = [];
rows.forEach((r, i) => {
  dataLines.push(
    [
      r.site,
      r.company,
      r.sector,
      r.location,
      r.contact,
      r.title,
      r.email,
      r.phone,
      r.linkedin,
      r.pilot,
      r.saleYear1,
      r.useCase,
      r.nextStep,
      r.priority,
    ]
      .map(esc)
      .join("\t"),
  );
  if (i < rows.length - 1) {
    for (let s = 0; s < SPACER_ROWS; s++) dataLines.push(emptyRow);
  }
});

const tsvLines = [headers.join("\t"), ...dataLines];
const tsv = tsvLines.join("\n") + "\n";

fs.mkdirSync("/opt/cursor/artifacts", { recursive: true });
fs.writeFileSync(
  "/opt/cursor/artifacts/spectr-pipeline-google-sheets.tsv",
  tsv,
);
fs.writeFileSync(
  "/opt/cursor/artifacts/spectr-pipeline-google-sheets.csv",
  tsvLines.map((line) =>
    line
      .split("\t")
      .map((cell) => `"${cell.replace(/"/g, '""')}"`)
      .join(","),
  ).join("\n") + "\n",
);

console.log(`Sites: ${rows.length}`);
for (const r of rows) {
  console.log(`${r.priority} | ${r.site} | ${r.company} | ${r.contact} | ${r.saleYear1}`);
}
process.stdout.write("\n---TSV---\n" + tsv);
