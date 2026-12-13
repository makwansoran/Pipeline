"use client";

import { useMemo, useState } from "react";
import { companies } from "@/data/plant-managers";
import {
  getAccountPlan,
  gtm,
  useCaseLabel,
  type AccountPlan,
  type Priority,
} from "@/data/business-plan";
import {
  formatNok,
  formatNokMillions,
  getAccountRevenue,
  portfolio,
  revenuePerSiteYear1,
  sitePackage,
  type AccountRevenue,
} from "@/data/commercial";
import {
  getEnrichedTodos,
  getTodosForCompany,
  opsPhases,
  opsSummary,
  whenLabel,
  type EnrichedTodo,
  type OpsWhen,
} from "@/data/ops-plan";
import { cn } from "cn";
import type { CompanyRecord } from "@/data/plant-managers";

const priorityDot: Record<Priority, string> = {
  A: "bg-teal-700",
  B: "bg-sky-700",
  C: "bg-stone-400",
};

const whenStyles: Record<OpsWhen, string> = {
  now: "bg-teal-800 text-teal-50",
  next: "bg-sky-800 text-sky-50",
  later: "bg-stone-300 text-stone-800",
};

type View = "ops" | "konto";

type Row = {
  id: string;
  company: CompanyRecord;
  plan: AccountPlan;
  rev: AccountRevenue;
};

