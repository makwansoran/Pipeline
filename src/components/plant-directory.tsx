"use client";

import { useDeferredValue, useMemo, useState } from "react";
import {
  companies,
  confidenceLabel,
  RESEARCH_AS_OF,
  type CompanyRecord,
  type Confidence,
} from "@/data/plant-managers";
import {
  accountPlans,
  fitLabel,
  getAccountPlan,
  getCompany,
  gtm,
  priorityLabel,
  useCaseLabel,
  type Priority,
  type UseCase,
} from "@/data/business-plan";
import {
  edgeCatalog,
  edgeLabel,
  formatNok,
  formatNokMillions,
  portfolio,
  rates,
  USD_NOK,
} from "@/data/commercial";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "cn";

type Tab = "plan" | "accounts" | "revenue" | "contacts";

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

function matchesQuery(company: CompanyRecord, q: string): boolean {
  if (!q) return true;
  const plan = getAccountPlan(company.id);
  const hay = [
    company.brand,
    company.legalName,
    company.orgNr,
    company.sector,
    ...company.sites,
    plan?.thesis ?? "",
    plan?.nextStep ?? "",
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

function formatResearchDate() {
  return new Date(RESEARCH_AS_OF + "T12:00:00Z").toLocaleDateString("nb-NO", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Oslo",
  });
}

export function PlantDirectory() {
  const [tab, setTab] = useState<Tab>("plan");
  const [query, setQuery] = useState("");
  const [confidence, setConfidence] = useState<string>("all");
  const [priority, setPriority] = useState<string>("all");
  const deferredQuery = useDeferredValue(query.trim().toLowerCase());

  const filteredCompanies = useMemo(() => {
    return companies.filter((c) => {
      if (!matchesQuery(c, deferredQuery)) return false;
      if (confidence !== "all") {
        if (!c.plantManagers.some((p) => p.confidence === confidence)) {
          return false;
        }
      }
      if (priority !== "all") {
        const plan = getAccountPlan(c.id);
        if (!plan || plan.priority !== priority) return false;
      }
      return true;
    });
  }, [deferredQuery, confidence, priority]);

  const orderedAccounts = useMemo(() => {
    const byId = new Map(accountPlans.map((p) => [p.companyId, p]));
    return gtm.pipelineOrder
      .map((id) => byId.get(id))
      .filter(Boolean)
      .filter((p) => {
        const company = getCompany(p!.companyId);
        if (!company) return false;
        return filteredCompanies.some((c) => c.id === company.id);
      }) as typeof accountPlans;
  }, [filteredCompanies]);

  const totalContacts = filteredCompanies.reduce(
    (n, c) => n + c.plantManagers.length,
    0
  );

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8">
      <header className="space-y-5 border-b border-stone-300/80 pb-8">
        <p className="font-mono text-xs tracking-[0.18em] text-teal-900 uppercase">
          Spectr IRIS · salgsplan
        </p>
        <div className="space-y-3">
          <h1 className="font-heading text-4xl leading-tight text-stone-950 sm:text-5xl">
            Business plan
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-stone-700">
            Maskinsyn for <strong className="font-medium text-stone-900">jam</strong>,{" "}
            <strong className="font-medium text-stone-900">overspill</strong> og{" "}
            <strong className="font-medium text-stone-900">brann/røyk</strong> — GTM
            og kontoplaner for {companies.length} norske anleggskunder. Kontakter
            oppdatert {formatResearchDate()} (Europe/Oslo).
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {(
            [
              ["plan", "GTM"],
              ["accounts", "Kontoplaner"],
              ["revenue", "Omsetning"],
              ["contacts", "Kontakter"],
            ] as const
          ).map(([id, label]) => (
            <Button
              key={id}
              type="button"
              variant={tab === id ? "default" : "outline"}
              size="sm"
              onClick={() => setTab(id)}
              className={cn(
                "rounded-md",
                tab === id
                  ? "bg-teal-900 text-teal-50 hover:bg-teal-800"
                  : "border-stone-300 bg-white/70 text-stone-800"
              )}
            >
              {label}
            </Button>
          ))}
        </div>

        {tab !== "plan" && tab !== "revenue" && (
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
            <label className="flex flex-1 flex-col gap-1.5 text-sm text-stone-700">
              Søk
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Selskap, use-case, kontakt…"
                className="bg-white/80"
              />
            </label>
            <label className="flex w-full flex-col gap-1.5 text-sm text-stone-700 sm:w-40">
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
            {tab === "contacts" && (
              <label className="flex w-full flex-col gap-1.5 text-sm text-stone-700 sm:w-44">
                Konfidens
                <Select
                  value={confidence}
                  onValueChange={(v) => setConfidence(v ?? "all")}
                >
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
            )}
          </div>
        )}
      </header>

      {tab === "plan" && <GtmSection />}
      {tab === "accounts" && (
        <AccountsSection accounts={orderedAccounts} empty={orderedAccounts.length === 0} />
      )}
      {tab === "revenue" && <RevenueSection />}
      {tab === "contacts" && (
        <ContactsSection
          companies={filteredCompanies}
          confidence={confidence}
          totalContacts={totalContacts}
        />
      )}
    </div>
  );
}

