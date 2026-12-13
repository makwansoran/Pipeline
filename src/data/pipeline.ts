import {
  companies,
  companyLogoFallback,
  companyLogoUrl,
} from "./plant-managers";
import { getAccountPlan, gtm, type Priority } from "./business-plan";
import {
  formatNok,
  getAccountRevenue,
  revenuePerSiteYear1,
  type AccountRevenue,
} from "./commercial";

export type PipelineStage =
  | "prospect"
  | "contacted"
  | "dialogue"
  | "pilot"
  | "customer"
  | "paused";

export const pipelineStages: {
  id: PipelineStage;
  label: string;
  hint: string;
}[] = [
  { id: "prospect", label: "Prospekt", hint: "Ikke kontaktet ennå" },
  { id: "contacted", label: "Kontaktet", hint: "Mail / LinkedIn / ring" },
  { id: "dialogue", label: "I dialog", hint: "Svarer / møte booket" },
  { id: "pilot", label: "Pilot", hint: "14 dagers gratis pilot" },
  { id: "customer", label: "Kunde", hint: "Betalt / live" },
  { id: "paused", label: "Pause", hint: "Senere / tapt for nå" },
];

export type PipelineNote = {
  text: string;
  at: string; // ISO
};

export type PipelineState = {
  stage: PipelineStage;
  notes: string;
  updatedAt: string;
};

const STORAGE_KEY = "spectr-iris-pipeline-v1";

/** Sensible defaults from known relationship / ops reality. */
export function defaultStage(companyId: string): PipelineStage {
  const company = companies.find((c) => c.id === companyId);
  if (company?.relationship === "customer") return "customer";
  if (companyId === "stena" || companyId === "sirkula") return "dialogue";
  const plan = getAccountPlan(companyId);
  if (plan?.pilotScope.toLowerCase().includes("ingen ny")) return "customer";
  return "prospect";
}

export function loadPipelineState(): Record<string, PipelineState> {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, PipelineState>;
  } catch {
    return {};
  }
}

export function savePipelineState(state: Record<string, PipelineState>) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export type ProspectCard = {
  id: string;
  brand: string;
  sector: string;
  priority: Priority;
  logoUrl?: string;
  logoFallback?: string;
  sites: string[];
  siteCount: number;
  contactName: string;
  contactTitle: string;
  contactEmail: string;
  contactPhone: string;
  contactLinkedin: string;
  contacts: {
    name: string;
    title: string;
    site: string;
    email?: string;
    phone?: string;
    linkedin?: string;
  }[];
  saleBase: number;
  saleHigh: number;
  saleBaseLabel: string;
  saleHighLabel: string;
  perSite: number;
  nextStep: string;
  useCases: string[];
  isCustomerSeed: boolean;
  rev: AccountRevenue;
  thesis: string;
  plantReality: string;
  offer: string;
  pilotScope: string;
  successMetric: string;
  objections: string[];
  estimatedCameras: string;
  hubSite: string;
  expansionSites: string[];
  playbook: string;
};

export function buildProspectCards(): ProspectCard[] {
  const perSite = revenuePerSiteYear1();
  const out: ProspectCard[] = [];

  for (const id of gtm.pipelineOrder) {
    const company = companies.find((c) => c.id === id);
    const plan = getAccountPlan(id);
    const rev = getAccountRevenue(id);
    if (!company || !plan || !rev) continue;

    const primary =
      company.plantManagers.find((m) =>
        plan.entryContact
          .toLowerCase()
          .includes(m.name.split(" ")[0]?.toLowerCase() ?? "___"),
      ) ?? company.plantManagers[0];

    out.push({
      id,
      brand: company.brand,
      sector: company.sector,
      priority: plan.priority,
      logoUrl: companyLogoUrl(company),
      logoFallback: companyLogoFallback(company),
      sites: company.sites,
      siteCount: company.sites.length,
      contactName: primary?.name ?? plan.entryContact,
      contactTitle: primary?.title ?? "",
      contactEmail: primary?.email ?? "",
      contactPhone: primary?.phone ?? company.switchboard ?? "",
      contactLinkedin: primary?.linkedin ?? "",
      contacts: company.plantManagers.map((m) => ({
        name: m.name,
        title: m.title,
        site: m.site,
        email: m.email,
        phone: m.phone,
        linkedin: m.linkedin,
      })),
      saleBase: rev.base.revenueYear1,
      saleHigh: rev.high.revenueYear1,
      saleBaseLabel: formatNok(rev.base.revenueYear1),
      saleHighLabel: formatNok(rev.high.revenueYear1),
      perSite,
      nextStep: plan.nextStep,
      useCases: plan.useCases
        .filter((u) => u.fit !== "low")
        .map((u) => u.id),
      isCustomerSeed: company.relationship === "customer",
      rev,
      thesis: plan.thesis,
      plantReality: plan.plantReality,
      offer: plan.offer,
      pilotScope: plan.pilotScope,
      successMetric: plan.successMetric,
      objections: plan.objections,
      estimatedCameras: plan.estimatedCameras,
      hubSite: plan.multisite.hubSite,
      expansionSites: plan.multisite.expansionSites,
      playbook: plan.multisite.playbook,
    });
  }

  return out;
}

export function stageColumnTotal(
  cards: ProspectCard[],
  stages: Record<string, PipelineState>,
  stage: PipelineStage,
): number {
  return cards
    .filter((c) => (stages[c.id]?.stage ?? defaultStage(c.id)) === stage)
    .reduce((n, c) => n + c.saleBase, 0);
}
