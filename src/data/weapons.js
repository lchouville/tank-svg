// Fiches d'armement (valeurs lues dans les sources citées ; un champ absent n'y a pas été trouvé).
// « year » : conception ou mise en service, sert au filtre par période.
// designed / produced / served / users : conception, production, service, pays (mode d'acquisition seulement s'il est sourcé).
// et armes portées par chaque version.
const en = page => ['Wikipédia (en)', 'https://en.wikipedia.org/wiki/' + encodeURI(page.replaceAll(' ', '_'))];

export const WEAPONS = {
  sixLong: { name: 'Canon de 6 livres Hotchkiss (long)', kind: 'canon', year: 1883, designed: '1883', produced: 'à partir de 1884', served: '1885–1990', users: 'Royaume-Uni, France, Italie, Espagne, Portugal, Grèce, Danemark, Islande, Finlande, Russie, Japon, Chine, Thaïlande, États-Unis, Mexique, Cuba, Argentine, Brésil, Chili, Pérou, Uruguay, Venezuela', nation: 'Royaume-Uni', calibre: '57 mm', barrel: '40 calibres (2,26 m)', velocity: '554 m/s', rate: '25 coups/min', range: '3 660 m',
    history: 'Canon naval introduit en 1885, devenu l’un des premiers canons de char sur les mâles des Mark I à III. Trop long, son tube risquait de heurter le sol : il est remplacé en 1917 par une version courte.',
    sources: [en('QF 6-pounder Hotchkiss')] },
  sixShort: { name: 'Canon de 6 livres 6 cwt (court)', kind: 'canon', year: 1917, served: '1917–1944', users: 'Royaume-Uni', nation: 'Royaume-Uni', calibre: '57 mm', barrel: '23 calibres (1,32 m)', velocity: '411 m/s', range: '6 675 m',
    history: 'Version raccourcie du 6 livres naval, mise au point pour les sponsons à partir du Mark IV (janvier 1917).',
    sources: [en('QF 6-pounder 6 cwt Hotchkiss')] },
  vickers: { name: 'Mitrailleuse Vickers', kind: 'mg', year: 1912, designed: '1912', served: '1912–1968', users: 'Royaume-Uni et son empire, France (commande de 2 000 en 1914), Italie (commande), États-Unis (12 125 reçues en France), Russie, Pays-Bas (achat en 1918), Portugal (production locale), Roumanie, Belgique, Pologne, Grèce, Finlande (dont livraisons britanniques), Lettonie, URSS (capture sur la Lettonie, 1940), Allemagne (capture, 1918), République espagnole (fournies par l’URSS, la Bolivie et le Paraguay), Éthiopie (achat), Paraguay (dont captures sur la Bolivie), Bolivie, Chine, Turquie et d’autres', nation: 'Royaume-Uni', calibre: '.303 (7,7 mm)', barrel: '71 cm', rate: '450 à 500 coups/min', feed: 'bandes de 250 cartouches', cooling: 'eau',
    history: 'Mitrailleuse à refroidissement par eau en service dans l’armée britannique d’avant la Première Guerre mondiale aux années 1960, aussi montée sur des chars.',
    sources: [en('Vickers machine gun')] },
  hotchkiss303: { name: 'Mitrailleuse Hotchkiss Mk I* (.303)', kind: 'mg', year: 1901, designed: '1901', produced: '1909–1918 (Saint-Denis, Lyon, Coventry)', served: '1909–1945', users: 'France, Royaume-Uni, Australie, Nouvelle-Zélande, Inde britannique, Irlande, Belgique, Italie, Espagne, Grèce, Suède, Russie, Empire ottoman, Perse, Chine, États-Unis, Mexique, Brésil', nation: 'Royaume-Uni', calibre: '.303 (7,7 mm)', mass: '12 kg', length: '1,23 m', barrel: '64 cm', rate: '400 à 600 coups/min', feed: 'bandes rigides de 30 ou bandes souples', cooling: 'air',
    history: 'Mitrailleuse légère française M1909. La variante Mk I*, à poignée-pistolet au lieu de la crosse, est largement utilisée dans les chars britanniques.',
    sources: [en('Hotchkiss M1909 Benét–Mercié machine gun')] },
  lewis: { name: 'Mitrailleuse Lewis', kind: 'mg', year: 1911, designed: '1911', produced: '1913–1942', served: '1914–1953', users: 'Royaume-Uni et son empire, Belgique, France, Italie, Pays-Bas, Norvège, Portugal, Pologne, Roumanie, Russie puis URSS, Japon (production locale), États-Unis, Finlande (capture sur la Russie), Allemagne (plus de 10 000 capturées en 14-18, d’autres en 1940), Chine (achat), Irlande, Estonie, Lettonie, Lituanie, Tchécoslovaquie, Mexique, Israël et d’autres', nation: 'Royaume-Uni', calibre: '.303 (7,7 mm)', mass: '12,7 kg', length: '1,28 m', barrel: '67 cm', rate: '500 à 600 coups/min', feed: 'chargeur tambour de 47 ou 97 cartouches', cooling: 'air, sous un large manchon',
    history: 'Retenue sur le Mark IV pour ses chargeurs compacts. La ventilation du char inversait le flux d’air dans son manchon et renvoyait chaleur et fumées au visage du tireur ; la Hotchkiss l’a ensuite remplacée.',
    sources: [en('Lewis gun')] },
  hotchkiss8: { name: 'Mitrailleuse Hotchkiss modèle 1914', kind: 'mg', year: 1914, designed: '1914 (famille Hotchkiss : 1897)', produced: '1914–1920', served: '1914 – années 1960', users: 'France, Belgique, Italie, Espagne, Portugal, Grèce, Pologne, Roumanie, Tchécoslovaquie, Yougoslavie, Finlande, Norvège, Suède, Turquie, URSS, États-Unis, Japon, Chine, Éthiopie, Allemagne (capture), Mexique, Brésil, Chili, Pérou, Uruguay, Venezuela, Salvador', nation: 'France', calibre: '8 mm Lebel', length: '1,27 m', barrel: '77 cm', velocity: '724 m/s', rate: '450 à 600 coups/min', cooling: 'air, ailettes sur le canon',
    history: 'Mitrailleuse standard de l’armée française dans la seconde moitié de la Grande Guerre, montée sur tous les chars et automitrailleuses français de l’époque.',
    sources: [en('Hotchkiss Mle 1914 machine gun')] },
  sa18: { name: 'Canon de 37 mm SA 18 Puteaux', kind: 'canon', year: 1917, designed: '1917 (1918 selon Wikipédia en français)', served: '1917 – années 1980', users: 'France, Pologne', nation: 'France', calibre: '37 mm', mass: '88 à 110 kg', length: '0,88 m', barrel: '21 calibres (0,78 m)', velocity: '367 à 600 m/s', rate: '10 coups/min (15 au maximum)', range: '400 m pratique, 2 500 m maximum',
    history: 'Canon à culasse semi-automatique, dérivé du SA 16. Armement des chars légers et automitrailleuses français, dont le Renault FT.',
    sources: [en('Puteaux SA 18'), ['Wikipédia (fr)', 'https://fr.wikipedia.org/wiki/Canon_de_37_mm_SA_18']] },
  bs75: { name: 'Canon de 75 mm Blockhaus Schneider', kind: 'canon', year: 1916, served: '1916–1918 sur le Schneider CA1 (jusqu’en 1936 en Espagne)', users: 'France, Italie, Espagne, clique du Fengtian (avec le Schneider CA1)', nation: 'France', calibre: '75 mm', velocity: '200 m/s',
    history: 'Canon de fortification court tirant l’obus de 75 modèle 1915 avec une charge réduite. Armement principal du Schneider CA1, en barbette à l’angle avant droit.',
    sources: [en('Schneider CA1')] },
  tr75: { name: 'Canon de 75 mm TR Saint-Chamond', kind: 'canon', year: 1915, served: '1917–1918 sur le Saint-Chamond', users: 'France', nation: 'France', calibre: '75 mm',
    history: 'Canon propre à Saint-Chamond (modèle 1915), conçu pour la munition de 75 française. Il arme les premiers chars Saint-Chamond.',
    sources: [en('Saint-Chamond (tank)')] },
  c75: { name: 'Canon de 75 mm modèle 1897', kind: 'canon', year: 1891, designed: '1891–1896', produced: '1897–1940', served: '1898 à nos jours (salves d’honneur)', users: 'France, Royaume-Uni, États-Unis, Belgique, Pologne, Roumanie, Serbie, Yougoslavie, Grèce, Espagne, Portugal, Estonie, Lituanie, Finlande, Allemagne, Chine, Mexique (licence), Pérou, Équateur, Maroc, Cameroun, Cambodge, Laos, Haute-Volta', nation: 'France', calibre: '75 mm', barrel: '36 calibres', velocity: '500 m/s', range: '11 000 m maximum',
    history: 'Le « 75 », pièce de campagne à tir rapide adoptée en 1898. Il remplace le canon TR à bord des Saint-Chamond à partir du 166e exemplaire.',
    sources: [en('Canon de 75 modèle 1897'), en('Saint-Chamond (tank)')] },
  gpf194: { name: 'Canon de 194 mm GPF', kind: 'canon', year: 1918, designed: '1918', produced: '1918–1919', served: '1920–1942', users: 'France, Italie, Allemagne', nation: 'France', calibre: '194 mm', barrel: '42 calibres (6,57 m)', velocity: '640 m/s (725 à partir de 1921)', range: '18 300 m (20 800 à partir de 1921)',
    history: 'Dérivé du 155 mm GPF et dessiné par Louis Filloux, monté sur le premier canon automoteur chenillé français.',
    sources: [en('Canon de 194 GPF')] },
  nordenfelt57: { name: 'Canon de 5,7 cm Maxim-Nordenfelt', kind: 'canon', year: 1887, designed: '1887', served: '1887–1918', users: 'Belgique, Congo (Force publique), Allemagne (capture sur la Belgique)', nation: 'Allemagne', calibre: '57 mm', barrel: '26 calibres (1,5 m)', velocity: '401 m/s', rate: '36 coups/min', range: '2 700 m',
    history: 'Canon de forteresse britannique des années 1880, vendu à la Belgique. Les Allemands en arment l’A7V, en casemate à l’avant avec un débattement limité.',
    sources: [en('5.7 cm Maxim-Nordenfelt')] },
  mg08: { name: 'Mitrailleuse MG 08', kind: 'mg', year: 1908, served: '1908–1945 en Allemagne (famille Maxim depuis 1899)', users: 'Allemagne, Autriche-Hongrie, Empire ottoman, Bulgarie, Suisse, Chine (licence), Roumanie, Russie, Belgique, France (capture), Royaume-Uni (capture), Pays-Bas (saisies en 1918), Pologne, Lituanie, Lettonie, Finlande, Tchécoslovaquie, Espagne, Argentine, Brésil, Chili', nation: 'Allemagne', calibre: '7,92 mm', length: '1,18 m', barrel: '72 cm', rate: '450 à 500 coups/min', range: '2 000 m', feed: 'bandes de 250 cartouches', cooling: 'eau',
    history: 'Mitrailleuse lourde standard de l’armée impériale allemande, adaptation de la mitrailleuse Maxim.',
    sources: [en('MG 08')] },
  c65: { name: 'Canon de 65/17 modèle 13', kind: 'canon', year: 1913, produced: '1911–1940', served: '1913–1945', users: 'Italie, Albanie, Allemagne, Roumanie, Équateur', nation: 'Italie', calibre: '65 mm', barrel: '17,7 calibres (1,1 m)', velocity: '345 m/s', range: '6 800 m',
    history: 'Canon léger de montagne et d’infanterie entré en service en 1913, monté en tourelle sur le Fiat 2000.',
    sources: [en('Cannone da 65/17 modello 13')] },
  revelli: { name: 'Mitrailleuse FIAT-Revelli modèle 1914', kind: 'mg', year: 1914, produced: '1914–1919', served: '1914–1945', users: 'Italie, Autriche-Hongrie, Albanie, Yougoslavie, Allemagne', nation: 'Italie', calibre: '6,5 mm', mass: '17 kg (sans eau ni trépied)', length: '1,18 m', barrel: '65 cm', velocity: '660 à 680 m/s', range: '1 000 m', cooling: 'eau',
    history: 'Mitrailleuse standard de l’armée italienne pendant la Première Guerre mondiale, produite de 1914 à 1919.',
    sources: [en('Fiat–Revelli Modello 1914')] },
  vt37: { name: 'Canon de 37/40 Vickers-Terni', kind: 'canon', year: 1917, produced: '1916–1919, puis années 1930', served: '1917–1945', users: 'Italie', nation: 'Italie', calibre: '37 mm', mass: '125 kg (95 kg pour le tube)', length: '1,60 m', barrel: '40 calibres', velocity: '640 m/s',
    history: 'Dérivé du tube-canon français de 37 mm modèle 1902, produit par Vickers-Terni de 1916 à 1919. Adopté en 1917 pour les dirigeables, il passe sur les blindés dans les années 1930, dont le Fiat 3000 modèle 30.',
    sources: [['Wikipédia (it)', 'https://it.wikipedia.org/wiki/Vickers-Terni_37/40'], en('Fiat 3000')] },
  pompom: { name: 'Canon Vickers de 2 livres Mk II « pom-pom »', kind: 'canon', year: 1915, designed: '1915', served: '1917 – années 1940', users: 'Royaume-Uni, Japon, Thaïlande, Russie, Italie, Pays-Bas (surtout sur navires)', planned: true, nation: 'Royaume-Uni', calibre: '40 mm', mass: '239 kg (arme et culasse)', length: '2,44 m', barrel: '39 calibres', velocity: '585 m/s', rate: '200 coups/min', range: '1 100 m (portée efficace)', feed: 'bande de toile', cooling: 'eau',
    history: 'Version agrandie du canon automatique Maxim de 1 livre, commandée en 1915 par la Royal Navy contre les avions. Elle devait armer la tourelle du Little Willie, mais n’y a jamais été montée : la tourelle a été abandonnée.',
    sources: [en('QF 2-pounder naval gun'), en('Little Willie')] },
  tsar76: { name: 'Canon de 76,2 mm de casemate (modèle incertain)', kind: 'canon', year: 1915, served: 'jamais monté de façon attestée', planned: true, nation: 'Russie', calibre: '76,2 mm',
    history: 'Deux pièces de ce calibre, d’un type destiné aux casemates et avec environ 60 obus chacune, figurent au projet du char Tsar, dans les nacelles latérales. Leur montage sur le prototype n’est pas attesté. Une des sources les donne comme modèle 1902, sans que les autres le confirment.',
    sources: [['Википедия (ru)', 'https://ru.wikipedia.org/wiki/%D0%A6%D0%B0%D1%80%D1%8C-%D1%82%D0%B0%D0%BD%D0%BA'], ['armedman.ru', 'https://armedman.ru/tanki/1900-1918-bronetehnika/tsar-tank.html'], ['WikiWarriors (ru)', 'https://wikiwarriors.org/wiki/%D0%A2%D1%8F%D0%B6%D1%91%D0%BB%D1%8B%D0%B9_%D1%82%D0%B0%D0%BD%D0%BA_%D0%9B%D0%B5%D0%B1%D0%B5%D0%B4%D0%B5%D0%BD%D0%BA%D0%BE']] },
  kw77: { name: 'Canon de casemate de 7,7 cm (Sockel-Panzerwagengeschütz)', kind: 'canon', year: 1917, served: 'jamais en service sur char', planned: true, nation: 'Allemagne', calibre: '77 mm',
    history: 'Pièces de forteresse venues d’Idstein, retenues pour le K-Wagen parce que leur recul ne dépassait pas 40 cm. On suppose qu’il s’agissait d’une version de forteresse du canon de campagne de 7,7 cm FK 96. Quatre devaient armer le char, avec 200 obus par pièce, mais il n’a jamais été achevé.',
    sources: [['Tank Encyclopedia', 'https://tanks-encyclopedia.com/groskampfwagen-k-wagen'], ['ZBiAM (pl)', 'https://zbiam.pl/artykuly/superciezki-czolg-k-wagen/'], en('K-Wagen')] },
  mg0815: { name: 'Mitrailleuse MG 08/15', kind: 'mg', year: 1915, produced: '1915–1918', users: 'Allemagne, France (capture), Pologne, Lituanie, Finlande, Tchécoslovaquie, Chine', nation: 'Allemagne', calibre: '7,92 mm', mass: '19,5 kg (sans munitions)', barrel: '721 mm', rate: '500 à 600 coups/min', feed: 'bande de toile', cooling: 'eau',
    history: 'Version allégée de la MG 08, avec crosse, poignée-pistolet et bipied pour suivre l’infanterie. Environ 130 000 exemplaires pendant la guerre, ce qui en fait la mitrailleuse allemande la plus répandue.',
    sources: [en('MG 08'), ['Wikipedia (de)', 'https://de.wikipedia.org/wiki/MG_08/15']] },
  kspm14: { name: 'Mitrailleuse Schwarzlose ksp m/14', kind: 'mg', year: 1914, designed: '1904 (Schwarzlose d’origine)', produced: '1917–1939 (Suède)', served: '1907–1948 (famille Schwarzlose)', users: 'Suède (licence), Finlande (volontaires suédois, guerre d’Hiver)', nation: 'Suède', calibre: '6,5 mm', mass: '41,4 kg avec trépied (version autrichienne)', length: '945 mm', barrel: '530 mm', rate: '400 à 580 coups/min', feed: 'bande de toile de 250 coups', cooling: 'eau',
    history: 'Version suédoise, en 6,5 mm, de la mitrailleuse autrichienne Schwarzlose M.7/12, fabriquée sous licence à Eskilstuna. Elle arme les chars Strv m/21, des LK II allemands remontés en Suède.',
    sources: [en('Schwarzlose machine gun'), en('LK II')] },
  maxim1910: { name: 'Mitrailleuse Maxim PM M1910', kind: 'mg', year: 1909, designed: '1909–1910', produced: '1910–1939 puis 1941–1945', served: '1910 à nos jours', users: 'Russie, URSS, Ukraine, Pologne, Finlande, Autriche-Hongrie (capture), Allemagne (capture en 14-18, 1939 et 1941), Hongrie (capture), Roumanie (capture), Bulgarie, Tchécoslovaquie (don soviétique, 1942), Albanie, Chine, Corée du Nord, Vietnam, République espagnole', nation: 'Russie', calibre: '7,62 mm', length: '1,07 m', barrel: '72 cm', velocity: '740 m/s', rate: '600 coups/min', range: '2 700 m', feed: 'bandes de 250 cartouches', cooling: 'eau',
    history: 'Version russe de la mitrailleuse Maxim, utilisée par l’armée impériale puis soviétique.',
    sources: [en('PM M1910')] }
};

