import { PipelineKanban } from "@/components/pipeline-kanban";

export default function Home() {
  return (
    <main className="relative flex-1 bg-[#f3f3f4]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(30,31,43,0.04),_transparent_55%),linear-gradient(180deg,#ffffff_0%,#f3f3f4_55%,#ececed_100%)]" />
      </div>
      <PipelineKanban />
    </main>
  );
}
