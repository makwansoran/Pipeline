"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import {
  buildProspectCards,
  defaultStage,
  loadPipelineState,
  pipelineStages,
  savePipelineState,
  stageColumnTotal,
  type PipelineStage,
  type PipelineState,
  type ProspectCard,
} from "@/data/pipeline";
import {
  formatNok,
  formatNokMillions,
  revenuePerSiteYear1,
  sitePackage,
  sitePackageIncludes,
  sitePackageLines,
} from "@/data/commercial";
import { useCaseLabel } from "@/data/business-plan";
import { cn } from "cn";

const priorityTone: Record<string, string> = {
  A: "bg-[#1e1f2b] text-white",
  B: "bg-[#5c5c62] text-white",
  C: "bg-[#e6e6e8] text-[#1e1f2b]",
};

export function PipelineKanban() {
  const cards = useMemo(() => buildProspectCards(), []);
  const [stages, setStages] = useState<Record<string, PipelineState>>({});
  const [hydrated, setHydrated] = useState(false);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [overStage, setOverStage] = useState<PipelineStage | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState("");

  useEffect(() => {
    const loaded = loadPipelineState();
    const next: Record<string, PipelineState> = {};
    for (const c of cards) {
      next[c.id] = loaded[c.id] ?? {
        stage: defaultStage(c.id),
        notes: "",
        updatedAt: new Date().toISOString(),
      };
    }
    setStages(next);
    setHydrated(true);
  }, [cards]);

  useEffect(() => {
    if (!hydrated) return;
    savePipelineState(stages);
  }, [stages, hydrated]);

  const selected = cards.find((c) => c.id === selectedId) ?? null;
  const selectedState = selectedId ? stages[selectedId] : undefined;

  useEffect(() => {
    setNoteDraft(selectedState?.notes ?? "");
  }, [selectedId, selectedState?.notes]);

  function moveTo(id: string, stage: PipelineStage) {
    setStages((prev) => ({
      ...prev,
      [id]: {
        stage,
        notes: prev[id]?.notes ?? "",
        updatedAt: new Date().toISOString(),
      },
    }));
  }

  function saveNotes(id: string, notes: string) {
    setStages((prev) => ({
      ...prev,
      [id]: {
        stage: prev[id]?.stage ?? defaultStage(id),
        notes,
        updatedAt: new Date().toISOString(),
      },
    }));
  }

  const pipelineValue = cards.reduce((n, c) => {
    const st = stages[c.id]?.stage ?? defaultStage(c.id);
    if (st === "paused") return n;
    return n + c.saleBase;
  }, 0);

  const customerCount = cards.filter(
    (c) => (stages[c.id]?.stage ?? defaultStage(c.id)) === "customer",
  ).length;

  const perSite = revenuePerSiteYear1();

  return (
    <div className="flex h-[100dvh] w-full flex-col gap-3 px-3 py-3 sm:px-4">
      <header className="flex shrink-0 flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[10px] tracking-[0.2em] text-[#1e1f2b] uppercase">
            Spectr IRIS
          </p>
          <h1 className="font-heading text-2xl text-[#1e1f2b] sm:text-3xl">
            Pipeline
          </h1>
        </div>
        <div className="flex flex-wrap gap-2 text-sm">
          <Stat label="Pris / site" value={formatNok(perSite)} />
          <Stat
            label="Sum alle sites"
            value={formatNokMillions(pipelineValue)}
          />
          <Stat label="Kunde" value={String(customerCount)} />
        </div>
      </header>

      {/* All columns visible — equal width grid, no horizontal scroll */}
      <div className="grid min-h-0 flex-1 grid-cols-2 gap-2 md:grid-cols-3 xl:grid-cols-6">
        {pipelineStages.map((col) => {
          const colCards = cards.filter(
            (c) => (stages[c.id]?.stage ?? defaultStage(c.id)) === col.id,
          );
          const total = stageColumnTotal(cards, stages, col.id);
          const isOver = overStage === col.id;

          return (
            <section
              key={col.id}
              className={cn(
                "flex min-h-0 min-w-0 flex-col rounded-lg border bg-[#f3f3f4]",
                isOver
                  ? "border-[#1e1f2b] ring-2 ring-[#1e1f2b]/15"
                  : "border-[#e6e6e8]",
              )}
              onDragOver={(e) => {
                e.preventDefault();
                setOverStage(col.id);
              }}
              onDragLeave={() => {
                setOverStage((s) => (s === col.id ? null : s));
              }}
              onDrop={(e) => {
                e.preventDefault();
                const id = e.dataTransfer.getData("text/plain") || draggingId;
                if (id) moveTo(id, col.id);
                setDraggingId(null);
                setOverStage(null);
              }}
            >
              <div className="shrink-0 border-b border-[#e6e6e8] px-2 py-1.5">
                <div className="flex items-baseline justify-between gap-1">
                  <h2 className="truncate text-xs font-semibold text-[#1e1f2b]">
                    {col.label}
                  </h2>
                  <span className="font-mono text-[10px] text-[#8a8a92]">
                    {colCards.length}
                  </span>
                </div>
                <p className="truncate font-mono text-[10px] text-[#1e1f2b]">
                  {formatNok(total)}
                </p>
              </div>

              <div className="flex min-h-0 flex-1 flex-col gap-1.5 overflow-y-auto p-1.5">
                {colCards.map((card) => (
                  <KanbanCard
                    key={card.id}
                    card={card}
                    active={selectedId === card.id}
                    dragging={draggingId === card.id}
                    onDragStart={() => setDraggingId(card.id)}
                    onDragEnd={() => {
                      setDraggingId(null);
                      setOverStage(null);
                    }}
                    onOpen={() => setSelectedId(card.id)}
                  />
                ))}
                {colCards.length === 0 && (
                  <p className="px-1 py-6 text-center text-[10px] text-[#8a8a92]">
                    Dra hit
                  </p>
                )}
              </div>
            </section>
          );
        })}
      </div>

      {selected && selectedState && (
        <PlanSheet
          card={selected}
          state={selectedState}
          noteDraft={noteDraft}
          onNoteChange={setNoteDraft}
          onSaveNotes={() => saveNotes(selected.id, noteDraft)}
          onMove={(stage) => moveTo(selected.id, stage)}
          onClose={() => setSelectedId(null)}
        />
      )}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-[#e6e6e8] bg-white px-2.5 py-1">
      <p className="text-[9px] tracking-wide text-[#8a8a92] uppercase">
        {label}
      </p>
      <p className="font-heading text-sm text-[#1e1f2b] sm:text-base">
        {value}
      </p>
    </div>
  );
}

function KanbanCard({
  card,
  active,
  dragging,
  onDragStart,
  onDragEnd,
  onOpen,
}: {
  card: ProspectCard;
  active: boolean;
  dragging: boolean;
  onDragStart: () => void;
  onDragEnd: () => void;
  onOpen: () => void;
}) {
  return (
    <article
      draggable
      onDragStart={(e) => {
        e.dataTransfer.setData("text/plain", card.id);
        e.dataTransfer.effectAllowed = "move";
        onDragStart();
      }}
      onDragEnd={onDragEnd}
      className={cn(
        "cursor-grab rounded-md border bg-white px-2 py-1.5 shadow-sm transition active:cursor-grabbing",
        active
          ? "border-[#1e1f2b] ring-1 ring-[#1e1f2b]/20"
          : "border-[#e6e6e8] hover:border-[#e6e6e8]",
        dragging && "opacity-40",
      )}
    >
      <div className="flex items-start justify-between gap-1">
        <h3 className="line-clamp-2 font-heading text-[13px] leading-tight text-[#1e1f2b]">
          {card.brand}
        </h3>
        <span
          className={cn(
            "shrink-0 rounded px-1 py-px font-mono text-[9px]",
            priorityTone[card.priority],
          )}
        >
          {card.priority}
        </span>
      </div>

      {card.rev.commercial.invoiceOverride ? (
        <>
          <p className="mt-1 font-mono text-[11px] text-[#1e1f2b]">
            {formatNok(card.rev.commercial.invoiceOverride.year1Nok)} / site
          </p>
          <p className="truncate text-[10px] text-[#8a8a92]">
            deretter{" "}
            {formatNok(card.rev.commercial.invoiceOverride.recurringYearNok)}
            /år · {card.contactName}
          </p>
        </>
      ) : (
        <>
          <p className="mt-1 font-mono text-[11px] text-[#1e1f2b]">
            {formatNok(card.perSite)} / site
          </p>
          <p className="truncate text-[10px] text-[#8a8a92]">
            {card.siteCount} site
            {card.siteCount === 1 ? "" : "s"} → {card.saleBaseLabel} ·{" "}
            {card.contactName}
          </p>
        </>
      )}

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onOpen();
        }}
        className="mt-1 text-[10px] font-medium text-[#1e1f2b] underline-offset-2 hover:underline"
      >
        Les mer
      </button>
    </article>
  );
}

