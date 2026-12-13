"use client";

import {
  useDeferredValue,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  companies,
  confidenceLabel,
  RESEARCH_AS_OF,
  type Confidence,
} from "@/data/plant-managers";
import {
  fitLabel,
  getAccountPlan,
  gtm,
  priorityLabel,
  useCaseLabel,
  type Priority,
  type UseCase,
} from "@/data/business-plan";
import {
  describePackage,
  formatNok,
  formatNokMillions,
  getAccountRevenue,
  portfolio,
  sitePackage,
} from "@/data/commercial";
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

const priorityStyles: Record<Priority, string> = {
  A: "bg-teal-800/15 text-teal-950 border-teal-800/30",
  B: "bg-sky-800/12 text-sky-950 border-sky-800/25",
  C: "bg-stone-500/15 text-stone-800 border-stone-500/25",
};

const useCaseStyles: Record<UseCase, string> = {
  jam: "bg-amber-500/15 text-amber-950 border-amber-600/25",
  overspill: "bg-cyan-700/12 text-cyan-950 border-cyan-700/25",
  fire_smoke: "bg-rose-700/12 text-rose-950 border-rose-700/25",
};

function formatResearchDate() {
  return new Date(RESEARCH_AS_OF + "T12:00:00Z").toLocaleDateString("nb-NO", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Oslo",
  });
}