function RevenueSection() {
  const t = portfolio.totals;
  const ordered = gtm.pipelineOrder
    .map((id) => portfolio.accounts.find((a) => a.companyId === id))
    .filter(Boolean);

  return (
    <div className="flex flex-col gap-8">
      <section className="space-y-3 rounded-lg border border-stone-300/90 bg-white/75 p-5 sm:p-6">
        <h2 className="font-heading text-2xl text-stone-950">
          Portefølje — potensielt salg
        </h2>
        <p className="max-w-3xl text-sm leading-relaxed text-stone-700">
          Base-case hvis alle 12 kontoer lukkes: ca.{" "}
          <strong className="font-medium text-stone-950">
            {formatNokMillions(t.ifAllCloseYear1)}
          </strong>{" "}
          år 1 (HW + install + pilot + 1 år SW), og ca.{" "}
          <strong className="font-medium text-stone-950">
            {formatNokMillions(t.ifAllCloseYear3)}
          </strong>{" "}
          kumulert over 3 år. Forventet verdi med win-rate (A 40 % / B 25 % / C
          15 %): ca.{" "}
          <strong className="font-medium text-stone-950">
            {formatNokMillions(t.expectedYear1)}
          </strong>{" "}
          år 1. Tall ex MVA. Du må kjøpe Jetson-hardware inn — se COGS under.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Stat
            label="År 1 hvis alle lukkes"
            value={formatNokMillions(t.ifAllCloseYear1)}
          />
          <Stat
            label="Forventet år 1 (EV)"
            value={formatNokMillions(t.expectedYear1)}
          />
          <Stat
            label="3 år kumulert (alle)"
            value={formatNokMillions(t.ifAllCloseYear3)}
          />
          <Stat
            label="Upside år 1 (high)"
            value={formatNokMillions(t.upsideYear1)}
          />
        </div>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <Stat
            label="HW-innkjøp år 1 (alle)"
            value={formatNokMillions(t.hardwareBuyYear1IfAll)}
            hint="Jetson + kamera-COGS du må legge ut"
          />
          <Stat
            label="Forventet HW-innkjøp"
            value={formatNokMillions(t.expectedHardwareBuy)}
            hint="EV × win-rate"
          />
          <Stat
            label="Bruttomargin år 1 (alle)"
            value={`${Math.round(t.ifAllCloseGrossMargin * 100)} %`}
            hint={`COGS ${formatNokMillions(t.ifAllCloseCogsYear1)}`}
          />
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="font-heading text-2xl text-stone-950">
          Jetson — innkjøp (COGS)
        </h2>
        <p className="text-sm text-stone-600">
          NVIDIA-liste (USD) × {USD_NOK} NOK/USD + carrier/PSU/industri-kasse.
          Enkeltstykk, ikke 1KU-volum. Påslag til kunde ~35 %.
        </p>
        <ul className="grid gap-3 sm:grid-cols-2">
          {edgeCatalog.map((e) => (
            <li
              key={e.sku}
              className="rounded-lg border border-stone-300/90 bg-white/70 p-4"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-medium text-stone-950">{e.label}</p>
                <p className="font-mono text-xs text-stone-500">
                  ${e.nvidiaListUsd.toLocaleString("en-US")} liste
                </p>
              </div>
              <dl className="mt-3 grid grid-cols-2 gap-2 text-sm">
                <div>
                  <dt className="text-xs text-stone-500">Din COGS</dt>
                  <dd className="font-medium text-stone-900">
                    {formatNok(e.cogsNok)}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-stone-500">Salg til kunde</dt>
                  <dd className="font-medium text-stone-900">
                    {formatNok(e.sellNok)}
                  </dd>
                </div>
              </dl>
              <p className="mt-2 text-xs text-stone-600">{e.when}</p>
              <p className="mt-1 text-xs text-stone-500">{e.camerasPerUnit}</p>
              <p className="mt-2 text-xs leading-relaxed text-stone-500">
                {e.nvidiaNote}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="font-heading text-2xl text-stone-950">
          Enhetsøkonomi (base)
        </h2>
        <ul className="grid gap-2 text-sm text-stone-700 sm:grid-cols-2">
          <li>SW-lisens: {formatNok(rates.softwarePerCameraYearNok)} / kamera / år</li>
          <li>Kamera salg: {formatNok(rates.cameraSellNok)} (COGS {formatNok(rates.cameraCogsNok)})</li>
          <li>Kamera-attach: {Math.round(rates.cameraAttachRate * 100)} % (resten kunde-eid)</li>
          <li>Install (snitt): {formatNok(rates.installPerCameraNok)} / kamera × 0,7</li>
          <li>Pilot services: {formatNok(rates.pilotServicesNok)}</li>
          <li>Win-rate: A {Math.round(rates.winProb.A * 100)} % · B {Math.round(rates.winProb.B * 100)} % · C {Math.round(rates.winProb.C * 100)} %</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="font-heading text-2xl text-stone-950">Per konto</h2>
        <ul className="flex flex-col gap-4">
          {ordered.map((row) => {
            if (!row) return null;
            const b = row.base.breakdown;
            return (
              <li
                key={row.companyId}
                className="rounded-lg border border-stone-300/90 bg-white/75 p-4 sm:p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="font-heading text-xl text-stone-950">
                      {row.brand}
                    </h3>
                    <p className="mt-1 text-sm text-stone-600">
                      {row.base.cameras} kameraer ·{" "}
                      {row.base.edgeUnits
                        .map((u) => `${u.count}× ${edgeLabel(u.sku)}`)
                        .join(" + ")}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Badge
                      variant="outline"
                      className={cn(
                        "rounded-md border font-normal",
                        priorityStyles[row.priority]
                      )}
                    >
                      {row.priority} · {Math.round(row.winProb * 100)} % win
                    </Badge>
                  </div>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  <Stat
                    label="År 1 base"
                    value={formatNok(row.base.revenueYear1)}
                  />
                  <Stat
                    label="Low – high år 1"
                    value={`${formatNokMillions(row.low.revenueYear1)} – ${formatNokMillions(row.high.revenueYear1)}`}
                  />
                  <Stat
                    label="Forventet (EV)"
                    value={formatNok(row.expectedYear1)}
                  />
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-md bg-stone-50 p-3 text-sm">
                    <p className="text-xs font-medium tracking-wide text-stone-500 uppercase">
                      Inntektsfordeling år 1
                    </p>
                    <ul className="mt-2 space-y-1 text-stone-700">
                      <li>Edge HW: {formatNok(b.edgeSell)}</li>
                      <li>Kameraer: {formatNok(b.cameraSell)}</li>
                      <li>Install: {formatNok(b.install)}</li>
                      <li>Pilot: {formatNok(b.pilot)}</li>
                      <li>SW år 1: {formatNok(b.software)}</li>
                    </ul>
                  </div>
                  <div className="rounded-md bg-rose-50/60 p-3 text-sm">
                    <p className="text-xs font-medium tracking-wide text-rose-900/70 uppercase">
                      Ditt innkjøp (COGS) år 1
                    </p>
                    <ul className="mt-2 space-y-1 text-stone-700">
                      <li>Jetson edge: {formatNok(b.edgeCogs)}</li>
                      <li>Kameraer: {formatNok(b.cameraCogs)}</li>
                      <li>Leveranse/services: {formatNok(b.servicesCogs)}</li>
                      <li className="font-medium text-stone-900">
                        Sum COGS: {formatNok(row.base.cogsYear1)}
                      </li>
                      <li>
                        GM: {Math.round(row.base.grossMarginYear1 * 100)} % · 3
                        år kum: {formatNok(row.base.revenueYear3Cumulative)}
                      </li>
                    </ul>
                  </div>
                </div>
                <p className="mt-3 text-xs text-stone-500">
                  {row.commercial.notes}
                </p>
              </li>
            );
          })}
        </ul>
      </section>

      <p className="text-xs leading-relaxed text-stone-500">
        Estimater for planlegging — ikke tilbud. NVIDIA-priser endret seg
        kraftig juli 2026; innhent distributor-offer før binding. MVA, frakt,
        toll og montasje på anlegg kommer i tillegg der relevant.
      </p>
    </div>
  );
}

function Stat({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint?: string;
}) {
  return (
    <div className="rounded-md border border-stone-200 bg-stone-50/80 p-3">
      <p className="text-xs text-stone-500">{label}</p>
      <p className="mt-1 font-medium text-stone-950">{value}</p>
      {hint && <p className="mt-0.5 text-xs text-stone-500">{hint}</p>}
    </div>
  );
}

function GtmSection() {
  return (
    <div className="flex flex-col gap-8">
      <section className="space-y-3 rounded-lg border border-stone-300/90 bg-white/75 p-5 sm:p-6">
        <h2 className="font-heading text-2xl text-stone-950">Tilbudet</h2>
        <p className="text-stone-700 leading-relaxed">{gtm.offerSummary}</p>
        <ul className="mt-4 grid gap-3 sm:grid-cols-3">
          {gtm.valueProps.map((v) => (
            <li
              key={v.title}
              className="rounded-md border border-stone-200 bg-stone-50/80 p-4"
            >
              <p className="font-medium text-stone-950">{v.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                {v.body}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="font-heading text-2xl text-stone-950">ICP</h2>
        <ul className="space-y-2">
          {gtm.icp.map((item) => (
            <li
              key={item}
              className="border-l-2 border-teal-800/40 pl-3 text-sm text-stone-700"
            >
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="font-heading text-2xl text-stone-950">Pakker</h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {gtm.packaging.map((p) => (
            <li
              key={p.name}
              className="rounded-lg border border-stone-300/90 bg-white/70 p-4"
            >
              <p className="font-medium text-stone-950">{p.name}</p>
              <p className="mt-1 text-sm text-stone-700">{p.includes}</p>
              <p className="mt-2 text-xs text-stone-500">{p.when}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="font-heading text-2xl text-stone-950">Salgsmotion</h2>
        <ol className="space-y-2">
          {gtm.salesMotion.map((step, i) => (
            <li key={step} className="flex gap-3 text-sm text-stone-700">
              <span className="font-mono text-teal-900">{i + 1}.</span>
              <span>{step.replace(/^\d+\.\s*/, "")}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="space-y-3">
        <h2 className="font-heading text-2xl text-stone-950">Pipeline-rekkefølge</h2>
        <ol className="grid gap-2 sm:grid-cols-2">
          {gtm.pipelineOrder.map((id, i) => {
            const company = getCompany(id);
            const plan = getAccountPlan(id);
            if (!company || !plan) return null;
            return (
              <li
                key={id}
                className="flex items-center justify-between gap-3 rounded-md border border-stone-200 bg-white/60 px-3 py-2 text-sm"
              >
                <span className="text-stone-800">
                  <span className="font-mono text-stone-400">{i + 1}.</span>{" "}
                  {company.brand}
                </span>
                <Badge
                  variant="outline"
                  className={cn(
                    "rounded-md border font-normal",
                    priorityStyles[plan.priority]
                  )}
                >
                  {plan.priority}
                </Badge>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="space-y-2 rounded-lg border border-dashed border-stone-400/80 bg-stone-50/50 p-4">
        <h2 className="text-sm font-medium text-stone-900">Forutsetninger</h2>
        <ul className="space-y-1.5 text-sm text-stone-600">
          {gtm.assumptions.map((a) => (
            <li key={a}>• {a}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function AccountsSection({
  accounts,
  empty,
}: {
  accounts: typeof accountPlans;
  empty: boolean;
}) {
  if (empty) {
    return (
      <p className="rounded-md border border-dashed border-stone-400 bg-white/50 px-4 py-8 text-center text-stone-600">
        Ingen kontoplaner matcher filteret.
      </p>
    );
  }

  return (
    <ul className="flex flex-col gap-6">
      {accounts.map((plan) => {
        const company = getCompany(plan.companyId);
        if (!company) return null;
        return (
          <li key={plan.companyId}>
            <article className="overflow-hidden rounded-lg border border-stone-300/90 bg-white/75 shadow-[0_1px_0_rgba(28,25,23,0.04)]">
              <div className="border-b border-stone-200 bg-gradient-to-r from-stone-100/90 to-teal-50/40 px-5 py-4 sm:px-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="font-heading text-2xl text-stone-950">
                      {company.brand}
                    </h2>
                    <p className="mt-1 text-sm text-stone-600">
                      {company.legalName} · {company.sector}
                    </p>
                  </div>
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
                <p className="mt-3 text-sm leading-relaxed text-stone-800">
                  {plan.thesis}
                </p>
              </div>

              <div className="grid gap-0 sm:grid-cols-2">
                <div className="space-y-4 border-b border-stone-200 p-5 sm:border-r sm:border-b-0 sm:p-6">
                  <Block title="Anleggsvirkelighet" body={plan.plantReality} />
                  <div>
                    <h3 className="text-xs font-medium tracking-wide text-stone-500 uppercase">
                      Use-cases
                    </h3>
                    <ul className="mt-2 space-y-3">
                      {plan.useCases.map((uc) => (
                        <li key={uc.id} className="space-y-1">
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
                          <p className="text-sm text-stone-700">{uc.angle}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="space-y-4 p-5 sm:p-6">
                  <Block title="Inngangskontakt" body={plan.entryContact} />
                  <div>
                    <h3 className="text-xs font-medium tracking-wide text-stone-500 uppercase">
                      Buying committee
                    </h3>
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
                  <Block title="Tilbud" body={plan.offer} />
                  <Block title="Pilotomfang" body={plan.pilotScope} />
                  <Block title="Suksessmål" body={plan.successMetric} />
                  <Block title="Est. kameraer" body={plan.estimatedCameras} />
                  <div>
                    <h3 className="text-xs font-medium tracking-wide text-stone-500 uppercase">
                      Innspillinger
                    </h3>
                    <ul className="mt-1.5 space-y-1 text-sm text-stone-700">
                      {plan.objections.map((o) => (
                        <li key={o}>• {o}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-md border border-teal-800/20 bg-teal-50/50 p-3">
                    <h3 className="text-xs font-medium tracking-wide text-teal-900 uppercase">
                      Neste steg
                    </h3>
                    <p className="mt-1 text-sm text-teal-950">{plan.nextStep}</p>
                  </div>
                </div>
              </div>
            </article>
          </li>
        );
      })}
    </ul>
  );
}

function Block({ title, body }: { title: string; body: string }) {
  return (
    <div>
      <h3 className="text-xs font-medium tracking-wide text-stone-500 uppercase">
        {title}
      </h3>
      <p className="mt-1 text-sm leading-relaxed text-stone-700">{body}</p>
    </div>
  );
}

function ContactsSection({
  companies: list,
  confidence,
  totalContacts,
}: {
  companies: CompanyRecord[];
  confidence: string;
  totalContacts: number;
}) {
  if (list.length === 0) {
    return (
      <p className="rounded-md border border-dashed border-stone-400 bg-white/50 px-4 py-8 text-center text-stone-600">
        Ingen treff. Prøv et annet søk eller filter.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-stone-600">
        {list.length} selskaper · {totalContacts} kontakter
      </p>
      <ul className="flex flex-col gap-6">
        {list.map((company) => (
          <li key={company.id}>
            <CompanyContacts
              company={company}
              confidenceFilter={confidence}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

function CompanyContacts({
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
  const plan = getAccountPlan(company.id);

  return (
    <article className="overflow-hidden rounded-lg border border-stone-300/90 bg-white/75 shadow-[0_1px_0_rgba(28,25,23,0.04)] backdrop-blur-sm">
      <div className="border-b border-stone-200 bg-gradient-to-r from-stone-100/90 to-teal-50/40 px-5 py-4 sm:px-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-heading text-2xl text-stone-950">
            {company.brand}
          </h2>
          <div className="flex items-center gap-2">
            {plan && (
              <Badge
                variant="outline"
                className={cn(
                  "rounded-md border font-normal",
                  priorityStyles[plan.priority]
                )}
              >
                {plan.priority}
              </Badge>
            )}
            <span className="font-mono text-xs text-stone-500">
              {company.form}
            </span>
          </div>
        </div>
        <p className="mt-1 text-sm text-stone-700">
          {company.legalName} · org.nr. {company.orgNr}
        </p>
        <p className="mt-0.5 text-sm text-stone-600">{company.sector}</p>
        <p className="mt-2 text-sm text-stone-600">
          Anlegg: {company.sites.join(" · ")}
        </p>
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
