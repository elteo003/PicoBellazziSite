export const site = {
  name: "Studio Legale Picco Bellazzi",
  shortName: "Picco Bellazzi",
  tagline: "La tua serenità legale, dal 1976.",
  location: "Busto Arsizio",
  phone: "+39 0331 627548",
  phoneHref: "tel:+390331627548",
  founded: 1976,
} as const;

export const heroRotatingPhrases = [
  "Valentina Picobellazzi",
  "Chiamami anche se non ammazzi",
] as const;

export const navLinks = [
  { label: "Filosofia", href: "#filosofia" },
  { label: "Aree", href: "#aree" },
  { label: "Recensioni", href: "#recensioni" },
  { label: "Contatti", href: "#contatti" },
] as const;

export const practiceAreas = [
  {
    num: "01",
    title: "Diritto Penale",
    description: "Difesa tecnica e consulenza specialistica.",
  },
  {
    num: "02",
    title: "Famiglia e Successioni",
    description: "Gestione delicata dei conflitti e degli affetti.",
  },
  {
    num: "03",
    title: "Diritto Civile",
    description: "Tutela dei tuoi diritti e del tuo patrimonio.",
  },
  {
    num: "04",
    title: "Diritto del Lavoro",
    description:
      "Assistenza completa per imprese, imprenditori e lavoratori.",
  },
] as const;

export const pillars = [
  {
    title: "Analisi multidisciplinare",
    description:
      "Ogni caso viene letto da più angolazioni, prima di definire la strategia.",
  },
  {
    title: "Supervisione costante",
    description:
      "Un follow-up attento e trasparente, senza lasciarti solo nelle fasi critiche.",
  },
  {
    title: "Strategie mirate",
    description:
      "Soluzioni difensive calibrate sul tuo obiettivo, non su modelli standard.",
  },
  {
    title: "Stragiudiziale e giudiziale",
    description:
      "Assistenza e consulenza in ogni fase, dentro e fuori dall'aula.",
  },
] as const;

export const reviews = [
  {
    initials: "E.L.",
    text: "Modalità di ascolto particolarmente empatiche, che ti fanno sentire a tuo agio.",
  },
  {
    initials: "F.Z.",
    text: "Un serio professionista che risolve le diatribe con intelligenza e lungimiranza.",
  },
  {
    initials: "G.C.",
    text: "Garanzia di professionalità, gentilezza e competenza assoluta su tantissimi fronti.",
  },
  {
    initials: "F.G.",
    text: "Sa mettere il cliente al centro, anche di fronte a situazioni legali pesanti.",
  },
  {
    initials: "J.M.",
    text: "Professionista aggiornata, attenta alle nuove leggi, con grande preparazione.",
  },
] as const;
