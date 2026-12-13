# Spectr IRIS — salgs-pipeline

Kanban for prospekter: **ett kort = ett selskap**, med alle anlegg, kontaktpersoner og potensielt år-1-salg. Dra kort mellom kolonner (Prospekt → Kontaktet → I dialog → Pilot → Kunde / Pause). Status og notater lagres i nettleseren (`localStorage`).

## Pris-modell / site (ex MVA)

| Linje | Pris |
| --- | --- |
| Oppstart (inkl. Echo 55 000) | 120 000 |
| Lisens | 3 700 / mnd (faktureres årlig = 44 400) |
| NVIDIA Jetson | 40–75 000 — **kjøpt av Spectr** (COGS) |
| **Kunde år 1** | **164 400** |

Kameraer selges ikke. Pilot: gratis 14 dager.

**Veolia-kjeden (tre kontoer):** PET Norge (kunde) · PET Sverige (Norrköping) · RecyPET (Frauenfeld).

## Kjør lokalt

```bash
npm install
npm run dev -- -H 127.0.0.1 -p 4317
```
