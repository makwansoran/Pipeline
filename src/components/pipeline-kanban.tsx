"use client";

import { useEffect, useMemo, useState } from "react";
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
import { formatNok, formatNokMillions, revenuePerSiteYear1 } from "@/data/commercial";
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
    <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-5 px-3 py-5 sm:px-5 lg:px-6">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[11px] tracking-[0.2em] text-teal-900 uppercase">
            Spectr IRIS
          </p>
          <h1 className="font-heading text-3xl text-stone-950 sm:text-4xl">
            Pipeline
          </h1>
          <p className="mt-1 max-w-xl text-sm text-stone-600">
            Ett kort = ett selskap. Dra mellom kolonner når noe skjer. Alle
            anlegg ligger under kortet. Status lagres i nettleseren.
          </p>
        </div>
        <div className="flex flex-wrap gap-4 text-sm">
          <Stat label="Potensial (åpent)" value={formatNokMillions(pipelineValue)} />
          <Stat label="Kunde / year 1" value={formatNok(wonValue)} />
          <Stat label="Pris / site" value={formatNok(perSite)} />
        </div>
      </header>

      <div className="flex gap-3 overflow-x-auto pb-3">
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
                "flex w-[280px] shrink-0 flex-col rounded-xl border bg-stone-50/80",
                isOver
                  ? "border-teal-600 ring-2 ring-teal-600/30"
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
              <div className="border-b border-stone-200/80 px-3 py-2.5">
                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="text-sm font-semibold text-stone-900">
                    {col.label}
                  </h2>
                  <span className="font-mono text-xs text-stone-500">
                    {colCards.length}
                  </span>
                </div>
                <p className="text-[11px] text-stone-500">{col.hint}</p>
                <p className="mt-1 font-mono text-[11px] text-teal-900">
                  {formatNok(total)}
                </p>
              </div>

              <div className="flex min-h-[420px] flex-col gap-2.5 p-2.5">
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
                  <p className="px-2 py-8 text-center text-xs text-stone-400">
                    Dra hit
                  </p>
                )}
              </div>
            </section>
          );
        })}
      </div>

      {selected && selectedState && (
        <DetailPanel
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
    <div className="rounded-lg border border-stone-200 bg-white/70 px-3 py-2">
      <p className="text-[10px] tracking-wide text-stone-500 uppercase">
        {label}
      </p>
      <p className="font-heading text-lg text-stone-950">{value}</p>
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
      onClick={onOpen}
      className={cn(
        "cursor-grab rounded-lg border bg-white p-3 shadow-sm transition active:cursor-grabbing",
        active
          ? "border-teal-700 ring-2 ring-teal-700/20"
          : "border-stone-200 hover:border-stone-300",
        dragging && "opacity-40",
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-heading text-base leading-tight text-stone-950">
          {card.brand}
        </h3>
        <span
          className={cn(
            "shrink-0 rounded px-1.5 py-0.5 font-mono text-[10px]",
            priorityTone[card.priority],
          )}
        >
          {card.priority}
        </span>
      </div>
      <p className="mt-0.5 text-[11px] text-stone-500">{card.sector}</p>

      <p className="mt-2 font-mono text-sm text-teal-900">
        {card.saleBaseLabel}
        {card.saleHigh > card.saleBase && (
          <span className="text-stone-400">
            {" "}
            · opptil {card.saleHighLabel}
          </span>
        )}
      </p>
      <p className="text-[11px] text-stone-500">
        {card.rev.commercial.sitesBase} site
        {card.rev.commercial.sitesBase === 1 ? "" : "s"} i base ·{" "}
        {card.siteCount} anlegg totalt
      </p>

      <ul className="mt-2 space-y-0.5 border-t border-stone-100 pt-2">
        {card.sites.map((site) => (
          <li key={site} className="truncate text-xs text-stone-700">
            <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-teal-700/70" />
            {site}
          </li>
        ))}
      </ul>

      <p className="mt-2 truncate text-xs text-stone-600">
        {card.contactName}
        {card.contactTitle ? ` · ${card.contactTitle}` : ""}
      </p>
    </article>
  );
}

function DetailPanel({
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
      className="fixed inset-0 z-40 flex items-end justify-end bg-stone-950/40 sm:items-stretch"
      onClick={onClose}
    >
      <aside
        className="flex max-h-[92vh] w-full max-w-lg flex-col overflow-y-auto border-l border-stone-200 bg-[#f7f4ef] shadow-xl sm:max-h-none"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 border-b border-stone-200 px-5 py-4">
          <div>
            <p className="font-mono text-[10px] tracking-widest text-teal-900 uppercase">
              Prospekt
            </p>
            <h2 className="font-heading text-2xl text-stone-950">{card.brand}</h2>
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

        <div className="space-y-5 px-5 py-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-lg border border-stone-200 bg-white/80 p-3">
              <p className="text-[10px] tracking-wide text-stone-500 uppercase">
                Potensielt år 1
              </p>
              <p className="font-heading text-xl text-stone-950">
                {card.saleBaseLabel}
              </p>
              <p className="text-xs text-stone-500">
                Base {card.rev.commercial.sitesBase} site
                {card.saleHigh > card.saleBase
                  ? ` · high ${card.saleHighLabel}`
                  : ""}
              </p>
            </div>
            <div className="rounded-lg border border-stone-200 bg-white/80 p-3">
              <p className="text-[10px] tracking-wide text-stone-500 uppercase">
                Pris / site
              </p>
              <p className="font-heading text-xl text-stone-950">
                {formatNok(card.perSite)}
              </p>
              <p className="text-xs text-stone-500">120k + 3,7k/mnd</p>
            </div>
          </div>

          <div>
            <p className="mb-2 text-[10px] tracking-wide text-stone-500 uppercase">
              Status
            </p>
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
          </div>

          <div>
            <p className="mb-2 text-[10px] tracking-wide text-stone-500 uppercase">
              Anlegg ({card.sites.length})
            </p>
            <ul className="space-y-1.5">
              {card.sites.map((site) => (
                <li
                  key={site}
                  className="rounded-md border border-stone-200 bg-white/70 px-3 py-2 text-sm text-stone-800"
                >
                  {site}
                </li>
              ))}
            </ul>
            <p className="mt-2 text-xs text-stone-500">
              Use case:{" "}
              {card.useCases
                .map((u) => useCaseLabel[u as keyof typeof useCaseLabel] ?? u)
                .join(" · ")}
            </p>
            <p className="mt-1 text-xs text-stone-500">
              Neste steg: {card.nextStep}
            </p>
          </div>

          <div>
            <p className="mb-2 text-[10px] tracking-wide text-stone-500 uppercase">
              Kontakter
            </p>
            <ul className="space-y-2">
              {card.contacts.map((p) => (
                <li
                  key={`${p.name}-${p.site}`}
                  className="rounded-md border border-stone-200 bg-white/70 px-3 py-2"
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
          </div>

          <div>
            <p className="mb-2 text-[10px] tracking-wide text-stone-500 uppercase">
              Statusnotat
            </p>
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
          </div>
        </div>
      </aside>
    </div>
  );
}
