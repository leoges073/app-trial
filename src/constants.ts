export interface Exercise {
  id: number;
  name: string;
  emoji: string;
  category: 'mobilità' | 'stretching' | 'rinforzo' | 'rilassamento';
  position: 'seduto' | 'piedi';
  duration: number;
  reps: string;
  zone: string;
  description: string;
  instructions: string[];
  warning: string;
  videoId: string | null;
}

export interface Day {
  label: string;
  sessions: {
    mattina: number[];
    pomeriggio: number[];
    sera: number[];
  };
  rest: boolean;
}

export interface Week {
  week: number;
  title: string;
  desc: string;
  days: Day[];
}

export interface TestQuestion {
  q: string;
  opts: string[];
  key: string;
}

export interface Badge {
  id: string;
  emoji: string;
  name: string;
  desc: string;
  condition: (stats: UserStats) => boolean;
}

export interface DiaryEntry {
  date: string;
  pain: number;
  notes: string;
}

export interface UserStats {
  streak: number;
  completed: number;
  completedDates: string[]; // YYYY-MM-DD
  completedSessions: { [date: string]: string[] }; // date -> ['mattina', 'pomeriggio', 'sera']
  lastDate: string | null;
  diaryEntries: DiaryEntry[];
  unlockedBadges: string[];
  notificationsEnabled: boolean;
}

export interface UserProfile {
  painZone?: number;
  painDuration?: number;
  sittingHours?: number;
  painLevel?: number;
  experience?: number;
}

export interface TrialInfo {
  name: string;
  email: string;
  registrationDate: string; // ISO string
}

