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
      {/* Snapshot */}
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
              · 120k oppstart + {formatNok(sitePackage.lisensMonthNok)}/mnd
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

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
        {/* Pipeline table */}
        <section className="overflow-hidden rounded-xl border border-stone-300/90 bg-white/80">
          <div className="flex items-center gap-2 border-b border-stone-200 px-3 py-2">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Søk…"
              className="w-full rounded-md border border-stone-200 bg-stone-50 px-2.5 py-1.5 text-sm outline-none focus:border-teal-700"
            />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead className="border-b border-stone-200 bg-stone-50 text-[11px] tracking-wide text-stone-500 uppercase">
                <tr>
                  <th className="px-3 py-2 font-medium">Konto</th>
                  <th className="px-3 py-2 font-medium">Plan</th>
                  <th className="px-3 py-2 font-medium">Gjør nå</th>
                  <th className="px-3 py-2 text-right font-medium">År 1</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {rows.map((r, i) => {
                  const selected = r.id === active?.id;
                  const isCustomer = r.company.relationship === "customer";
                  return (
                    <tr
                      key={r.id}
                      onClick={() => setSelectedId(r.id)}
                      className={cn(
                        "cursor-pointer transition-colors",
                        selected
                          ? "bg-teal-900 text-teal-50"
                          : "hover:bg-stone-50"
                      )}
                    >
                      <td className="px-3 py-3 align-top">
                        <div className="flex items-start gap-2">
                          <span
                            className={cn(
                              "mt-1.5 h-2 w-2 shrink-0 rounded-full",
                              selected
                                ? "bg-teal-200"
                                : priorityDot[r.plan.priority]
                            )}
                          />
                          <div>
                            <p className="font-medium">
                              <span
                                className={cn(
                                  "mr-1 font-mono text-[10px]",
                                  selected ? "text-teal-200/70" : "text-stone-400"
                                )}
                              >
                                {i + 1}.
                              </span>
                              {r.company.brand}
                            </p>
                            <p
                              className={cn(
                                "text-[11px]",
                                selected ? "text-teal-100/80" : "text-stone-500"
                              )}
                            >
                              {isCustomer
                                ? `Kunde · betalt ${formatNok(r.rev.paidToDateNok)}`
                                : `Prio ${r.plan.priority} · ${r.rev.base.sites} site`}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-3 align-top">
                        <p className="leading-snug">
                          {r.plan.multisite.hubSite}
                        </p>
                        <p
                          className={cn(
                            "mt-0.5 text-[11px] leading-snug",
                            selected ? "text-teal-100/75" : "text-stone-500"
                          )}
                        >
                          → {r.plan.multisite.expansionSites[0] ?? "—"}
                        </p>
                      </td>
                      <td
                        className={cn(
                          "max-w-[180px] px-3 py-3 align-top leading-snug",
                          selected ? "text-teal-50" : "text-stone-700"
                        )}
                      >
                        {r.plan.nextStep}
                      </td>
                      <td
                        className={cn(
                          "px-3 py-3 text-right align-top font-medium tabular-nums",
                          selected ? "text-teal-50" : "text-stone-900"
                        )}
                      >
                        {formatNokMillions(r.rev.base.revenueYear1)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Plan card */}
        {active ? (
          <aside className="sticky top-4 space-y-3 rounded-xl border border-stone-300/90 bg-white/90 p-4 shadow-[0_1px_0_rgba(28,25,23,0.04)]">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-mono text-[10px] tracking-wide text-teal-900 uppercase">
                  Plan
                </p>
                <h2 className="font-heading text-2xl text-stone-950">
                  {active.company.brand}
                </h2>
              </div>
              <span
                className={cn(
                  "rounded-md px-2 py-0.5 text-[11px] font-medium",
                  active.company.relationship === "customer"
                    ? "bg-emerald-100 text-emerald-950"
                    : "bg-stone-100 text-stone-700"
                )}
              >
                {active.company.relationship === "customer"
                  ? "Kunde"
                  : `Prio ${active.plan.priority}`}
              </span>
            </div>

            <ol className="space-y-2.5 border-y border-stone-200 py-3">
              <Step n={1} label="Hub">
                {active.plan.multisite.hubSite}
              </Step>
              <Step n={2} label="Deretter">
                {active.plan.multisite.expansionSites.slice(0, 2).join(" · ")}
              </Step>
              <Step n={3} label="Penger">
                {active.rev.base.sites} × {formatNok(perSite)} ={" "}
                <span className="font-medium text-stone-950">
                  {formatNok(active.rev.base.revenueYear1)}
                </span>
                <span className="mt-1 block text-[11px] text-stone-500">
                  Oppstart {formatNok(sitePackage.oppstartNok)} (Echo{" "}
                  {formatNok(sitePackage.echoSellNok)}) ·{" "}
                  {formatNok(sitePackage.lisensMonthNok)}/mnd årlig · Jetson
                  COGS {formatNok(sitePackage.jetsonCogsLowNok)}–
                  {formatNok(sitePackage.jetsonCogsHighNok)}
                </span>
                {active.rev.paidToDateNok > 0 && (
                  <span className="block text-emerald-800">
                    + betalt {formatNok(active.rev.paidToDateNok)}
                  </span>
                )}
              </Step>
              <Step n={4} label="Gjør nå">
                {active.plan.nextStep}
              </Step>
            </ol>

            <div>
              <p className="text-[11px] font-medium tracking-wide text-stone-500 uppercase">
                Kontakt
              </p>
              {(() => {
                const pm = active.company.plantManagers[0];
                if (!pm) return <p className="text-sm text-stone-500">—</p>;
                return (
                  <div className="mt-1 space-y-1 text-sm">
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
            </div>

            <div className="flex flex-wrap gap-1.5">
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

            <details className="text-sm text-stone-600">
              <summary className="cursor-pointer text-stone-500 hover:text-stone-800">
                Mer
              </summary>
              <div className="mt-2 space-y-2 border-t border-stone-100 pt-2">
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
          </aside>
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

function Step({
  n,
  label,
  children,
}: {
  n: number;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <li className="flex gap-3 text-sm">
      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-stone-900 font-mono text-[10px] text-white">
        {n}
      </span>
      <div className="min-w-0">
        <p className="text-[11px] font-medium tracking-wide text-stone-500 uppercase">
          {label}
        </p>
        <p className="leading-snug text-stone-800">{children}</p>
      </div>
    </li>
  );
}
