export type Confidence = "high" | "medium" | "low" | "unknown";

export type PlantContact = {
  name: string;
  title: string;
  site: string;
  email?: string;
  phone?: string;
  confidence: Confidence;
  notes?: string;
  sources: { label: string; url: string }[];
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
    plantManagers: [
      {
        name: "My Moen",
        title: "Fabrikksjef / Plant Manager",
        site: "Disenå",
        confidence: "high",
        notes:
          "Bekreftet som fabrikksjef i Dagbladet (okt 2025) og LinkedIn (fra okt 2023). Maarud.no lister Maria Brennodden under «Fabrikk», men hun er markeds-/kommunikasjonssjef.",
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
    plantManagers: [
      {
        name: "Tore Jan Hodnemyr",
        title: "Driftssjef / Operations Manager",
        site: "Kristiansand",
        email: "tjh@returkraft.no",
        confidence: "high",
        notes: "Oppført i Returkrafts ledergruppe på selskapets nettside.",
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
    plantManagers: [
      {
        name: "Eivind Jokumsen",
        title: "Fabrikksjef",
        site: "Mjåvann, Kristiansand",
        confidence: "high",
        notes:
          "Fabrikksjef siden sep 2024. Tellef Dannevig er produksjonssjef (fra jan 2026).",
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
    plantManagers: [
      {
        name: "Christer Alexander Bjørshol",
        title: "Fabrikksjef / Factory Manager",
        site: "Glamox Production Molde",
        email: "christer.bjorshol@glamox.com",
        confidence: "high",
        notes:
          "Fabrikksjef siden aug 2021. Magne Sandvik var tidligere fabrikksjef; LinkedIn-tittel kan være utdatert.",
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
        phone: "+47 909 25 322",
        confidence: "high",
        notes:
          "LinkedIn: Plant Manager Jæren. Oppført som fabrikksjef-kontakt også for Sundnes-stilling mai 2025 — kan ha multi-site ansvar.",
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
    plantManagers: [
      {
        name: "Tom Roger Fossum",
        title: "Fabrikksjef / Plant Manager",
        site: "Holtskogen plastsorteringsanlegg (TOMRA/Plastretur, Stena-drift)",
        confidence: "high",
        notes:
          "Fabrikksjef fra jan 2025 på nasjonalt plastsorteringsanlegg. Sterkt IRIS-case (jam + brann i sortering).",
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
        notes: "Høyenergi-batterier — brannrisiko er kjerne-HMS.",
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
    sites: ["Fetsund (Heia) — PET-vask/flakes/granulat"],
    relatedEntities: [
      {
        name: "VEOLIA PET GERMANY GMBH",
        orgNr: "—",
        role: "100 % eier / Veolia PET-konsern",
      },
      {
        name: "VEOLIA PET SVENSKA AB",
        orgNr: "—",
        role: "Søsteranlegg Norrköping (neste site)",
      },
      {
        name: "RecyPET AG (Frauenfeld, CH)",
        orgNr: "—",
        role: "Søsteranlegg i Veolia PET Europe",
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
          "Kunde — deal closa. Inntekter og leveranseomfang fylles inn når du gir tall. DL og plant manager.",
        sources: [
          {
            label: "Proff – Veolia PET Norge",
            url: "https://www.proff.no/selskap/veolia-pet-norge-as/fetsund/plast/IFADKIK07RP",
          },
          {
            label: "LinkedIn – Torben Beck",
            url: "https://linkedin.com/in/torben-beck-943a204",
          },
          {
            label: "Veolia PET Norge",
            url: "https://www.veolia.de/veolia-pet-norge-eng",
          },
        ],
      },
      {
        name: "Stephan Christian Bockmühl",
        title: "Styrets leder",
        site: "Veolia PET Germany / konsern",
        confidence: "high",
        notes: "Konsern — relevant for multi-site til Sverige/Sveits.",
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
    id: "veolia-pet-svenska",
    brand: "Veolia PET Svenska",
    legalName: "VEOLIA PET SVENSKA AB",
    orgNr: "— (SE)",
    form: "AS",
    sector: "PET-gjenvinning / bottle-to-bottle",
    relationship: "prospect",
    sites: ["Norrköping — Hanholmsvägen 67 (food-grade rPET)"],
    relatedEntities: [
      {
        name: "VEOLIA PET NORGE AS",
        orgNr: "924 421 916",
        role: "Søster — closa kunde / referanse Fetsund",
      },
      {
        name: "VEOLIA PET GERMANY GMBH",
        orgNr: "—",
        role: "Eier / Veolia PET-konsern",
      },
      {
        name: "AB Svenska Returpack",
        orgNr: "—",
        role: "Feedstock-partner (PET-sortering i nærheten)",
      },
    ],
    plantManagers: [
      {
        name: "Plant / site lead Norrköping",
        title: "Plant Manager (å bekrefte)",
        site: "Norrköping",
        confidence: "unknown",
        notes:
          "Neste Veolia PET-site etter Fetsund. Bruk Torben Beck / Bockmühl som intro. Kapasitet ~28–30 kt/år food-grade rPET.",
        sources: [
          {
            label: "Veolia PET Svenska",
            url: "https://www.plastiloop.veolia.com/veolia-pet-svenska-sweden",
          },
          {
            label: "Veolia PET locations",
            url: "https://www.veolia.de/veolia-pet-germany-gmbh-locations",
          },
        ],
      },
      {
        name: "Jan Ostendarp",
        title: "Prosjektleder modernisering (Veolia PET Germany)",
        site: "Norrköping / Frauenfeld-prosjekter",
        confidence: "medium",
        notes:
          "Styrte modernisering Norrköping/Frauenfeld (food-grade kapasitet). Mulig teknisk inngang.",
        sources: [
          {
            label: "Veolia PET Europe modernisering",
            url: "https://www.veolia.de/solutions/PET-Recycling-in-Europa",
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