export const EXERCISES: Exercise[] = [
  {
    id: 1,
    name: "Rotazioni del Collo",
    emoji: "🔄",
    category: "mobilità",
    position: "piedi",
    duration: 45,
    reps: "5 rip × lato",
    zone: "Cervicale · Trapezi",
    description: "Mobilizza la colonna cervicale rilasciando le tensioni accumulate alla scrivania.",
    instructions: [
      "Siediti o stai in piedi con la schiena dritta",
      "Inclina lentamente la testa verso destra — tieni 3 sec",
      "Torna al centro, poi inclina a sinistra — tieni 3 sec",
      "Ruota la testa a destra guardando la spalla — tieni 3 sec",
      "Ripeti a sinistra. 5 ripetizioni per lato"
    ],
    warning: "Mai rotazioni complete del collo a 360°. Movimenti lenti e controllati.",
    videoId: "RjVBhoTJyqg"
  },
  {
    id: 2,
    name: "Apertura Petto",
    emoji: "🫁",
    category: "mobilità",
    position: "piedi",
    duration: 40,
    reps: "8–10 ripetizioni",
    zone: "Petto · Spalle · Colonna toracica",
    description: "Apre il petto e corregge la postura curva da scrivania intrecciando le mani dietro la schiena.",
    instructions: [
      "Stai in piedi, piedi alla larghezza delle spalle",
      "Porta le mani dietro la schiena e intreccia le dita",
      "Spingi le mani verso il basso e apri il petto verso l'alto",
      "Senti l'allungamento davanti al petto — tieni 5 sec",
      "Rilascia lentamente. Ripeti 8–10 volte"
    ],
    warning: "Non inarcare eccessivamente la lombare. Il movimento parte dal torace.",
    videoId: "xlWH0l-P4xs"
  },
  {
    id: 3,
    name: "Apertura Torace",
    emoji: "🙌",
    category: "mobilità",
    position: "seduto",
    duration: 45,
    reps: "8–10 ripetizioni",
    zone: "Torace · Spalle · Intercostali",
    description: "Mani dietro la nuca e gomiti indietro per aprire la colonna toracica bloccata dalle ore di digitazione.",
    instructions: [
      "Siediti sul bordo della sedia, schiena non appoggiata",
      "Porta le mani dietro la nuca, dita intrecciate",
      "Apri i gomiti il più possibile verso l'esterno e indietro",
      "Senti lo stiramento al centro del petto — tieni 5 sec",
      "Ripeti 8–10 volte con respirazione profonda"
    ],
    warning: "Non tirare il collo con le mani. Le mani appoggiano, non forzano.",
    videoId: "SJkIh7T6Xjg"
  },
  {
    id: 4,
    name: "Estensioni Schiena da Seduto",
    emoji: "🌊",
    category: "mobilità",
    position: "seduto",
    duration: 60,
    reps: "8–10 cicli",
    zone: "Colonna lombare · Torace · Core",
    description: "Arrotola e inarca la schiena avanti e indietro — simile al Cat-Cow ma in posizione seduta.",
    instructions: [
      "Siediti dritto sul bordo della sedia, piedi piatti a terra",
      "ARROTOLA: curva la schiena in avanti, mento al petto — espira",
      "INARCA: spingi il petto avanti, schiena dritta, sguardo su — inspira",
      "Il movimento parte dal bacino e sale fino al collo come un'onda",
      "Ripeti 8–10 cicli lenti, 3–4 sec per fase"
    ],
    warning: "Movimenti lenti e fluidi. Evitare scatti bruschi nella fase di estensione.",
    videoId: "cUrAN1KkmTQ"
  },
  {
    id: 5,
    name: "Torsione Busto",
    emoji: "🔃",
    category: "mobilità",
    position: "seduto",
    duration: 60,
    reps: "5 rip × lato",
    zone: "Colonna toracica · Obliqui · Quadrato dei lombi",
    description: "Ruota il busto destra e sinistra per sbloccare la colonna toracica e liberare le tensioni laterali.",
    instructions: [
      "Siediti sul bordo della sedia, piedi piatti, schiena dritta",
      "Porta le braccia conserte davanti al petto o le mani alle spalle",
      "Ruota il busto a destra lentamente — il bacino resta fermo",
      "Tieni 3 sec — senti la rotazione partire dalle costole",
      "Torna al centro e ruota a sinistra. 5 ripetizioni per lato"
    ],
    warning: "Il bacino deve rimanere fermo sulla sedia. Solo il busto ruota.",
    videoId: "jHylRU2BOSw"
  },
  {
    id: 6,
    name: "Allungamento Laterale",
    emoji: "↔️",
    category: "stretching",
    position: "seduto",
    duration: 45,
    reps: "3 rip × lato · 20 sec",
    zone: "Quadrato dei lombi · Obliqui · Intercostali",
    description: "Inclina il busto lateralmente con un braccio in alto per allungare tutta la catena laterale.",
    instructions: [
      "Siediti dritto, piedi piatti a terra",
      "Alza il braccio destro sopra la testa",
      "Inclina il busto verso sinistra seguendo il braccio",
      "Senti l'allungamento lungo il fianco destro — tieni 20 sec",
      "Torna al centro, cambia lato. 3 volte per parte"
    ],
    warning: "Non piegare in avanti — l'inclinazione è puramente laterale.",
    videoId: "of5BhwcIH3U"
  },
  {
    id: 7,
    name: "Sollevamento Ginocchia al Petto",
    emoji: "🦵",
    category: "stretching",
    position: "seduto",
    duration: 50,
    reps: "5 rip × gamba",
    zone: "Lombari · Glutei · Flessori anca",
    description: "Da seduta, porta una gamba alla volta al petto per allungare i lombari e i glutei.",
    instructions: [
      "Siediti dritto sul bordo della sedia",
      "Afferra il ginocchio destro con entrambe le mani",
      "Portalo verso il petto lentamente — schiena dritta",
      "Tieni 10 sec — senti l'allungamento nel gluteo e nella lombare",
      "Abbassa e ripeti con la gamba sinistra. 5 volte per lato"
    ],
    warning: "Mantieni la schiena diritta. Non inarcare o curvare durante il sollevamento.",
    videoId: "oxEOft9fbUI"
  },
  {
    id: 8,
    name: "Estensioni Braccia in Alto",
    emoji: "🙋",
    category: "mobilità",
    position: "piedi",
    duration: 40,
    reps: "8–10 ripetizioni",
    zone: "Spalle · Colonna toracica · Costato",
    description: "Alza entrambe le braccia sopra la testa per decomprimere la colonna e aprire il costato.",
    instructions: [
      "Stai in piedi o siediti dritto",
      "Intreccia le dita davanti al petto, palme verso di te",
      "Alza le braccia sopra la testa girando i palmi verso l'alto",
      "Spingi verso il soffitto — senti la decompressione — tieni 5 sec",
      "Abbassa lentamente. Ripeti 8–10 volte"
    ],
    warning: "Se hai dolore alla spalla, riduci il range. Non bloccare il respiro.",
    videoId: "8P-3phZRzZs"
  },
  {
    id: 9,
    name: "Apertura e Chiusura delle Mani",
    emoji: "✋",
    category: "rilassamento",
    position: "seduto",
    duration: 30,
    reps: "10–15 ripetizioni",
    zone: "Mani · Polsi · Avambracci",
    description: "Apri e chiudi le mani a pugno per attivare la circolazione e sciogliere la tensione da digitazione.",
    instructions: [
      "Siediti comodamente, gomiti appoggiati sulla scrivania",
      "Apri le mani il più possibile — dita ben estese",
      "Chiudi a pugno stringendo forte — 2 sec",
      "Riapri completamente — 2 sec",
      "Ripeti 10–15 volte. Aggiungi rotazioni del polso a fine serie"
    ],
    warning: "Se hai sindrome del tunnel carpale consulta il medico prima.",
    videoId: "wga1i41EUfs"
  },
  {
    id: 10,
    name: "Inarcamento/Rilassamento Schiena",
    emoji: "🌀",
    category: "mobilità",
    position: "seduto",
    duration: 60,
    reps: "8–10 cicli",
    zone: "Colonna lombare · Torace · Addome",
    description: "Ciclo avanti/indietro della colonna — versione attiva del Cat-Cow per sbloccare ogni segmento vertebrale.",
    instructions: [
      "Siediti sul bordo della sedia, mani sulle ginocchia",
      "INARCA: spingi il bacino avanti, curva lombare naturale — inspira",
      "RILASSA: arrotola la schiena, piega il bacino sotto — espira",
      "Ogni ciclo dura 6–8 secondi totali — mai di scatto",
      "Ripeti 8–10 volte sentendo ogni vertebra muoversi"
    ],
    warning: "Movimenti lentissimi. Questo esercizio funziona SOLO con la lentezza.",
    videoId: "sgFBmO-65W0"
  },
  {
    id: 11,
    name: "Micro Squat",
    emoji: "🏋️",
    category: "rinforzo",
    position: "piedi",
    duration: 50,
    reps: "10–12 ripetizioni",
    zone: "Glutei · Quadricipiti · Stabilizzatori colonna",
    description: "Piccolo squat come sedersi su una sedia immaginaria — rinforza la catena posteriore e attiva i glutei.",
    instructions: [
      "Stai in piedi, piedi alla larghezza delle spalle",
      "Braccia in avanti per equilibrio oppure mani sui fianchi",
      "Scendi lentamente come se ti sedessi su una sedia bassa",
      "Scendi fino a 30–45° (NON fino in fondo) — tieni 2 sec",
      "Risali spingendo i talloni a terra. 10–12 ripetizioni"
    ],
    warning: "Le ginocchia non devono andare oltre la punta dei piedi. Schiena dritta.",
    videoId: "H87N8Jgg_-M"
  },
  {
    id: 12,
    name: "Allungamento Catena Posteriore",
    emoji: "🏃",
    category: "stretching",
    position: "piedi",
    duration: 50,
    reps: "3 rip · 20 sec",
    zone: "Lombari · Glutei · Hamstring · Polpacci",
    description: "Piegamento in avanti con schiena dritta verso i piedi per allungare tutta la catena posteriore.",
    instructions: [
      "Stai in piedi, piedi uniti o leggermente aperti",
      "Inspira profondo — raddrizza la schiena al massimo",
      "Espira e piegati in avanti mantenendo la schiena DRITTA",
      "Scendi fino alla sensazione di stiramento — non oltre",
      "Tieni 20 sec respirando. Risali lentamente vertebra per vertebra"
    ],
    warning: "Schiena DRITTA, non curva. Se hai ernia, flessione limitata — consulta il medico.",
    videoId: "09UhJQ_6RL8"
  }
];

