// Drapeaux d'époque, très simplifiés (viewBox 0 0 30 20), et lecture des listes « Pays utilisateurs ».
const rect = (c, x = 0, y = 0, w = 30, h = 20) => `<path fill="${c}" d="M${x} ${y}h${w}v${h}h-${w}z"/>`;
const h = (...c) => c.map((color, i) => rect(color, 0, i * 20 / c.length, 30, 20 / c.length)).join('');
const v = (...c) => c.map((color, i) => rect(color, i * 30 / c.length, 0, 30 / c.length)).join('');
const disc = (c, r = 5, x = 15, y = 10) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const star = (c, x = 15, y = 10, r = 5) => `<path fill="${c}" d="M${Array.from({ length: 10 }, (_, i) => {
  const a = i * Math.PI / 5 - Math.PI / 2, d = i % 2 ? r * .4 : r;
  return `${(x + d * Math.cos(a)).toFixed(1)} ${(y + d * Math.sin(a)).toFixed(1)}`;
}).join('L')}z"/>`;
const line = (c, w, d) => `<path fill="none" stroke="${c}" stroke-width="${w}" d="${d}"/>`;
const nordic = (field, cross, inner) => rect(field) + line(cross, 4.5, 'M10 0v20M0 10h30') + (inner ? line(inner, 2, 'M10 0v20M0 10h30') : '');
const hoist = c => `<path fill="${c}" d="M0 0l13 10L0 20z"/>`;
const UK = rect('#012169') + line('#fff', 4, 'M0 0l30 20M30 0L0 20') + line('#c8102e', 1.5, 'M0 0l30 20M30 0L0 20') + line('#fff', 7, 'M15 0v20M0 10h30') + line('#c8102e', 4, 'M15 0v20M0 10h30');
const canton = `<g transform="scale(.5)">${UK}</g>`;
// Écu simplifié, et aigle bicéphale très stylisé
const shield = (c, x = 15, y = 10, edge = '#e8b923') => `<path fill="${c}" stroke="${edge}" stroke-width=".8" d="M${x - 3} ${y - 4}h6v5q0 3-3 4q-3-1-3-4z"/>`;
const eagle = '<path fill="#000" d="M15 6l-2-2-2 1 2 1v2L8 6l1 3-3-1 2 3-2 0 3 2-1 2 4-1 1 3 2-2 2 2 1-3 4 1-1-2 3-2-2 0 2-3-3 1 1-3-5 2V6l2-1-2-1z"/>';
const savoy = shield('#c8102e', 15, 10, '#0033a0') + line('#fff', 1.6, 'M15 6.5v8M12.2 9.5h5.6');

