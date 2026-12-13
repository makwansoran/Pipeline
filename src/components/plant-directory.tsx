"use client";

import { useMemo, useState } from "react";
import {
  companies,
  confidenceLabel,
  type Confidence,
} from "@/data/plant-managers";
import {
  getAccountPlan,
  gtm,
  useCaseLabel,
  type Priority,
} from "@/data/business-plan";
import {
  formatNok,
  formatNokMillions,
  getAccountRevenue,
  portfolio,
  revenuePerSiteYear1,
  sitePackage,
} from "@/data/commercial";
import { cn } from "cn";

const priorityDot: Record<Priority, string> = {
  A: "bg-teal-700",
  B: "bg-sky-700",
  C: "bg-stone-400",
};

const confDot: Record<Confidence, string> = {
  high: "bg-emerald-600",
  medium: "bg-amber-500",
  low: "bg-orange-500",
  unknown: "bg-stone-400",
};

export function PlantDirectory() {
  const orderedIds = gtm.pipelineOrder;
  const [selectedId, setSelectedId] = useState(orderedIds[0] ?? "");
  const [query, setQuery] = useState("");

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return orderedIds
      .map((id) => {
        const company = companies.find((c) => c.id === id);
        const plan = getAccountPlan(id);
        const rev = getAccountRevenue(id);
        if (!company || !plan || !rev) return null;
        return { id, company, plan, rev };
      })
      .filter((r): r is NonNullable<typeof r> => r != null)
      .filter((r) => {
        if (!q) return true;
        const hay = [
          r.company.brand,
          r.plan.nextStep,
          r.plan.multisite.hubSite,
          r.plan.entryContact,
          r.rev.commercial.project ?? "",
        ]
          .join(" ")
          .toLowerCase();
        return hay.includes(q);
      });
  }, [orderedIds, query]);

  const active = rows.find((r) => r.id === selectedId) ?? rows[0];
  const t = portfolio.totals;
  const perSite = revenuePerSiteYear1();

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 px-4 py-6 sm:px-6 lg:px-8">
      <header className="space-y-3">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] tracking-[0.2em] text-teal-900 uppercase">
              Spectr IRIS
            </p>
            <h1 className="font-heading text-3xl text-stone-950 sm:text-4xl">
              Pipeline
            </h1>
          </div>
          <p className="text-sm text-stone-600">
            Pris / site år 1:{" "}
            <span className="font-medium text-stone-950">
              {formatNok(perSite)}
            </span>
            <span className="text-stone-400">
              {" "}
              · 120k + {formatNok(sitePackage.lisensMonthNok)}/mnd
            </span>
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          <Stat label="Betalt" value={formatNok(t.paidToDateTotal)} />
          <Stat label="År 1 (alle)" value={formatNokMillions(t.ifAllCloseYear1)} />
          <Stat label="EV år 1" value={formatNokMillions(t.expectedYear1)} />
          <Stat label="Konti" value={String(rows.length)} />
        </div>
      </header>

      {/* Narrow account list · wide plan */}
      <div className="grid gap-4 lg:grid-cols-[200px_minmax(0,1fr)] lg:items-start">
        <nav className="overflow-hidden rounded-xl border border-stone-300/90 bg-white/80">
          <div className="border-b border-stone-200 px-2 py-2">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Søk…"
              className="w-full rounded-md border border-stone-200 bg-stone-50 px-2 py-1.5 text-xs outline-none focus:border-teal-700"
            />
          </div>
          <ul className="max-h-[70vh] divide-y divide-stone-100 overflow-y-auto">
            {rows.map((r, i) => {
              const selected = r.id === active?.id;
              const isCustomer = r.company.relationship === "customer";
              return (
                <li key={r.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedId(r.id)}
                    className={cn(
                      "flex w-full items-start gap-2 px-2.5 py-2.5 text-left text-sm transition-colors",
                      selected
                        ? "bg-teal-900 text-teal-50"
                        : "hover:bg-stone-50 text-stone-900"
                    )}
                  >
                    <span
                      className={cn(
                        "mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full",
                        selected ? "bg-teal-200" : priorityDot[r.plan.priority]
                      )}
                    />
                    <span className="min-w-0">
                      <span className="block truncate font-medium leading-snug">
                        <span
                          className={cn(
                            "mr-1 font-mono text-[10px]",
                            selected ? "text-teal-200/70" : "text-stone-400"
                          )}
                        >
                          {i + 1}.
                        </span>
                        {r.company.brand}
                      </span>
                      <span
                        className={cn(
                          "block truncate text-[10px]",
                          selected ? "text-teal-100/75" : "text-stone-500"
                        )}
                      >
                        {isCustomer ? "Kunde" : `Prio ${r.plan.priority}`}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {active ? (
          <article className="rounded-xl border border-stone-300/90 bg-white/90 p-5 sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-stone-200 pb-4">
              <div>
                <p className="font-mono text-[11px] tracking-wide text-teal-900 uppercase">
                  Plan
                </p>
                <h2 className="font-heading text-3xl text-stone-950 sm:text-4xl">
                  {active.company.brand}
                </h2>
                <p className="mt-1 text-sm text-stone-600">
                  {active.rev.commercial.project ?? active.company.sector}
                </p>
              </div>
              <div className="text-right">
                <span
                  className={cn(
                    "inline-block rounded-md px-2 py-0.5 text-[11px] font-medium",
                    active.company.relationship === "customer"
                      ? "bg-emerald-100 text-emerald-950"
                      : "bg-stone-100 text-stone-700"
                  )}
                >
                  {active.company.relationship === "customer"
                    ? "Kunde"
                    : `Prio ${active.plan.priority}`}
                </span>
                <p className="mt-2 text-2xl font-medium tabular-nums text-stone-950">
                  {formatNokMillions(active.rev.base.revenueYear1)}
                </p>
                <p className="text-[11px] text-stone-500">
                  år 1 · {active.rev.base.sites} site
                  {active.rev.base.sites === 1 ? "" : "s"}
                </p>
              </div>
            </div>

            <div className="mt-5 grid gap-6 sm:grid-cols-2">
              <div className="space-y-4">
                <Block label="Hub">{active.plan.multisite.hubSite}</Block>
                <Block label="Deretter">
                  <ul className="space-y-1">
                    {active.plan.multisite.expansionSites.map((s) => (
                      <li key={s}>→ {s}</li>
                    ))}
                  </ul>
                </Block>
                <Block label="Gjør nå">
                  <p className="text-base font-medium text-teal-950">
                    {active.plan.nextStep}
                  </p>
                </Block>
              </div>

              <div className="space-y-4">
                <Block label="Penger">
                  <p>
                    {active.rev.base.sites} × {formatNok(perSite)} ={" "}
                    <span className="font-medium text-stone-950">
                      {formatNok(active.rev.base.revenueYear1)}
                    </span>
                  </p>
                  <ul className="mt-2 space-y-1 text-stone-600">
                    <li>
                      Oppstart {formatNok(sitePackage.oppstartNok)} (Echo{" "}
                      {formatNok(sitePackage.echoSellNok)})
                    </li>
                    <li>
                      Lisens {formatNok(sitePackage.lisensMonthNok)}/mnd · årlig
                      faktura
                    </li>
                    <li>
                      Jetson COGS {formatNok(sitePackage.jetsonCogsLowNok)}–
                      {formatNok(sitePackage.jetsonCogsHighNok)} (vi kjøper)
                    </li>
                  </ul>
                  {active.rev.paidToDateNok > 0 && (
                    <p className="mt-2 font-medium text-emerald-800">
                      Betalt hittil: {formatNok(active.rev.paidToDateNok)}
                    </p>
                  )}
                </Block>

                <Block label="Kontakt">
                  {(() => {
                    const pm = active.company.plantManagers[0];
                    if (!pm) return <p>—</p>;
                    return (
                      <div className="space-y-1">
                        <p className="font-medium text-stone-950">
                          {pm.name}
                          <span className="ml-2 font-normal text-stone-500">
                            {pm.title}
                          </span>
                        </p>
                        <div className="flex flex-wrap gap-x-3 gap-y-1 text-teal-900">
                          {pm.phone && (
                            <a href={`tel:${pm.phone.replace(/[^\d+]/g, "")}`}>
                              {pm.phone}
                            </a>
                          )}
                          {pm.email && !pm.email.includes(" ") && (
                            <a href={`mailto:${pm.email}`}>{pm.email}</a>
                          )}
                          {pm.linkedin && (
                            <a
                              href={pm.linkedin}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              LinkedIn
                            </a>
                          )}
                        </div>
                      </div>
                    );
                  })()}
                </Block>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {active.plan.useCases
                .filter((u) => u.fit !== "low")
                .map((u) => (
                  <span
                    key={u.id}
                    className="rounded-md bg-stone-100 px-2 py-0.5 text-[11px] text-stone-700"
                  >
                    {useCaseLabel[u.id]}
                  </span>
                ))}
            </div>

            <details className="mt-4 text-sm text-stone-600">
              <summary className="cursor-pointer text-stone-500 hover:text-stone-800">
                Mer
              </summary>
              <div className="mt-2 space-y-2 border-t border-stone-100 pt-3">
                <p>{active.plan.thesis}</p>
                <p>
                  <span className="text-stone-500">Playbook:</span>{" "}
                  {active.plan.multisite.playbook}
                </p>
                <p>
                  <span className="text-stone-500">Year-2:</span>{" "}
                  {active.plan.multisite.year2Sites}
                </p>
                {active.company.address && (
                  <p>
                    <span className="text-stone-500">Adresse:</span>{" "}
                    {active.company.address}
                  </p>
                )}
                <ul className="space-y-2 pt-1">
                  {active.company.plantManagers.slice(1).map((pm) => (
                    <li key={`${pm.name}-${pm.site}`} className="text-xs">
                      <span className="font-medium text-stone-800">
                        {pm.name}
                      </span>{" "}
                      · {pm.title}
                      <span
                        className={cn(
                          "ml-1 inline-block h-1.5 w-1.5 rounded-full",
                          confDot[pm.confidence]
                        )}
                        title={confidenceLabel(pm.confidence)}
                      />
                      <br />
                      {[pm.phone, pm.email].filter(Boolean).join(" · ")}
                    </li>
                  ))}
                </ul>
              </div>
            </details>
          </article>
        ) : null}
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-stone-200 bg-white/70 px-3 py-2">
      <p className="text-[11px] text-stone-500">{label}</p>
      <p className="mt-0.5 text-sm font-medium text-stone-950">{value}</p>
    </div>
  );
}

function Block({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="text-[11px] font-medium tracking-wide text-stone-500 uppercase">
        {label}
      </p>
      <div className="mt-1 text-sm leading-relaxed text-stone-800">
        {children}
      </div>
    </div>
  );
}