export const WEEKLY: Week[] = [
  {
    week: 1,
    title: "Settimana 1 — Fondamenta",
    desc: "Attivazione base, mobilità cervicale e toracica",
    days: [
      { label: "Lun", sessions: { mattina: [1, 2, 3, 8], pomeriggio: [4, 5, 6, 9], sera: [10, 7, 12, 1] }, rest: false },
      { label: "Mar", sessions: { mattina: [1, 5, 2, 3], pomeriggio: [6, 7, 4, 8], sera: [9, 10, 11, 12] }, rest: false },
      { label: "Mer", sessions: { mattina: [2, 3, 1, 4], pomeriggio: [8, 10, 5, 6], sera: [12, 11, 9, 7] }, rest: false },
      { label: "Gio", sessions: { mattina: [1, 4, 2, 5], pomeriggio: [5, 9, 6, 3], sera: [11, 10, 8, 12] }, rest: false },
      { label: "Ven", sessions: { mattina: [1, 2, 3, 4], pomeriggio: [6, 7, 8, 9], sera: [10, 11, 12, 5] }, rest: false },
      { label: "Sab", sessions: { mattina: [3, 1, 2, 4], pomeriggio: [8, 5, 6, 7], sera: [12, 10, 11, 9] }, rest: false },
      { label: "Dom", sessions: { mattina: [], pomeriggio: [], sera: [] }, rest: true }
    ]
  },
  {
    week: 2,
    title: "Settimana 2 — Rinforzo",
    desc: "Introduzione rinforzo e lavoro sugli hamstring",
    days: [
      { label: "Lun", sessions: { mattina: [1, 2, 3, 4], pomeriggio: [4, 5, 6, 7], sera: [10, 11, 12, 8] }, rest: false },
      { label: "Mar", sessions: { mattina: [1, 3, 2, 5], pomeriggio: [6, 7, 8, 9], sera: [9, 12, 10, 11] }, rest: false },
      { label: "Mer", sessions: { mattina: [2, 4, 1, 3], pomeriggio: [8, 10, 5, 6], sera: [11, 12, 9, 7] }, rest: false },
      { label: "Gio", sessions: { mattina: [1, 5, 2, 4], pomeriggio: [6, 9, 3, 7], sera: [12, 11, 10, 8] }, rest: false },
      { label: "Ven", sessions: { mattina: [1, 3, 2, 4], pomeriggio: [4, 7, 5, 6], sera: [10, 11, 12, 9] }, rest: false },
      { label: "Sab", sessions: { mattina: [2, 1, 3, 4], pomeriggio: [8, 5, 6, 7], sera: [12, 10, 11, 9] }, rest: false },
      { label: "Dom", sessions: { mattina: [], pomeriggio: [], sera: [] }, rest: true }
    ]
  },
  {
    week: 3,
    title: "Settimana 3 — Progressione",
    desc: "Serie più lunghe e combinazioni avanzate",
    days: [
      { label: "Lun", sessions: { mattina: [1, 2, 3, 4], pomeriggio: [5, 10, 6, 7], sera: [11, 12, 8, 9] }, rest: false },
      { label: "Mar", sessions: { mattina: [1, 4, 2, 3], pomeriggio: [6, 7, 5, 8], sera: [8, 9, 10, 11] }, rest: false },
      { label: "Mer", sessions: { mattina: [2, 3, 1, 4], pomeriggio: [5, 10, 6, 7], sera: [11, 12, 9, 8] }, rest: false },
      { label: "Gio", sessions: { mattina: [1, 4, 2, 5], pomeriggio: [6, 9, 3, 7], sera: [12, 11, 10, 8] }, rest: false },
      { label: "Ven", sessions: { mattina: [1, 2, 3, 4], pomeriggio: [5, 7, 6, 8], sera: [10, 11, 12, 9] }, rest: false },
      { label: "Sab", sessions: { mattina: [3, 1, 2, 4], pomeriggio: [8, 5, 6, 7], sera: [12, 10, 11, 9] }, rest: false },
      { label: "Dom", sessions: { mattina: [], pomeriggio: [], sera: [] }, rest: true }
    ]
  },
  {
    week: 4,
    title: "Settimana 4 — Consolidamento",
    desc: "Routine completa e autonomia dal programma",
    days: [
      { label: "Lun", sessions: { mattina: [1, 2, 3, 4], pomeriggio: [4, 5, 6, 7], sera: [10, 11, 12, 8] }, rest: false },
      { label: "Mar", sessions: { mattina: [1, 6, 7, 2], pomeriggio: [8, 9, 3, 4], sera: [12, 11, 10, 5] }, rest: false },
      { label: "Mer", sessions: { mattina: [2, 3, 5, 1], pomeriggio: [10, 11, 6, 7], sera: [12, 9, 8, 4] }, rest: false },
      { label: "Gio", sessions: { mattina: [1, 4, 6, 2], pomeriggio: [7, 9, 3, 5], sera: [11, 10, 8, 12] }, rest: false },
      { label: "Ven", sessions: { mattina: [1, 2, 4, 3], pomeriggio: [5, 10, 6, 7], sera: [12, 11, 9, 8] }, rest: false },
      { label: "Sab", sessions: { mattina: [3, 1, 2, 4], pomeriggio: [6, 5, 7, 8], sera: [8, 10, 11, 12] }, rest: false },
      { label: "Dom", sessions: { mattina: [], pomeriggio: [], sera: [] }, rest: true }
    ]
  }
];

