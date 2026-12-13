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
} from "@/data/commercial";
import { useCaseLabel } from "@/data/business-plan";
import { cn } from "cn";

const priorityTone: Record<string, string> = {
  A: "bg-teal-800 text-teal-50",
  B: "bg-sky-800 text-sky-50",
  C: "bg-stone-400 text-stone-900",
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

  const wonValue = cards
    .filter((c) => (stages[c.id]?.stage ?? defaultStage(c.id)) === "customer")
    .reduce((n, c) => n + c.saleBase, 0);

  const perSite = revenuePerSiteYear1();

  return (
    <div className="flex h-[100dvh] w-full flex-col gap-3 px-3 py-3 sm:px-4">
      <header className="flex shrink-0 flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[10px] tracking-[0.2em] text-teal-900 uppercase">
            Spectr IRIS
          </p>
          <h1 className="font-heading text-2xl text-stone-950 sm:text-3xl">
            Pipeline
          </h1>
        </div>
        <div className="flex flex-wrap gap-2 text-sm">
          <Stat
            label="Potensial"
            value={formatNokMillions(pipelineValue)}
          />
          <Stat label="Kunde" value={formatNok(wonValue)} />
          <Stat label="/ site" value={formatNok(perSite)} />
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
                "flex min-h-0 min-w-0 flex-col rounded-lg border bg-stone-50/90",
                isOver
                  ? "border-teal-600 ring-2 ring-teal-600/25"
                  : "border-stone-200/90",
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
              <div className="shrink-0 border-b border-stone-200/80 px-2 py-1.5">
                <div className="flex items-baseline justify-between gap-1">
                  <h2 className="truncate text-xs font-semibold text-stone-900">
                    {col.label}
                  </h2>
                  <span className="font-mono text-[10px] text-stone-500">
                    {colCards.length}
                  </span>
                </div>
                <p className="truncate font-mono text-[10px] text-teal-900">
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
                  <p className="px-1 py-6 text-center text-[10px] text-stone-400">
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
    <div className="rounded-md border border-stone-200 bg-white/70 px-2.5 py-1">
      <p className="text-[9px] tracking-wide text-stone-500 uppercase">
        {label}
      </p>
      <p className="font-heading text-sm text-stone-950 sm:text-base">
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
          ? "border-teal-700 ring-1 ring-teal-700/30"
          : "border-stone-200 hover:border-stone-300",
        dragging && "opacity-40",
      )}
    >
      <div className="flex items-start justify-between gap-1">
        <h3 className="line-clamp-2 font-heading text-[13px] leading-tight text-stone-950">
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

      <p className="mt-1 font-mono text-[11px] text-teal-900">
        {card.saleBaseLabel}
        {card.rev.commercial.invoiceOverride && (
          <span className="text-stone-400">
            {" "}
            · deretter{" "}
            {formatNok(card.rev.commercial.invoiceOverride.recurringYearNok)}
            /år
          </span>
        )}
      </p>
      <p className="truncate text-[10px] text-stone-500">
        {card.siteCount} anlegg · {card.contactName}
      </p>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onOpen();
        }}
        className="mt-1 text-[10px] font-medium text-teal-800 underline-offset-2 hover:underline"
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
      className="fixed inset-0 z-50 flex items-end justify-center bg-stone-950/45 sm:items-center sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="plan-sheet-title"
    >
      <div
        className="flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-2xl border border-stone-200 bg-[#f7f4ef] shadow-2xl sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex shrink-0 items-start justify-between gap-3 border-b border-stone-200 px-5 py-4">
          <div>
            <p className="font-mono text-[10px] tracking-widest text-teal-900 uppercase">
              Kontoplan
            </p>
            <h2
              id="plan-sheet-title"
              className="font-heading text-2xl text-stone-950"
            >
              {card.brand}
            </h2>
            <p className="text-sm text-stone-600">{card.sector}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md px-2 py-1 text-sm text-stone-600 hover:bg-stone-200/60"
          >
            Lukk
          </button>
        </div>

        <div className="min-h-0 flex-1 space-y-5 overflow-y-auto px-5 py-4">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            <MiniStat
              label={
                card.rev.commercial.invoiceOverride ? "Fakturert i år" : "År 1 base"
              }
              value={card.saleBaseLabel}
            />
            <MiniStat
              label={
                card.rev.commercial.invoiceOverride
                  ? "Neste år (lisens)"
                  : "År 1 high"
              }
              value={
                card.rev.commercial.invoiceOverride
                  ? formatNok(card.rev.commercial.invoiceOverride.recurringYearNok)
                  : card.saleHigh > card.saleBase
                    ? card.saleHighLabel
                    : card.saleBaseLabel
              }
            />
            <MiniStat
              label="Sites base / high"
              value={`${card.rev.commercial.sitesBase} / ${card.rev.commercial.sitesHigh}`}
            />
          </div>

          {card.rev.commercial.invoiceOverride && (
            <Section title="Fakturalinjer i år">
              <ul className="space-y-1.5">
                {card.rev.commercial.invoiceOverride.lines.map((line) => (
                  <li
                    key={line.label}
                    className="flex justify-between rounded-md border border-stone-200 bg-white/80 px-3 py-2 text-sm"
                  >
                    <span className="text-stone-700">{line.label}</span>
                    <span className="font-mono text-stone-900">
                      {formatNok(line.amountNok)}
                    </span>
                  </li>
                ))}
                <li className="flex justify-between px-3 pt-1 text-sm font-medium">
                  <span>Sum i år</span>
                  <span className="font-mono">
                    {formatNok(card.rev.commercial.invoiceOverride.year1Nok)}
                  </span>
                </li>
              </ul>
            </Section>
          )}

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
                      ? "bg-teal-800 text-teal-50"
                      : "bg-white text-stone-700 ring-1 ring-stone-200 hover:bg-stone-100",
                  )}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </Section>

          <Section title="Plan">
            <p className="text-sm text-stone-800">{card.thesis}</p>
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

          <Section title={`Anlegg (${card.sites.length})`}>
            <ul className="grid gap-1.5 sm:grid-cols-2">
              {card.sites.map((site) => (
                <li
                  key={site}
                  className="rounded-md border border-stone-200 bg-white/80 px-3 py-2 text-sm text-stone-800"
                >
                  {site}
                </li>
              ))}
            </ul>
            <p className="mt-2 text-xs text-stone-500">
              Hub: {card.hubSite} · Utvid: {card.expansionSites.join(", ")}
            </p>
            <p className="text-xs text-stone-500">Playbook: {card.playbook}</p>
          </Section>

          <Section title="Kontakter">
            <ul className="space-y-2">
              {card.contacts.map((p) => (
                <li
                  key={`${p.name}-${p.site}`}
                  className="rounded-md border border-stone-200 bg-white/80 px-3 py-2"
                >
                  <p className="text-sm font-medium text-stone-900">{p.name}</p>
                  <p className="text-xs text-stone-500">
                    {p.title}
                    {p.site ? ` · ${p.site}` : ""}
                  </p>
                  <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs text-teal-900">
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
              className="w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 outline-none focus:border-teal-700"
            />
            <button
              type="button"
              onClick={onSaveNotes}
              className="mt-2 rounded-md bg-teal-800 px-3 py-1.5 text-sm text-teal-50 hover:bg-teal-900"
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
      <p className="mb-2 text-[10px] tracking-wide text-stone-500 uppercase">
        {title}
      </p>
      {children}
    </section>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-stone-200 bg-white/70 px-3 py-2">
      <dt className="text-[10px] text-stone-500 uppercase">{label}</dt>
      <dd className="mt-0.5 text-stone-800">{value}</dd>
    </div>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-stone-200 bg-white/80 p-2.5">
      <p className="text-[9px] tracking-wide text-stone-500 uppercase">
        {label}
      </p>
      <p className="font-heading text-base text-stone-950">{value}</p>
    </div>
  );
}