export const FLAGS = {
  'Royaume-Uni': UK,
  'France': v('#002654', '#fff', '#ce1126'),
  'Allemagne': h('#000', '#fff', '#c8102e'),
  'Italie': v('#008c45', '#fff', '#cd212a') + savoy,
  'Russie': h('#fff', '#0039a6', '#d52b1e'),
  'URSS': rect('#cc0000') + star('#ffd700', 7, 3.6, 2.4) + line('#ffd700', 1.3, 'M4.5 8.2q5-1 5 3.5q0 3-5 1.5') + line('#ffd700', 1.3, 'M5 14l5-6M8.6 7l2.6 2.6'),
  'États-Unis': rect('#b22234') + line('#fff', 1.55, 'M0 2.3h30M0 5.4h30M0 8.5h30M0 11.6h30M0 14.7h30M0 17.8h30') + rect('#3c3b6e', 0, 0, 13, 10.8),
  'Suède': nordic('#006aa7', '#fecc00'),
  'Afghanistan': v('#000', '#b0122b', '#007a36') + disc('#fff', 3),
  'Afrique du Sud': h('#ff7f00', '#fff', '#0b1c8c'),
  'Albanie': rect('#e41e20') + eagle,
  'Argentine': h('#74acdf', '#fff', '#74acdf') + disc('#f6b40e', 2.2),
  'Australie': rect('#012169') + canton + star('#fff', 7.5, 15.5, 3) + star('#fff', 23, 8, 2) + star('#fff', 23, 16, 2),
  'Autriche': h('#c8102e', '#fff', '#c8102e'),
  'Autriche-Hongrie': rect('#c8102e', 0, 0, 30, 7) + rect('#fff', 0, 7, 30, 6) + rect('#c8102e', 0, 13, 15, 7) + rect('#007a36', 15, 13, 15, 7),
  'Belgique': v('#000', '#fdda24', '#ef3340'),
  'Bolivie': h('#d52b1e', '#f9e300', '#007934'),
  'Brésil': rect('#009b3a') + '<path fill="#fedf00" d="M15 2l12 8-12 8-12-8z"/>' + disc('#002776', 4),
  'Bulgarie': h('#fff', '#00966e', '#d62612'),
  'Cambodge': h('#032ea1', '#e00025', '#032ea1') + rect('#fff', 10, 7, 10, 6),
  'Cameroun': v('#007a5e', '#ce1126', '#fcd116') + star('#fcd116', 15, 10, 3),
  'Canada': rect('#c8102e') + canton + shield('#fff', 22, 11),
  'Chili': h('#fff', '#d52b1e') + rect('#0039a6', 0, 0, 10, 10) + star('#fff', 5, 5, 3),
  'Chine': h('#de2110', '#ffde00', '#0033a0', '#fff', '#000'),
  'clique du Fengtian': h('#de2110', '#ffde00', '#0033a0', '#fff', '#000'),
  'Congo': rect('#3a75c4') + star('#fcd116', 15, 10, 6),
  'Corée du Nord': rect('#ed1c27') + rect('#024fa2', 0, 0, 30, 4) + rect('#024fa2', 0, 16, 30, 4) + disc('#fff', 5, 11) + star('#ed1c27', 11, 10, 4.5),
  'Corée du Sud': rect('#fff') + '<path fill="#cd2e3a" d="M10 10a5 5 0 0 1 10 0z"/><path fill="#0047a0" d="M10 10a5 5 0 0 0 10 0z"/>',
  'Croatie': h('#ff0000', '#fff', '#171796') + rect('#ff0000', 12, 6, 6, 8),
  'Cuba': h('#002a8f', '#fff', '#002a8f', '#fff', '#002a8f') + hoist('#cf142b') + star('#fff', 4.5, 10, 3),
  'Danemark': nordic('#c8102e', '#fff'),
  'Empire ottoman': rect('#e30a17') + disc('#fff', 5, 12) + disc('#e30a17', 4, 13.5) + star('#fff', 19, 10, 2.8),
  'Équateur': rect('#ffdd00') + rect('#034ea2', 0, 10, 30, 5) + rect('#ed1c24', 0, 15, 30, 5),
  'Espagne': h('#aa151b', '#f1bf00', '#f1bf00', '#aa151b') + shield('#aa151b', 10),
  'Estonie': h('#0072ce', '#000', '#fff'),
  'Éthiopie': h('#078930', '#fcdd09', '#da121a') + disc('#8c6239', 3),
  'Finlande': nordic('#fff', '#003580'),
  'Grèce': rect('#0d5eaf') + line('#fff', 4, 'M15 0v20M0 10h30'),
  'Haute-Volta': h('#000', '#fff', '#c8102e'),
  'Hongrie': h('#ce2939', '#fff', '#477050') + shield('#ce2939'),
  'Inde britannique': rect('#c8102e') + canton + disc('#fff', 3.5, 22, 11) + star('#ffd700', 22, 11, 3),
  'Iran': h('#239f40', '#fff', '#da0000') + disc('#e8b923', 2.5),
  'Irlande': v('#169b62', '#fff', '#ff883e'),
  'Islande': nordic('#02529c', '#fff', '#dc1e35'),
  'Israël': rect('#fff') + rect('#0038b8', 0, 2, 30, 3) + rect('#0038b8', 0, 15, 30, 3) + line('#0038b8', 1, 'M15 6.5l3 5.2h-6zM15 13.5l-3-5.2h6z'),
  'Japon': rect('#fff') + disc('#bc002d', 6),
  'Laos': rect('#c8102e') + '<path fill="#fff" d="M15 3l5 4h-10zM9 9h12v3l-2 1v3h-2v-3h-4v3h-2v-3l-2-1z"/>',
  'Lettonie': rect('#9e3039') + rect('#fff', 0, 8, 30, 4),
  'Liban': rect('#ed1c24') + rect('#fff', 0, 5, 30, 10) + '<path fill="#00a651" d="M15 6l5 8H10z"/>',
  'Lituanie': h('#fdb913', '#006a44', '#c1272d'),
  'Mandchoukouo': rect('#ffd700') + ['#c8102e', '#0033a0', '#fff', '#000'].map((c, i) => rect(c, 0, i * 2.5, 12, 2.5)).join(''),
  'Maroc': rect('#c1272d') + line('#006233', 1, 'M15 4.5l3.2 10-8.4-6.2h10.4l-8.4 6.2z'),
  'Mexique': v('#006847', '#fff', '#ce1126') + disc('#8c6239', 2.5),
  'Vietnam': rect('#da251d') + star('#ffff00', 15, 10, 6),
  'Nord-Vietnam': rect('#da251d') + star('#ffff00', 15, 10, 6),
  'Norvège': nordic('#ba0c2f', '#fff', '#00205b'),
  'Nouvelle-Zélande': rect('#012169') + canton + star('#c8102e', 22, 6, 2) + star('#c8102e', 22, 15, 2) + star('#c8102e', 26, 10, 2),
  'Paraguay': h('#d52b1e', '#fff', '#0038a8') + disc('#007a36', 2),
  'Pays-Bas': h('#ae1c28', '#fff', '#21468b'),
  'Pérou': v('#d91023', '#fff', '#d91023'),
  'Perse': h('#239f40', '#fff', '#da0000') + disc('#e8b923', 2.5),
  'Philippines': h('#0038a8', '#ce1126') + hoist('#fff') + disc('#fcd116', 2, 4.5),
  'Pologne': h('#fff', '#dc143c'),
  'Portugal': rect('#da291c') + rect('#046a38', 0, 0, 12, 20) + disc('#ffe900', 3.5, 12),
  'République espagnole': h('#c8102e', '#ffc400', '#6b2d83'),
  'Roumanie': v('#002b7f', '#fcd116', '#ce1126'),
  'Russes blancs': h('#fff', '#0039a6', '#d52b1e'),
  'Salvador': h('#0047ab', '#fff', '#0047ab') + disc('#e8b923', 2),
  'Serbie': h('#c6363c', '#0c4076', '#fff'),
  'Suisse': rect('#da291c') + rect('#fff', 12.5, 4, 5, 12) + rect('#fff', 9, 7.5, 12, 5),
  'Tchad': v('#002664', '#fecb00', '#c60c30'),
  'Tchécoslovaquie': h('#fff', '#d7141a') + hoist('#11457e'),
  'Thaïlande': h('#a51931', '#f4f5f8', '#2d2a4a', '#2d2a4a', '#f4f5f8', '#a51931'),
  'Turquie': rect('#e30a17') + disc('#fff', 5, 12) + disc('#e30a17', 4, 13.5) + star('#fff', 19, 10, 2.8),
  'Ukraine': h('#005bbb', '#ffd500'),
  'Uruguay': h('#fff', '#0038a8', '#fff', '#0038a8', '#fff') + rect('#fff', 0, 0, 12, 12) + disc('#fcd116', 3.5, 6, 6),
  'Venezuela': h('#ffcc00', '#00247d', '#cf142b'),
  'Vichy': v('#002654', '#fff', '#ce1126'),
  'Yougoslavie': h('#003893', '#fff', '#de0000')
};

