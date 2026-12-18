// All text of the homepage, in English (/) and German (/de/).
// Entries ending in `Html` contain links or emphasis and are inserted as HTML.

export type Lang = "en" | "de";

const jsnation =
  "https://gitnation.com/contents/de-bloating-the-web-the-ecosystem-perfomance-initiative-e18e";

export const copy = {
  en: {
    title: "Ulrich-Matthias Schäfer | Product Engineer and maintainer of SVG.js",
    description:
      "I find work nobody wants to do - and make software do it. Product Engineer in Berlin and maintainer of SVG.js.",
    skip: "Skip to content",
    navLabel: "Main",
    languageLabel: "Language",
    nav: { oss: "Open source", work: "Work", contact: "Contact" },
    tagline: "From idea to working product.",
    leadBefore: "Product Engineer and maintainer of",
    leadAfter: "I find work nobody wants to do - and make software do it.",
    cta: "Tell me about your idea",
    location: "Berlin, Germany",
    aboutLabel: "About",
    statement:
      "I get annoyed easily. Turns out that's a pretty good skill for building products.",
    about: [
      "A task that eats up whole days? A form only lawyers understand? I want to know why it's like that. And then I build something better.",
      "I won't just take your ticket and type it down. I ask why, I have opinions and I'll tell you when I think we are building the wrong thing. (I also know when I've lost a fight.)",
      "And AI? Yes, I use it a lot. But if a small boring script does the job, you get the small boring script.",
    ],
    stack: "I've been building web apps for more than ten years. Mostly with",
    ossTitle: "I've been maintaining SVG.js since 2014",
    svgjsTagline: "The lightweight library for manipulating and animating SVG.",
    // Rounded down. Last checked December 2026 (npm, one week):
    // - svg.js + @svgdotjs/svg.js: 2.32 million
    // - both of those, all svg.*.js plugins under both names, and svgdom: 14.4 million
    // - 12,001 stars on GitHub
    numbers: [
      { value: "2 million+", label: "npm downloads a week" },
      { value: "14 million+", label: "with all the plugins and svgdom" },
      { value: "12k", label: "stars on GitHub" },
    ],
    svgjsGithub: "SVG.js on GitHub",
    e18eHtml: `I am part of the <a href="https://e18e.dev">e18e community</a>. They clean up and speed up the JavaScript ecosystem. I also <a href="${jsnation}">talked about it at JSNation</a>.`,
    teachingTitle: "Teaching",
    teachingHtml: `I taught HTML, CSS, JavaScript and PHP at <a href="https://mediaproject.de">media project</a>.`,
    prsTitle: "Some of my merged PRs",
    prs: {
      Vue: "Use slot props as components",
      Nuxt: "Explain await with useFetch in the docs",
      Volar: "Open or save memory reports",
      "DOM Testing Library": "Replace chalk with picocolors",
      "i18n Ally": "Allow more attributes on the i18n component",
      "svg2pdf.js": "Support marker orientation and context colors",
    },
    workTitle: "A few things I built with and for clients",
    tixity: [
      "Seat maps for a ticketing system. Organizers set up their venue and prices, buyers pick their seat right on the map.",
      "I led the frontend. The map is rendered with WebGL and handles thousands of seats.",
    ],
    seatAlt:
      "Seatmap of an arena, zoomed in until the single seats are visible. A group of seats next to each other is selected.",
    treeClient: "Helmholtz Centre for Environmental Research (UFZ)",
    tree: [
      "A dashboard for a forest simulation model. Forest owners see their forest on a map, down to the single tree, plan measures like felling and compare how the forest develops over the years.",
      "I built the prototype that later became the product. I also moved the backend from PHP to Go and made the map fast enough to handle all those trees.",
    ],
    treeAlt:
      "Map of a forest next to a village, zoomed in until the single trees are visible. Every circle is a tree crown, coloured by species. A few trees are marked for felling.",
    osmCredit: "OpenStreetMap contributors",
    edge: [
      "A web app for construction estimates. You upload a blueprint, measure right on top of it and see all measurements and estimates in one place.",
      "I led the frontend, worked on the drawing and measuring tools and coached the team in Vue 3.",
    ],
    more: {
      Packmatic:
        "An internal platform that handles the business logic behind their daily work, from the packaging specification to the order. Some tasks went from hours or even days to minutes.",
      YPOG: "A web app for the tax returns of investment funds. I turned the legal requirements into forms that are easy to understand and quick to fill out.",
      "Live Online Math":
        "A web conferencing tool with breakout rooms and a shared whiteboard, which can also show slides. Based on Jitsi.",
      Elephant:
        "Cleaned up a codebase that was mostly written by AI, so the team can keep building on it. Also worked on the AI integration itself.",
    },
    annoyedTitle:
      "And then there is the stuff I build because something annoyed me",
    annoyedHtml: [
      "<strong>A crawler that ranks flat listings,</strong> because I didn't wanna press F5 every 15min",
      "<strong>An app for sorting photos</strong> that even my mum can use (hopefully - tbd)",
      "<strong>A bunch of little bots</strong> that do the boring parts of my day",
    ],
    smileAlt: "Ulrich-Matthias Schäfer, smiling",
    contactTitle:
      "You have an idea that should be real by now? Or something that annoys you every single day?",
    contactCta: "Tell me about it",
    also: "Still stuck on Vue 2? I move codebases to Vue 3:",
    footer: {
      vcard: "Contact card",
      legal: { label: "Legal notice", href: "/en/impressum" },
      privacy: { label: "Privacy", href: "/en/datenschutz" },
    },
  },
  de: {
    title: "Ulrich-Matthias Schäfer | Product Engineer und Maintainer von SVG.js",
    description:
      "Ich finde Arbeit, die keiner machen will - und lasse sie von Software erledigen. Product Engineer in Berlin und Maintainer von SVG.js.",
    skip: "Zum Inhalt springen",
    navLabel: "Hauptnavigation",
    languageLabel: "Sprache",
    nav: { oss: "Open Source", work: "Projekte", contact: "Kontakt" },
    tagline: "Von der Idee zum fertigen Produkt.",
    leadBefore: "Product Engineer und Maintainer von",
    leadAfter:
      "Ich finde Arbeit, die keiner machen will - und lasse sie von Software erledigen.",
    cta: "Erzähl mir von deiner Idee",
    location: "Berlin",
    aboutLabel: "Über mich",
    statement:
      "Ich bin schnell genervt. Stellt sich raus: Das ist ziemlich praktisch, wenn man Produkte baut.",
    about: [
      "Eine Aufgabe, die ganze Tage frisst? Ein Formular, das nur Juristen verstehen? Ich will wissen, warum das so ist. Und dann baue ich was Besseres.",
      "Ich nehme nicht einfach dein Ticket und tippe es runter. Ich frage nach dem Warum, ich habe eine Meinung und ich sage dir, wenn ich glaube, dass wir das Falsche bauen. (Ich merke auch, wenn ich eine Diskussion verloren habe.)",
      "Und KI? Ja, nutze ich viel. Aber wenn ein kleines, langweiliges Skript reicht, bekommst du das kleine, langweilige Skript.",
    ],
    stack: "Ich baue seit mehr als zehn Jahren Web-Apps. Meistens mit",
    ossTitle: "Seit 2014 bin ich Maintainer von SVG.js",
    svgjsTagline:
      "Die leichtgewichtige Bibliothek, um SVG zu bearbeiten und zu animieren.",
    numbers: [
      { value: "2 Mio.+", label: "npm-Downloads pro Woche" },
      { value: "14 Mio.+", label: "mit allen Plugins und svgdom" },
      { value: "12k", label: "Sterne auf GitHub" },
    ],
    svgjsGithub: "SVG.js auf GitHub",
    e18eHtml: `Ich bin Teil der <a href="https://e18e.dev">e18e-Community</a>. Sie räumt das JavaScript-Ökosystem auf und macht es schneller. Ich habe darüber auch <a href="${jsnation}">auf der JSNation gesprochen</a>.`,
    teachingTitle: "Lehre",
    teachingHtml: `Ich habe bei <a href="https://mediaproject.de">media project</a> HTML, CSS, JavaScript und PHP unterrichtet.`,
    prsTitle: "Ein paar meiner gemergten PRs",
    prs: {
      Vue: "Slot-Props als Komponenten nutzen",
      Nuxt: "await bei useFetch in der Doku erklärt",
      Volar: "Speicherberichte öffnen oder speichern",
      "DOM Testing Library": "chalk durch picocolors ersetzt",
      "i18n Ally": "Mehr Attribute an der i18n-Komponente erlaubt",
      "svg2pdf.js": "Marker-Ausrichtung und Kontextfarben",
    },
    workTitle: "Ein paar Dinge, die ich mit und für Kunden gebaut habe",
    tixity: [
      "Saalpläne für ein Ticketsystem. Veranstalter richten ihre Halle und ihre Preise ein, Käufer wählen ihren Platz direkt auf dem Plan.",
      "Ich habe das Frontend geleitet. Der Plan wird mit WebGL gerendert und kommt mit tausenden Plätzen klar.",
    ],
    seatAlt:
      "Saalplan einer Arena, hineingezoomt, bis die einzelnen Plätze zu sehen sind. Eine Gruppe nebeneinanderliegender Plätze ist ausgewählt.",
    treeClient: "Helmholtz-Zentrum für Umweltforschung (UFZ)",
    tree: [
      "Ein Dashboard für ein Waldsimulationsmodell. Waldbesitzer sehen ihren Wald auf einer Karte, bis zum einzelnen Baum, planen Maßnahmen wie Fällungen und vergleichen, wie sich der Wald über die Jahre entwickelt.",
      "Ich habe den Prototyp gebaut, aus dem später das Produkt wurde. Außerdem habe ich das Backend von PHP auf Go umgezogen und die Karte so schnell gemacht, dass sie mit all den Bäumen klarkommt.",
    ],
    treeAlt:
      "Karte eines Waldes neben einem Dorf, hineingezoomt, bis die einzelnen Bäume zu sehen sind. Jeder Kreis ist eine Baumkrone, eingefärbt nach Baumart. Ein paar Bäume sind zum Fällen markiert.",
    osmCredit: "OpenStreetMap-Mitwirkende",
    edge: [
      "Eine Web-App für Baukalkulation. Du lädst einen Bauplan hoch, misst direkt darauf und siehst alle Maße und Kalkulationen an einem Ort.",
      "Ich habe das Frontend geleitet, an den Zeichen- und Messwerkzeugen gearbeitet und das Team in Vue 3 gecoacht.",
    ],
    more: {
      Packmatic:
        "Eine interne Plattform, die die Geschäftslogik hinter der täglichen Arbeit abbildet, von der Verpackungsspezifikation bis zur Bestellung. Manche Aufgaben dauern statt Stunden oder sogar Tagen nur noch Minuten.",
      YPOG: "Eine Web-App für die Steuererklärungen von Investmentfonds. Ich habe die rechtlichen Vorgaben in Formulare übersetzt, die man leicht versteht und schnell ausfüllt.",
      "Live Online Math":
        "Ein Webkonferenz-Tool mit Breakout-Räumen und einem gemeinsamen Whiteboard, das auch Folien zeigen kann. Basiert auf Jitsi.",
      Elephant:
        "Eine Codebasis aufgeräumt, die größtenteils von KI geschrieben wurde, damit das Team darauf weiterbauen kann. Außerdem an der KI-Integration selbst gearbeitet.",
    },
    annoyedTitle:
      "Und dann ist da noch das Zeug, das ich baue, weil mich etwas genervt hat",
    annoyedHtml: [
      "<strong>Ein Crawler, der Wohnungsanzeigen bewertet,</strong> weil ich nicht alle 15 Minuten F5 drücken wollte",
      "<strong>Eine App zum Fotos sortieren,</strong> die sogar meine Mama bedienen kann (hoffentlich - tbd)",
      "<strong>Ein Haufen kleiner Bots,</strong> die die langweiligen Teile meines Tages erledigen",
    ],
    smileAlt: "Ulrich-Matthias Schäfer, lächelnd",
    contactTitle:
      "Du hast eine Idee, die längst fertig sein sollte? Oder etwas, das dich jeden einzelnen Tag nervt?",
    contactCta: "Erzähl mir davon",
    also: "Hängst du noch auf Vue 2 fest? Ich bringe Codebasen auf Vue 3:",
    footer: {
      vcard: "Kontaktkarte",
      legal: { label: "Impressum", href: "/impressum" },
      privacy: { label: "Datenschutz", href: "/datenschutz" },
    },
  },
} satisfies Record<Lang, unknown>;

export const homePath: Record<Lang, string> = { en: "/", de: "/de/" };