// [arme, nombre, débattement connu]. Clé : modèle, ou « modele-male » / « modele-femelle ».
// Le nombre est omis quand les sources ne le donnent pas.
const ft = '360° (tourelle), site −20° à +35°';
export const MOUNTS = {
  willieT: [['pompom', 1, 'prévu, jamais monté (le prototype avait une tourelle factice et fixe)']],
  'mk1-male': [['sixLong', 2], ['hotchkiss303', 3]], 'mk1-femelle': [['vickers', 4], ['hotchkiss303', 1]],
  'mk2-male': [['sixLong', 2], ['hotchkiss303', 3]], 'mk2-femelle': [['vickers', 4], ['hotchkiss303', 1]],
  'mk3-male': [['sixLong', 2], ['lewis', 3]], 'mk3-femelle': [['lewis', 5]],
  'mk4-male': [['sixShort', 2, '100° pour chaque sponson'], ['lewis', 3]], 'mk4-femelle': [['lewis', 5]],
  'mark5-male': [['sixShort', 2], ['hotchkiss303', 4]], 'mark5-femelle': [['hotchkiss303', 6]],
  'mk5s-male': [['sixShort', 2], ['hotchkiss303', 4]], 'mk5s-femelle': [['hotchkiss303', 6]],
  mk8: [['sixShort', 2], ['hotchkiss303', 7, 'version britannique']], mkD: [['lewis', 5]],
  medB: [['hotchkiss303', 4]], whip: [['hotchkiss303', 4]],
  sch: [['bs75', 1, '60° en direction, site −10° à +30°'], ['hotchkiss8', 2, '106° en direction, site −45° à +20°']],
  sc1: [['tr75', 1], ['hotchkiss8', 4]], sc2: [['c75', 1, '6° en direction : au-delà, tout le char pivote'], ['hotchkiss8', 4]],
  scA: [['gpf194', 1, '55° en direction, site 0° à +40°']],
  ftR: [['hotchkiss8', 1, ft]], ftOm: [['hotchkiss8', 1, ft]], ftGm: [['hotchkiss8', 1, ft]],
  ftOc: [['sa18', 1, ft]], ftGc: [['sa18', 1, ft]], ft75: [['bs75', 1]],
  a7: [['nordenfelt57', 1, 'limité (casemate avant)'], ['mg08', 6]], a7M: [['nordenfelt57', 1, 'limité (casemate avant)'], ['mg08', 6]],
  a7F: [['mg08', 8]], a7U: [['nordenfelt57', 2], ['mg0815', 4, 'nombre incertain : les sources donnent 3 ou 4']],
  kw: [['kw77', 4, 'prévus : dans chaque nacelle, l’un vers l’avant, l’autre vers l’arrière'], ['mg08', 7]], obs: [['mg08', 2]],
  lk2: [['kspm14', 1, 'tourelle (version suédoise Strv m/21)']],
  fi2: [['c65', 1], ['revelli', 7, 'environ 110° pour chacune des quatre mitrailleuses d’angle']],
  f21: [['revelli', 2]], f30: [['vt37', 1, '360° (tourelle), site −10° à +20°']], tsar: [['tsar76', 2, 'prévus, montage non attesté'], ['maxim1910']]
};

export const mounts = (m, male) => MOUNTS[`${m}-${male ? 'male' : 'femelle'}`] || MOUNTS[m] || [];

// Dessin utilisé en 3D quand les sources ne désignent pas l'arme, par préfixe de modèle.
const DEFAULT = { mg: [['a7', 'mg08'], ['lk', 'mg08'], ['kw', 'mg08'], ['obs', 'mg08'], ['f', 'hotchkiss8'], ['', 'hotchkiss303']],
  canon: [['obs', 'nordenfelt57'], ['', 'sixShort']] };
export function loadout(m, male) {
  const named = kind => mounts(m, male).find(([id]) => WEAPONS[id].kind === kind)?.[0] || DEFAULT[kind].find(([prefix]) => m.startsWith(prefix))[1];
  return { mg: named('mg'), canon: named('canon') };
}
