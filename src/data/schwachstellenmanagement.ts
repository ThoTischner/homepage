// Content of the vulnerability management landing page (German only).
// Shared by the page itself, its structured data, the home page teaser, the sitemap and llms.txt.

export const check = {
  path: '/schwachstellenmanagement/',
  ogImage: '/og/schwachstellenmanagement.jpg',
  updated: '2026-12-30',
  title: 'Schwachstellenmanagement mit Notschalter | Thomas Tischner',
  description:
    'Aus tausenden Sicherheitslücken werden die fünf, die zählen. Schwachstellenmanagement mit KI-Agent, der im Notfall gefährdete Systeme vom Netz trennt.',
  breadcrumb: 'Schwachstellenmanagement',
  ogAlt: 'Schwachstellenmanagement, das im Notfall selbst reagiert, Thomas Tischner IT Systems',
  nav: [
    { href: '#trichter', label: 'Trichter' },
    { href: '#beheben', label: 'Beheben' },
    { href: '#notschalter', label: 'Notschalter' },
    { href: '#ablauf', label: 'Ablauf' },
    { href: '#fragen', label: 'Fragen' },
  ],
  h1: 'Schwachstellenmanagement, das im Notfall selbst reagiert',
  lead: 'Aus tausenden Sicherheitslücken werden die fünf, die für Sie zählen. Die beheben wir gemeinsam. Und duldet eine keinen Aufschub, trennt ein KI-Agent das System automatisch vom Netz.',
  cta: 'Jetzt anfragen',
  ctaSecondary: 'So funktioniert es',
  mailSubject: 'Anfrage Schwachstellenmanagement',
  mailBody:
    'Guten Tag Herr Tischner,\n\nwir interessieren uns für Ihr Schwachstellenmanagement mit Notschalter.\n\nUngefähre Zahl der Server oder Container: \nBesonders wichtige Systeme: \nAm besten erreichbar unter: \n\nMit freundlichen Grüßen\n',
  // Short, self-contained definition for search and AI answers
  summary:
    'Schwachstellenmanagement heißt, Sicherheitslücken laufend zu finden, zu bewerten und zu beheben. Entscheidend ist die Reihenfolge: Zuerst kommen Lücken, die bereits ausgenutzt werden und auf erreichbaren, wichtigen Systemen liegen. Ein Notschalter trennt akut gefährdete Systeme nach festen Regeln vom Netz.',
  heroFlow: [
    { value: '4.000', label: 'Meldungen' },
    { value: '5', label: 'beheben wir gemeinsam' },
    { value: '1', label: 'trennt der Agent sofort' },
  ],
  odds: {
    title: 'Fast alles davon ist Rauschen',
    big: '3 von 100',
    text: 'Bei etwa so vielen bekannten Lücken werden innerhalb von 30 Tagen Ausnutzungsversuche beobachtet. Wer alle 100 abarbeitet, verliert Zeit. Wer die drei übersieht, verliert mehr.',
    source: 'Quelle: FIRST, EPSS (2,5 bis 3 Prozent)',
    sourceUrl: 'https://www.first.org/epss/faq',
    label: '100 Punkte für 100 bekannte Sicherheitslücken, drei davon sind rot markiert',
  },
  funnel: {
    title: 'Aus 4.000 Meldungen werden 5 Aufgaben',
    note: 'Beispielrechnung. Ihre Zahlen zeigt die Analyse.',
    stages: [
      { value: '4.000', title: 'Meldungen vom Scanner', text: 'Server, Container, Anwendungen: So viel kommt schnell zusammen.' },
      { value: '120', title: 'werden wirklich ausgenutzt', text: 'Abgleich mit aktuellen Bedrohungen. Der Rest kann warten.' },
      { value: '30', title: 'sind bei Ihnen erreichbar', text: 'Offene Zugänge und Abhängigkeiten zeigen, was Angreifer treffen können.' },
      { value: '5', title: 'beheben wir gemeinsam', text: 'Nach Dringlichkeit sortiert, die Lösung liegt bereit.' },
      { value: '1', title: 'duldet keinen Aufschub', text: 'Der Agent trennt das System automatisch vom Netz.' },
    ],
  },
  fixes: {
    title: 'Fünf Lücken. Ein Plan. Gemeinsam behoben.',
    text: 'Sie bekommen keine Liste zum Abarbeiten, sondern fertige Lösungen zum Freigeben. Umgesetzt mit Ihrem Team, auf Wunsch an Workshop-Tagen.',
    note: 'Beispielplan',
    items: [
      { title: 'Kundenportal aktualisieren', status: 'Update getestet' },
      { title: 'VPN-Gateway patchen', status: 'Zeitfenster geplant' },
      { title: 'Kernel am Docker-Host absichern', status: 'Übergangsregel bereit' },
      { title: 'Alten Admin-Zugang schließen', status: 'Freigabe genügt' },
      { title: 'Container-Images neu bauen', status: 'Pipeline bereit' },
    ],
  },
  stop: {
    title: 'Und eine wartet nicht bis morgen',
    text: 'Nachts, am Wochenende, im Urlaub: Der KI-Agent erkennt die akute Gefahr und trennt das betroffene System vollautomatisch. Alles andere läuft weiter.',
    button: 'Notschalter drücken',
    again: 'Noch einmal',
    logTitle: 'Beispielhafter Ablauf, Sonntagnacht',
    log: [
      { time: '02:47', text: 'Neue Bedrohung: Lücke wird aktiv ausgenutzt' },
      { time: '02:47', text: 'Treffer im Lagezentrum: Ihr Kundenportal' },
      { time: '02:48', text: 'Kundenportal vom Netz getrennt', alarm: true },
      { time: '02:48', text: 'Ihr Team ist alarmiert, die Lösung liegt bereit' },
      { time: '07:30', text: 'Update freigegeben, Portal wieder online', ok: true },
    ],
    rulesTitle: 'Vollautomatisch, aber nach Ihren Regeln',
    rules: [
      { mode: 'Automatisch', text: 'Kundenportal, Testsysteme' },
      { mode: 'Nur mit Freigabe', text: 'Warenwirtschaft, Datenbanken' },
      { mode: 'Niemals', text: 'Produktion, Telefonanlage' },
    ],
  },
  diagram: {
    title: 'Das Lagezentrum kennt den Zusammenhang',
    text: 'Eine KI mit Zugriff auf Server hat jeder schnell eingerichtet. Den Unterschied macht das System dahinter: Es weiß, was läuft, was erreichbar ist und was gerade angegriffen wird. Es läuft in Ihrer Umgebung.',
    label:
      'Ein Lagezentrum führt Systeme, Software und aktuelle Bedrohungen laufend zusammen. Ein KI-Agent arbeitet auf diesem Lagebild. Daraus entstehen Maßnahmenplan, vorbereitete Lösungen, Alarm und im Notfall der Notschalter, der gefährdete Systeme vom Netz trennt.',
    calm: 'Normalbetrieb: Alle Systeme sind verbunden.',
    alarm: 'Notfall: Ein System ist getrennt, alles andere läuft weiter.',
    trigger: 'Notfall zeigen',
    reset: 'Zurück zum Normalbetrieb',
  },
  steps: {
    title: 'Schwachstellenmanagement in vier Schritten',
    items: [
      { title: 'Analyse', time: '3 bis 5 Tage', text: 'Alle Systeme erfasst, die wichtigsten Lücken im Plan.' },
      { title: 'Laufend bewerten', time: 'dauerhaft', text: 'Neue Bedrohungen werden automatisch abgeglichen.' },
      { title: 'Probelauf', time: 'ohne Risiko', text: 'Der Notschalter meldet nur, was er getrennt hätte.' },
      { title: 'Scharf schalten', time: 'je System', text: 'Sie geben frei, wir proben Trennen und Wiederverbinden.' },
    ],
  },
  practice: {
    title: 'Ein echter Fall',
    text: 'Der Scanner meldete CVE-2026-98432 im Container. Betroffen war der Server darunter, einen Patch gab es noch nicht. Die übliche Firewall-Regel hätte die Container nicht geschützt, eine andere schon.',
    link: 'Den Fall lesen',
    href: '/blog/cve-2026-98432-docker-host/',
  },
  faqTitle: 'Häufige Fragen zum Schwachstellenmanagement',
  faq: [
    {
      q: 'Was ist Schwachstellenmanagement?',
      a: 'Schwachstellenmanagement ist der laufende Prozess, bekannte Sicherheitslücken in IT-Systemen zu finden, nach Risiko zu bewerten, zu beheben und das Ergebnis zu prüfen. Ein einzelner Schwachstellenscan ist nur ein Teil davon, denn er zeigt nur den Stand eines Tages.',
    },
    {
      q: 'Was ist der Unterschied zwischen Schwachstellenmanagement und Patchmanagement?',
      a: 'Schwachstellenmanagement klärt, welche Lücken es gibt und welche zuerst behoben werden müssen. Patchmanagement verteilt die Updates, die solche Lücken schließen. Gibt es noch kein Update, braucht es eine Übergangslösung, zum Beispiel eine Firewall-Regel oder die Trennung vom Netz.',
    },
    {
      q: 'Was ist der Unterschied zwischen Schwachstellenmanagement und Penetrationstest?',
      a: 'Schwachstellenmanagement läuft dauerhaft und sucht nach bekannten Lücken, ohne sie auszunutzen. Bei einem Penetrationstest versucht ein Prüfer zu einem bestimmten Zeitpunkt, tatsächlich in die Systeme einzudringen. Das BSI empfiehlt in seinem Leitfaden, solche Tests alle zwei bis drei Jahre zu wiederholen.',
    },
    {
      q: 'Wie viele Schwachstellen werden wirklich ausgenutzt?',
      a: 'Nur ein kleiner Teil. Laut FIRST, der Organisation hinter dem Bewertungssystem EPSS, werden innerhalb von 30 Tagen bei etwa 2,5 bis 3 Prozent der veröffentlichten CVEs Ausnutzungsversuche beobachtet. Deshalb ist die richtige Reihenfolge wichtiger als eine vollständig abgearbeitete Liste.',
    },
    {
      q: 'Ist Schwachstellenmanagement nach NIS2 Pflicht?',
      a: 'Für besonders wichtige und wichtige Einrichtungen nennt § 30 BSIG das Management von Schwachstellen ausdrücklich als Teil der Mindestmaßnahmen. Ob ein Unternehmen dazugehört, hängt nach § 28 BSIG unter anderem von Branche und Größe ab und sollte im Zweifel rechtlich geprüft werden.',
    },
    {
      q: 'Was kostet Schwachstellenmanagement für Unternehmen?',
      a: 'Der Preis hängt davon ab, wie viele Systeme dazugehören, wie unterschiedlich sie sind und wie weit das System selbst eingreifen soll. Der Einstieg ist eine einzelne Analyse mit klarem Umfang, danach entscheiden Sie über den laufenden Betrieb.',
    },
    {
      q: 'Ersetzt Schwachstellenmanagement Virenschutz und Backups?',
      a: 'Nein. Schwachstellenmanagement beugt vor: Es reagiert auf bekannte Lücken, bevor sie ausgenutzt werden. Phishing, gestohlene Passwörter oder einen laufenden Einbruch erkennt es nicht. Dafür braucht es weiterhin Virenschutz, einen zweiten Faktor bei der Anmeldung und getestete Backups.',
    },
  ],
  sourcesTitle: 'Quellen',
  sources: [
    { title: 'FIRST: EPSS', url: 'https://www.first.org/epss/faq' },
    { title: 'BSI: Leitfaden Penetrationstest', url: 'https://www.bsi.bund.de/SharedDocs/Downloads/DE/BSI/Sicherheitsberatung/Pentest_Webcheck/Leitfaden_Penetrationstest.pdf?__blob=publicationFile&v=3' },
    { title: '§ 28 BSIG', url: 'https://www.gesetze-im-internet.de/bsig_2025/__28.html' },
    { title: '§ 30 BSIG', url: 'https://www.gesetze-im-internet.de/bsig_2025/__30.html' },
  ],
  final: {
    title: 'Welche fünf sind es bei Ihnen?',
    text: 'Schreiben Sie mir kurz, wie viele Server oder Container Sie betreiben. Ich melde mich persönlich.',
    call: 'Anrufen',
  },
  teaser: {
    label: 'Neu',
    title: 'Schwachstellenmanagement mit Notschalter',
    text: 'Aus tausenden Sicherheitslücken werden die fünf, die zählen. Und im Notfall trennt ein KI-Agent das gefährdete System automatisch vom Netz.',
    cta: 'Mehr erfahren',
  },
};