// Drapeaux qui changent avec l'époque : [dernière année, dessin]. FLAGS couvre les autres années.
const ROC = rect('#c8102e') + rect('#002f87', 0, 0, 15, 10) + star('#fff', 7.5, 5, 4.5) + disc('#002f87', 2, 7.5, 5) + disc('#fff', 1.5, 7.5, 5);
const GOLD = h('#000', '#dd0000', '#ffce00');
// 1933–1945 : la croix des véhicules (Balkenkreuz) plutôt que le drapeau à croix gammée
const CROSS = rect('#c9ccce') + line('#fff', 7, 'M15 3v14M8 10h14') + line('#000', 4, 'M15 3v14M8 10h14');
const PERIODS = {
  'Allemagne': [[1918, FLAGS['Allemagne']], [1932, GOLD], [1945, CROSS], [Infinity, GOLD]],
  'Italie': [[1946, FLAGS['Italie']], [Infinity, v('#008c45', '#fff', '#cd212a')]],
  'Espagne': [[1930, FLAGS['Espagne']], [1938, FLAGS['République espagnole']], [Infinity, FLAGS['Espagne']]],
  'Chine': [[1927, FLAGS['Chine']], [1948, ROC], [Infinity, rect('#de2910') + star('#ffde00', 7, 6, 4) + star('#ffde00', 13, 3, 1.5) + star('#ffde00', 13, 9, 1.5)]]
};
export const flagArt = (name, year) => (year && PERIODS[name]?.find(([until]) => year <= until)[1]) || FLAGS[name];
export const flagSVG = (name, year) => `<svg class="flag" viewBox="0 0 30 20" aria-hidden="true">${flagArt(name, year)}</svg>`;