export const TEST_Q: TestQuestion[] = [
  {
    q: "Dove senti il dolore principalmente?",
    opts: ["Zona lombare bassa", "Zona cervicale/collo", "Zona toracica (centro)", "Dolore diffuso"],
    key: "painZone"
  },
  {
    q: "Quanto dura il tuo dolore?",
    opts: ["Pochi giorni (acuto)", "Qualche settimana", "Mesi (cronico)", "Va e viene"],
    key: "painDuration"
  },
  {
    q: "Quante ore stai seduto al giorno?",
    opts: ["Meno di 4 ore", "4–6 ore", "6–8 ore", "Più di 8 ore"],
    key: "sittingHours"
  },
  {
    q: "Come valuti il dolore oggi?",
    opts: ["1–3 (lieve)", "4–5 (moderato)", "6–7 (intenso)", "8–10 (forte)"],
    key: "painLevel"
  },
  {
    q: "Hai già fatto esercizi posturali?",
    opts: ["Mai provato", "Qualche volta", "Regolarmente", "Vengo da fisioterapia"],
    key: "experience"
  }
];

export const BADGES: Badge[] = [
  {
    id: "primo_passo",
    emoji: "🌱",
    name: "Primo Passo",
    desc: "Completato il primo esercizio",
    condition: (stats) => stats.completed >= 1
  },
  {
    id: "settimana1",
    emoji: "🔥",
    name: "Settimana di Fuoco",
    desc: "7 giorni consecutivi",
    condition: (stats) => stats.streak >= 7
  },
  {
    id: "decina",
    emoji: "💪",
    name: "Prima Decina",
    desc: "10 esercizi completati",
    condition: (stats) => stats.completed >= 10
  },
  {
    id: "esperto",
    emoji: "🏆",
    name: "Esperto",
    desc: "50 esercizi completati",
    condition: (stats) => stats.completed >= 50
  },
  {
    id: "costante",
    emoji: "⚡",
    name: "Costante",
    desc: "14 giorni di fila",
    condition: (stats) => stats.streak >= 14
  },
  {
    id: "mese",
    emoji: "🌟",
    name: "Un Mese Libero",
    desc: "30 giorni di streak",
    condition: (stats) => stats.streak >= 30
  }
];

export const CAT_CFG = {
  mobilità: { color: "#DBEAFE", text: "#1D4ED8", label: "Mobilità" },
  stretching: { color: "#FEF9C3", text: "#854D0E", label: "Stretching" },
  rinforzo: { color: "#DCFCE7", text: "#166534", label: "Rinforzo" },
  rilassamento: { color: "#F3E8FF", text: "#7E22CE", label: "Rilassamento" }
};
