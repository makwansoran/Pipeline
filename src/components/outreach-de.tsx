"use client";

import { useState } from "react";
import Link from "next/link";
import { germanOutreachMails } from "@/data/outreach-de";
import { cn } from "cn";

export function OutreachDe() {
  const [copied, setCopied] = useState<string | null>(null);

  async function copyText(id: string, text: string) {
    await navigator.clipboard.writeText(text);
    setCopied(id);
    window.setTimeout(() => setCopied(null), 1600);
  }

  return (
    <div className="mx-auto min-h-[100dvh] max-w-3xl px-4 py-8">
      <header className="mb-8">
        <p className="font-mono text-[10px] tracking-[0.2em] text-[#1e1f2b] uppercase">
          Spectr IRIS · Outreach
        </p>
        <h1 className="font-heading text-3xl text-[#1e1f2b]">
          DE-intro (uten Heidelberg)
        </h1>
        <p className="mt-2 max-w-xl text-sm text-[#5c5c62]">
          Personlige utkast. Vedlegg PDF selv. Sett inn navnet ditt under
          hilsenen før du sender.{" "}
          <Link href="/" className="underline">
            Tilbake til pipeline
          </Link>
        </p>
      </header>

      <ul className="space-y-6">
        {germanOutreachMails.map((m) => {
          const full = `To: ${m.toName} <${m.toEmail}>\nSubject: ${m.subject}\n\n${m.body}\n`;
          return (
            <li
              key={m.companyId}
              className="rounded-lg border border-[#e6e6e8] bg-white p-4 shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h2 className="font-heading text-lg text-[#1e1f2b]">
                    {m.brand}
                  </h2>
                  <p className="text-sm text-[#5c5c62]">
                    {m.toName} · {m.title}
                  </p>
                  <a
                    href={`mailto:${m.toEmail}?subject=${encodeURIComponent(m.subject)}&body=${encodeURIComponent(m.body + "\n")}`}
                    className="mt-1 inline-block font-mono text-xs text-[#1e1f2b] underline"
                  >
                    {m.toEmail}
                  </a>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => copyText(`${m.companyId}-body`, m.body)}
                    className={cn(
                      "rounded-md px-2.5 py-1.5 text-xs",
                      copied === `${m.companyId}-body`
                        ? "bg-[#1e1f2b] text-white"
                        : "bg-[#f3f3f4] text-[#1e1f2b] hover:bg-[#e6e6e8]",
                    )}
                  >
                    {copied === `${m.companyId}-body`
                      ? "Kopiert"
                      : "Kopier brødtekst"}
                  </button>
                  <button
                    type="button"
                    onClick={() => copyText(`${m.companyId}-full`, full)}
                    className={cn(
                      "rounded-md px-2.5 py-1.5 text-xs",
                      copied === `${m.companyId}-full`
                        ? "bg-[#1e1f2b] text-white"
                        : "ring-1 ring-[#e6e6e8] text-[#5c5c62] hover:bg-[#f3f3f4]",
                    )}
                  >
                    Alt
                  </button>
                </div>
              </div>
              <p className="mt-3 text-xs font-medium text-[#8a8a92]">
                Emne: {m.subject}
              </p>
              <pre className="mt-2 whitespace-pre-wrap rounded-md bg-[#f3f3f4] p-3 font-sans text-sm leading-relaxed text-[#1e1f2b]">
                {m.body}
              </pre>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
