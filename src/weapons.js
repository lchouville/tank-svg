// Fiche d'une arme (#armes/<id>), dans le même cadre que la page d'une famille. La liste (#armes) est dans menu.js.
import { WEAPONS, mounts } from './data/weapons.js';
import { usersGrid } from './data/flags.js';
import { slug } from './data/tanks.js';

const FIELDS = {
  nation: 'Nation', designed: 'Conception', produced: 'Production', served: 'Service', users: 'Pays utilisateurs', calibre: 'Calibre', mass: 'Masse', length: 'Longueur', barrel: 'Canon', velocity: 'Vitesse initiale',
  rate: 'Cadence', range: 'Portée', feed: 'Alimentation', cooling: 'Refroidissement'
};
const el = (tag, props, ...children) => {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
};

function row(id, versions) {
  const arm = WEAPONS[id];
  const users = versions.filter(v => mounts(v.m, v.male).some(([w]) => w === id));
  return el('li', {},
    el('div', { className: 'picture' }, el('img', { src: `img/arme-${id}.svg`, alt: '', loading: 'lazy' })),
    el('div', {},
      el('dl', {}, ...Object.entries(FIELDS).filter(([field]) => arm[field])
        .flatMap(([field, label]) => field === 'users'
        ? [el('dt', { className: 'wide' }, label), el('dd', { className: 'wide' }, usersGrid(arm[field], arm.year))]
        : [el('dt', {}, label), el('dd', {}, arm[field])])),
      el('p', {}, arm.history),
      el('p', { className: 'tags' }, arm.planned ? 'Prévu sur : ' : 'Monté sur : ', ...users.map(v => el('a', { className: 'tag', href: `#${slug(v)}` }, v.name))),
      el('p', { className: 'note' }, 'Sources : ', ...arm.sources.map(([label, href]) => el('a', { href, target: '_blank', rel: 'noopener' }, `${label} `)))));
}

export function showWeapon(page, versions, id) {
  const arm = WEAPONS[id];
  if (!arm) return;
  page.querySelector('h1').textContent = arm.name;
  page.querySelector('p').textContent = `${arm.nation} · ${arm.year}`;
  page.querySelector('.history').replaceChildren();
  page.querySelector('.note').hidden = false;
  page.querySelector('.sources').hidden = true;
  page.querySelector('.rows').replaceChildren(row(id, versions));
  return arm.name;
}