export function PlantDirectory() {
  const orderedIds = gtm.pipelineOrder;
  const [view, setView] = useState<View>("ops");
  const [selectedId, setSelectedId] = useState(orderedIds[0] ?? "");
  const [query, setQuery] = useState("");
  const [whenFilter, setWhenFilter] = useState<"all" | OpsWhen>("all");

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return orderedIds
      .map((id) => {
        const company = companies.find((c) => c.id === id);
        const plan = getAccountPlan(id);
        const rev = getAccountRevenue(id);
        if (!company || !plan || !rev) return null;
        return { id, company, plan, rev } satisfies Row;
      })
      .filter((r): r is Row => r != null)
      .filter((r) => {
        if (view !== "konto" || !q) return true;
        const hay = [r.company.brand, r.plan.nextStep, r.plan.entryContact]
          .join(" ")
          .toLowerCase();
        return hay.includes(q);
      });
  }, [orderedIds, query, view]);

  const todos = useMemo(() => {
    const q = query.trim().toLowerCase();
    return getEnrichedTodos().filter((t) => {
      if (whenFilter !== "all" && t.when !== whenFilter) return false;
      if (view !== "ops" || !q) return true;
      const hay = [
        t.action,
        t.brand,
        t.contactName,
        t.contact?.email ?? "",
        t.contact?.phone ?? "",
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [query, whenFilter, view]);

  const active = rows.find((r) => r.id === selectedId) ?? rows[0];
  const accountTodos = active ? getTodosForCompany(active.id) : [];
  const t = portfolio.totals;
  const perSite = revenuePerSiteYear1();
  const summary = opsSummary();

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 px-4 py-6 sm:px-6 lg:px-8">
      <header className="space-y-3">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] tracking-[0.2em] text-teal-900 uppercase">
              Spectr IRIS
            </p>
            <h1 className="font-heading text-3xl text-stone-950 sm:text-4xl">
              Operasjonsplan
            </h1>
          </div>
          <p className="text-sm text-stone-600">
            {formatNok(perSite)} / site ·{" "}
            {formatNok(sitePackage.lisensMonthNok)}/mnd
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
          <Stat label="Betalt" value={formatNok(t.paidToDateTotal)} />
          <Stat label="Todo nå" value={String(summary.now)} />
          <Stat label="Todo neste" value={String(summary.next)} />
          <Stat label="Todo senere" value={String(summary.later)} />
          <Stat
            label="År 1 (alle)"
            value={formatNokMillions(t.ifAllCloseYear1)}
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <Tab active={view === "ops"} onClick={() => setView("ops")}>
            Todo-liste
          </Tab>
          <Tab active={view === "konto"} onClick={() => setView("konto")}>
            Per konto
          </Tab>
        </div>
      </header>

      {view === "ops" ? (
        <div className="space-y-5">
          <section className="rounded-xl border border-stone-300/90 bg-white/90 p-5">
            <h2 className="font-heading text-xl text-stone-950">
              Full operasjonell plan
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {opsPhases.map((p) => (
                <div
                  key={p.id}
                  className="rounded-lg border border-stone-200 bg-stone-50/80 p-3"
                >
                  <p className="text-sm font-medium text-stone-950">
                    {p.title}
                  </p>
                  <p className="mt-1 text-xs text-stone-600">{p.goal}</p>
                  <ul className="mt-2 space-y-1 text-xs text-stone-700">
                    {p.steps.map((s) => (
                      <li key={s}>· {s}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <div className="flex flex-wrap items-center gap-2">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Søk todo / person…"
              className="min-w-[180px] flex-1 rounded-md border border-stone-200 bg-white px-3 py-1.5 text-sm outline-none focus:border-teal-700"
            />
            {(["all", "now", "next", "later"] as const).map((w) => (
              <button
                key={w}
                type="button"
                onClick={() => setWhenFilter(w)}
                className={cn(
                  "rounded-md px-2.5 py-1 text-xs font-medium",
                  whenFilter === w
                    ? "bg-stone-900 text-white"
                    : "bg-stone-100 text-stone-700 hover:bg-stone-200"
                )}
              >
                {w === "all" ? "Alle" : whenLabel[w]}
              </button>
            ))}
          </div>

          <section className="space-y-6">
            {(["now", "next", "later"] as OpsWhen[])
              .filter((w) => whenFilter === "all" || whenFilter === w)
              .map((w) => {
                const items = todos.filter((t) => t.when === w);
                if (items.length === 0) return null;
                return (
                  <div key={w}>
                    <div className="mb-2 flex items-center gap-2">
                      <span
                        className={cn(
                          "rounded px-2 py-0.5 text-[11px] font-medium",
                          whenStyles[w]
                        )}
                      >
                        {whenLabel[w]}
                      </span>
                      <span className="text-xs text-stone-500">
                        {items.length} oppgaver
                      </span>
                    </div>
                    <ul className="divide-y divide-stone-100 overflow-hidden rounded-xl border border-stone-300/90 bg-white/90">
                      {items.map((todo) => (
                        <TodoRow
                          key={todo.id}
                          todo={todo}
                          onOpenAccount={(id) => {
                            setSelectedId(id);
                            setView("konto");
                          }}
                        />
                      ))}
                    </ul>
                  </div>
                );
              })}
          </section>
        </div>
      ) : (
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
                const selected = r.id === (active?.id ?? selectedId);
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
                          selected
                            ? "bg-teal-200"
                            : priorityDot[r.plan.priority]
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
                </div>
                <div className="text-right">
                  <p className="text-2xl font-medium tabular-nums text-stone-950">
                    {formatNokMillions(active.rev.base.revenueYear1)}
                  </p>
                  <p className="text-[11px] text-stone-500">
                    år 1 · {active.rev.base.sites} site
                  </p>
                </div>
              </div>

              <div className="mt-5">
                <h3 className="text-[11px] font-medium tracking-wide text-stone-500 uppercase">
                  Todo — kontakt disse
                </h3>
                {accountTodos.length === 0 ? (
                  <p className="mt-2 text-sm text-stone-500">Ingen todo.</p>
                ) : (
                  <ul className="mt-2 divide-y divide-stone-100 rounded-lg border border-stone-200">
                    {accountTodos.map((todo) => (
                      <TodoRow
                        key={todo.id}
                        todo={todo}
                        onOpenAccount={() => undefined}
                      />
                    ))}
                  </ul>
                )}
              </div>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <Block label="Hub">{active.plan.multisite.hubSite}</Block>
                <Block label="Deretter">
                  {active.plan.multisite.expansionSites.map((s) => (
                    <div key={s}>→ {s}</div>
                  ))}
                </Block>
                <Block label="Penger">
                  {active.rev.base.sites} × {formatNok(perSite)} ={" "}
                  <span className="font-medium">
                    {formatNok(active.rev.base.revenueYear1)}
                  </span>
                  {active.rev.paidToDateNok > 0 && (
                    <p className="mt-1 text-emerald-800">
                      Betalt: {formatNok(active.rev.paidToDateNok)}
                    </p>
                  )}
                </Block>
                <Block label="Use-case">
                  <div className="flex flex-wrap gap-1.5">
                    {active.plan.useCases
                      .filter((u) => u.fit !== "low")
                      .map((u) => (
                        <span
                          key={u.id}
                          className="rounded-md bg-stone-100 px-2 py-0.5 text-[11px]"
                        >
                          {useCaseLabel[u.id]}
                        </span>
                      ))}
                  </div>
                </Block>
              </div>
            </article>
          ) : null}
        </div>
      )}
    </div>
  );
}

function TodoRow({
  todo,
  onOpenAccount,
}: {
  todo: EnrichedTodo;
  onOpenAccount: (id: string) => void;
}) {
  const c = todo.contact;
  return (
    <li className="flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
      <div className="min-w-0 flex-1">
        <button
          type="button"
          onClick={() => onOpenAccount(todo.companyId)}
          className="text-left text-[11px] font-medium tracking-wide text-teal-900 uppercase hover:underline"
        >
          {todo.brand}
        </button>
        <p className="mt-0.5 text-sm font-medium leading-snug text-stone-950">
          {todo.action}
        </p>
      </div>
      <div className="shrink-0 sm:max-w-[280px] sm:text-right">
        <p className="text-sm font-medium text-stone-900">
          Kontakt: {todo.contactName}
        </p>
        {c ? (
          <div className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-xs text-teal-900 sm:justify-end">
            {c.phone && (
              <a href={`tel:${c.phone.replace(/[^\d+]/g, "")}`}>{c.phone}</a>
            )}
            {c.email && !c.email.includes(" ") && (
              <a href={`mailto:${c.email}`}>{c.email}</a>
            )}
            {c.linkedin && (
              <a href={c.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            )}
          </div>
        ) : (
          <p className="mt-0.5 text-xs text-stone-500">Kontaktinfo mangler</p>
        )}
        {c?.title && (
          <p className="mt-0.5 text-[11px] text-stone-500">{c.title}</p>
        )}
      </div>
    </li>
  );
}

function Tab({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-md px-3 py-1.5 text-sm font-medium",
        active
          ? "bg-stone-900 text-white"
          : "bg-stone-100 text-stone-700 hover:bg-stone-200"
      )}
    >
      {children}
    </button>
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