// Année qui date un utilisateur : celle de sa note, sinon celle du véhicule ou de l'arme.
export function userYear(note, year) {
  if (/14-18|1914/.test(note)) return 1914;
  const written = note.match(/\b19\d\d\b/);
  if (written) return +written[0];
  return /captur/.test(note) && year >= 1920 ? 1941 : year; // une capture d'un matériel d'après 1920 date de la guerre suivante
}

const NAMES = Object.keys(FLAGS).sort((a, b) => b.length - a.length); // les noms longs d'abord : « Inde britannique », « Nord-Vietnam »
// « Famille X : A, B (achat, 1919), C et D » → rubriques { title, items: [{ name, note, flags }] }
export function readUsers(text) {
  return text.split(/ ; /).map(part => {
    const head = part.match(/^([^(:]+) : (.*)$/);
    const items = (head ? head[2] : part).split(/,\s*(?![^()]*\))/).map(item => {
      const [, name, note = ''] = item.match(/^(.*?)(?:\s*\((.*)\))?$/);
      let rest = name;
      const found = [];
      for (const n of NAMES) if (rest.includes(n)) { found.push([name.indexOf(n), n]); rest = rest.replace(n, ''); }
      return { name, note, flags: found.sort((a, b) => a[0] - b[0]).map(f => f[1]) };
    });
    return { title: head ? head[1] : '', items };
  });
}
// Grille « drapeau, pays, mode d'acquisition »
export function usersGrid(text, year) {
  const box = document.createElement('div');
  for (const { title, items } of readUsers(text)) {
    if (title) box.append(Object.assign(document.createElement('p'), { textContent: title }));
    const list = Object.assign(document.createElement('ul'), { className: 'users' });
    list.append(...items.map(({ name, note, flags }) => {
      const li = document.createElement('li'), words = document.createElement('span');
      li.innerHTML = flags.map(flag => flagSVG(flag, userYear(note, year))).join('');
      words.append(name);
      if (note) words.append(Object.assign(document.createElement('small'), { textContent: note }));
      li.append(words);
      return li;
    }));
    box.append(list);
  }
  return box;
}
