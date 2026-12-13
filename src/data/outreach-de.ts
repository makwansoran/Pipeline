/** Short DE intro mails — waste / materials-handling accounts (ex Heidelberg). PDF attached by sender. */

export type OutreachMail = {
  companyId: string;
  brand: string;
  toName: string;
  toEmail: string;
  title: string;
  language: "de" | "en";
  subject: string;
  body: string;
};

export const germanOutreachMails: OutreachMail[] = [
  {
    companyId: "interzero",
    brand: "Interzero",
    toName: "Felix Held",
    toEmail: "felix.held@interzero.de",
    title: "Managing Director",
    language: "de",
    subject: "KI-Maschinensicht an Interzero-Sortier- und Verarbeitungslinien",
    body: `Guten Tag Herr Held,

kurz zu uns: Spectr liefert KI-Maschinensicht für Transport- und Förderlinien in Recycling- und Verarbeitungswerken. Das System hält den Operatorraum frei und warnt, bevor etwas die Produktion stoppt — nicht erst danach.

In unserem laufenden Einsatz sind wir von ca. 6 Stunden Ausfallzeit auf rund 30 Minuten gekommen. Für den nächsten Schritt brauchen wir Expertise von Betreibern wie Interzero, die echte Sortier- und Kunststofflinien fahren.

Im Anhang finden Sie eine kurze PDF mit dem Wesentlichen. Hätten Sie 15 Minuten für ein Gespräch — oder die richtige Person an einem Ihrer Werke?

Beste Grüße`,
  },
  {
    companyId: "rdbplastic",
    brand: "RDB plastics GmbH",
    toName: "Katherine Buch",
    toEmail: "katherine.buch@rdb-plastics.com",
    title: "Geschäftsführer",
    language: "de",
    subject: "KI-Maschinensicht für Ihre Kunststoff- und Materiallinien",
    body: `Guten Tag Frau Buch,

Spectr baut KI-Maschinensicht für Transportlinien in der Materialaufbereitung: Das System überwacht die Linie, entlastet den Operatorraum und warnt, bevor ein Stau oder ein Fehler die Produktion stoppt.

Wir sind von etwa 6 Stunden Ausfallzeit auf rund 30 Minuten gekommen — und möchten die Technologie mit Betreibern wie RDB / Interzero Material Supplies weiter schärfen, die den Alltag auf dem Hallenboden kennen.

Die PDF im Anhang fasst Angebot und Ergebnis zusammen. Passt ein kurzer Call, oder wen sollte ich auf der Betriebsseite ansprechen?

Freundliche Grüße`,
  },
  {
    companyId: "reconomy",
    brand: "Reconomy / Noventiz",
    toName: "Dirk Boxhammer",
    toEmail: "dirk.boxhammer@noventiz.de",
    title: "Managing Director / CEO",
    language: "de",
    subject: "KI-Maschinensicht für Reconomy-/Noventiz-Linien",
    body: `Guten Tag Herr Boxhammer,

Spectr liefert KI-Maschinensicht für Transport- und Förderlinien in der Kreislaufwirtschaft. Ziel: den Operatorraum entlasten und Alarm geben, bevor etwas die Produktion stoppt.

Aktuell sind wir von ca. 6 Stunden Downtime auf rund 30 Minuten gekommen. Als Nächstes brauchen wir die Expertise von Unternehmen wie Noventiz / Reconomy, die Compliance und operative Abfallströme in der Praxis fahren.

Im Anhang die Kurz-PDF. Hätten Sie Interesse an einem kurzen Austausch — oder an der richtigen Betriebsadresse?

Beste Grüße`,
  },
  {
    companyId: "cyclife",
    brand: "Cyclife",
    toName: "Martin Hillenbrand",
    toEmail: "martin.hillenbrand@cyclife.com",
    title: "COO / Geschäftsführer",
    language: "de",
    subject: "KI-Maschinensicht an Cyclife-Verarbeitungslinien",
    body: `Guten Tag Herr Hillenbrand,

Spectr entwickelt KI-Maschinensicht für Transportlinien in anspruchsvollen Verarbeitungsanlagen: Das System hält den Operatorraum frei und warnt, bevor ein Ereignis die Produktion stoppt.

In unserem Referenzbetrieb sind wir von etwa 6 Stunden Ausfallzeit auf rund 30 Minuten gekommen. Gerade bei strengen HMS- und Durchsatzanforderungen wie bei Cyclife hilft frühe Erkennung mehr als Nachhinein-Analyse.

Die PDF im Anhang fasst das kurz zusammen. Wäre ein 15-Minuten-Gespräch sinnvoll — oder wen nennen Sie auf Site-Ebene?

Beste Grüße`,
  },
  {
    companyId: "prezero",
    brand: "PreZero International",
    toName: "Gerald Weiss",
    toEmail: "gerald.weiss@prezero.com",
    title: "COO PreZero International",
    language: "de",
    subject: "KI-Maschinensicht für PreZero-Sortier- und Verarbeitungslinien",
    body: `Guten Tag Herr Weiss,

Spectr liefert KI-Maschinensicht für Transportlinien in Abfall- und Recyclingwerken. Das System entlastet den Operatorraum und warnt, bevor etwas die Produktion stoppt.

Wir sind von ca. 6 Stunden Ausfallzeit auf rund 30 Minuten gekommen. Als COO von PreZero International kennen Sie genau die Linien, an denen solche Minuten zählen — wir würden gern Ihre Expertise nutzen, um die Technologie weiterzuentwickeln.

Im Anhang die Kurz-PDF. Passt ein kurzes Gespräch, oder leiten Sie mich gern an den richtigen Site-Lead weiter?

Beste Grüße`,
  },
  {
    companyId: "prezero-deutschland",
    brand: "PreZero Deutschland",
    toName: "Christine Houwing",
    toEmail: "christine.houwing@prezero.com",
    title: "Referentin CFO",
    language: "de",
    subject: "KI-Maschinensicht — kurze Intro für PreZero Deutschland (PDF)",
    body: `Guten Tag Frau Houwing,

kurz und sachlich: Spectr liefert KI-Maschinensicht für Transportlinien in Entsorgungs- und Verwertungswerken. Das System hält den Operatorraum frei und warnt, bevor Störungen die Produktion stoppen.

Messbar sind wir von etwa 6 Stunden Ausfallzeit auf rund 30 Minuten gekommen. Für den nächsten Entwicklungsschritt brauchen wir die Expertise aus PreZero-Anlagen — und Ihre Einschätzung, wen auf Betriebsseite wir ansprechen sollten.

Die PDF im Anhang enthält die Eckdaten. Hätten Sie 10–15 Minuten, oder nennen Sie mir gern den richtigen Ansprechpartner in der Produktion?

Freundliche Grüße`,
  },
  {
    companyId: "kloeckner",
    brand: "Klöckner & Co",
    toName: "Guido Kerkhoff",
    toEmail: "guido.kerkhoff@kloeckner.com",
    title: "CEO",
    language: "de",
    subject: "KI-Maschinensicht an Klöckner-Prozess- und Materialflusslinien",
    body: `Guten Tag Herr Kerkhoff,

Spectr baut KI-Maschinensicht für Transport- und Materialflusslinien in Verarbeitungswerken: Das System entlastet den Operatorraum und warnt, bevor etwas den Durchsatz stoppt.

In unserem Einsatz sind wir von ca. 6 Stunden Ausfallzeit auf rund 30 Minuten gekommen. Für die Weiterentwicklung brauchen wir Expertise von Betreibern mit echten Prozess- und Lagerlinien — genau das Netzwerk, das Klöckner Metals in Europa fährt.

Im Anhang die Kurz-PDF. Wäre ein kurzer Call sinnvoll, oder wen nennen Sie für Operations an einem Pilotwerk?

Beste Grüße`,
  },
];
