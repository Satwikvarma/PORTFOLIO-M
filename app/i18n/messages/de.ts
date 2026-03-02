const de = {
  language: {
    label: 'Sprache',
    en: 'English',
    de: 'Deutsch',
  },
  nav: {
    information: 'Info',
    writing: 'Schreiben',
    contact: 'Kontakt',
  },
  footer: {
    copyright: '© 2020 - 2025 / Satwik Varma',
    github: 'GitHub',
  },
  home: {
    headline: 'Hallo, ich bin Satwik Varma.',
    subheadline: 'Web- und Data-Science-Student in Deutschland.',
    intro:
      'Datengetrieben möchte ich Lösungen bauen, die wirklich etwas bewirken. Ich habe an vielen Projekten gearbeitet – an einigen mitgewirkt, andere geleitet. Während ich meinen Master mache, möchte ich mein Lernen in echte Wirkung in der Praxis übersetzen.',
    moreInfo: 'Mehr Informationen',
    personalProjects: 'Persönliche Projekte',
    projectsIntro: 'Hier ist eine Auswahl von Projekten, an denen ich gearbeitet habe.',
    moreProjects: 'Mehr Projekte',
  },
  info: {
    title: 'Informationen',
    p1:
      'Hi, ich bin Satwik Varma Mudunuri – Computer- & Data-Science-Absolvent aus Indien und aktuell im Masterstudium in Deutschland. Ich baue gern Technologie, die reale Probleme löst, und ich versuche ständig zu lernen, mich anzupassen und zu wachsen.',
    p2:
      'Während meiner Zeit an der Malla Reddy University war ich Gründungspräsident des Technical Club. Dort habe ich über 30 technische Events organisiert und geleitet, darunter 9 nationale Programme mit 86 % Teilnahmequote. Das Führen unterschiedlicher Teams hat mir Ownership, Ergebnisorientierung und kontinuierliches Upskilling beigebracht.',
    p3:
      'Ich habe an Projekten gearbeitet – von einer Echtzeit-Online-Auktionsplattform bis zu einem Business-Intelligence-Dashboard, das Organisationen hilft, Verkaufstrends zu erkennen und datenbasierte Entscheidungen zu treffen. Zusätzlich habe ich freiberuflich eine Bildungsgruppe beim Aufbau und Launch ihrer Online-Präsenz unterstützt.',
    p4:
      'Beruflich habe ich Industrieerfahrung als Cloud Operations Intern bei Vsource Fintech gesammelt – mit Cloud-Infrastruktur, Deployment-Workflows und operationalem Support, um zuverlässige und skalierbare Systeme sicherzustellen. Außerdem arbeitete ich als Data Analyst bei Quadrantech Pvt. Ltd., analysierte Datensätze, erstellte insights-getriebene Reports und unterstützte Business-Teams bei datenbasierten Entscheidungen.',
    p5:
      'Ich freue mich auf Werkstudentenstellen in Deutschland, um Erfahrung zu sammeln und an coolen Projekten mitzuwirken. Hast du etwas für mich? Schreib mir gern hier:',
    downloadResume: 'Lebenslauf herunterladen →',
  },
  writing: {
  title: "Mein Entwickler-Portfolio mit Next.js: Architektur, Herausforderungen und Deployment",
  p1: "Als Web- & Data-Science-Student wollte ich ein Portfolio bauen, das mehr ist als nur eine statische Projektliste. Mein Ziel war eine produktionsreife Anwendung, die moderne Frontend-Architektur, Performance-Überlegungen und Deployment-Workflows widerspiegelt.",
  p2: "Statt es als einfache persönliche Website zu behandeln, habe ich es wie ein Engineering-Projekt aufgebaut. Dieser Artikel beschreibt Entscheidungen, Architektur und Herausforderungen beim Build und Deployment meines Portfolios mit Next.js.",
  h_stack: "Technologie-Stack und Gründe",
  p3: "Das Portfolio wurde mit Next.js, React, modernem Utility-First-CSS und Vercel-Deployment umgesetzt.",
  p4: "Ich habe Next.js wegen File-Based Routing, integrierter Optimierungen und einer sehr sauberen Deployment-Experience gewählt.",
  h_arch: "Anwendungsarchitektur",
  p5: "Ich habe die App modular mit wiederverwendbaren Komponenten wie Navbar, Hero, Projects, Writing und Contact strukturiert.",
  p6: "Eine klare Ordnerstruktur macht das Projekt skalierbar, wartbar und leichter zu debuggen.",
  h_perf: "Performance-Überlegungen",
  p7: "Ich habe unnötige Abhängigkeiten reduziert und von automatischem Code-Splitting für bessere Performance profitiert.",
  h_challenges: "Herausforderungen während der Entwicklung",
  p8: "Während der Entwicklung bin ich auf einen Lock-File-Fehler gestoßen, der den Dev-Server blockiert hat.",
  p9: "Das hat ein wichtiges Learning verstärkt: Debugging ist nicht getrennt von Development — es ist Development.",
  h_deploy: "Deployment-Workflow",
  p10: "Das Projekt ist über Vercel mit Git-Integration deployt; jeder Push triggert einen automatischen Build und Deployment.",
  p11: "Das Live-Deployment hat meinen Fokus stärker Richtung produktionsreife Systeme verschoben.",
  h_takeaways: "Key Takeaways",
  p12: "Das Projekt hat mein Verständnis für React-Architektur, Framework-Optimierungen und Deployment-Workflows deutlich verbessert.",
  p13: "Das Portfolio wird weiter wachsen — mit mehr Technical Writing, tieferen Optimierungen und neuen Features."
},
  contact: {
    title: 'Kontakt',
    subtitle:
      'Wenn du dich melden möchtest, erreichst du mich über die folgenden Wege.',
  },
} as const;

export default de;
