# Spectr IRIS — kundeportefølje / prospekter

Én **prospektprofil** per kunde med full plan: kontakter, jam / overspill / brann-røyk, **Echo + IRIS** på kundens kameraer (Spectr selger ikke kameraer).

## Produkt (spectr.no)

- **IRIS** — on-site agent (software); default compute Jetson AGX Orin ved flere kameraer  
- **Echo** — radio-hardware med RPi; kan kjøre modeller for **1–2 kameraer**, snakker alarmer på VHF/UHF/DMR  

## Kjør lokalt

```bash
npm install
npm run dev -- -H 127.0.0.1 -p 4317
```

## Stack

Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui.

## Related

[PROJECT_PLAN.md](./PROJECT_PLAN.md) — IRIS fire & smoke detection engineering plan.