export function PlantDirectory() {
  const [query, setQuery] = useState("");
  const [priority, setPriority] = useState<string>("all");
  const deferredQuery = useDeferredValue(query.trim().toLowerCase());

  const orderedIds = gtm.pipelineOrder;

  const filteredIds = useMemo(() => {
    return orderedIds.filter((id) => {
      const company = companies.find((c) => c.id === id);
      const plan = getAccountPlan(id);
      const rev = getAccountRevenue(id);
      if (!company || !plan) return false;
      if (priority !== "all" && plan.priority !== priority) return false;
      if (!deferredQuery) return true;
      const hay = [
        company.brand,
        company.legalName,
        company.orgNr,
        company.sector,
        ...company.sites,
        plan.thesis,
        plan.nextStep,
        plan.entryContact,
        rev ? describePackage(rev.base) : "",
        rev?.commercial.project ?? "",
        company.address ?? "",
        company.switchboard ?? "",
        ...(company.techTried?.map((t) => `${t.name} ${t.note}`) ?? []),
        ...company.plantManagers.flatMap((p) => [
          p.name,
          p.title,
          p.site,
          p.email ?? "",
          p.phone ?? "",
          p.linkedin ?? "",
          p.address ?? "",
        ]),
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(deferredQuery);
    });
  }, [orderedIds, deferredQuery, priority]);

  const [selectedId, setSelectedId] = useState<string>(orderedIds[0] ?? "");

  const activeId = filteredIds.includes(selectedId)
    ? selectedId
    : (filteredIds[0] ?? "");

  const t = portfolio.totals;

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
      <header className="space-y-4 border-b border-stone-300/80 pb-6">
        <p className="font-mono text-xs tracking-[0.18em] text-teal-900 uppercase">
          Spectr IRIS · prospekter
        </p>
        <h1 className="font-heading text-4xl leading-tight text-stone-950 sm:text-5xl">
          Kundeportefølje
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-stone-700">
          Samme site-pakke overalt (Veolia-mal): etablering{" "}
          {formatNok(sitePackage.etableringNok)} + lisens{" "}
          {formatNok(sitePackage.lisensYearNok)}/år + Jetson{" "}
          {formatNok(sitePackage.jetsonSellNok)}/site. Oppdatert{" "}
          {formatResearchDate()} (Europe/Oslo).
        </p>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <MiniStat
            label="År 1 hvis alle lukkes"
            value={formatNokMillions(t.ifAllCloseYear1)}
          />
          <MiniStat
            label="Forventet år 1 (EV)"
            value={formatNokMillions(t.expectedYear1)}
          />
          <MiniStat
            label="Betalt hittil"
            value={formatNok(t.paidToDateTotal)}
          />
          <MiniStat
            label="Jetson-innkjøp (alle)"
            value={formatNokMillions(t.hardwareBuyYear1IfAll)}
          />
        </div>
        <p className="text-xs text-stone-500">
          Kameraer selges ikke · Pilot gratis {sitePackage.pilotDays} dager ·
          Inntil {sitePackage.camerasIncluded} cams per site-lisens
        </p>
      </header>

      <div className="flex flex-col gap-6 lg:grid lg:grid-cols-[240px_minmax(0,1fr)] lg:items-start">
        <aside className="space-y-3 lg:sticky lg:top-4">
          <label className="flex flex-col gap-1.5 text-sm text-stone-700">
            Søk
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Navn, anlegg, Jetson…"
              className="bg-white/80"
            />
          </label>
          <label className="flex flex-col gap-1.5 text-sm text-stone-700">
            Prioritet
            <Select
              value={priority}
              onValueChange={(v) => setPriority(v ?? "all")}
            >
              <SelectTrigger className="w-full bg-white/80">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Alle</SelectItem>
                <SelectItem value="A">A</SelectItem>
                <SelectItem value="B">B</SelectItem>
                <SelectItem value="C">C</SelectItem>
              </SelectContent>
            </Select>
          </label>

          <nav
            aria-label="Prospekter"
            className="max-h-[70vh] overflow-y-auto rounded-lg border border-stone-300/90 bg-white/70"
          >
            <ul className="divide-y divide-stone-200">
              {filteredIds.length === 0 ? (
                <li className="px-3 py-6 text-center text-sm text-stone-500">
                  Ingen treff
                </li>
              ) : (
                filteredIds.map((id, i) => {
                  const company = companies.find((c) => c.id === id)!;
                  const plan = getAccountPlan(id)!;
                  const rev = getAccountRevenue(id);
                  const active = id === activeId;
                  return (
                    <li key={id}>
                      <button
                        type="button"
                        onClick={() => setSelectedId(id)}
                        className={cn(
                          "flex w-full flex-col gap-1 px-3 py-3 text-left transition-colors",
                          active
                            ? "bg-teal-900 text-teal-50"
                            : "hover:bg-stone-100 text-stone-900"
                        )}
                      >
                        <span className="flex items-center justify-between gap-2">
                          <span className="font-medium">
                            <span
                              className={cn(
                                "font-mono text-xs",
                                active ? "text-teal-200/80" : "text-stone-400"
                              )}
                            >
                              {i + 1}.
                            </span>{" "}
                            {company.brand}
                          </span>
                          <span
                            className={cn(
                              "rounded px-1.5 py-0.5 font-mono text-[10px]",
                              active
                                ? "bg-teal-800 text-teal-50"
                                : company.relationship === "customer"
                                  ? "bg-emerald-200 text-emerald-950"
                                  : "bg-stone-200 text-stone-700"
                            )}
                          >
                            {company.relationship === "customer"
                              ? "Kunde"
                              : plan.priority}
                          </span>
                        </span>
                        {rev && (
                          <span
                            className={cn(
                              "text-xs",
                              active ? "text-teal-100/90" : "text-stone-500"
                            )}
                          >
                            {company.relationship === "customer"
                              ? "Live · tall snart"
                              : `${formatNokMillions(rev.base.revenueYear1)} · år 1`}
                          </span>
                        )}
                      </button>
                    </li>
                  );
                })
              )}
            </ul>
          </nav>
        </aside>

        <div className="min-w-0">
          {activeId ? (
            <ProspectProfile companyId={activeId} />
          ) : (
            <p className="rounded-md border border-dashed border-stone-400 bg-white/50 px-4 py-10 text-center text-stone-600">
              Velg et prospekt.
            </p>
          )}
        </div>
      </div>

      <details className="rounded-lg border border-stone-300/80 bg-white/50 p-4 text-sm text-stone-700">
        <summary className="cursor-pointer font-medium text-stone-900">
          Site-pakke & GTM (felles)
        </summary>
        <div className="mt-4 space-y-4">
          <p>{gtm.offerSummary}</p>
          <ul className="space-y-1 text-sm">
            <li>
              Etablering: {formatNok(sitePackage.etableringNok)} / site
            </li>
            <li>
              Lisens + SLA: {formatNok(sitePackage.lisensYearNok)} / år
              (inntil {sitePackage.camerasIncluded} cams)
            </li>
            <li>
              NVIDIA Jetson: {formatNok(sitePackage.jetsonSellNok)} / site
              (kunde kjøper)
            </li>
            <li>
              År 1 per site:{" "}
              {formatNok(
                sitePackage.etableringNok +
                  sitePackage.lisensYearNok +
                  sitePackage.jetsonSellNok
              )}{" "}
              ex MVA
            </li>
          </ul>
          <ol className="list-decimal space-y-1 pl-4 text-sm">
            {gtm.salesMotion.map((s) => (
              <li key={s}>{s.replace(/^\d+\.\s*/, "")}</li>
            ))}
          </ol>
        </div>
      </details>
    </div>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-stone-200 bg-white/70 px-3 py-2">
      <p className="text-xs text-stone-500">{label}</p>
      <p className="mt-0.5 font-medium text-stone-950">{value}</p>
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="space-y-3 border-t border-stone-200 pt-6 first:border-t-0 first:pt-0">
      <h3 className="font-heading text-xl text-stone-950">{title}</h3>
      {children}
    </section>
  );
}

