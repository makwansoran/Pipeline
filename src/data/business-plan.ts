import { companies, type CompanyRecord } from "./plant-managers";

export type UseCase = "jam" | "overspill" | "fire_smoke";

export type Priority = "A" | "B" | "C";

export type MultisitePlan = {
  /** First paid / reference site after pilot. */
  hubSite: string;
  /** Named sister sites to roll out to. */
  expansionSites: string[];
  /** How Spectr lands site 2+ (playbook). */
  playbook: string;
  /** Rough year-2 site count goal. */
  year2Sites: string;
};

export type AccountPlan = {
  companyId: string;
  priority: Priority;
  thesis: string;
  plantReality: string;
  useCases: {
    id: UseCase;
    fit: "primary" | "secondary" | "low";
    angle: string;
  }[];
  entryContact: string;
  buyingCommittee: string[];
  offer: string;
  pilotScope: string;
  successMetric: string;
  objections: string[];
  nextStep: string;
  estimatedCameras: string;
  /** Scale from hub to the group's other plants. */
  multisite: MultisitePlan;
};

export type GtmPlan = {
  product: string;
  offerSummary: string;
  icp: string[];
  valueProps: { title: string; body: string }[];
  packaging: { name: string; includes: string; when: string }[];
  salesMotion: string[];
  pipelineOrder: string[];
  assumptions: string[];
};

export const useCaseLabel: Record<UseCase, string> = {
  jam: "Jam / stopp",
  overspill: "Overspill",
  fire_smoke: "Brann / røyk",
};

export const priorityLabel: Record<Priority, string> = {
  A: "Prioritet A — pilot nå",
  B: "Prioritet B — neste bølge",
  C: "Prioritet C — senere / kompleks",
};

export const gtm: GtmPlan = {
  product: "Spectr IRIS maskinsyn",
  offerSummary:
    "Spectr selger IRIS-software + Echo-hardware (radio + RPi). Kobles til kundens eksisterende kameraer — vi selger ikke kameraer. Jam/stopp, overspill og brann/røyk lokalt på anlegg; Echo snakker alarmene på radioene crew allerede bruker (spectr.no).",
  icp: [
    "Norsk prosess-/produksjonsanlegg med eksisterende IP-kameraer (eller egne innkjøp utenom Spectr)",
    "Synlige linjer, transportører, mottak, pakking eller energi-/avfallsprosess",
    "Beslutningstaker nær drift: fabrikksjef, driftssjef, produksjonssjef",
    "Smerte rundt uoppdagede stopp, søl, brannrisiko — og behov for varsel på VHF/UHF/DMR",
  ],
  valueProps: [
    {
      title: "Jam / produksjonsstopp",
      body: "Oppdager opphopning, blokkering og stille stopp på transportører og linjer før operatør ser det — kortere MTTR og færre nattskift-tap.",
    },
    {
      title: "Overspill",
      body: "Varsler ved søl, overløp og materiallekkasje i mottak, silo, pakking og overføringspunkter — mindre svinn, renhold og HMS-risiko.",
    },
    {
      title: "Brann / røyk",
      body: "Lokal deteksjon med temporal bekreftelse (dwell) for færre falske alarmer fra damp, støv og sveising — tidlig varsel der røykopptak og folk er tynne.",
    },
  ],
  packaging: [
    {
      name: "Site survey (1–2 dager)",
      includes: "Kamerarunde, ROI-skisser, hard negatives, prioritert use-case",
      when: "Første møte etter fabrikksjef-interesse",
    },
    {
      name: "Gratis pilot — 14 dager",
      includes:
        "Echo (RPi for 1–2 cams) + IRIS-skill på kundens kameraer, alarm på radio. Ingen faktura i prøveperioden.",
      when: "Standard inngang — spesielt A-kontoer (Stena/Sirkula)",
    },
    {
      name: "Plant etter konvertering",
      includes:
        "Betalt IRIS + Echo (og Jetson AGX Orin ved 3+ kameraer), flere soner",
      when: "Etter 14 dager hvis KPI/interesse holder",
    },
    {
      name: "Fleet / multi-site",
      includes:
        "Samme IRIS+Echo-pakke på flere fabrikker hos samme konsern — egen multisite-plan per konto",
      when: "Veolia PET, Stena, Hoff, Isola, Lerøy, Franzefoss+Verdalskalk",
    },
  ],
  salesMotion: [
    "1. Åpne med fabrikksjef / driftssjef — én konkret smerte (stopp, søl eller brann).",
    "2. Kartlegg eksisterende kameraer (RTSP) — Spectr selger ikke kameraer.",
    "3. 1–2 cams → Echo alene (RPi); 3+ → Echo + Jetson AGX Orin (IRIS).",
    "4. Gratis 14-dagers pilot med avtalt suksessmål — deretter betalt avtale.",
    "5. Referanse + ekspansjon til søsteranlegg (multisite-plan per konto).",
  ],
  pipelineOrder: [
    "veolia-pet-norge",
    "veolia-pet-svenska",
    "stena",
    "sirkula",
    "maarud",
    "sorlandschips",
    "plasto",
    "fibo",
    "glamox",
    "returkraft",
    "isola",
    "hoff",
    "verdalskalk",
    "franzefoss",
    "leroy",
    "oslo-reg",
    "finnfjord",
  ],
  assumptions: [
    "Spectr selger kun IRIS-software + Echo-hardware — aldri kameraer (kunde eier/strømmer).",
    "Echo har Raspberry Pi: kjører modeller lokalt ved 1–2 kameraer; radio (VHF/UHF/DMR) til crew (spectr.no/echo).",
    "3+ kameraer: Echo + Jetson AGX Orin for IRIS (spectr.no/iris). Nano/Orin Nano/Thor etter behov.",
    "Du må kjøpe inn Echo-BOM + Jetson når brukt — COGS modellert per prospekt.",
    "Pilot er gratis i 14 dager — ingen pilotavgift i omsetningsmodellen; HW/SW faktureres ved konvertering.",
    "Listepriser ex MVA; FX 10,5 NOK/USD; Jetson-påslag ~35 %; SW 22 kNOK per kunde-kamera/år.",
    "Veolia PET Norge (Fetsund) er closa kunde — inntekter fylles inn snart. Neste: Veolia PET Svenska Norrköping.",
    "Sirkula og Stena er prioritet A (aktiv dialog). Øvrig kommunal/tung prosess (REG, Celsio, Finnfjord) — B/C.",
    "Franzefoss Minerals og Verdalskalk selges som flåte når mulig (samme konsern).",
    "Hver konto har multisite-plan: hub → navngitte ekspansjonsanlegg → year-2 mål.",
  ],
};

