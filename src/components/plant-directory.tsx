"use client";

import { useDeferredValue, useMemo, useState } from "react";
import {
  companies,
  confidenceLabel,
  RESEARCH_AS_OF,
  type CompanyRecord,
  type Confidence,
} from "@/data/plant-managers";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "cn";

const confidenceStyles: Record<Confidence, string> = {
  high: "bg-emerald-700/15 text-emerald-900 border-emerald-700/25",
  medium: "bg-amber-600/15 text-amber-950 border-amber-700/25",
  low: "bg-orange-700/15 text-orange-950 border-orange-700/25",
  unknown: "bg-stone-500/15 text-stone-700 border-stone-500/25",
};

function matchesQuery(company: CompanyRecord, q: string): boolean {
  if (!q) return true;
  const hay = [
    company.brand,
    company.legalName,
    company.orgNr,
    company.sector,
    ...company.sites,
    ...company.plantManagers.flatMap((p) => [
      p.name,
      p.title,
      p.site,
      p.email ?? "",
      p.phone ?? "",
      p.notes ?? "",
    ]),
  ]
    .join(" ")
    .toLowerCase();
  return hay.includes(q);
}

export function PlantDirectory() {
  const [query, setQuery] = useState("");
  const [confidence, setConfidence] = useState<string>("all");
  const deferredQuery = useDeferredValue(query.trim().toLowerCase());

  const filtered = useMemo(() => {
    return companies.filter((c) => {
      if (!matchesQuery(c, deferredQuery)) return false;
      if (confidence === "all") return true;
      return c.plantManagers.some((p) => p.confidence === confidence);
    });
  }, [deferredQuery, confidence]);

  const totalContacts = filtered.reduce(
    (n, c) => n + c.plantManagers.length,
    0
  );

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8">
      <header className="space-y-4 border-b border-stone-300/80 pb-8">
        <p className="font-mono text-xs tracking-[0.18em] text-teal-900 uppercase">
          Spectr IRIS · plant outreach
        </p>
        <h1 className="font-heading text-4xl leading-tight text-stone-950 sm:text-5xl">
          Plant managers
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-stone-700">
          Operative fabrikk-/driftskontakter for norske anlegg aktuelle for
          lokal brann- og røykdeteksjon. Oppdatert{" "}
          <time dateTime={RESEARCH_AS_OF}>
            {new Date(RESEARCH_AS_OF + "T12:00:00Z").toLocaleDateString(
              "nb-NO",
              {
                day: "numeric",
                month: "long",
                year: "numeric",
                timeZone: "Europe/Oslo",
              }
            )}
          </time>{" "}
          (Europe/Oslo). Offentlige kilder — verifiser før outreach.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <label className="flex flex-1 flex-col gap-1.5 text-sm text-stone-700">
            Søk
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Selskap, navn, anlegg, org.nr…"
              className="bg-white/80"
            />
          </label>
          <label className="flex w-full flex-col gap-1.5 text-sm text-stone-700 sm:w-48">
            Konfidens
            <Select value={confidence} onValueChange={(v) => setConfidence(v ?? "all")}>
              <SelectTrigger className="w-full bg-white/80">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Alle</SelectItem>
                <SelectItem value="high">Høy</SelectItem>
                <SelectItem value="medium">Middels</SelectItem>
                <SelectItem value="low">Lav</SelectItem>
                <SelectItem value="unknown">Ukjent</SelectItem>
              </SelectContent>
            </Select>
          </label>
        </div>
        <p className="text-sm text-stone-600">
          {filtered.length} selskaper · {totalContacts} kontakter
        </p>
      </header>

      {filtered.length === 0 ? (
        <p className="rounded-md border border-dashed border-stone-400 bg-white/50 px-4 py-8 text-center text-stone-600">
          Ingen treff. Prøv et annet søk eller konfidensfilter.
        </p>
      ) : (
        <ul className="flex flex-col gap-6">
          {filtered.map((company) => (
            <li key={company.id}>
              <CompanyBlock
                company={company}
                confidenceFilter={confidence}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function CompanyBlock({
  company,
  confidenceFilter,
}: {
  company: CompanyRecord;
  confidenceFilter: string;
}) {
  const managers =
    confidenceFilter === "all"
      ? company.plantManagers
      : company.plantManagers.filter((p) => p.confidence === confidenceFilter);

  return (
    <article className="overflow-hidden rounded-lg border border-stone-300/90 bg-white/75 shadow-[0_1px_0_rgba(28,25,23,0.04)] backdrop-blur-sm">
      <div className="border-b border-stone-200 bg-gradient-to-r from-stone-100/90 to-teal-50/40 px-5 py-4 sm:px-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-heading text-2xl text-stone-950">
            {company.brand}
          </h2>
          <span className="font-mono text-xs text-stone-500">
            {company.form}
          </span>
        </div>
        <p className="mt-1 text-sm text-stone-700">
          {company.legalName} · org.nr. {company.orgNr}
        </p>
        <p className="mt-0.5 text-sm text-stone-600">{company.sector}</p>
        <p className="mt-2 text-sm text-stone-600">
          Anlegg: {company.sites.join(" · ")}
        </p>
        {company.relatedEntities && company.relatedEntities.length > 0 && (
          <ul className="mt-2 space-y-0.5 text-xs text-stone-500">
            {company.relatedEntities.map((e) => (
              <li key={e.name}>
                {e.role}: {e.name}
                {e.orgNr !== "—" ? ` (${e.orgNr})` : ""}
              </li>
            ))}
          </ul>
        )}
      </div>

      <ul className="divide-y divide-stone-200">
        {managers.map((pm) => (
          <li key={`${pm.name}-${pm.site}`} className="px-5 py-4 sm:px-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0 space-y-1">
                <p className="text-lg font-medium text-stone-950">{pm.name}</p>
                <p className="text-sm text-stone-700">{pm.title}</p>
                <p className="text-sm text-stone-600">{pm.site}</p>
                <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1 text-sm">
                  {pm.email && (
                    <a
                      href={`mailto:${pm.email}`}
                      className="text-teal-900 underline-offset-2 hover:underline"
                    >
                      {pm.email}
                    </a>
                  )}
                  {pm.phone && (
                    <a
                      href={`tel:${pm.phone.replace(/\s/g, "")}`}
                      className="text-teal-900 underline-offset-2 hover:underline"
                    >
                      {pm.phone}
                    </a>
                  )}
                </div>
              </div>
              <Badge
                variant="outline"
                className={cn(
                  "rounded-md border font-normal",
                  confidenceStyles[pm.confidence]
                )}
              >
                {confidenceLabel(pm.confidence)}
              </Badge>
            </div>
            {pm.notes && (
              <p className="mt-3 text-sm leading-relaxed text-stone-600">
                {pm.notes}
              </p>
            )}
            <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1">
              {pm.sources.map((s) => (
                <li key={s.url}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-stone-500 underline-offset-2 hover:text-teal-900 hover:underline"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </article>
  );
}
