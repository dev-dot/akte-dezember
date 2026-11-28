// Staffel-Register: welche Fälle es gibt, an welchen Dezembertagen sie laufen und wo ihre Seite liegt.
// `ready: false` = Fall ist noch nicht geschrieben (Türchen zeigen dann „in Vorbereitung“).
window.SEASON = {
  title: 'Die Akte Dezember',
  cases: [
    { id: 'fall1', title: 'Die Mary Celeste', place: 'Atlantik, 1872', from: 1, to: 6, page: 'fall1.html', icon: '⚓', ready: true },
    { id: 'fall2', title: 'Das Verschwinden der Agatha Christie', place: 'England, 1926', from: 7, to: 13, page: 'fall2.html', icon: '🖋️', ready: true },
    { id: 'fall3', title: 'Der Santa-Claus-Bankraub', place: 'Cisco, Texas, 1927', from: 14, to: 20, page: 'fall3.html', icon: '🎅', ready: true },
    { id: 'fall4', title: 'Chaplins verschwundener Sarg', place: 'Schweiz, 1978', from: 21, to: 24, page: 'fall4.html', icon: '🎬', ready: true },
  ],
};

window.SEASON.caseForDay = (day) => window.SEASON.cases.find((c) => day >= c.from && day <= c.to);

// Gespeicherter Spielstand eines Falls (von case.js geschrieben)
window.SEASON.progress = (id) => {
  try {
    const s = JSON.parse(localStorage.getItem(`case-${id}`)) || {};
    return { opened: s.opened || [], solved: Object.keys(s.solved || {}).map(Number), finale: !!s.finale };
  } catch {
    return { opened: [], solved: [], finale: false };
  }
};