function ProspectProfile({ companyId }: { companyId: string }) {
  const company = companies.find((c) => c.id === companyId);
  const plan = getAccountPlan(companyId);
  const rev = getAccountRevenue(companyId);

  if (!company || !plan || !rev) {
    return (
      <p className="rounded-md border border-dashed border-stone-400 px-4 py-8 text-center text-stone-600">
        Mangler data for dette prospektet.
      </p>
    );
  }

  const b = rev.base.breakdown;

  return (
    <article className="overflow-hidden rounded-xl border border-stone-300/90 bg-white/80 shadow-[0_1px_0_rgba(28,25,23,0.04)]">
      <header className="border-b border-stone-200 bg-gradient-to-br from-stone-100 via-teal-50/50 to-stone-50 px-5 py-6 sm:px-8">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <p className="font-mono text-xs tracking-wide text-teal-900 uppercase">
              Prospekt
            </p>
            <h2 className="font-heading text-3xl text-stone-950 sm:text-4xl">
              {company.brand}
            </h2>
            <p className="text-sm text-stone-700">
              {company.legalName} · org.nr. {company.orgNr} · {company.form}
            </p>
            <p className="text-sm text-stone-600">{company.sector}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {company.relationship === "customer" && (
              <Badge
                variant="outline"
                className="rounded-md border border-emerald-800/30 bg-emerald-800/15 font-normal text-emerald-950"
              >
                Kunde — closa
              </Badge>
            )}
            <Badge
              variant="outline"
              className={cn(
                "rounded-md border font-normal",
                priorityStyles[plan.priority]
              )}
            >
              {priorityLabel[plan.priority]}
            </Badge>
          </div>
        </div>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-stone-800">
          {plan.thesis}
        </p>
        <div className="mt-4 flex flex-wrap gap-4 text-sm">
          {rev.paidToDateNok > 0 && (
            <p className="text-stone-700">
              <span className="text-stone-500">Betalt hittil:</span>{" "}
              <strong className="font-medium text-emerald-900">
                {formatNok(rev.paidToDateNok)}
              </strong>
            </p>
          )}
          <p className="text-stone-700">
            <span className="text-stone-500">År 1 base:</span>{" "}
            <strong className="font-medium text-stone-950">
              {formatNok(rev.base.revenueYear1)}
            </strong>
          </p>
          <p className="text-stone-700">
            <span className="text-stone-500">Sites:</span> {rev.base.sites} ·{" "}
            {describePackage(rev.base)}
          </p>
          {rev.commercial.project && (
            <p className="text-stone-700">
              <span className="text-stone-500">Prosjekt:</span>{" "}
              {rev.commercial.project}
            </p>
          )}
        </div>
      </header>

      <div className="space-y-8 px-5 py-6 sm:px-8 sm:py-8">
        <Section title="Anlegg & virkelighet">
          <p className="text-sm leading-relaxed text-stone-700">
            {plan.plantReality}
          </p>
          <p className="mt-2 text-sm text-stone-600">
            Anlegg: {company.sites.join(" · ")}
          </p>
          {(company.address || company.switchboard) && (
            <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
              {company.address && (
                <div>
                  <dt className="text-xs font-medium tracking-wide text-stone-500 uppercase">
                    Adresse
                  </dt>
                  <dd className="mt-0.5 text-stone-800">{company.address}</dd>
                </div>
              )}
              {company.switchboard && company.switchboard !== "—" && (
                <div>
                  <dt className="text-xs font-medium tracking-wide text-stone-500 uppercase">
                    Sentralbord
                  </dt>
                  <dd className="mt-0.5 text-stone-800">
                    <a
                      href={`tel:${company.switchboard.replace(/[^\d+]/g, "")}`}
                      className="text-teal-900 underline-offset-2 hover:underline"
                    >
                      {company.switchboard}
                    </a>
                  </dd>
                </div>
              )}
            </dl>
          )}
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
        </Section>

        {company.techTried && company.techTried.length > 0 && (
          <Section title="Teknologi de har testa / kjører">
            <ul className="space-y-3">
              {company.techTried.map((t) => (
                <li
                  key={t.name}
                  className="rounded-md border border-stone-200 bg-stone-50/60 p-3"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-medium text-stone-950">{t.name}</p>
                    <span className="rounded bg-stone-200/80 px-1.5 py-0.5 font-mono text-[10px] text-stone-700">
                      {t.kind}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-stone-700">{t.note}</p>
                  {t.url && (
                    <a
                      href={t.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-block text-xs text-teal-900 underline-offset-2 hover:underline"
                    >
                      Kilde
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </Section>
        )}

        <Section title="Use-cases">
          <ul className="space-y-3">
            {plan.useCases.map((uc) => (
              <li
                key={uc.id}
                className="rounded-md border border-stone-200 bg-stone-50/60 p-3"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <Badge
                    variant="outline"
                    className={cn(
                      "rounded-md border font-normal",
                      useCaseStyles[uc.id]
                    )}
                  >
                    {useCaseLabel[uc.id]}
                  </Badge>
                  <span className="text-xs text-stone-500">
                    {fitLabel(uc.fit)}
                  </span>
                </div>
                <p className="mt-2 text-sm text-stone-700">{uc.angle}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Salg & beslutning">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-xs font-medium tracking-wide text-stone-500 uppercase">
                Inngangskontakt
              </p>
              <p className="mt-1 text-sm text-stone-800">{plan.entryContact}</p>
            </div>
            <div>
              <p className="text-xs font-medium tracking-wide text-stone-500 uppercase">
                Buying committee
              </p>
              <ul className="mt-1.5 flex flex-wrap gap-1.5">
                {plan.buyingCommittee.map((role) => (
                  <li
                    key={role}
                    className="rounded-md bg-stone-100 px-2 py-0.5 text-xs text-stone-700"
                  >
                    {role}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <dl className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-medium tracking-wide text-stone-500 uppercase">
                Tilbud
              </dt>
              <dd className="mt-1 text-sm text-stone-700">{plan.offer}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium tracking-wide text-stone-500 uppercase">
                Pilotomfang
              </dt>
              <dd className="mt-1 text-sm text-stone-700">{plan.pilotScope}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium tracking-wide text-stone-500 uppercase">
                Suksessmål
              </dt>
              <dd className="mt-1 text-sm text-stone-700">
                {plan.successMetric}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium tracking-wide text-stone-500 uppercase">
                Est. kameraer (plan)
              </dt>
              <dd className="mt-1 text-sm text-stone-700">
                {plan.estimatedCameras}
              </dd>
            </div>
          </dl>
          <div className="mt-4">
            <p className="text-xs font-medium tracking-wide text-stone-500 uppercase">
              Innspillinger
            </p>
            <ul className="mt-1.5 space-y-1 text-sm text-stone-700">
              {plan.objections.map((o) => (
                <li key={o}>• {o}</li>
              ))}
            </ul>
          </div>
          <div className="mt-4 rounded-md border border-teal-800/20 bg-teal-50/60 p-4">
            <p className="text-xs font-medium tracking-wide text-teal-900 uppercase">
              Neste steg
            </p>
            <p className="mt-1 text-sm text-teal-950">{plan.nextStep}</p>
          </div>
        </Section>

        <Section title="Multisite — skala til flere anlegg">
          <dl className="grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-medium tracking-wide text-stone-500 uppercase">
                Hub / første site
              </dt>
              <dd className="mt-1 text-sm text-stone-800">
                {plan.multisite.hubSite}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium tracking-wide text-stone-500 uppercase">
                Year-2 mål
              </dt>
              <dd className="mt-1 text-sm text-stone-800">
                {plan.multisite.year2Sites}
              </dd>
            </div>
          </dl>
          <div className="mt-4">
            <p className="text-xs font-medium tracking-wide text-stone-500 uppercase">
              Ekspansjonsanlegg
            </p>
            <ul className="mt-1.5 space-y-1 text-sm text-stone-700">
              {plan.multisite.expansionSites.map((site) => (
                <li key={site}>• {site}</li>
              ))}
            </ul>
          </div>
          <div className="mt-4 rounded-md border border-stone-200 bg-stone-50/80 p-4">
            <p className="text-xs font-medium tracking-wide text-stone-500 uppercase">
              Playbook
            </p>
            <p className="mt-1 text-sm text-stone-800">
              {plan.multisite.playbook}
            </p>
          </div>
        </Section>

        <Section title="Omsetning — site-pakke">
          <p className="text-sm text-stone-600">{rev.commercial.notes}</p>
          {rev.paidToDateNok > 0 && (
            <p className="mt-2 rounded-md border border-emerald-800/20 bg-emerald-50/70 px-3 py-2 text-sm text-emerald-950">
              Betalt hittil: <strong>{formatNok(rev.paidToDateNok)}</strong>{" "}
              (ex MVA) — utenom nytt prosjekt under.
            </p>
          )}
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            <MiniStat
              label={`År 1 · ${rev.low.sites} site`}
              value={formatNok(rev.low.revenueYear1)}
            />
            <MiniStat
              label={`År 1 · ${rev.base.sites} sites`}
              value={formatNok(rev.base.revenueYear1)}
            />
            <MiniStat
              label={`År 1 · ${rev.high.sites} sites`}
              value={formatNok(rev.high.revenueYear1)}
            />
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-md bg-stone-50 p-3 text-sm">
              <p className="text-xs font-medium tracking-wide text-stone-500 uppercase">
                Per site (Veolia-mal)
              </p>
              <ul className="mt-2 space-y-1 text-stone-700">
                <li>Etablering: {formatNok(sitePackage.etableringNok)}</li>
                <li>
                  Lisens + SLA / år: {formatNok(sitePackage.lisensYearNok)}
                </li>
                <li>Jetson: {formatNok(sitePackage.jetsonSellNok)}</li>
                <li className="font-medium text-stone-900">
                  Sum år 1 / site:{" "}
                  {formatNok(
                    sitePackage.etableringNok +
                      sitePackage.lisensYearNok +
                      sitePackage.jetsonSellNok
                  )}
                </li>
              </ul>
            </div>
            <div className="rounded-md bg-stone-50 p-3 text-sm">
              <p className="text-xs font-medium tracking-wide text-stone-500 uppercase">
                Base ({rev.base.sites} sites)
              </p>
              <ul className="mt-2 space-y-1 text-stone-700">
                <li>Etablering: {formatNok(b.etablering)}</li>
                <li>Lisens år 1: {formatNok(b.lisens)}</li>
                <li>Jetson ×{rev.base.sites}: {formatNok(b.jetsonSell)}</li>
                <li className="font-medium text-stone-900">
                  År 1: {formatNok(rev.base.revenueYear1)}
                </li>
                <li>3 år kum.: {formatNok(rev.base.revenueYear3Cumulative)}</li>
                <li className="text-stone-500">
                  COGS Jetson: {formatNok(b.jetsonCogs)}
                </li>
              </ul>
            </div>
          </div>
        </Section>

        <Section title="Kontakter">
          <ul className="divide-y divide-stone-200 rounded-lg border border-stone-200">
            {company.plantManagers.map((pm) => (
              <li key={`${pm.name}-${pm.site}`} className="px-4 py-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="text-lg font-medium text-stone-950">
                      {pm.name}
                    </p>
                    <p className="text-sm text-stone-700">{pm.title}</p>
                    <p className="text-sm text-stone-600">{pm.site}</p>
                    {pm.address && (
                      <p className="mt-0.5 text-xs text-stone-500">
                        {pm.address}
                      </p>
                    )}
                    <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                      {pm.email && (
                        <a
                          href={
                            pm.email.includes("@") && !pm.email.includes(" ")
                              ? `mailto:${pm.email}`
                              : undefined
                          }
                          className="text-teal-900 underline-offset-2 hover:underline"
                        >
                          {pm.email}
                        </a>
                      )}
                      {pm.phone && (
                        <a
                          href={`tel:${pm.phone.replace(/[^\d+]/g, "")}`}
                          className="text-teal-900 underline-offset-2 hover:underline"
                        >
                          {pm.phone}
                        </a>
                      )}
                      {pm.linkedin && (
                        <a
                          href={pm.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-teal-900 underline-offset-2 hover:underline"
                        >
                          LinkedIn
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
                  <p className="mt-2 text-sm text-stone-600">{pm.notes}</p>
                )}
                <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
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
        </Section>
      </div>
    </article>
  );
}