export const accountPlans: AccountPlan[] = [
  {
    companyId: "maarud",
    priority: "A",
    thesis:
      "Høyvolum snacks-linje med kjent moderniseringstrykk — sterkt case for jam + overspill på potet/chips-linjer, brann/røyk som sikkerhetslag i steking/olje.",
    plantReality:
      "Én hovedfabrikk Disenå (~200+ ansatte), døgnproduksjon, Intersnack-eierskap. My Moen er fabrikksjef og del av nordisk ledelse.",
    useCases: [
      {
        id: "jam",
        fit: "primary",
        angle:
          "Stopp på frye/krydder/pakkelinjer = direkte volumtap. Maskinsyn ser opphopning før skiftleder.",
      },
      {
        id: "overspill",
        fit: "primary",
        angle:
          "Potetmottak, olje/fett og krydderdosering — søl gir matsvinn, hygiene og vasketid.",
      },
      {
        id: "fire_smoke",
        fit: "secondary",
        angle:
          "Varm steking og olje — tidlig røykvarsel der damp/oljedisig ellers forvirrer vanlige sensorer.",
      },
    ],
    entryContact: "My Moen (fabrikksjef)",
    buyingCommittee: [
      "Fabrikksjef",
      "Teknisk sjef / vedlikehold",
      "HMS",
      "Nordisk ops (Intersnack) ved større roll-out",
    ],
    offer: "Gratis 14-dagers chips-linje-pilot: jam + overspill; valgfri røyksone ved fryer.",
    pilotScope: "14 dager gratis — 4–6 kunde-kameraer (mottak → steking → pakking).",
    successMetric:
      "≥30 % raskere oppdagelse av stopp vs. manuell; ≤X falske overspill-alarmer/uke; røyk-FA innen avtalt budsjett.",
    objections: [
      "Matproduksjon = hygiene/sonerestriksjoner for installasjon",
      "Eksisterende SCADA/IWS — må integrere, ikke konkurrere",
    ],
    nextStep:
      "Kort LinkedIn/epost til My Moen: tilbud om 90-min linjerunde med fokus på én flaskehalslinje.",
    estimatedCameras: "8–20 ved full fabrikk",
    multisite: {
      hubSite: "Disenå (Maarud)",
      expansionSites: [
        "Intersnack nordiske søsterfabrikker (via My Moen / nordisk ops)",
        "Eventuelt andre Intersnack snacks-linjer i regionen",
      ],
      playbook:
        "Lås KPI på én chips-linje → konsernstandard for jam/overspill → pitch nordisk ops med Disenå som referanse.",
      year2Sites: "2–3 fabrikker i Intersnack-nord",
    },
  },
  {
    companyId: "sorlandschips",
    priority: "A",
    thesis:
      "Mindre, raskere beslutning enn Maarud — samme snacks-use-cases. Jokumsen har teknisk bakgrunn (tidligere teknisk/vedlikeholdssjef).",
    plantReality:
      "~40 ansatte, høy kapasitetsutnyttelse, Scandza/Jordanes. Aktivt flaskehals- og datafangstfokus.",
    useCases: [
      {
        id: "jam",
        fit: "primary",
        angle: "Kontinuerlig drift man–lør — stopp koster umiddelbart volum.",
      },
      {
        id: "overspill",
        fit: "primary",
        angle: "Nytt potetmottak + krydderbytte — søl og manuell dosering er kjente friksjonspunkter.",
      },
      {
        id: "fire_smoke",
        fit: "secondary",
        angle: "Steking/olje — samme logikk som Maarud, mindre anlegg.",
      },
    ],
    entryContact: "Eivind Jokumsen (fabrikksjef)",
    buyingCommittee: ["Fabrikksjef", "Produksjonssjef", "Daglig leder (Scandza)"],
    offer: "Gratis 14-dagers kompakt pilot: jam på pakkelinje + overspill potetmottak.",
    pilotScope: "14 dager gratis — 3–5 kunde-kameraer.",
    successMetric: "Dokumenterte unngåtte stoppminutter; mindre vask etter søl-hendelser.",
    objections: ["Kapasitet/bemanning til å følge opp pilot", "Budsjett i mindre enhet"],
    nextStep: "Ring/epost Jokumsen — referer til flaskehals-/datafangst-arbeidet deres.",
    estimatedCameras: "4–12",
    multisite: {
      hubSite: "Mjåvann (Sørlandschips)",
      expansionSites: [
        "Andre Scandza / Jordanes produksjonsenheter med linje/pakking",
      ],
      playbook:
        "Kort beslutningsvei lokalt → bruk Mjåvann som case inn mot Scandza-gruppe for neste snacks-/matfabrikk.",
      year2Sites: "1–2 søsteranlegg i Scandza",
    },
  },
  {
    companyId: "plasto",
    priority: "A",
    thesis:
      "Høyt automatisert sprøytestøping med ubemannede perioder — jam og overspill (material/avgating) treffer direkte; brann/røyk viktig når folk ikke er på gulvet.",
    plantReality:
      "Åndalsnes, robot-tett, 24/7 uten bemanning i deler av produksjonen. Tech-forward familiebedrift.",
    useCases: [
      {
        id: "jam",
        fit: "primary",
        angle: "Robotcelle/transportør-stopp uten folk på huset = lang downtime før noen ser det.",
      },
      {
        id: "overspill",
        fit: "secondary",
        angle: "Granulat/silo og pakking — søl og feilfylling.",
      },
      {
        id: "fire_smoke",
        fit: "primary",
        angle: "Ubemannet natt/helg — visuelt brann/røyk-lag der menneskelig tilsyn mangler.",
      },
    ],
    entryContact: "Per Johnny Døving (produksjonsleder) + Knut Johan Stenerud (teknologi)",
    buyingCommittee: ["Produksjonsleder", "Teknologisjef", "Adm.dir."],
    offer: "Gratis 14-dagers pilot på 1–2 ubemannede celler: jam + brann/røyk.",
    pilotScope: "14 dager gratis — 3–6 kunde-kameraer, Edge på lokal nett.",
    successMetric: "Alarm ved stopp <2 min uten operatør; null savnet røyktest i avtalt sone.",
    objections: ["De har allerede mye automasjon — må vise additiv verdi", "IT/OT-sikkerhet"],
    nextStep: "Kontakt Døving + Stenerud med «ubemannet natt»-pitch.",
    estimatedCameras: "6–15",
    multisite: {
      hubSite: "Åndalsnes (Plasto)",
      expansionSites: [
        "Ytterligere celler/haller på samme campus",
        "Eventuelle søsterenheter i eierstrukturen",
      ],
      playbook:
        "Pilot på 1–2 ubemannede celler → standard Echo+IRIS-pakke for alle natt-/helg-celler på samme anlegg, deretter eier-flåte.",
      year2Sites: "Full Åndalsnes + 0–1 søster",
    },
  },
  {
    companyId: "fibo",
    priority: "A",
    thesis:
      "Prosessfabrikk med MES/OEE-fokus — Gabrielsen snakker allerede effektivitet og digitalisering. Jam + overspill kobles naturlig til OEE.",
    plantReality:
      "Lyngdal, våtromspanel, høy eksport, lean-historikk, Proficy MES.",
    useCases: [
      {
        id: "jam",
        fit: "primary",
        angle: "Linjestopp og flaskehalser synlige i OEE — maskinsyn forklarer «hvorfor».",
      },
      {
        id: "overspill",
        fit: "secondary",
        angle: "Lim/lakk/panelhåndtering — materialtap og kvalitet.",
      },
      {
        id: "fire_smoke",
        fit: "secondary",
        angle: "Prosessvarme/støv — tidlig røyk i produksjonshall.",
      },
    ],
    entryContact: "Gunnar Gabrielsen (fabrikksjef)",
    buyingCommittee: ["Fabrikksjef", "Vedlikehold", "IT/MES-eier"],
    offer: "Gratis 14-dagers jam-pilot på kritisk linje med snapshot inn i driftsbildet.",
    pilotScope: "14 dager gratis — 4–8 kunde-kameraer; alarm/epost først (MES senere).",
    successMetric: "Redusert ukjent stopptid; OEE-forklaring per hendelse.",
    objections: ["MES allerede på plass — unngå dobbeltarbeid", "Støv/false smoke"],
    nextStep: "Møte Gabrielsen: «kamera som OEE-sensor for synlige stopp».",
    estimatedCameras: "6–16",
    multisite: {
      hubSite: "Lyngdal (Fibo)",
      expansionSites: [
        "Flere linjer / soner i Lyngdal",
        "Eventuelle Fibo-relaterte produksjonssteder i konsernet",
      ],
      playbook:
        "Koble jam-alarmer til eksisterende MES/OEE → utvid sone for sone i Lyngdal før ekstern multi-site.",
      year2Sites: "Lyngdal full + vurdering konsern",
    },
  },
  {
    companyId: "glamox",
    priority: "A",
    thesis:
      "Stor montasje-/delproduksjon i Molde med lean-historikk — jam på montasjelinjer og maling/overføring; brann i lakk/pulverlakk.",
    plantReality:
      "~200 ansatte GPM, kompleks variantproduksjon, Bjørshol har bred ops-ansvar.",
    useCases: [
      {
        id: "jam",
        fit: "primary",
        angle: "Montasje- og delproduksjon med mange work centers — synlige køer/stopp.",
      },
      {
        id: "overspill",
        fit: "secondary",
        angle: "Pulverlakk / væskelakk — søl og overspray-soner.",
      },
      {
        id: "fire_smoke",
        fit: "primary",
        angle: "Lakk/ovn — brannrisiko der tradisjonelle detektorer er trege eller støyete.",
      },
    ],
    entryContact: "Christer Bjørshol (fabrikksjef)",
    buyingCommittee: ["Fabrikksjef", "Vedlikehold", "HSE/QA", "SPL-divisjon"],
    offer: "Gratis 14-dagers pilot: montasjelinje jam + lakk-sone brann/røyk.",
    pilotScope: "14 dager gratis — 5–8 kunde-kameraer.",
    successMetric: "Stopp-deteksjon vs. planlagt output; røyk-FA innen budsjett i lakk.",
    objections: ["Konsern-IT", "Eksisterende HSE-systemer"],
    nextStep: "Epost Bjørshol med konkret soneforslag (montasje + lakk).",
    estimatedCameras: "10–25",
    multisite: {
      hubSite: "Molde (Glamox Production)",
      expansionSites: [
        "Andre Glamox produksjonssteder i konsernet",
        "Lakk / montasje-soner på nye sites med samme playbook",
      ],
      playbook:
        "Molde-referanse (jam + lakk brann) → Glamox ops/produksjon for speiling til neste fabrikk.",
      year2Sites: "2 Glamox-produksjonssteder",
    },
  },
  {
    companyId: "returkraft",
    priority: "B",
    thesis:
      "Energigjenvinning — brann/røyk og unormal røyk/flamme i mottak/bunker er A-problem; jam på kran/transport; overspill mindre relevant.",
    plantReality:
      "Kristiansand WtE, interkommunalt eid, Hodnemyr driftssjef siden 2011, sterk driftskultur.",
    useCases: [
      {
        id: "fire_smoke",
        fit: "primary",
        angle: "Bunker/mottak-brann er bransjekjent risiko — visuelt lag som komplement til punktdetektorer.",
      },
      {
        id: "jam",
        fit: "secondary",
        angle: "Mate-/transportstopp før ovn — tidlig varsel til kontrollrom.",
      },
      {
        id: "overspill",
        fit: "low",
        angle: "Begrenset — eventuelt ask/slaghåndtering senere.",
      },
    ],
    entryContact: "Tore Jan Hodnemyr (driftssjef)",
    buyingCommittee: ["Driftssjef", "Vedlikeholdssjef", "HMS", "AD"],
    offer: "Gratis 14-dagers bunker/mottak brann-røyk-pilot med hard-negative kalibrering (damp).",
    pilotScope: "14 dager gratis — 3–6 kunde-kameraer mottak/bunker; dwell-tune mot falske alarmer.",
    successMetric: "Tid-til-alarm på avtalt test; FA/kamera-uke under avtale.",
    objections: [
      "Damp/kondens = falske røykalarmer (må adresseres eksplisitt)",
      "Offentlig eierskap / anskaffelse",
    ],
    nextStep: "Kontakt Hodnemyr via tjh@ — tilbud om bunker-kamera assessment.",
    estimatedCameras: "6–20",
    multisite: {
      hubSite: "Langemyr, Kristiansand",
      expansionSites: [
        "Andre eierkommuners / partner WtE-anlegg via driftssamarbeid",
      ],
      playbook:
        "Bevis brann/røyk i mottak/bunker → del erfaring i Sirk Norge / eierkrets for neste energigjenvinningsanlegg.",
      year2Sites: "1 hub + 1 partner-site",
    },
  },
  {
    companyId: "isola",
    priority: "B",
    thesis:
      "To norske fabrikker (asfaltbasert Eidanger + plast Platon Notodden) — multi-site potensial. Prosessvarme/brann + jam på ekstrudering/transport.",
    plantReality:
      "Eidanger HQ + Notodden eksporterer. Nye investeringer Notodden. Separate fabrikksjefer.",
    useCases: [
      {
        id: "fire_smoke",
        fit: "primary",
        angle: "Asfalt/varmeprosess Eidanger og plastproduksjon Notodden — brannrisiko.",
      },
      {
        id: "jam",
        fit: "primary",
        angle: "Ekstrudering/bane/pakking — synlige stopp.",
      },
      {
        id: "overspill",
        fit: "secondary",
        angle: "Råvare/granulat og belegg — søl.",
      },
    ],
    entryContact: "Start Notodden (Dale) eller Eidanger (Schelver) — én pilotfabrikk",
    buyingCommittee: ["Fabrikksjef", "Teknisk sjef", "Holding ved multi-site"],
    offer: "Gratis 14-dagers fabrikk-pilot, deretter mirror til søsterfabrikk.",
    pilotScope: "14 dager gratis — 4–8 kunde-kameraer på valgt fabrikk.",
    successMetric: "Pilot KPI + beslutning om fabrikk #2 innen 90 dager.",
    objections: ["Byggemarkedssyklus / kostnadskontroll", "To ulike prosesstyper"],
    nextStep: "Velg Notodden først (nyere investering) — epost Dale.",
    estimatedCameras: "8–30 totalt begge fabrikker",
    multisite: {
      hubSite: "Notodden eller Eidanger (første fabrikk)",
      expansionSites: ["Eidanger / Notodden (søster)", "Skifer Rogne"],
      playbook:
        "Én fabrikk-pilot → Isola-produksjonsstandard → mirror til søsterfabrikk innen 90 dager.",
      year2Sites: "2–3 Isola-fabrikker",
    },
  },
  {
    companyId: "hoff",
    priority: "B",
    thesis:
      "Fire potetfabrikker — klassisk jam/overspill i mottak og linje; flåte-salg via produksjonsdirektør etter én pilothub.",
    plantReality:
      "Gjøvik, Brumunddal, Jæren, Sundnes. Frode Lien (Gjøvik) + Tove Fjørtoft (Jæren/Sundnes). Lars Frederiksen overordnet produksjon.",
    useCases: [
      {
        id: "jam",
        fit: "primary",
        angle: "Pommes/proseslinjer — opphopning og stopp.",
      },
      {
        id: "overspill",
        fit: "primary",
        angle: "Potetmottak og stivelse/væske — søl og overløp er dyrt i renhold og råvare.",
      },
      {
        id: "fire_smoke",
        fit: "secondary",
        angle: "Tørke/prosessvarme der det finnes — sekundært til mat-use-cases.",
      },
    ],
    entryContact: "Frode Lien (Gjøvik) — hub for pilot",
    buyingCommittee: [
      "Fabrikksjef Gjøvik",
      "Direktør produksjon (Frederiksen)",
      "Øvrige fabrikksjefer",
    ],
    offer: "Gratis 14-dagers Gjøvik-pilot mottak + én linje; deretter Jæren/Sundnes.",
    pilotScope: "14 dager gratis — 4–7 kunde-kameraer Gjøvik.",
    successMetric: "Redusert mottaksøl/stopp; beslutning om site 2.",
    objections: ["Samvirke-budsjett", "Fire ulike anlegg"],
    nextStep: "Ring Lien — foreslå Gjøvik mottak som første sone.",
    estimatedCameras: "20–50 flåte",
    multisite: {
      hubSite: "Gjøvik",
      expansionSites: ["Brumunddal", "Klepp / Jæren", "Sundnes (Inderøy)"],
      playbook:
        "Gjøvik hub med mottak + én linje → HOFF-produksjonsdirektør for flåteavtale på alle fire potetfabrikker.",
      year2Sites: "3–4 HOFF-fabrikker",
    },
  },
  {
    companyId: "verdalskalk",
    priority: "B",
    thesis:
      "Flere anlegg (brudd, knusing, Hylla ovn, havn) — støv/overspill og jam på transport; brann mindre enn prosessvarme/HMS, men ovn/energi relevant.",
    plantReality:
      "Franzefoss Minerals, flere driftssjefer per område. Stor utvidelse Tromsdalen over tid.",
    useCases: [
      {
        id: "overspill",
        fit: "primary",
        angle: "Knusing/fraksjonering/havn — materialspill og båndlekkasje.",
      },
      {
        id: "jam",
        fit: "primary",
        angle: "Transportbånd og matepunkter mellom brudd–verk–havn.",
      },
      {
        id: "fire_smoke",
        fit: "secondary",
        angle: "Hylla kalkovn / energisoner — røyk/unormal flamme som komplement.",
      },
    ],
    entryContact: "Kjell Ivar Nonset (Tromsdalen) eller Arnt Martin Storli (DL)",
    buyingCommittee: ["Driftssjefer", "Vedlikehold", "Daglig leder", "Franzefoss konsern"],
    offer: "Gratis 14-dagers pilot på ett transportsegment Tromsdalen → verk.",
    pilotScope: "14 dager gratis — 4–6 kunde-kameraer (ute/inne), støv-robust oppsett.",
    successMetric: "Oppdaget båndstopp/søl før skift; FA under kontroll i støv.",
    objections: ["Støv/vær utendørs", "Konsernstandard Franzefoss"],
    nextStep:
      "Kontakt Nonset + Storli med bånd-/knuse-case; koordiner flåte med Franzefoss-prospekt.",
    estimatedCameras: "10–40 flåte",
    multisite: {
      hubSite: "Tromsdalen (brudd/transport)",
      expansionSites: ["Hylla ovn", "Verdal Havn", "Franzefoss Ballangen / Hole / Eydehavn"],
      playbook:
        "Tromsdalen KPI → konsernstandard med Franzefoss Minerals (samme eier) → felles innkjøp Echo/IRIS.",
      year2Sites: "Verdalskalk full + 1–2 Franzefoss-verk",
    },
  },
  {
    companyId: "leroy",
    priority: "B",
    thesis:
      "Mange slakteri/foredlingsanlegg — jam og overspill i filet/pakking er sterk; brann sekundært. Land med én fabrikk (Austevoll eller Hitra), deretter Lerøy Way-flåte.",
    plantReality:
      "ASA med mange datterselskaper. Austevoll lean-prisvinner; Hitra stort industrianlegg; whitefish-fabrikker i nord.",
    useCases: [
      {
        id: "jam",
        fit: "primary",
        angle: "Filet-/pakkelinjer med høy takt — synlig kø og stopp.",
      },
      {
        id: "overspill",
        fit: "primary",
        angle: "Væske/is/fiskesøl — hygiene, svinn, HMS.",
      },
      {
        id: "fire_smoke",
        fit: "low",
        angle: "Lavere enn mat-linje use-cases; eventuelt tekniske rom.",
      },
    ],
    entryContact: "Per Kristian Bjånesøy (Austevoll) eller Pål Kleven (Hitra)",
    buyingCommittee: [
      "Fabrikksjef",
      "Produksjonsdirektør",
      "Lerøy Way / CI",
      "Konsern ops",
    ],
    offer: "Gratis 14-dagers pilot Austevoll eller Hitra: jam + overspill på én linje.",
    pilotScope: "14 dager gratis — 5–8 kunde-kameraer, hygiene-vennlig montasje.",
    successMetric: "Stopp/søl KPI; internt case for Lerøy Way.",
    objections: ["Konserninnkjøp", "Mattrygghet/hygienekrav", "Mange selskapsenheter"],
    nextStep: "Start Austevoll (lean-kultur) — Bjånesøy.",
    estimatedCameras: "50+ ved bred flåte",
    multisite: {
      hubSite: "Austevoll eller Hitra (første fabrikk)",
      expansionSites: [
        "Hitra / Austevoll (søster)",
        "Whitefish-fabrikker i nord",
        "Flere Lerøy Seafood ASA-anlegg via Lerøy Way",
      ],
      playbook:
        "Land én fabrikk → dokumenter jam/overspill → rull via Lerøy Way / konsern ops til neste slakteri/foredling.",
      year2Sites: "3–6 Lerøy-anlegg",
    },
  },
  {
    companyId: "oslo-reg",
    priority: "C",
    thesis:
      "To spor: REG sortering (jam/brann i avfall) og Celsio WtE (brann/røyk). Offentlig anskaffelse = lengre løp, men sterkt referansecase.",
    plantReality:
      "REG: Oudmayer fabrikksjef sortering. Celsio: Norling leder drift Klemetsrud WtE (eget selskap).",
    useCases: [
      {
        id: "fire_smoke",
        fit: "primary",
        angle: "Avfallsbunker og WtE — brann er kjerne-HMS.",
      },
      {
        id: "jam",
        fit: "primary",
        angle: "Optisk sortering / transport — jam stopper hele kjeden.",
      },
      {
        id: "overspill",
        fit: "secondary",
        angle: "Mindre enn jam/brann; eventuelt lekkasje/søl i mottak.",
      },
    ],
    entryContact: "Mads Oudmayer (REG) og Anders Norling (Celsio) — separate deals",
    buyingCommittee: [
      "Fabrikksjef/drift",
      "Seksjonssjef",
      "Etats-/selskapsledelse",
      "Anskaffelse",
    ],
    offer: "Gratis 14-dagers FoU/innovasjons-pilot under eksisterende ramme — ikke stor anskaffelse først.",
    pilotScope: "14 dager gratis — 2–4 kunde-kameraer én sone (sortering ELLER bunker).",
    successMetric: "Teknisk proof + intern champion før formell anskaffelse.",
    objections: [
      "Offentlig anskaffelse",
      "Lange beslutningslinjer",
      "Eksisterende leverandører",
    ],
    nextStep: "Informasjonsmøte Oudmayer (REG jam/brann) — separat spor Norling (Celsio).",
    estimatedCameras: "10–40 totalt over tid",
    multisite: {
      hubSite: "Klemetsrud utsortering (REG)",
      expansionSites: ["Haraldrud", "Celsio energigjenvinning (relatert)", "Andre Oslo-renovasjonsanlegg"],
      playbook:
        "Begrenset REG-pilot → kommunal referanse → utvid til Haraldrud / Celsio med samme brann/jam-pakke.",
      year2Sites: "2–3 Oslo-anlegg",
    },
  },
  {
    companyId: "finnfjord",
    priority: "C",
    thesis:
      "Tung ferrosilisium + energigjenvinning — brann/røyk og unormal prosess synlig; jam på materialhåndtering. Mangler klar fabrikksjef-kontakt = lengre innledning via CEO/vedlikehold.",
    plantReality:
      "Finnsnes, 3 ovner, stor dampturbin, ~150 årsverk. CEO Wintervoll; vedlikehold Larssen.",
    useCases: [
      {
        id: "fire_smoke",
        fit: "primary",
        angle: "Smelteverk/energi — tidlig visuelt lag for unormal røyk/flamme.",
      },
      {
        id: "jam",
        fit: "secondary",
        angle: "Råvare/transport til ovn.",
      },
      {
        id: "overspill",
        fit: "low",
        angle: "Begrenset vs. brann/prosess.",
      },
    ],
    entryContact: "Geir Henning Wintervoll (CEO) / Lars-Magne Larssen (vedlikehold)",
    buyingCommittee: ["CEO", "Vedlikehold", "HMS", "Produksjon (når navngitt)"],
    offer: "Teknisk workshop + kamera-assessment, deretter gratis 14-dagers pilot.",
    pilotScope: "14 dager gratis — 2–4 kunde-kameraer energigjenvinning/mottak.",
    successMetric: "Interesse + navngitt driftskontakt + survey-avtale.",
    objections: [
      "Uklar plant-manager",
      "Tung industri / spesialmiljø",
      "Stor capex-kultur vs. software-pilot",
    ],
    nextStep: "Introduksjon til Wintervoll — be om driftskontakt for kamera-pilot.",
    estimatedCameras: "8–25",
    multisite: {
      hubSite: "Finnsnes (Finnfjord)",
      expansionSites: [
        "Flere soner på samme smelteverk",
        "Eventuelle partner-/konsernanlegg i tungindustri",
      ],
      playbook:
        "Teknisk proof i én sone → utvid kamera-coverage på verk → bruk som tungindustri-referanse eksternt.",
      year2Sites: "Full Finnfjord-dekning",
    },
  },
  {
    companyId: "stena",
    priority: "A",
    thesis:
      "Aktiv dialog. Nasjonalt plastsorteringsanlegg på Holtskogen + shredder/batteri-sites — jam i sortering/transport og brann i avfall/batteri er direkte IRIS-fit. Flåtepotensial på tvers av filialer.",
    plantReality:
      "Stena Metall-konsernet. Fossum fabrikksjef Holtskogen (TOMRA/Plastretur, Stena-drift). Kolseth Skien shredder; Appelgren Battery Center; Forsland Hommelvik. Du er allerede i kontakt.",
    useCases: [
      {
        id: "jam",
        fit: "primary",
        angle:
          "Optisk/mekanisk sortering og shredder-mate — stopp stopper hele linjen.",
      },
      {
        id: "fire_smoke",
        fit: "primary",
        angle:
          "Avfallsbunker, shredder og batterihåndtering — brann er kjent bransjerisiko.",
      },
      {
        id: "overspill",
        fit: "secondary",
        angle: "Materiallekkasje på transportører og mottak.",
      },
    ],
    entryContact: "Tom Roger Fossum (Holtskogen) — deretter Kolseth / Appelgren",
    buyingCommittee: [
      "Fabrikksjef/plant manager",
      "HMS",
      "Norsk driftsledelse",
      "Stena Metall / konsern ved flåte",
    ],
    offer: "Gratis 14-dagers Holtskogen-pilot: jam + brann/røyk på sorteringslinjer.",
    pilotScope: "14 dager gratis — 1–2 (Echo RPi) eller flere kunde-kameraer; deretter betalt + Skien/batteri.",
    successMetric:
      "Stopp-deteksjon + røyk-FA innen budsjett; intern referanse for neste filial.",
    objections: [
      "Konserninnkjøp Sverige/Norge",
      "Eksisterende sikkerhets-/kamera-leverandører",
      "Støv/refleksjoner i sorteringshall",
    ],
    nextStep:
      "Kontakt Fossum — konkret Holtskogen-soneforslag (infeed + sortering).",
    estimatedCameras: "25–80 flåte",
    multisite: {
      hubSite: "Holtskogen plastsortering",
      expansionSites: [
        "Skien shredder",
        "Battery Center Norway (Oslo)",
        "Hommelvik",
        "Frogner / Ausenfjellet",
        "Andre Stena Metall-filialer (Norge/Sverige)",
      ],
      playbook:
        "Holtskogen referanse (jam + brann) → norsk driftsledelse → site-for-site Echo/IRIS; Battery Center med ekstra brannfokus.",
      year2Sites: "4–6 Stena-sites Norge",
    },
  },
  {
    companyId: "franzefoss",
    priority: "B",
    thesis:
      "Tre–fire produksjonsanlegg (Ballangen, Hole, Eydehavn) + Verdalskalk i samme kalkkonsern — overspill/jam på knusing/transport; flåte med Verdalskalk.",
    plantReality:
      "Franzefoss Minerals AS (Rud). Driftssjefer per anlegg publisert på kalk.no. DL Hanne Markussen Eek. Verdalskalk er søsterprospekt.",
    useCases: [
      {
        id: "overspill",
        fit: "primary",
        angle: "Knusing, silo, lasting — materialspill og båndlekkasje.",
      },
      {
        id: "jam",
        fit: "primary",
        angle: "Transportbånd og matepunkter i verk/brudd.",
      },
      {
        id: "fire_smoke",
        fit: "secondary",
        angle: "Prosess-/ovnssoner der relevant; sekundært til støv/transport.",
      },
    ],
    entryContact:
      "Bent Hugo Jakobsen (Ballangen) eller Hans Martin Slåtsveen (Hole) + Eek for flåte",
    buyingCommittee: [
      "Driftssjefer",
      "Daglig leder",
      "Vedlikehold",
      "Franzefoss konsern / Verdalskalk",
    ],
    offer: "Gratis 14-dagers pilot på ett anlegg (Ballangen eller Hole), deretter mirror + Verdalskalk.",
    pilotScope: "14 dager gratis — 4–8 kunde-kameraer på valgt verk; støv-robust oppsett.",
    successMetric: "Pilot KPI + beslutning om site 2 / Verdalskalk-kobling.",
    objections: [
      "Støv/vær",
      "Overlapp med Verdalskalk-prospekt — koordiner budskap",
      "Konsernbudsjett",
    ],
    nextStep:
      "Parallelt med Verdalskalk: intro til Eek om felles maskinsyn-standard.",
    estimatedCameras: "15–45 (eks. Verdalskalk)",
    multisite: {
      hubSite: "Ballangen eller Hole",
      expansionSites: ["Hole / Ballangen (søster)", "Eydehavn", "Verdalskalk Tromsdalen / Hylla / Havn"],
      playbook:
        "Ett verk → Hanne Markussen Eek / konsern → felles standard med Verdalskalk (samme kalkkonsern).",
      year2Sites: "3 Franzefoss-verk + Verdalskalk-kobling",
    },
  },
  {
    companyId: "sirkula",
    priority: "A",
    thesis:
      "Aktiv dialog. IKS med Heggvin avfallsanlegg/deponi — brann i mottak/avfall og jam på håndteringslinjer. Offentlig anskaffelse, men klar driftssjef og åpen dør.",
    plantReality:
      "Hamar-regionen (Hamar, Ringsaker, Stange, Løten). Stig Fjerdingen driftssjef. Grethe Olsbye AD. Flere gjenvinningsstasjoner + Heggvin. Du er allerede i kontakt.",
    useCases: [
      {
        id: "fire_smoke",
        fit: "primary",
        angle: "Mottak/bunker/deponi-nært — brann i avfall er kjent risiko.",
      },
      {
        id: "jam",
        fit: "secondary",
        angle: "Mate-/sorteringslinjer og intern transport på Heggvin.",
      },
      {
        id: "overspill",
        fit: "low",
        angle: "Begrenset vs. brann/jam.",
      },
    ],
    entryContact: "Stig Fjerdingen (driftssjef)",
    buyingCommittee: [
      "Driftssjef",
      "AD",
      "HMS",
      "Representantskap / anskaffelse",
    ],
    offer:
      "Gratis 14-dagers Heggvin-pilot (jam/brann) før formell anskaffelse.",
    pilotScope: "14 dager gratis på kundens kameraer (Echo; + Orin hvis >2 strømmer).",
    successMetric: "Teknisk proof på 14 dager + intern champion før anbud.",
    objections: [
      "IKS / offentlig anskaffelse",
      "Budsjett via eierkommuner",
      "Damp/støv falske alarmer",
    ],
    nextStep:
      "Epost/ring Fjerdingen (stig.fjerdingen@sirkula.no) — Heggvin brann/jam-assessment.",
    estimatedCameras: "6–20",
    multisite: {
      hubSite: "Heggvin avfallsanlegg",
      expansionSites: [
        "Kretsløpspark / større gjenvinningsstasjoner",
        "Eventuelt andre IKS-partneranlegg i Innlandet",
      ],
      playbook:
        "Heggvin proof (brann/jam) → Sirkula AD/representantskap → rull til prioriterte stasjoner med samme Echo-pakke.",
      year2Sites: "Heggvin + 2–4 stasjoner",
    },
  },
  {
    companyId: "veolia-pet-norge",
    priority: "A",
    thesis:
      "Closa kunde. Fetsund PET-recycling (Veolia PET) er referanseinstallasjon — jam/overspill på vask/flakes-linjer og brann/røyk i mottak/plast. Brukes til å åpne Norrköping og øvrige Veolia PET-sites.",
    plantReality:
      "Heiasvingen 61, Fetsund. >20 kt washed flakes/år, ~13 kt food-grade. Torben Beck plant manager/DL. Eies 100 % av Veolia PET Germany. Inntekter og leveranseomfang fylles inn når du gir tall.",
    useCases: [
      {
        id: "jam",
        fit: "primary",
        angle:
          "Vaske-/flakes-/ekstruderlinjer — stopp stopper bottle-to-bottle-flow.",
      },
      {
        id: "overspill",
        fit: "secondary",
        angle: "Materiallekkasje i mottak, transport og silo/flakes-håndtering.",
      },
      {
        id: "fire_smoke",
        fit: "primary",
        angle: "PET/plastmottak og prosess — brannrisiko i plastgjenvinning.",
      },
    ],
    entryContact: "Torben Beck (plant manager / DL) — allerede kunde",
    buyingCommittee: [
      "Plant manager Fetsund",
      "Veolia PET Germany (Bockmühl m.fl.)",
      "Konsern ved multi-site",
    ],
    offer:
      "Live kunde Fetsund — dokumenter scope/KPI; bruk som referanse til Norrköping.",
    pilotScope:
      "Allerede closa — ingen ny gratis-pilot. Oppfølging/utvidelse på Fetsund etter behov.",
    successMetric:
      "Stabil drift på Fetsund + skriftlig/intern referanse som åpner Norrköping.",
    objections: [
      "Konsernstandard vs. lokal Fetsund-løsning",
      "Inntekts-/scope-tall mangler i porteføljen inntil du leverer dem",
    ],
    nextStep:
      "Motta inntekter + hva som er levert på Fetsund → oppdater commercial. Parallelt: intro Norrköping via Beck/Bockmühl.",
    estimatedCameras: "8–20 (placeholder til tall kommer)",
    multisite: {
      hubSite: "Fetsund (Veolia PET Norge) — LIVE KUNDE",
      expansionSites: [
        "Norrköping — Veolia PET Svenska (NESTE)",
        "Frauenfeld — RecyPET AG (Sveits)",
        "Øvrige Veolia PET Germany-sites i Europa",
      ],
      playbook:
        "Fetsund som proof → Veolia PET Germany / site lead Norrköping → speil Echo+IRIS-pakke (jam + brann) til Sverige, deretter CH.",
      year2Sites: "Fetsund + Norrköping (+ vurdering Frauenfeld)",
    },
  },
  {
    companyId: "veolia-pet-svenska",
    priority: "A",
    thesis:
      "Neste Veolia PET-site etter closa Fetsund. Norrköping food-grade rPET (~28–30 kt) med Returpack-sortering vegg-i-vegg — samme jam/brann-case som Norge, med konsern-referanse.",
    plantReality:
      "Hanholmsvägen 67, Norrköping. Drift siden 2006, modernisert for mer food-grade. Søster til Fetsund under Veolia PET Germany. Plant manager å bekrefte; Ostendarp ledet moderniseringsprosjekt.",
    useCases: [
      {
        id: "jam",
        fit: "primary",
        angle:
          "Samme bottle-to-bottle-linjer som Fetsund — stopp synlig på transport/vask/ekstruder.",
      },
      {
        id: "fire_smoke",
        fit: "primary",
        angle: "Plastmottak og prosess — overfør Fetsund brann/røyk-oppsett.",
      },
      {
        id: "overspill",
        fit: "secondary",
        angle: "Flakes/granulat-håndtering og overføringspunkter.",
      },
    ],
    entryContact:
      "Via Torben Beck / Stephan Bockmühl → site lead Norrköping (+ Ostendarp teknisk)",
    buyingCommittee: [
      "Plant manager Norrköping",
      "Veolia PET Germany",
      "Lokal HMS / vedlikehold",
    ],
    offer:
      "Gratis 14-dagers Norrköping-pilot med Fetsund som referanse (jam + brann/røyk).",
    pilotScope:
      "14 dager gratis på kundens kameraer — Echo (+ Orin hvis >2 strømmer); speil Fetsund-soner.",
    successMetric:
      "Teknisk mirror av Fetsund-KPI innen 14 dager + beslutning om betalt site-avtale.",
    objections: [
      "Svensk site / annet språk og innkjøp",
      "Plant manager ikke bekreftet ennå",
      "Konsern vil kanskje standardisere senere",
    ],
    nextStep:
      "Be Beck/Bockmühl om intro til Norrköping plant lead — book survey med Fetsund-clips som bevis.",
    estimatedCameras: "10–24",
    multisite: {
      hubSite: "Norrköping (etter Fetsund-referanse)",
      expansionSites: [
        "Frauenfeld (RecyPET AG)",
        "Andre Veolia PET Europe-anlegg",
      ],
      playbook:
        "Norrköping = site #2 i Veolia PET-flåten → Germany HQ for Europe-standard (IRIS+Echo).",
      year2Sites: "Norge + Sverige (+ 1 EU-site)",
    },
  },
];

export function getAccountPlan(companyId: string): AccountPlan | undefined {
  return accountPlans.find((p) => p.companyId === companyId);
}

export function getCompany(companyId: string): CompanyRecord | undefined {
  return companies.find((c) => c.id === companyId);
}

export function fitLabel(fit: "primary" | "secondary" | "low"): string {
  switch (fit) {
    case "primary":
      return "Primær";
    case "secondary":
      return "Sekundær";
    case "low":
      return "Lav";
  }
}
