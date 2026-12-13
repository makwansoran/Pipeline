export type Confidence = "high" | "medium" | "low" | "unknown";

export type PlantContact = {
  name: string;
  title: string;
  site: string;
  email?: string;
  phone?: string;
  linkedin?: string;
  address?: string;
  confidence: Confidence;
  notes?: string;
  sources: { label: string; url: string }[];
};

export type TechTried = {
  name: string;
  /** e.g. software, sorting, MES, partner */
  kind: string;
  note: string;
  url?: string;
};

export type Relationship = "prospect" | "customer";

export type CompanyRecord = {
  id: string;
  brand: string;
  legalName: string;
  orgNr: string;
  form: "AS" | "ASA" | "SA" | "IKS" | "municipal" | "group";
  sector: string;
  sites: string[];
  /** Primary visit / HQ address when known. */
  address?: string;
  switchboard?: string;
  /** Vendors / tech they have tested or run (ops software, sorting, MES, etc.). */
  techTried?: TechTried[];
  /** Default prospect. Customer = closed / live install. */
  relationship?: Relationship;
  relatedEntities?: { name: string; orgNr: string; role: string }[];
  plantManagers: PlantContact[];
};


export const RESEARCH_AS_OF = "2026-12-12";

export const companies: CompanyRecord[] = [
  {
    id: "maarud",
    brand: "Maarud",
    legalName: "MAARUD AS",
    orgNr: "992 873 108",
    form: "AS",
    sector: "Snacks / næringsmiddel",
    sites: ["Disenå, Sør-Odal"],
    address: "Maarudvegen 130, 2114 Disenå",
    switchboard: "+47 62 96 82 00",
    techTried: [
      {
        name: "Intersnack / nordisk fabrikkstandard",
        kind: "konsern",
        note: "Del av Intersnack — fabrikk følger konsern ops/digitalisering; My Moen i nordisk ledelse.",
      },
    ],
    plantManagers: [
      {
        name: "My Moen",
        title: "Fabrikksjef / Plant Manager",
        site: "Disenå",
        confidence: "high",
        notes:
          "Bekreftet som fabrikksjef i Dagbladet (okt 2025) og LinkedIn (fra okt 2023). Maarud.no lister Maria Brennodden under «Fabrikk», men hun er markeds-/kommunikasjonssjef.",
        email: "mymaria.moen@maarud.no",
        phone: "+47 62 96 82 00 (sentral)",
        linkedin: "https://linkedin.com/in/mymarialidberg",
        address: "Maarudvegen 130, 2114 Disenå",
        sources: [
          {
            label: "Dagbladet (okt 2025)",
            url: "https://dinside.dagbladet.no/fritid/plikter-a-spise-potetgull-hver-dag/83754785",
          },
          {
            label: "LinkedIn – My Moen",
            url: "https://linkedin.com/in/mymarialidberg",
          },
        ],
      },
    ],
  },
  {
    id: "returkraft",
    brand: "Returkraft",
    legalName: "RETURKRAFT AS",
    orgNr: "991 590 463",
    form: "AS",
    sector: "Energigjenvinning / avfall",
    sites: ["Langemyr, Kristiansand"],
    address: "Setesdalsveien 205, 4618 Kristiansand",
    switchboard: "+47 958 46 000",
    techTried: [
      {
        name: "Sirk Norge driftsnettverk",
        kind: "bransje",
        note: "Deltar i driftsoperator-samlinger; WtE-bransjeteknologi.",
        url: "https://www.sirknorge.no/",
      },
    ],
    plantManagers: [
      {
        name: "Tore Jan Hodnemyr",
        title: "Driftssjef / Operations Manager",
        site: "Kristiansand",
        email: "tjh@returkraft.no",
        confidence: "high",
        notes: "Oppført i Returkrafts ledergruppe på selskapets nettside.",
        phone: "+47 917 86 370",
        linkedin: "https://linkedin.com/in/tore-jan-hodnemyr-4b1a8484",
        address: "Setesdalsveien 205, 4618 Kristiansand",
        sources: [
          {
            label: "Returkraft – Om oss",
            url: "https://www.returkraft.no/om-returkraft",
          },
          {
            label: "Sirk Norge (okt 2026)",
            url: "https://www.sirknorge.no/nyheter/samler-driftsoperatorer-hos-returkraft",
          },
        ],
      },
    ],
  },
  {
    id: "sorlandschips",
    brand: "Sørlandschips",
    legalName: "SØRLANDSCHIPS AS",
    orgNr: "990 379 491",
    form: "AS",
    sector: "Snacks / næringsmiddel",
    sites: ["Mjåvann, Kristiansand"],
    address: "Mjåvannssløyfen 244, 4628 Kristiansand S",
    switchboard: "+47 38 18 57 10",
    techTried: [
      {
        name: "Scandza / Jordanes",
        kind: "konsern",
        note: "Eid via Scandza/Jordanes — gruppe-IT og fabrikkstandard relevant for roll-out.",
      },
    ],
    plantManagers: [
      {
        name: "Eivind Jokumsen",
        title: "Fabrikksjef",
        site: "Mjåvann, Kristiansand",
        confidence: "high",
        notes:
          "Fabrikksjef siden sep 2024. Tellef Dannevig er produksjonssjef (fra jan 2026).",
        email: "post@sorlandschips.no (firma)",
        phone: "+47 38 18 57 10 (sentral)",
        linkedin: "https://linkedin.com/in/eivind-jokumsen-20a7b453",
        address: "Mjåvannssløyfen 244, 4628 Kristiansand S",
        sources: [
          {
            label: "MatvareWatch (des 2025)",
            url: "https://matvarewatch.no/nyheter/mat/article18801170.ece",
          },
          {
            label: "LinkedIn – Eivind Jokumsen",
            url: "https://linkedin.com/in/eivind-jokumsen-20a7b453",
          },
        ],
      },
    ],
  },
  {
    id: "verdalskalk",
    brand: "Verdalskalk",
    legalName: "VERDALSKALK AS",
    orgNr: "959 959 625",
    form: "AS",
    sector: "Mineral / kalk",
    sites: ["Tromsdalen", "Hylla", "Verdal Havn", "Transport"],
    address: "Tromsdalen / Hylla / Verdal Havn (Franzefoss Minerals-konsern)",
    switchboard: "—",
    techTried: [
      {
        name: "Franzefoss Minerals",
        kind: "konsern",
        note: "Søster til Franzefoss Minerals — felles tech-standard.",
        url: "https://kalk.no/",
      },
    ],
    relatedEntities: [
      {
        name: "FRANZEFOSS MINERALS AS",
        orgNr: "882 153 002",
        role: "Konsern / morselskap (se eget prospekt)",
      },
    ],
    plantManagers: [
      {
        name: "Kjell Ivar Nonset",
        title: "Driftssjef Tromsdalen (produksjon)",
        site: "Tromsdalen, Verdal",
        phone: "+47 920 37 973",
        confidence: "high",
        sources: [
          {
            label: "Franzefoss – Tromsdalen",
            url: "https://kalk.no/selskap-og-anlegg/verdalskalk/tromsdalen/",
          },
          {
            label: "Franzefoss – Kontakt",
            url: "https://kalk.no/kontakt/",
          },
        ],
      },
      {
        name: "Astrid Lunde Wall",
        title: "Driftssjef Brudd",
        site: "Tromsdalen brudd",
        confidence: "high",
        sources: [
          {
            label: "Franzefoss – Kontakt",
            url: "https://kalk.no/kontakt/",
          },
        ],
      },
      {
        name: "Trond Johansen",
        title: "Driftssjef Hylla",
        site: "Hylla",
        phone: "+47 975 82 013",
        confidence: "high",
        sources: [
          {
            label: "Franzefoss – Kontakt",
            url: "https://kalk.no/kontakt/",
          },
        ],
      },
      {
        name: "Elisabeth Wiik Moe",
        title: "Driftssjef Havna og Transporten",
        site: "Verdal Havn",
        phone: "+47 906 64 005",
        confidence: "high",
        sources: [
          {
            label: "Franzefoss – Kontakt",
            url: "https://kalk.no/kontakt/",
          },
        ],
      },
      {
        name: "Arnt Martin Storli",
        title: "Daglig leder Verdalskalk",
        site: "Verdalskalk (overordnet)",
        phone: "+47 992 43 082",
        confidence: "high",
        notes: "Ikke plant manager, men øverste driftsansvarlige for selskapet.",
        sources: [
          {
            label: "Franzefoss – Kontakt",
            url: "https://kalk.no/kontakt/",
          },
        ],
      },
    ],
  },
  {
    id: "plasto",
    brand: "Plasto",
    legalName: "PLASTO AS",
    orgNr: "946 951 501",
    form: "AS",
    sector: "Plast / sprøytestøping",
    sites: ["Åndalsnes"],
    address: "Raumavegen 43, 6300 Åndalsnes",
    switchboard: "+47 71 22 01 00",
    techTried: [
      {
        name: "Robotceller / sprøytestøping-automasjon",
        kind: "automasjon",
        note: "Høyt automatisert — tech-forward; vurder eksisterende cellestyresystem før IRIS.",
      },
    ],
    plantManagers: [
      {
        name: "Roger Grande",
        title: "Produksjonssjef",
        site: "Åndalsnes",
        confidence: "medium",
        notes:
          "LinkedIn oppgir fortsatt Produksjonssjef. Offisiell kontaktside lister Per Johnny Døving som Produksjonsleder. Knut Johan Stenerud (tidligere fabrikksjef) er nå teknologisjef.",
        sources: [
          {
            label: "LinkedIn – Roger Grande",
            url: "https://linkedin.com/in/roger-grande-240737a5",
          },
          {
            label: "Plasto – Kontakt",
            url: "https://plasto.no/kontakt",
          },
        ],
      },
      {
        name: "Per Johnny Døving",
        title: "Produksjonsleder",
        site: "Åndalsnes",
        email: "per@plasto.no",
        confidence: "high",
        notes: "Oppført på plasto.no kontaktside (operativ produksjonskontakt).",
        linkedin: "https://linkedin.com/in/per-johnny-d%C3%B8ving-7831621a",
        address: "Raumavegen 43, 6300 Åndalsnes",
        sources: [
          {
            label: "Plasto – Kontakt",
            url: "https://plasto.no/kontakt",
          },
        ],
      },
    ],
  },
  {
    id: "glamox",
    brand: "Glamox",
    legalName: "GLAMOX AS",
    orgNr: "912 007 782",
    form: "AS",
    sector: "Belysning / industri",
    sites: ["Molde (Glamox Production Molde)"],
    address: "Birger Hatlebakks veg 15, 6415 Molde",
    switchboard: "+47 71 25 27 77",
    techTried: [
      {
        name: "Digitalisering / kontinuerlig forbedring",
        kind: "ops",
        note: "Fabrikksjef profilerer digitalisering og lean — naturlig å koble IRIS til eksisterende driftsbilde.",
      },
    ],
    plantManagers: [
      {
        name: "Christer Alexander Bjørshol",
        title: "Fabrikksjef / Factory Manager",
        site: "Glamox Production Molde",
        email: "christer.bjorshol@glamox.com",
        confidence: "high",
        notes:
          "Fabrikksjef siden aug 2021. Magne Sandvik var tidligere fabrikksjef; LinkedIn-tittel kan være utdatert.",
        phone: "+47 71 25 27 77 (fabrikk)",
        linkedin: "https://linkedin.com/in/christer-alexander-bj%C3%B8rshol-664b542",
        address: "Birger Hatlebakks veg 15, 6415 Molde",
        sources: [
          {
            label: "Romsdals Budstikke (2023)",
            url: "https://www.rbnett.no/naeringsliv/n/EQqJnG/vokser-paa-alle-fronter",
          },
          {
            label: "LinkedIn – Christer Bjørshol",
            url: "https://linkedin.com/in/christer-alexander-bj%C3%B8rshol-664b542",
          },
        ],
      },
    ],
  },
  {
    id: "fibo",
    brand: "Fibo",
    legalName: "FIBO AS",
    orgNr: "964 193 991",
    form: "AS",
    sector: "Byggevarer / våtromspanel",
    sites: ["Lyngdal"],
    address: "Industriveien 2, 4580 Lyngdal",
    switchboard: "+47 38 34 33 00",
    techTried: [
      {
        name: "Proficy MES / OEE",
        kind: "MES",
        note: "MES/OEE-fokus — IRIS bør integrere som forklaring på stopp, ikke konkurrere med MES.",
      },
      {
        name: "LEAN / ML / robotikk (plant-profil)",
        kind: "automasjon",
        note: "Gabrielsen profiler digitalisering, ML og robotikk på LinkedIn.",
      },
    ],
    relatedEntities: [
      {
        name: "FIBO GROUP AS",
        orgNr: "914 925 460",
        role: "Konsernspiss",
      },
    ],
    plantManagers: [
      {
        name: "Gunnar Gabrielsen",
        title: "Fabrikksjef / Plant Production Manager",
        site: "Lyngdal",
        confidence: "high",
        notes: "Bekreftet i lokalpresse sep 2026 og LinkedIn (siden 2009).",
        email: "info@fibo.no (firma)",
        phone: "+47 38 34 33 00 (sentral)",
        linkedin: "https://linkedin.com/in/gunnar-gabrielsen-a8b3987a",
        address: "Industriveien 2, 4580 Lyngdal",
        sources: [
          {
            label: "Lyngdals Avis (sep 2026)",
            url: "https://www.lyngdalsavis.no/fibo-as-passerte-magisk-grense-solgte-for-over-n-milliard-kroner/s/5-104-515768",
          },
          {
            label: "LinkedIn – Gunnar Gabrielsen",
            url: "https://linkedin.com/in/gunnar-gabrielsen-a8b3987a",
          },
        ],
      },
    ],
  },
  {
    id: "isola",
    brand: "Isola",
    legalName: "ISOLA AS",
    orgNr: "928 764 745",
    form: "AS",
    sector: "Byggevarer / membran",
    sites: ["Eidanger (Porsgrunn)", "Notodden", "Skifer Rogne"],
    address: "Prestemoen 9, 3946 Porsgrunn (Eidanger)",
    switchboard: "+47 35 57 57 00",
    techTried: [
      {
        name: "Isola kompetansesenter / multi-fabrikk",
        kind: "konsern",
        note: "Eidanger hub + Notodden + Skifer — speil tech mellom fabrikker.",
      },
    ],
    relatedEntities: [
      {
        name: "ISOLA HOLDING AS",
        orgNr: "813 003 252",
        role: "Morselskap",
      },
    ],
    plantManagers: [
      {
        name: "Morten Schelver",
        title: "Fabrikksjef",
        site: "Eidanger, Porsgrunn",
        email: "m.schelver@isola.no",
        confidence: "high",
        notes:
          "Oppført på Isola.no fabrikkside. LinkedIn: fabrikksjef fra feb 2026.",
        phone: "+47 35 57 57 00 (Eidanger)",
        linkedin: "https://linkedin.com/in/morten-schelver-6b543739",
        address: "Prestemoen 9, 3946 Porsgrunn",
        sources: [
          {
            label: "Isola – Eidanger",
            url: "https://www.isola.no/kundeservice/vaare-fabrikker/eidanger",
          },
        ],
      },
      {
        name: "Thor Haakon Dale",
        title: "Fabrikksjef",
        site: "Notodden",
        email: "th.dale@isola.no",
        confidence: "high",
        phone: "+47 35 57 57 00 (sentral)",
        linkedin: "https://linkedin.com/in/thor-haakon-dale-1303b42a",
        address: "Lienfossveien 5, 3678 Notodden",
        sources: [
          {
            label: "Isola – Notodden",
            url: "https://www.isola.no/kundeservice/vaare-fabrikker/notodden",
          },
          {
            label: "LinkedIn – Thor Haakon Dale",
            url: "https://linkedin.com/in/thor-haakon-dale-1303b42a",
          },
        ],
      },
    ],
  },
  {
    id: "finnfjord",
    brand: "Finnfjord",
    legalName: "FINNFJORD AS",
    orgNr: "934 039 254",
    form: "AS",
    sector: "Ferrosilisium / energi",
    sites: ["Finnsnes"],
    plantManagers: [
      {
        name: "Ikke bekreftet",
        title: "Dedikert fabrikksjef / produksjonssjef",
        site: "Finnsnes",
        confidence: "unknown",
        notes:
          "Geir Henning Wintervoll er CEO (tidligere plant manager 2003–2006). Erlend Dårflot Olsen (COO/ops) sluttet sep 2022. Lars-Magne Larssen er vedlikeholdssjef / driftsleder høyspent. Ingen offentlig navngitt fabrikksjef funnet per des 2026.",
        sources: [
          {
            label: "LinkedIn – Geir Henning Wintervoll",
            url: "https://linkedin.com/in/wintervoll",
          },
          {
            label: "LinkedIn – Lars-Magne Larssen",
            url: "https://linkedin.com/in/lars-magne-larssen-92391591",
          },
          {
            label: "Finnfjord.no",
            url: "https://finnfjord.no/",
          },
        ],
      },
    ],
  },
  {
    id: "hoff",
    brand: "Hoff",
    legalName: "HOFF SA",
    orgNr: "940 379 016",
    form: "SA",
    sector: "Potet / næringsmiddel (samvirke)",
    sites: ["Gjøvik", "Brumunddal", "Klepp/Jæren", "Sundnes (Inderøy)"],
    address: "Bryggevegen 3–5, 2821 Gjøvik",
    switchboard: "+47 61 13 11 00",
    techTried: [
      {
        name: "Oseberg / Microsoft (historisk)",
        kind: "IT",
        note: "Har brukt Microsoft-løsninger via Oseberg — IT-landskap å kartlegge ved survey.",
        url: "https://www.oseberg.no/",
      },
    ],
    plantManagers: [
      {
        name: "Frode Lien",
        title: "Fabrikksjef",
        site: "Gjøvik",
        email: "frode.lien@hoff.no",
        phone: "+47 480 96 418",
        confidence: "high",
        notes:
          "Fabrikksjef Gjøvik fra jan 2024. Lars Frederiksen er direktør produksjon og kvalitet (overordnet alle 4 fabrikker).",
        linkedin: "https://linkedin.com/in/frode-lien-21222735",
        address: "Bryggevegen 3–5, 2821 Gjøvik",
        sources: [
          {
            label: "Matbransjen.no – styret",
            url: "https://matbransjen.no/styret/",
          },
          {
            label: "LinkedIn – Frode Lien",
            url: "https://linkedin.com/in/frode-lien-21222735",
          },
        ],
      },
      {
        name: "Tove Fjørtoft",
        title: "Fabrikksjef",
        site: "Jæren (Klepp); også kontakt for Sundnes (mai 2025)",
        phone: "+47 51 78 63 01 (Jæren)",
        confidence: "high",
        notes:
          "LinkedIn: Plant Manager Jæren. Oppført som fabrikksjef-kontakt også for Sundnes-stilling mai 2025 — kan ha multi-site ansvar.",
        email: "tove.fjortoft@hoff.no",
        linkedin: "https://linkedin.com/in/tove-fj%C3%B8rtoft-83828b73",
        address: "Lalandsvegen 21, 4353 Klepp Stasjon",
        sources: [
          {
            label: "LinkedIn – Tove Fjørtoft",
            url: "https://linkedin.com/in/tove-fj%C3%B8rtoft-83828b73",
          },
          {
            label: "Lønna – Sundnes stilling (mai 2025)",
            url: "https://www.lonna.no/stillinger/f91d0451-0a20-4646-9ed7-ec23ea1b0ac8",
          },
        ],
      },
      {
        name: "Roy Myhre",
        title: "Fabrikksjef",
        site: "Ubekreftet anlegg (historisk Brumunddal)",
        confidence: "low",
        notes:
          "LinkedIn sier Fabrikksjef HOFF SA uten anlegg. Historisk dokumentert for Brumunddal (2012). Trenger verifisering.",
        sources: [
          {
            label: "LinkedIn – Roy Myhre",
            url: "https://linkedin.com/in/roy-myhre-a9326aa0",
          },
        ],
      },
    ],
  },
  {
    id: "leroy",
    brand: "Lerøy",
    legalName: "LERØY SEAFOOD GROUP ASA",
    orgNr: "975 350 940",
    form: "ASA",
    sector: "Sjømat",
    sites: [
      "Austevoll",
      "Hitra/Jøsnøya (Lerøy Midt)",
      "Skjervøy (Lerøy Aurora)",
      "Melbu, Stamsund, Båtsfjord (Norway Seafoods)",
    ],
    relatedEntities: [
      {
        name: "LERØY SEAFOOD AS",
        orgNr: "913 859 529",
        role: "Datterselskap",
      },
    ],
    plantManagers: [
      {
        name: "Per Kristian Bjånesøy",
        title: "Fabrikksjef / Factory Manager",
        site: "Lerøy Austevoll",
        confidence: "high",
        sources: [
          {
            label: "LinkedIn – Per Kristian Bjånesøy",
            url: "https://linkedin.com/in/per-kristian-bj%C3%A5nes%C3%B8y-aab81922",
          },
          {
            label: "Marsteinen (2024)",
            url: "https://www.marsteinen.no/nyhende/n/JbLEM4/leroey-austevoll-fyrst-ute-med-nav-avtale",
          },
        ],
      },
      {
        name: "Pål Kleven",
        title: "Produksjonsdirektør Industri",
        site: "Lerøy Midt, Hitra/Jøsnøya",
        confidence: "high",
        sources: [
          {
            label: "LinkedIn – Pål Kleven",
            url: "https://linkedin.com/in/p%C3%A5l-kleven-bb7b9184",
          },
        ],
      },
      {
        name: "Tore Pedersen",
        title: "Fabrikksjef",
        site: "Lerøy Aurora, Skjervøy",
        phone: "+47 954 37 801",
        confidence: "medium",
        notes:
          "Bekreftet i LinkedIn-post sep 2025. Eldre stillingsannonser også. Verifiser telefon før bruk.",
        sources: [
          {
            label: "LinkedIn-post Morten Høylo (sep 2025)",
            url: "https://no.linkedin.com/posts/hoeylo_skjerv%C3%B8y-sj%C3%B8mathovedstaden-i-nord-norge-activity-7377256368329822209-pTIi",
          },
        ],
      },
      {
        name: "Anders Torp",
        title: "Fabrikksjef",
        site: "Lerøy Norway Seafoods, Melbu",
        confidence: "medium",
        notes: "LinkedIn: fabrikksjef fra feb 2026.",
        sources: [
          {
            label: "LinkedIn – Anders Torp",
            url: "https://linkedin.com/in/anders-torp-a41508b8",
          },
        ],
      },
      {
        name: "Steffen Andersen",
        title: "Fabrikkleader",
        site: "Lerøy Norway Seafoods, Stamsund",
        confidence: "medium",
        notes: "LinkedIn: fabrikkleder fra mar 2026. Astrid Fadnes Brattebø er produksjonssjef.",
        sources: [
          {
            label: "LinkedIn – Steffen Andersen",
            url: "https://linkedin.com/in/steffen-andersen-5650aa176",
          },
        ],
      },
      {
        name: "Per Gunnar Hansen",
        title: "Fabrikkleader",
        site: "Lerøy Norway Seafoods, Båtsfjord",
        confidence: "medium",
        notes: "Sitert som fabrikkleder ved fabrikkåpning juni 2024.",
        sources: [
          {
            label: "Lerøy pressemelding (jun 2024)",
            url: "https://www.leroyseafood.com/no/om-leroy/nyheter/storsatsning-i-batsfjord/",
          },
        ],
      },
    ],
  },
  {
    id: "oslo-reg",
    brand: "Oslo REG / Klemetsrud",
    legalName: "RENOVASJONS- OG GJENVINNINGSETATEN",
    orgNr: "923 954 791",
    form: "municipal",
    sector: "Kommunal renovasjon / gjenvinning",
    sites: ["Klemetsrud utsortering", "Haraldrud"],
    relatedEntities: [
      {
        name: "HAFSLUND OSLO CELSIO AS",
        orgNr: "—",
        role: "Drifter energigjenvinningsanlegget på Klemetsrud (eget selskap)",
      },
    ],
    plantManagers: [
      {
        name: "Mads Thore Oudmayer",
        title: "Fabrikksjef",
        site: "REG – utsortering (Klemetsrud/Haraldrud)",
        phone: "+47 909 83 493",
        confidence: "high",
        notes:
          "Fabrikksjef i REG siden 2017. Oppført som kontakt for Klemetsrud-utsortering.",
        sources: [
          {
            label: "LinkedIn – Mads Oudmayer",
            url: "https://linkedin.com/in/mads-oudmayer-9647821a3",
          },
          {
            label: "Avfallsbransjen stilling (2023)",
            url: "https://avfallsbransjen.no/stilling/teamleder-sokes-til-utsorteringsanlegg/",
          },
        ],
      },
      {
        name: "Anders Norling",
        title: "Leder Drift / Manager Operations",
        site: "Hafslund Oslo Celsio – Klemetsrud energigjenvinning",
        phone: "+47 924 03 634",
        confidence: "high",
        notes:
          "Driftsleder for Celsio-anleggene (inkl. Klemetsrud WtE). Tore Hansesætre er COO/direktør produksjon. Ikke REG — eget selskap.",
        sources: [
          {
            label: "Jobbsafari – Celsio driftsoperatør (2024)",
            url: "https://jobbsafari.no/jobb/vi-sker-engasjert-og-dyktig-driftsoperatr-til-vare-anlegg-i-oslo-6512148",
          },
          {
            label: "LinkedIn – Anders Norling",
            url: "https://linkedin.com/in/anders-norling-8410872",
          },
        ],
      },
    ],
  },
  {
    id: "sirkula",
    brand: "Sirkula",
    legalName: "SIRKULA IKS",
    orgNr: "916 923 082",
    form: "IKS",
    sector: "Interkommunal renovasjon / avfall",
    sites: ["Heggvin avfallsanlegg (Hamar)", "Kretsløpspark / gjenvinningsstasjoner"],
    address: "Holmefaret 16, 2309 Hamar (HQ) · Heggvin: Stabekkvegen 235, 2324 Vang",
    switchboard: "+47 62 54 37 00",
    techTried: [
      {
        name: "Heggvin deponi / avfallssystemer",
        kind: "anlegg",
        note: "Eget deponi + gjenvinningsstasjoner — brann/jam er primær IRIS-fit.",
      },
    ],
    relatedEntities: [
      {
        name: "SIRKULA NÆRING AS",
        orgNr: "—",
        role: "Datterselskap (tomt/infrastruktur)",
      },
      {
        name: "HEGGVIN ALUN AS",
        orgNr: "—",
        role: "Datterselskap (alunskiferdeponi)",
      },
    ],
    plantManagers: [
      {
        name: "Stig Fjerdingen",
        title: "Driftssjef",
        site: "Sirkula drift / Heggvin",
        email: "stig.fjerdingen@sirkula.no",
        phone: "+47 456 10 911",
        confidence: "high",
        notes:
          "Oppført som driftssjef på sirkula.no ansatte-side og som kontakt for Heggvin.",
        linkedin: "https://linkedin.com/in/stigfjerdingen",
        address: "Stabekkvegen 235, 2324 Vang (Heggvin) · HQ Holmefaret 16, 2309 Hamar",
        sources: [
          {
            label: "Sirkula – Ansatte",
            url: "https://www.sirkula.no/om-sirkula/ansatte/",
          },
          {
            label: "Sirkula Bedrift – Kontakt Heggvin",
            url: "https://bedrift.sirkula.no/om-sirkula-bedrift/kontakt/",
          },
        ],
      },
      {
        name: "Britt Solvår Morken",
        title: "Driftssjef innsamling og kundekontakt",
        site: "Innsamling / kundekontakt",
        phone: "+47 926 03 764",
        confidence: "high",
        notes: "Ikke plant manager for prosessanlegg — relevant for innsamlingskjeden.",
        sources: [
          {
            label: "Sirkula – Ansatte",
            url: "https://www.sirkula.no/om-sirkula/ansatte/",
          },
        ],
      },
      {
        name: "Grethe Olsbye",
        title: "Administrerende direktør",
        site: "Sirkula IKS",
        phone: "+47 916 89 824",
        confidence: "high",
        notes: "Toppledelse — kobles inn ved større anskaffelse.",
        email: "grethe.olsbye@sirkula.no",
        linkedin: "https://linkedin.com/in/grethe-olsbye-14b583148",
        address: "Holmefaret 16, 2309 Hamar",
        sources: [
          {
            label: "Sirkula – Ansatte",
            url: "https://www.sirkula.no/om-sirkula/ansatte/",
          },
        ],
      },
    ],
  },
  {
    id: "franzefoss",
    brand: "Franzefoss Minerals",
    legalName: "FRANZEFOSS MINERALS AS",
    orgNr: "882 153 002",
    form: "AS",
    sector: "Mineral / kalk / dolomitt",
    sites: ["Ballangen", "Hole (Hamar)", "Eydehavn", "Rud (HQ)"],
    address: "Rud (HQ) · verk: Ballangen, Hole, Eydehavn",
    switchboard: "—",
    techTried: [
      {
        name: "Franzefoss / Verdalskalk konsern",
        kind: "konsern",
        note: "Samme kalkkonsern — flåte-salg med Verdalskalk.",
        url: "https://kalk.no/",
      },
    ],
    relatedEntities: [
      {
        name: "VERDALSKALK AS",
        orgNr: "959 959 625",
        role: "Søsterselskap / konsern (eget prospekt)",
      },
    ],
    plantManagers: [
      {
        name: "Bent Hugo Jakobsen",
        title: "Driftssjef Ballangen",
        site: "Ballangen (dolomitt)",
        phone: "+47 951 59 617",
        confidence: "high",
        sources: [
          {
            label: "Franzefoss – Kontakt",
            url: "https://kalk.no/kontakt/",
          },
          {
            label: "Franzefoss – Ballangen",
            url: "https://kalk.no/selskap-og-anlegg/franzefoss-minerals/ballangen/",
          },
        ],
      },
      {
        name: "Hans Martin Slåtsveen",
        title: "Driftssjef Hole",
        site: "Hole / Hamar",
        phone: "+47 958 29 744",
        confidence: "high",
        sources: [
          {
            label: "Franzefoss – Kontakt",
            url: "https://kalk.no/kontakt/",
          },
        ],
      },
      {
        name: "Jan Gunnar Kaldal",
        title: "Driftssjef Eydehavn",
        site: "Eydehavn",
        phone: "+47 911 23 633",
        confidence: "high",
        sources: [
          {
            label: "Franzefoss – Kontakt",
            url: "https://kalk.no/kontakt/",
          },
        ],
      },
      {
        name: "Kurt Barosen",
        title: "Mine & Plant Manager",
        site: "Ballangen",
        confidence: "medium",
        notes:
          "LinkedIn: Mine & Plant Manager Ballangen siden 2016. Offisiell kontaktside lister Bent Hugo Jakobsen som driftssjef — verifiser rollefordeling.",
        sources: [
          {
            label: "LinkedIn – Kurt Barosen",
            url: "https://linkedin.com/in/kurt-barosen-180006b7",
          },
        ],
      },
      {
        name: "Hanne Markussen Eek",
        title: "Daglig leder",
        site: "Franzefoss Minerals (konsern)",
        confidence: "high",
        notes: "Overordnet — relevant for flåte/konsernavtale med Verdalskalk.",
        sources: [
          {
            label: "Nybe / Brreg-roller",
            url: "https://nybe.no/selskap/882153002/",
          },
        ],
      },
    ],
  },
  {
    id: "stena",
    brand: "Stena Recycling",
    legalName: "STENA RECYCLING AS",
    orgNr: "983 594 506",
    form: "AS",
    sector: "Gjenvinning / materialgjenvinning",
    sites: [
      "Holtskogen (plastsortering / Områ)",
      "Skien shredder",
      "Battery Center Norway (Oslo)",
      "Hommelvik",
      "Frogner / Ausenfjellet",
    ],
    address: "HQ Dokkvegen 8, 3920 Porsgrunn · Holtskogen 19/31, 1825 Tomter",
    switchboard: "—",
    techTried: [
      {
        name: "TOMRA",
        kind: "sorting",
        note: "65 % eier av Holtskogen plastsortering (Områ) — verdensledende sorteringsteknologi.",
        url: "https://www.tomra.com/",
      },
      {
        name: "Plastretur",
        kind: "partner",
        note: "35 % eier Holtskogen / Områ.",
        url: "https://www.plastretur.no/",
      },
      {
        name: "Battery 2 Life / Enova-støttet batteri",
        kind: "pilot",
        note: "Ausenfjellet Battery Center — diagnostikk/demontering/gjenbruk av elbilbatterier.",
        url: "https://www.stenarecycling.com/",
      },
    ],
    plantManagers: [
      {
        name: "Tom Roger Fossum",
        title: "Fabrikksjef / Plant Manager",
        site: "Holtskogen plastsorteringsanlegg (TOMRA/Plastretur, Stena-drift)",
        confidence: "high",
        notes:
          "Fabrikksjef fra jan 2025 på nasjonalt plastsorteringsanlegg. Sterkt IRIS-case (jam + brann i sortering).",
        email: "info@omraa.no",
        phone: "+47 91 85 57 66",
        linkedin: "https://linkedin.com/in/tom-roger-fossum-3a148a79",
        address: "Holtskogen 19, 1825 Tomter (Områ / plastsortering)",
        sources: [
          {
            label: "Kretsløpet (jan 2025)",
            url: "https://www.kretslopet.no/folk-og-selskaper/fabrikksjefen-pa-plass-pa-holtskogen/129978",
          },
          {
            label: "LinkedIn – Tom Roger Fossum",
            url: "https://linkedin.com/in/tom-roger-fossum-3a148a79",
          },
        ],
      },
      {
        name: "Snorre Kolseth",
        title: "Plant manager / Production & technical manager",
        site: "Skien shredder",
        confidence: "high",
        email: "snorre.kolseth@stenarecycling.com",
        phone: "+47 901 66 132",
        linkedin: "https://linkedin.com/in/snorre-kolseth-00855a92",
        address: "Havnevegen 80, 3739 Skien",
        sources: [
          {
            label: "LinkedIn – Snorre Kolseth",
            url: "https://linkedin.com/in/snorre-kolseth-00855a92",
          },
        ],
      },
      {
        name: "Kristoffer Appelgren",
        title: "Plant Manager",
        site: "Battery Center Norway, Oslo",
        confidence: "high",
        notes: "Høyenergi-batterier — brannrisiko er kjerne-HMS. Landskontakt high-energy batterier: Jon Emil Furuseth +47 957 77 988.",
        linkedin: "https://linkedin.com/in/kristoffer-appelgren-177671192",
        address: "Ausenfjellet / Battery Center Norway, Oslo",
        sources: [
          {
            label: "LinkedIn – Kristoffer Appelgren",
            url: "https://linkedin.com/in/kristoffer-appelgren-177671192",
          },
        ],
      },
      {
        name: "Ole Marius Forsland",
        title: "Driftssjef",
        site: "Hommelvik (Trondheim)",
        email: "ole.marius.forsland@stenarecycling.com",
        phone: "+47 981 10 266",
        confidence: "high",
        address: "Havnevegen 313, 7550 Hommelvik",
        sources: [
          {
            label: "Stena – Hommelvik",
            url: "https://www.stenarecycling.com/no/kontakt-oss/finn-en-filial/filialer/hommelvik-havneveien/",
          },
        ],
      },
    ],
  },
  {
    id: "veolia-pet-norge",
    brand: "Veolia PET Norge",
    legalName: "VEOLIA PET NORGE AS",
    orgNr: "924 421 916",
    form: "AS",
    sector: "PET-gjenvinning / bottle-to-bottle",
    relationship: "customer",
    sites: ["Fetsund (Heia)"],
    address: "Heiasvingen 61, 1900 Fetsund",
    switchboard: "+47 994 91 113 · +47 919 23 610",
    techTried: [
      {
        name: "Falcony",
        kind: "software",
        note: "Incident, skiftrapport, kalibrering — i bruk på Fetsund.",
        url: "https://www.falcony.io/case-studies/veolia-pet",
      },
      {
        name: "Infinitum",
        kind: "partner",
        note: "Pantesystem / feedstock vegg-i-vegg.",
        url: "https://infinitum.no/",
      },
      {
        name: "STADLER",
        kind: "sorting",
        note: "PET-flaskesortering på Fetsund.",
        url: "https://w-stadler.de/",
      },
    ],
    relatedEntities: [
      {
        name: "VEOLIA PET SVENSKA AB",
        orgNr: "—",
        role: "Søster — eget prospekt (Norrköping)",
      },
      {
        name: "RecyPET AG",
        orgNr: "—",
        role: "Søster — eget prospekt (Frauenfeld)",
      },
      {
        name: "VEOLIA PET GERMANY GMBH",
        orgNr: "—",
        role: "Eier",
      },
    ],
    plantManagers: [
      {
        name: "Torben Beck",
        title: "Plant Manager / Daglig leder",
        site: "Fetsund",
        phone: "+47 994 91 113",
        confidence: "high",
        notes:
          "Close kunde. Fakturert i år: 59k + 60k + 44,4k. Neste år: 44,4k. Intro til Sverige/CH.",
        linkedin: "https://linkedin.com/in/torben-beck-943a204",
        address: "Heiasvingen 61, 1900 Fetsund",
        sources: [
          {
            label: "Proff – Veolia PET Norge",
            url: "https://www.proff.no/selskap/veolia-pet-norge-as/fetsund/plast/IFADKIK07RP",
          },
          {
            label: "LinkedIn – Torben Beck",
            url: "https://linkedin.com/in/torben-beck-943a204",
          },
        ],
      },
      {
        name: "Stephan Christian Bockmühl",
        title: "Styrets leder",
        site: "Veolia PET Germany",
        confidence: "high",
        notes: "Konsern — relevant for Sverige/RecyPET.",
        sources: [
          {
            label: "Proff – roller",
            url: "https://www.proff.no/selskap/veolia-pet-norge-as/fetsund/plast/IFADKIK07RP",
          },
        ],
      },
    ],
  },
  {
    id: "veolia-pet-sverige",
    brand: "Veolia PET Sverige",
    legalName: "VEOLIA PET SVENSKA AB",
    orgNr: "— (SE)",
    form: "AS",
    sector: "PET-gjenvinning / bottle-to-bottle",
    relationship: "prospect",
    sites: ["Norrköping"],
    address: "Hanholmsvägen 67, 602 38 Norrköping",
    switchboard: "+46 (0) 11 190486",
    techTried: [
      {
        name: "Returpack",
        kind: "partner",
        note: "Svensk pantesystem — sortering vegg-i-vegg.",
      },
      {
        name: "Veolia PET Norge (Fetsund)",
        kind: "referanse",
        note: "Søster — closa Spectr-kunde / brann-røyk-referanse.",
      },
    ],
    relatedEntities: [
      {
        name: "VEOLIA PET NORGE AS",
        orgNr: "924 421 916",
        role: "Søster — closa kunde Fetsund",
      },
      {
        name: "RecyPET AG",
        orgNr: "—",
        role: "Søster — Frauenfeld",
      },
      {
        name: "VEOLIA PET GERMANY GMBH",
        orgNr: "—",
        role: "Eier",
      },
    ],
    plantManagers: [
      {
        name: "Plant / site lead Norrköping",
        title: "Plant Manager (å bekrefte)",
        site: "Norrköping",
        confidence: "unknown",
        notes:
          "Intro via Torben Beck / Bockmühl. ~28–30 kt food-grade rPET.",
        address: "Hanholmsvägen 67, 602 38 Norrköping",
        sources: [
          {
            label: "Veolia PET Svenska",
            url: "https://www.plastiloop.veolia.com/veolia-pet-svenska-sweden",
          },
        ],
      },
      {
        name: "Jan Ostendarp",
        title: "Prosjektleder modernisering (Veolia PET Germany)",
        site: "Norrköping",
        confidence: "medium",
        notes: "Ledet modernisering Norrköping — teknisk inngang.",
        sources: [
          {
            label: "Veolia PET Europe",
            url: "https://www.veolia.de/solutions/PET-Recycling-in-Europa",
          },
        ],
      },
    ],
  },
  {
    id: "recypet",
    brand: "RecyPET",
    legalName: "RecyPET AG",
    orgNr: "— (CH)",
    form: "AS",
    sector: "PET-gjenvinning / bottle-to-bottle",
    relationship: "prospect",
    sites: ["Frauenfeld, Sveits"],
    address: "Frauenfeld, Schweiz",
    techTried: [
      {
        name: "Veolia PET Norge (Fetsund)",
        kind: "referanse",
        note: "Søster under Veolia PET Germany — Spectr-referanse.",
      },
    ],
    relatedEntities: [
      {
        name: "VEOLIA PET NORGE AS",
        orgNr: "924 421 916",
        role: "Søster — closa kunde",
      },
      {
        name: "VEOLIA PET SVENSKA AB",
        orgNr: "—",
        role: "Søster — Norrköping",
      },
      {
        name: "VEOLIA PET GERMANY GMBH",
        orgNr: "—",
        role: "Eier / konsern",
      },
    ],
    plantManagers: [
      {
        name: "Site lead Frauenfeld",
        title: "Plant Manager (å bekrefte)",
        site: "Frauenfeld",
        confidence: "unknown",
        notes: "Etter Norge + Sverige. Intro via Bockmühl / Ostendarp.",
        sources: [
          {
            label: "Veolia PET locations",
            url: "https://www.veolia.de/veolia-pet-germany-gmbh-locations",
          },
        ],
      },
      {
        name: "Jan Ostendarp",
        title: "Prosjektleder modernisering (Veolia PET Germany)",
        site: "Frauenfeld",
        confidence: "medium",
        notes: "Ledet modernisering Frauenfeld.",
        sources: [
          {
            label: "Veolia PET Europe",
            url: "https://www.veolia.de/solutions/PET-Recycling-in-Europa",
          },
        ],
      },
    ],
  },
  {
    id: "interzero",
    brand: "Interzero",
    legalName: "Interzero Circular Solutions Germany GmbH",
    orgNr: "— (DE)",
    form: "group",
    sector: "Plastgjenvinning / sortering / circular economy",
    sites: [
      "Liebenau (PET bottle-to-bottle)",
      "Eisenhüttenstadt (plastgjenvinning)",
      "Berlin / Braunschweig sortering",
      "Oberhausen (pantetelling)",
    ],
    address: "Köln / Berlin HQ · anlegg i DE",
    switchboard: "+49 2203 9147-0",
    plantManagers: [
      {
        name: "Felix Held",
        title: "Managing Director",
        site: "Köln HQ / Interzero",
        email: "felix.held@interzero.de",
        confidence: "high",
        notes: "Neu e-post felix.held@interzero.de. Personlig LinkedIn ikke entydig offentlig.",
        sources: [
          {
            label: "Interzero",
            url: "https://www.interzero.de/en",
          },
        ],
      },
      {
        name: "Oscar Fernando Heredia Lazarin",
        title: "Production Manager / PET",
        site: "Liebenau",
        confidence: "high",
        linkedin: "https://linkedin.com/in/oscar-heredia-25ba81104",
        notes: "PET-anlegg Liebenau — bottle-to-bottle.",
        sources: [
          {
            label: "Interzero CIRCLE / Liebenau",
            url: "https://www.interzero.de/",
          },
        ],
      },
      {
        name: "Marcel Thor",
        title: "Managing Director / Plant Manager",
        site: "Eisenhüttenstadt",
        confidence: "high",
        notes: "Interzero Plastics Processing — Eisenhüttenstadt.",
        sources: [
          {
            label: "Interzero Eisenhüttenstadt",
            url: "https://www.interzero.de/en/blog/detail/interzero-site-eisenhuettenstadt-celebrating-its-30th-anniversary/",
          },
        ],
      },
      {
        name: "Björn Schwich",
        title: "Geschäftsführer / Head of Operations",
        site: "Interzero Plastics Sorting",
        confidence: "medium",
        linkedin: "https://linkedin.com/in/bj%C3%B6rn-schwich-499629273",
        sources: [
          {
            label: "LinkedIn – Björn Schwich",
            url: "https://linkedin.com/in/bj%C3%B6rn-schwich-499629273",
          },
        ],
      },
    ],
  },
  {
    id: "novelis",
    brand: "Novelis",
    legalName: "Novelis Inc. / Novelis Europe",
    orgNr: "— (US/EU)",
    form: "group",
    sector: "Aluminiumgjenvinning / flatvals",
    sites: [
      "Latchford, UK (UBC-gjenvinning)",
      "Nachterstedt, DE (Europas største Al-gjenvinning)",
      "Voerde / Neuss, DE",
      "Pieve, IT",
    ],
    address: "Europe HQ Zürich · Latchford WA4 1NN",
    plantManagers: [
      {
        name: "Allan Sweeney",
        title: "Plant Manager",
        site: "Latchford Recycling Centre",
        confidence: "high",
        linkedin: "https://linkedin.com/in/allan-sweeney-333b147",
        notes: "UBC-ekspansjon Latchford. Infinitum-partner for NO-bokser.",
        sources: [
          {
            label: "Novelis Latchford",
            url: "https://www.novelisrecycling.co.uk/",
          },
        ],
      },
      {
        name: "Christian Grossmann",
        title: "Plant Manager",
        site: "Nachterstedt",
        confidence: "high",
        linkedin: "https://linkedin.com/in/christian-grossmann-71469872",
        sources: [
          {
            label: "Novelis Nachterstedt",
            url: "https://novelis.com/locations/",
          },
        ],
      },
    ],
  },
  {
    id: "reconomy",
    brand: "Reconomy",
    legalName: "Reconomy Group / Eurokey Recycling Ltd",
    orgNr: "— (UK)",
    form: "group",
    sector: "Circular economy / plastgjenvinning (Eurokey)",
    sites: [
      "Kettering (Eurokey sortering)",
      "Corby (nytt plastgjenvinningsanlegg)",
    ],
    address: "Bonn, Germany · Eurokey Kettering NN14 1EZ",
    switchboard: "+44 (0) 1455 615 166",
    plantManagers: [
      {
        name: "Dirk Boxhammer",
        title: "Managing Director / CEO",
        site: "Bonn (Reconomy / Noventiz)",
        email: "dirk.boxhammer@noventiz.de",
        linkedin: "https://linkedin.com/in/dirk-boxhammer-08852bb",
        confidence: "high",
        notes: "Neu e-post + LinkedIn verifisert. Noventiz by Reconomy / Reconomy Deutschland CEO.",
        sources: [
          {
            label: "Reconomy",
            url: "https://reconomy.com",
          },
        ],
      },
      {
        name: "M. Zubair Bajwa",
        title: "Operations Director (Eurokey)",
        site: "Kettering / Corby",
        confidence: "high",
        email: "info@eurokeyrecycling.com",
        linkedin: "https://linkedin.com/in/m-zubair-bajwa-49120310a",
        sources: [
          {
            label: "Eurokey Corby",
            url: "https://www.eurokeyrecycling.com/",
          },
        ],
      },
      {
        name: "Lewis Goddard",
        title: "Site Operations Manager",
        site: "Kettering",
        confidence: "medium",
        linkedin: "https://linkedin.com/in/lewis-goddard-b3263b179",
        sources: [
          {
            label: "Eurokey contact",
            url: "https://www.eurokeyrecycling.com/contact-us/",
          },
        ],
      },
    ],
  },
  {
    id: "cyclife",
    brand: "Cyclife",
    legalName: "Cyclife (EDF Group)",
    orgNr: "— (FR/SE/UK)",
    form: "group",
    sector: "Nukleær dekommisjonering / metallgjenvinning",
    sites: [
      "Nyköping / Studsvik (Cyclife Sweden)",
      "Workington, UK (Metal Recycling Facility)",
      "Bagnols-sur-Cèze / CENTRACO (FR)",
      "Hannover (Cyclife Germany)",
    ],
    switchboard: "+46 (0) 155 60 64 00 (SE)",
    plantManagers: [
      {
        name: "Martin Hillenbrand",
        title: "COO / Geschäftsführer",
        site: "Cyclife (Nyköping / DE)",
        email: "martin.hillenbrand@cyclife.com",
        linkedin: "https://linkedin.com/in/martin-hillenbrand-053aba149",
        confidence: "high",
        notes: "Neu e-post + LinkedIn. COO/GF Cyclife (Karlsruhe/DE).",
        sources: [
          {
            label: "Cyclife",
            url: "https://cyclife-edf.com",
          },
        ],
      },
      {
        name: "Site lead Nyköping",
        title: "Plant / operations lead (å bekrefte)",
        site: "Nyköping / Studsvik",
        confidence: "unknown",
        notes: "Metallsmelting / clearance — hub i Norden.",
        sources: [
          {
            label: "Cyclife Sweden",
            url: "https://www.cyclife-edf.com/en/our-governance/cyclife-sweden",
          },
        ],
      },
      {
        name: "Site lead Workington",
        title: "MRF operations (å bekrefte)",
        site: "Workington, UK",
        confidence: "unknown",
        sources: [
          {
            label: "Cyclife UK",
            url: "https://www.cyclife-edf.com/en/our-governance/cyclife-uk",
          },
        ],
      },
    ],
  },
  {
    id: "rdbplastic",
    brand: "RDB plastics GmbH",
    legalName: "RDB plastics GmbH (Interzero Material Supplies-kjede)",
    orgNr: "— (DE)",
    form: "group",
    sector: "Handelsråstoff / rPET / material supplies",
    sites: ["Duisburg", "Aukrug (Material Supplies)", "Liebenau PET (Interzero-kjede)"],
    address: "Duisburg, DE",
    switchboard: "+49 4873 20340",
    relatedEntities: [
      {
        name: "Interzero",
        orgNr: "—",
        role: "Eier / rebrand 2025 → Interzero Material Supplies",
      },
    ],
    plantManagers: [
      {
        name: "Katherine Buch",
        title: "Geschäftsführer",
        site: "Duisburg / RDB plastics",
        email: "katherine.buch@rdb-plastics.com",
        phone: "+49 4873 20340",
        confidence: "high",
        notes: "Neu e-post. Firmatelefon RDB/Material Supplies (Aukrug). LinkedIn personlig ikke funnet offentlig.",
        sources: [
          {
            label: "RDB plastics",
            url: "https://rdb-plastics.com/en/company/locations",
          },
        ],
      },
      {
        name: "Romed Aspmair",
        title: "Managing Director (RDB / Material Supplies)",
        site: "Aukrug / Liebenau-kjede",
        confidence: "medium",
        notes: "Sitert på Liebenau bottle-to-bottle / food-grade rPET.",
        sources: [
          {
            label: "RDB → Interzero Material Supplies",
            url: "https://www.interzero.de/en/blog/detail/rdb-plastics-has-rebranded-as-interzero-material-supplies/",
          },
        ],
      },
    ],
  },
  {
    id: "heidelberg",
    brand: "Heidelberg Materials",
    legalName: "Heidelberg Materials Sement Norge AS",
    orgNr: "—",
    form: "AS",
    sector: "Sement / industri (Brevik CCS)",
    sites: ["Brevik sementfabrikk", "Kjøpsvik sementfabrikk"],
    address: "Setrevegen 2, 3950 Brevik",
    switchboard: "+47 35 57 20 00",
    plantManagers: [
      {
        name: "Jakob Vikingsson",
        title: "Fabrikksjef",
        site: "Brevik",
        email: "jakob.vikingsson@heidelbergmaterials.com",
        phone: "+47 904 70 711",
        confidence: "high",
        linkedin: "https://linkedin.com/in/jakob-vikingsson-177b8946",
        notes: "Fabrikksjef Brevik fra nov 2026. CCS live.",
        address: "Setrevegen 2, 3950 Brevik",
        sources: [
          {
            label: "Heidelberg Brevik – Vikingsson",
            url: "https://www.sement.heidelbergmaterials.no/no/jakob-vikingsson-overtar-som-fabrikksjef-ved-brevik-sementfabrikk",
          },
        ],
      },
      {
        name: "Fabrikksjef Kjøpsvik",
        title: "Fabrikksjef (å bekrefte etter Vikingsson)",
        site: "Kjøpsvik",
        confidence: "unknown",
        sources: [
          {
            label: "Heidelberg Sement Norge",
            url: "https://www.sement.heidelbergmaterials.no/",
          },
        ],
      },
    ],
  },
  {
    id: "feld",
    brand: "Maschinenbau Feld",
    legalName: "Maschinen- und Industriebau FELD GmbH",
    orgNr: "—",
    form: "group",
    sector: "Maskin / transportør / gripper",
    sites: ["Oer / DE"],
    address: "Oer, DE",
    plantManagers: [
      {
        name: "Christian Rachler",
        title: "Projektleiter",
        site: "Oer",
        confidence: "medium",
        notes: "Neu CRM import — e-post ikke verifisert ennå.",
        sources: [
          {
            label: "Maschinenbau Feld",
            url: "https://maschinenbau-feld.de",
          },
        ],
      },
    ],
  },
  {
    id: "igw",
    brand: "IGW Ingenieure",
    legalName: "IGW Ingenieure (Ingenieurgesellschaft Wetzstein)",
    orgNr: "—",
    form: "group",
    sector: "Byggteknikk / TGA",
    sites: ["Herrenberg"],
    address: "Herrenberg, Baden-Württemberg, DE",
    plantManagers: [
      {
        name: "Bogdan Lupu",
        title: "Projektingenieur TGA",
        site: "Herrenberg",
        confidence: "medium",
        notes: "Neu CRM import — e-post ikke verifisert ennå.",
        sources: [
          {
            label: "IGW Ingenieure",
            url: "https://igw-ingenieure.de",
          },
        ],
      },
    ],
  },
  {
    id: "helios",
    brand: "HELIOS Kunststofftechnik",
    legalName: "HELIOS Gerätebau für Kunststofftechnik GmbH",
    orgNr: "—",
    form: "group",
    sector: "Plast materialhåndtering",
    sites: ["Rosenheim"],
    address: "Rosenheim, DE",
    plantManagers: [
      {
        name: "Werner Kaminsky",
        title: "Marketingleiter",
        site: "Rosenheim",
        confidence: "medium",
        notes: "Neu CRM import — e-post ikke verifisert ennå.",
        sources: [
          {
            label: "HELIOS Kunststofftechnik",
            url: "https://helios-systems.de",
          },
        ],
      },
    ],
  },
  {
    id: "prezero",
    brand: "PreZero International",
    legalName: "PreZero International",
    orgNr: "—",
    form: "group",
    sector: "Miljø / film & fleksibel emballasje-gjenvinning",
    sites: ["Hamm", "Internasjonale anlegg"],
    address: "Hamm, DE",
    plantManagers: [
      {
        name: "Gerald Weiss",
        title: "COO PreZero International",
        site: "PreZero International",
        linkedin: "https://linkedin.com/in/gerald-wei%C3%9F-59396832",
        confidence: "high",
        notes: "LinkedIn verifisert — COO PreZero International.",
        sources: [
          {
            label: "PreZero International",
            url: "https://prezero-international.com/leistungen/film-flexible-packaging",
          },
        ],
      },
    ],
  },
  {
    id: "abp",
    brand: "ABP Maschinenbau",
    legalName: "ABP Maschinenbau GmbH",
    orgNr: "—",
    form: "group",
    sector: "Transportør / materialhåndtering / recycling",
    sites: ["Magdeburg"],
    address: "Magdeburg, DE",
    plantManagers: [
      {
        name: "Axel Kapahnke",
        title: "Leiter Konstruktion / Schweißaufsicht",
        site: "Magdeburg",
        confidence: "medium",
        notes: "Neu CRM import — e-post ikke verifisert ennå.",
        sources: [
          {
            label: "ABP Maschinenbau",
            url: "https://abp-maschinenbau.de",
          },
        ],
      },
    ],
  },
  {
    id: "aumund",
    brand: "AUMUND Group",
    legalName: "AUMUND Group",
    orgNr: "—",
    form: "group",
    sector: "Bulk material handling",
    sites: ["Rheinberg", "Global"],
    address: "Rheinberg, DE",
    plantManagers: [
      {
        name: "Pietro de Michieli",
        title: "Managing Director",
        site: "Rheinberg",
        linkedin: "https://linkedin.com/in/pietro-de-michieli-b7a02645",
        confidence: "high",
        notes: "LinkedIn verifisert — CEO/MD AUMUND Group.",
        sources: [
          {
            label: "AUMUND Group",
            url: "https://aumund.com",
          },
        ],
      },
    ],
  },
  {
    id: "brr",
    brand: "BRR Baumaschinen",
    legalName: "BRR - Baumaschinen Rhein-Ruhr GmbH",
    orgNr: "—",
    form: "group",
    sector: "Anleggsmaskiner / handling",
    sites: ["Herne"],
    address: "Herne, DE",
    plantManagers: [
      {
        name: "Sven Sauer",
        title: "Geschäftsführer",
        site: "Herne",
        confidence: "medium",
        notes: "Neu CRM import — e-post ikke verifisert ennå.",
        sources: [
          {
            label: "BRR Baumaschinen",
            url: "https://brr-baumaschinen.de",
          },
        ],
      },
    ],
  },
  {
    id: "kraftanlagen",
    brand: "Kraftanlagen Heidelberg",
    legalName: "Kraftanlagen Heidelberg",
    orgNr: "—",
    form: "group",
    sector: "Kjernekraft / prosessanlegg tjenester",
    sites: ["Heidelberg"],
    address: "Heidelberg, DE",
    plantManagers: [
      {
        name: "Steffen Christmann",
        title: "CEO Cyclife Germany / GF Kraftanlagen Heidelberg",
        site: "Heidelberg / Cyclife Germany",
        linkedin: "https://linkedin.com/in/steffen-christmann-a99510119",
        confidence: "high",
        notes: "LinkedIn verifisert. Kraftanlagen inn under Cyclife Germany juni 2026.",
        sources: [
          {
            label: "Kraftanlagen Heidelberg",
            url: "https://ka-heidelberg.de",
          },
        ],
      },
    ],
  },
  {
    id: "stadler",
    brand: "Stadler Anlagenbau",
    legalName: "Stadler Anlagenbau GmbH",
    orgNr: "—",
    form: "group",
    sector: "Automatiserte sorteringsanlegg (recycling)",
    sites: ["Bottrop"],
    address: "Bottrop, DE",
    plantManagers: [
      {
        name: "Daniel Brei",
        title: "Werksleiter",
        site: "Altshausen (STADLER)",
        linkedin: "https://linkedin.com/in/daniel-brei-a0730531b",
        confidence: "high",
        notes: "LinkedIn verifisert — Werksleiter STADLER Anlagenbau.",
        sources: [
          {
            label: "Stadler Anlagenbau",
            url: "https://w-stadler.de",
          },
        ],
      },
    ],
  },
  {
    id: "terberg",
    brand: "Terberg HS",
    legalName: "Terberg HS GmbH",
    orgNr: "—",
    form: "group",
    sector: "Avfallsbil / kommunal utstyr",
    sites: ["Emstek"],
    address: "Emstek, DE",
    switchboard: "+49 4473 9310-0",
    plantManagers: [
      {
        name: "Ulrich Zschenderlein",
        title: "Managing Director",
        site: "Emstek",
        email: "u.zschenderlein@terberg.com",
        phone: "+49 170 5649195",
        linkedin: "https://linkedin.com/in/ulrich-zschenderlein-198926b6",
        confidence: "high",
        notes: "LinkedIn + mobil/e-post fra terberg-hs.de/kontakt.",
        sources: [
          {
            label: "Terberg HS",
            url: "https://terberg-hs.de",
          },
        ],
      },
    ],
  },
  {
    id: "thiele",
    brand: "THIELE",
    legalName: "THIELE GmbH & Co. KG",
    orgNr: "—",
    form: "group",
    sector: "Kjetting / transportør / bulk",
    sites: ["Iserlohn"],
    address: "Iserlohn, DE",
    plantManagers: [
      {
        name: "Uwe Tillessen",
        title: "Gruppenleiter Konstruktion Schüttgutprodukte",
        site: "Iserlohn",
        confidence: "medium",
        notes: "Neu CRM import — e-post ikke verifisert ennå.",
        sources: [
          {
            label: "THIELE",
            url: "https://thiele.de",
          },
        ],
      },
    ],
  },
  {
    id: "hubtex",
    brand: "HUBTEX",
    legalName: "HUBTEX Maschinenbau GmbH & Co. KG",
    orgNr: "—",
    form: "group",
    sector: "Spesialtruck / materialhåndtering",
    sites: ["Fulda"],
    address: "Fulda, DE",
    plantManagers: [
      {
        name: "Juan Cantalejo",
        title: "Länderverkaufsleiter",
        site: "Fulda / DE",
        confidence: "medium",
        notes: "Neu CRM import — e-post ikke verifisert ennå.",
        sources: [
          {
            label: "HUBTEX",
            url: "https://hubtex.com/de-de",
          },
        ],
      },
    ],
  },
  {
    id: "hannen-stein",
    brand: "Hannen und Stein",
    legalName: "Hannen und Stein GmbH & Co. KG",
    orgNr: "—",
    form: "group",
    sector: "Teknisk industriforsyning",
    sites: ["Krefeld"],
    address: "Krefeld, DE",
    plantManagers: [
      {
        name: "Nils Christall",
        title: "Geschäftsführer",
        site: "Krefeld",
        confidence: "medium",
        notes: "Neu CRM import — e-post ikke verifisert ennå.",
        sources: [
          {
            label: "Hannen und Stein",
            url: "https://hannen-und-stein.de",
          },
        ],
      },
    ],
  },
  {
    id: "eceon",
    brand: "ECEON Robotics",
    legalName: "ECEON Robotics",
    orgNr: "—",
    form: "group",
    sector: "Mobile roboter / materialhåndtering",
    sites: ["Köln"],
    address: "Köln, DE",
    plantManagers: [
      {
        name: "Krasimir Milchev",
        title: "Managing Director & CTO",
        site: "Köln",
        linkedin: "https://linkedin.com/in/krasi-milchev",
        confidence: "high",
        notes: "LinkedIn verifisert — MD & CTO ECEON.",
        sources: [
          {
            label: "ECEON Robotics",
            url: "https://eceon.tech",
          },
        ],
      },
    ],
  },
  {
    id: "kordel",
    brand: "Kordel Antriebstechnik",
    legalName: "Kordel Antriebstechnik GmbH",
    orgNr: "—",
    form: "group",
    sector: "Drivsystem / gear",
    sites: ["Olfen"],
    address: "Olfen, DE",
    plantManagers: [
      {
        name: "Lars Schultejann",
        title: "Technische Betriebsleitung",
        site: "Olfen",
        confidence: "medium",
        notes: "Neu CRM import — e-post ikke verifisert ennå.",
        sources: [
          {
            label: "Kordel Antriebstechnik",
            url: "https://kordel.de",
          },
        ],
      },
    ],
  },
  {
    id: "meier-ratio",
    brand: "MEIER-RATIO",
    legalName: "MEIER-RATIO GmbH",
    orgNr: "—",
    form: "group",
    sector: "Hook loader / container handling",
    sites: ["Dessau"],
    address: "Dessau, Sachsen-Anhalt, DE",
    switchboard: "+49 340 260460",
    plantManagers: [
      {
        name: "Henning Meier",
        title: "CEO",
        site: "Dessau",
        email: "info@meier-ratio.com",
        phone: "+49 340 260460",
        linkedin: "https://linkedin.com/in/henning-meier-0a713b154",
        confidence: "high",
        notes: "LinkedIn + firmatelefon/e-post fra impressum.",
        sources: [
          {
            label: "MEIER-RATIO",
            url: "https://meier-ratio.com",
          },
        ],
      },
    ],
  },
  {
    id: "viastore",
    brand: "viastore GROUP",
    legalName: "viastore GROUP (Toyota Automated Logistics)",
    orgNr: "—",
    form: "group",
    sector: "Lagerautomasjon",
    sites: ["Stuttgart"],
    address: "Stuttgart, DE",
    plantManagers: [
      {
        name: "Annette Josefine Vogt",
        title: "Product Owner",
        site: "Stuttgart",
        confidence: "medium",
        notes: "Neu CRM import — e-post ikke verifisert ennå.",
        sources: [
          {
            label: "viastore GROUP",
            url: "https://viastore.com",
          },
        ],
      },
    ],
  },
  {
    id: "jost",
    brand: "JOST World",
    legalName: "JOST World",
    orgNr: "—",
    form: "group",
    sector: "Kjøretøy / hydraulikk / logistikk",
    sites: ["Neu-Isenburg"],
    address: "Neu-Isenburg, DE",
    plantManagers: [
      {
        name: "Oliver Thomas",
        title: "Head of Warehouse Operations",
        site: "Neu-Isenburg",
        confidence: "medium",
        notes: "Neu CRM import — e-post ikke verifisert ennå.",
        sources: [
          {
            label: "JOST World",
            url: "https://jost-world.com",
          },
        ],
      },
    ],
  },
  {
    id: "franken-sohn",
    brand: "Franken & Sohn",
    legalName: "Franken & Sohn",
    orgNr: "—",
    form: "group",
    sector: "Metall / maskinbygging",
    sites: ["Emden"],
    address: "Emden, DE",
    plantManagers: [
      {
        name: "Matthias Iken",
        title: "Geschäftsführer",
        site: "Emden",
        confidence: "medium",
        notes: "Neu CRM import — e-post ikke verifisert ennå.",
        sources: [
          {
            label: "Franken & Sohn",
            url: "https://franken-sohn.de",
          },
        ],
      },
    ],
  },
  {
    id: "columbus-mckinnon",
    brand: "Columbus McKinnon",
    legalName: "Columbus McKinnon (Yale DE)",
    orgNr: "—",
    form: "group",
    sector: "Løft / motion control",
    sites: ["Wuppertal"],
    address: "Wuppertal, DE",
    plantManagers: [
      {
        name: "Anne Lungwitz",
        title: "Director, Technical Infrastructure EMEA",
        site: "EMEA / Wuppertal",
        confidence: "medium",
        notes: "Neu CRM import — e-post ikke verifisert ennå.",
        sources: [
          {
            label: "Columbus McKinnon",
            url: "https://columbusmckinnon.com/de/yale",
          },
        ],
      },
    ],
  },
  {
    id: "seh",
    brand: "SEH Engineering",
    legalName: "SEH Engineering GmbH",
    orgNr: "—",
    form: "group",
    sector: "Engineering / reconstruction",
    sites: ["Hannover"],
    address: "Hannover, DE",
    plantManagers: [
      {
        name: "Martin Seidel",
        title: "Technischer Leiter, Prokurist",
        site: "Hannover",
        confidence: "medium",
        notes: "Neu CRM import — e-post ikke verifisert ennå.",
        sources: [
          {
            label: "SEH Engineering",
            url: "https://seh-engineering.de",
          },
        ],
      },
    ],
  },
  {
    id: "kasto",
    brand: "KASTO",
    legalName: "KASTO Maschinenbau GmbH & Co. KG",
    orgNr: "—",
    form: "group",
    sector: "Sag / metallager / handling",
    sites: ["Achern"],
    address: "Achern, DE",
    plantManagers: [
      {
        name: "Andreas Fink",
        title: "Werkleiter | Plant Manager & Senior Director",
        site: "Schalkau (KASTO)",
        linkedin: "https://linkedin.com/in/andreasfink2",
        confidence: "high",
        notes: "LinkedIn verifisert — produksjonssted Schalkau.",
        sources: [
          {
            label: "KASTO",
            url: "https://kasto.com/uk/home.html",
          },
        ],
      },
    ],
  },
  {
    id: "hpc",
    brand: "HPC AG",
    legalName: "GINGER HPC / HPC AG",
    orgNr: "—",
    form: "group",
    sector: "Miljø / geoteknikk / avfall",
    sites: ["Harburg (Schwaben)"],
    address: "Harburg (Schwaben), Bavaria, DE",
    plantManagers: [
      {
        name: "Florian Schnetzer",
        title: "Senior Consultant",
        site: "Harburg",
        confidence: "medium",
        notes: "Neu CRM import — e-post ikke verifisert ennå.",
        sources: [
          {
            label: "HPC AG",
            url: "https://hpc.ag",
          },
        ],
      },
    ],
  },
  {
    id: "currenta",
    brand: "CURRENTA GRUPPE",
    legalName: "CURRENTA GRUPPE",
    orgNr: "—",
    form: "group",
    sector: "Chemiepark / industriell infrastruktur",
    sites: ["Leverkusen", "Chempark-anlegg"],
    address: "Leverkusen, NRW, DE",
    plantManagers: [
      {
        name: "Tim Hartmann",
        title: "CEO",
        site: "Leverkusen",
        linkedin: "https://linkedin.com/in/tim-hartmann-49419b226",
        confidence: "high",
        notes: "LinkedIn verifisert — CEO CURRENTA.",
        sources: [
          {
            label: "CURRENTA GRUPPE",
            url: "https://currenta-gruppe.de",
          },
        ],
      },
    ],
  },
  {
    id: "ssi-schaefer",
    brand: "SSI SCHÄFER",
    legalName: "SSI SCHÄFER Group",
    orgNr: "—",
    form: "group",
    sector: "Lager / intralogistikk",
    sites: ["Malmö / SE", "Global"],
    address: "Malmö, SE",
    plantManagers: [
      {
        name: "Roman Dienst",
        title: "Product Owner Storage",
        site: "Malmö / Storage",
        confidence: "medium",
        notes: "Neu CRM import — e-post ikke verifisert ennå.",
        sources: [
          {
            label: "SSI SCHÄFER",
            url: "https://ssi-schaefer.com",
          },
        ],
      },
    ],
  },
  {
    id: "coperion",
    brand: "Coperion",
    legalName: "Coperion",
    orgNr: "—",
    form: "group",
    sector: "Compounding / ekstrudering / material handling",
    sites: ["Weingarten"],
    address: "Weingarten, Baden-Württemberg, DE",
    plantManagers: [
      {
        name: "Ulrich Bartel",
        title: "Retired President Coperion",
        site: "Weingarten",
        confidence: "medium",
        notes: "Neu CRM import — e-post ikke verifisert ennå.",
        sources: [
          {
            label: "Coperion",
            url: "https://coperion.com",
          },
        ],
      },
    ],
  },
  {
    id: "element-logic",
    brand: "Element Logic",
    legalName: "Element Logic",
    orgNr: "—",
    form: "group",
    sector: "Lagerautomasjon (AutoStore)",
    sites: ["Kløfta / NO"],
    address: "Kløfta, NO",
    plantManagers: [
      {
        name: "Martin Hennig",
        title: "IT Project Manager",
        site: "Kløfta",
        confidence: "medium",
        notes: "Neu CRM import — e-post ikke verifisert ennå.",
        sources: [
          {
            label: "Element Logic",
            url: "https://elementlogic.net",
          },
        ],
      },
    ],
  },
  {
    id: "k-hartwall",
    brand: "K.Hartwall",
    legalName: "K.Hartwall",
    orgNr: "—",
    form: "group",
    sector: "Logistikkutstyr / supply chain",
    sites: ["Helsinki"],
    address: "Helsinki, Finland",
    plantManagers: [
      {
        name: "Anastasiia Heiko",
        title: "Logistics Coordinator",
        site: "Helsinki",
        confidence: "medium",
        notes: "Neu CRM import — e-post ikke verifisert ennå.",
        sources: [
          {
            label: "K.Hartwall",
            url: "https://k-hartwall.com",
          },
        ],
      },
    ],
  },
  {
    id: "newcold",
    brand: "NewCold",
    legalName: "NewCold",
    orgNr: "—",
    form: "group",
    sector: "Automatisert kaldlager",
    sites: ["Helsingborg / SE", "Global cold chain"],
    address: "Helsingborg, SE · HQ Breda NL",
    plantManagers: [
      {
        name: "Tobias Niedick",
        title: "HR Manager Germany",
        site: "Germany",
        confidence: "medium",
        notes: "Neu CRM import — e-post ikke verifisert ennå.",
        sources: [
          {
            label: "NewCold",
            url: "https://newcold.com",
          },
        ],
      },
    ],
  },
  {
    id: "kloeckner",
    brand: "Klöckner & Co",
    legalName: "Klöckner & Co SE",
    orgNr: "—",
    form: "group",
    sector: "Stål / metall / prosessering",
    sites: ["Düsseldorf", "EU/US lagre og verk"],
    address: "Düsseldorf, DE",
    plantManagers: [
      {
        name: "Guido Kerkhoff",
        title: "CEO",
        site: "Düsseldorf HQ",
        linkedin: "https://linkedin.com/in/guido-kerkhoff",
        confidence: "high",
        notes: "LinkedIn verifisert — CEO Klöckner & Co SE.",
        sources: [
          {
            label: "Klöckner & Co",
            url: "https://kloeckner.com",
          },
        ],
      },
    ],
  },
  {
    id: "toyota-mh",
    brand: "Toyota Material Handling DE",
    legalName: "Toyota Material Handling Deutschland",
    orgNr: "—",
    form: "group",
    sector: "Truck / logistikkløsninger",
    sites: ["Deutschland"],
    address: "Deutschland",
    plantManagers: [
      {
        name: "Alona Khalizeva",
        title: "Head of Logistics Solutions Integration",
        site: "Deutschland",
        linkedin: "https://linkedin.com/in/khalizeva",
        confidence: "high",
        notes: "LinkedIn verifisert — Head of Logistics Solutions Integration TMHDE.",
        sources: [
          {
            label: "Toyota Material Handling DE",
            url: "https://toyota-forklifts.de",
          },
        ],
      },
    ],
  },
  {
    id: "wfe-ennepe",
    brand: "WF Ennepe-Ruhr",
    legalName: "Wirtschaftsförderung Ennepe-Ruhr",
    orgNr: "—",
    form: "group",
    sector: "Næringsutvikling / partnerkanal",
    sites: ["Ennepe-Ruhr"],
    address: "Ennepe-Ruhr, DE",
    plantManagers: [
      {
        name: "Carolin Kipp",
        title: "Innovations- & Medienmanagement",
        site: "Ennepe-Ruhr",
        confidence: "medium",
        notes: "Neu CRM import — e-post ikke verifisert ennå.",
        sources: [
          {
            label: "WF Ennepe-Ruhr",
            url: "https://en-agentur.de",
          },
        ],
      },
    ],
  },
  {
    id: "berlin-consult",
    brand: "BC Berlin-Consult",
    legalName: "BC Berlin-Consult GmbH",
    orgNr: "—",
    form: "group",
    sector: "Miljøkonsulent",
    sites: ["Berlin"],
    address: "Berlin, DE",
    plantManagers: [
      {
        name: "Sameh Mahmoud",
        title: "Senior Environmental Consultant",
        site: "Berlin",
        confidence: "medium",
        notes: "Neu CRM import — e-post ikke verifisert ennå.",
        sources: [
          {
            label: "BC Berlin-Consult",
            url: "https://berlin-consult.de",
          },
        ],
      },
    ],
  },
  {
    id: "lpr",
    brand: "LPR - La Palette Rouge",
    legalName: "LPR - La Palette Rouge",
    orgNr: "—",
    form: "group",
    sector: "Pall-pool / transportlogistikk",
    sites: ["Europa"],
    address: "Europa",
    plantManagers: [
      {
        name: "Gernot Nett",
        title: "Delivery & Transport Organizer",
        site: "DE / EU",
        confidence: "medium",
        notes: "Neu CRM import — e-post ikke verifisert ennå.",
        sources: [
          {
            label: "LPR - La Palette Rouge",
            url: "https://lpr.eu",
          },
        ],
      },
    ],
  },
];

export function confidenceLabel(c: Confidence): string {
  switch (c) {
    case "high":
      return "Høy";
    case "medium":
      return "Middels";
    case "low":
      return "Lav";
    case "unknown":
      return "Ukjent";
  }
}
