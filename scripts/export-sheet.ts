import fs from "fs";
import { companies } from "../src/data/plant-managers";
import { useCaseLabel, getAccountPlan } from "../src/data/business-plan";
import {
  accountCommercials,
  revenuePerSiteYear1,
  getAccountRevenue,
  formatNok,
} from "../src/data/commercial";

const y1 = revenuePerSiteYear1();
const headers = [
  "Selskap",
  "Juridisk navn",
  "Org.nr",
  "Sektor / hva de gjør",
  "Fabrikker / sites",
  "Adresse",
  "Sentralbord",
  "Relasjon",
  "Prioritet",
  "Kontaktperson",
  "Tittel",
  "Kontakt-site",
  "E-post",
  "Telefon",
  "LinkedIn",
  "Pilot 14 dager",
  "Potensielt salg år 1 (base)",
  "Potensielt salg år 1 (high)",
  "Sites base",
  "Sites high",
  "Tilbud / use case",
  "Neste steg",
];

function esc(v: string | number | undefined | null): string {
  if (v === undefined || v === null) return "";
  return String(v).replace(/\r?\n/g, " ").replace(/\t/g, " ");
}

const rows: string[][] = [headers];

for (const c of companies) {
  const plan = getAccountPlan(c.id);
  const comm = accountCommercials.find((a) => a.companyId === c.id);
  const rev =
    plan && comm ? getAccountRevenue(c.id, plan.priority) : undefined;
  const isCustomer =
    c.relationship === "customer" || (comm?.paidToDateNok ?? 0) > 0;
  const pilot =
    isCustomer ||
    (plan?.pilotScope?.toLowerCase().includes("ingen ny") ?? false)
      ? "Gjennomført / kunde (ingen ny gratis-pilot)"
      : plan?.pilotScope?.toLowerCase().includes("14")
        ? "Ikke gjennomført — tilbudes 14 dager gratis"
        : plan
          ? "Ikke gjennomført"
          : "Ikke planlagt";

  const contacts = c.plantManagers.length
    ? c.plantManagers
    : [
        {
          name: plan?.entryContact ?? "",
          title: "",
          site: "",
          email: undefined as string | undefined,
          phone: undefined as string | undefined,
          linkedin: undefined as string | undefined,
        },
      ];

  const potBase = rev
    ? formatNok(rev.base.revenueYear1)
    : formatNok(y1 * (comm?.sitesBase || 1));
  const potHigh = rev
    ? formatNok(rev.high.revenueYear1)
    : formatNok(y1 * (comm?.sitesHigh || 1));

  const useCases = plan
    ? plan.useCases
        .filter((u) => u.fit !== "low")
        .map(
          (u) =>
            useCaseLabel[u.id] + (u.fit === "primary" ? " (primær)" : ""),
        )
        .join("; ")
    : "";
  const offer = plan
    ? useCases
      ? plan.offer + " | " + useCases
      : plan.offer
    : "";

  for (const p of contacts) {
    rows.push(
      [
        c.brand,
        c.legalName,
        c.orgNr,
        c.sector,
        c.sites.join("; "),
        c.address ?? "",
        c.switchboard ?? "",
        isCustomer ? "Kunde" : "Prospect",
        plan?.priority ?? "",
        p.name,
        p.title,
        p.site,
        p.email ?? "",
        p.phone ?? "",
        p.linkedin ?? "",
        pilot,
        potBase,
        potHigh,
        String(comm?.sitesBase ?? 1),
        String(comm?.sitesHigh ?? 1),
        offer,
        plan?.nextStep ?? "",
      ].map(esc),
    );
  }
}

const tsv = rows.map((r) => r.join("\t")).join("\n") + "\n";
fs.mkdirSync("/opt/cursor/artifacts", { recursive: true });
fs.writeFileSync(
  "/opt/cursor/artifacts/spectr-pipeline-google-sheets.tsv",
  tsv,
);
fs.writeFileSync("spectr-pipeline-google-sheets.tsv", tsv);
console.log(`Wrote ${rows.length - 1} contact rows / ${companies.length} companies`);