function PlanSheet({
  card,
  state,
  noteDraft,
  onNoteChange,
  onSaveNotes,
  onMove,
  onClose,
}: {
  card: ProspectCard;
  state: PipelineState;
  noteDraft: string;
  onNoteChange: (v: string) => void;
  onSaveNotes: () => void;
  onMove: (stage: PipelineStage) => void;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#1e1f2b]/45 sm:items-center sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="plan-sheet-title"
    >
      <div
        className="flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-2xl border border-[#e6e6e8] bg-white shadow-2xl sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex shrink-0 items-start justify-between gap-3 border-b border-[#e6e6e8] px-5 py-4">
          <div>
            <p className="font-mono text-[10px] tracking-widest text-[#1e1f2b] uppercase">
              Kontoplan
            </p>
            <h2
              id="plan-sheet-title"
              className="font-heading text-2xl text-[#1e1f2b]"
            >
              {card.brand}
            </h2>
            <p className="text-sm text-[#5c5c62]">{card.sector}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md px-2 py-1 text-sm text-[#5c5c62] hover:bg-[#e6e6e8]"
          >
            Lukk
          </button>
        </div>

        <div className="min-h-0 flex-1 space-y-5 overflow-y-auto px-5 py-4">
          <Section title="Pris per site (ikke per selskap)">
            <p className="mb-3 text-sm text-[#5c5c62]">
              Vi selger én IRIS-pakke per anlegg de opererer. Selskapet er
              bare samlingen av sites.
            </p>
            {card.rev.commercial.invoiceOverride ? (
              <ul className="space-y-1.5">
                {card.rev.commercial.invoiceOverride.lines.map((line) => (
                  <li
                    key={line.label}
                    className="flex justify-between rounded-md border border-[#e6e6e8] bg-white px-3 py-2 text-sm"
                  >
                    <span className="text-[#5c5c62]">{line.label}</span>
                    <span className="font-mono text-[#1e1f2b]">
                      {formatNok(line.amountNok)}
                    </span>
                  </li>
                ))}
                <li className="flex justify-between px-3 pt-1 text-sm font-medium">
                  <span>Sum site år 1</span>
                  <span className="font-mono">
                    {formatNok(card.rev.commercial.invoiceOverride.year1Nok)}
                  </span>
                </li>
                <li className="flex justify-between px-3 text-sm text-[#5c5c62]">
                  <span>Neste år (lisens)</span>
                  <span className="font-mono">
                    {formatNok(
                      card.rev.commercial.invoiceOverride.recurringYearNok,
                    )}
                    /år
                  </span>
                </li>
              </ul>
            ) : (
              <>
                <ul className="space-y-1.5">
                  {sitePackageLines.map((line) => (
                    <li
                      key={line.id}
                      className="flex items-start justify-between gap-3 rounded-md border border-[#e6e6e8] bg-white px-3 py-2 text-sm"
                    >
                      <span>
                        <span className="text-[#1e1f2b]">{line.label}</span>
                        <span className="mt-0.5 block text-xs text-[#8a8a92]">
                          {line.detail}
                        </span>
                      </span>
                      <span className="shrink-0 font-mono text-[#1e1f2b]">
                        {formatNok(line.amountNok)}
                      </span>
                    </li>
                  ))}
                  <li className="flex justify-between px-3 pt-1 text-sm font-medium">
                    <span>Sum / site år 1</span>
                    <span className="font-mono">{formatNok(card.perSite)}</span>
                  </li>
                  <li className="flex justify-between px-3 text-sm text-[#5c5c62]">
                    <span>Lisens deretter</span>
                    <span className="font-mono">
                      {formatNok(sitePackage.lisensYearNok)}/år
                    </span>
                  </li>
                </ul>
                <ul className="mt-3 space-y-1 text-xs text-[#8a8a92]">
                  {sitePackageIncludes.map((item) => (
                    <li key={item}>· {item}</li>
                  ))}
                </ul>
              </>
            )}
          </Section>

          <Section title={`Sites de opererer (${card.sites.length})`}>
            <ul className="space-y-1.5">
              {card.sites.map((site) => (
                <li
                  key={site}
                  className="flex items-start justify-between gap-3 rounded-md border border-[#e6e6e8] bg-white px-3 py-2 text-sm"
                >
                  <span className="text-[#1e1f2b]">{site}</span>
                  <span className="shrink-0 font-mono text-[#1e1f2b]">
                    {card.rev.commercial.invoiceOverride
                      ? formatNok(
                          card.rev.commercial.invoiceOverride.year1Nok,
                        )
                      : formatNok(card.perSite)}
                  </span>
                </li>
              ))}
              <li className="flex justify-between px-3 pt-1 text-sm font-medium">
                <span>
                  {card.sites.length} ×{" "}
                  {card.rev.commercial.invoiceOverride
                    ? formatNok(card.rev.commercial.invoiceOverride.year1Nok)
                    : formatNok(card.perSite)}
                </span>
                <span className="font-mono">{card.saleBaseLabel}</span>
              </li>
            </ul>
            {card.rev.commercial.sitesHigh > card.sites.length && (
              <p className="mt-2 text-xs text-[#8a8a92]">
                Oppside: opptil {card.rev.commercial.sitesHigh} sites →{" "}
                {card.saleHighLabel} (år 1)
              </p>
            )}
            <p className="mt-2 text-xs text-[#8a8a92]">
              Hub: {card.hubSite} · Utvid: {card.expansionSites.join(", ")}
            </p>
            <p className="text-xs text-[#8a8a92]">Playbook: {card.playbook}</p>
          </Section>

          <Section title="Status">
            <div className="flex flex-wrap gap-1.5">
              {pipelineStages.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => onMove(s.id)}
                  className={cn(
                    "rounded-md px-2.5 py-1.5 text-xs",
                    state.stage === s.id
                      ? "bg-[#1e1f2b] text-white"
                      : "bg-white text-[#5c5c62] ring-1 ring-[#e6e6e8] hover:bg-[#f3f3f4]",
                  )}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </Section>

          <Section title="Plan">
            <p className="text-sm text-[#1e1f2b]">{card.thesis}</p>
            <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
              <Field label="Plant" value={card.plantReality} />
              <Field label="Tilbud" value={card.offer} />
              <Field label="Pilot" value={card.pilotScope} />
              <Field label="Suksess" value={card.successMetric} />
              <Field label="Kameraer" value={card.estimatedCameras} />
              <Field label="Neste steg" value={card.nextStep} />
              <Field
                label="Use case"
                value={card.useCases
                  .map(
                    (u) => useCaseLabel[u as keyof typeof useCaseLabel] ?? u,
                  )
                  .join(" · ")}
              />
              <Field
                label="Innvenninger"
                value={card.objections.join(" · ") || "—"}
              />
            </dl>
          </Section>

          <Section title="Kontakter">
            <ul className="space-y-2">
              {card.contacts.map((p) => (
                <li
                  key={`${p.name}-${p.site}`}
                  className="rounded-md border border-[#e6e6e8] bg-white px-3 py-2"
                >
                  <p className="text-sm font-medium text-[#1e1f2b]">{p.name}</p>
                  <p className="text-xs text-[#8a8a92]">
                    {p.title}
                    {p.site ? ` · ${p.site}` : ""}
                  </p>
                  <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs text-[#1e1f2b]">
                    {p.email && (
                      <a href={`mailto:${p.email}`} className="underline">
                        {p.email}
                      </a>
                    )}
                    {p.phone && <span>{p.phone}</span>}
                    {p.linkedin && (
                      <a
                        href={p.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="underline"
                      >
                        LinkedIn
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </Section>

          <Section title="Statusnotat">
            <textarea
              value={noteDraft}
              onChange={(e) => onNoteChange(e.target.value)}
              rows={4}
              placeholder="Hva skjedde? Når ringte du? Avtaler…"
              className="w-full rounded-md border border-[#e6e6e8] bg-white px-3 py-2 text-sm text-[#1e1f2b] outline-none focus:border-[#1e1f2b]"
            />
            <button
              type="button"
              onClick={onSaveNotes}
              className="mt-2 rounded-md bg-[#1e1f2b] px-3 py-1.5 text-sm text-white hover:bg-[#1e1f2b]"
            >
              Lagre notat
            </button>
          </Section>
        </div>
      </div>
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
    <section>
      <p className="mb-2 text-[10px] tracking-wide text-[#8a8a92] uppercase">
        {title}
      </p>
      {children}
    </section>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-[#e6e6e8] bg-white px-3 py-2">
      <dt className="text-[10px] text-[#8a8a92] uppercase">{label}</dt>
      <dd className="mt-0.5 text-[#1e1f2b]">{value}</dd>
    </div>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-[#e6e6e8] bg-white p-2.5">
      <p className="text-[9px] tracking-wide text-[#8a8a92] uppercase">
        {label}
      </p>
      <p className="font-heading text-base text-[#1e1f2b]">{value}</p>
    </div>
  );
}
