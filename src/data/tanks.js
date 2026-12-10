// Catalogue : noms, nations et armement de chaque version.
export const EXTRA={
  willieT:'Tourelle factice et fixe portant une mitrailleuse ; canon Vickers de 2 livres prévu, jamais monté.',
  mkD:'5 mitrailleuses Lewis.',a7M:'1 canon de 57 mm et 6 mitrailleuses MG 08.',
  medB:'4 mitrailleuses Hotchkiss.',whip:'4 mitrailleuses Hotchkiss.',
  sch:'1 canon court de 75 mm et 2 mitrailleuses Hotchkiss.',
  sc1:'1 canon de 75 mm et 4 mitrailleuses Hotchkiss.',sc2:'1 canon de 75 mm et 4 mitrailleuses Hotchkiss.',
  scA:'1 canon de 194 mm, avec son véhicule à munitions.',
  lk2:'1 mitrailleuse en tourelle (version du plan, devenue le Strv m/21 suédois).',
  mk8:'2 canons de 6 livres et 7 mitrailleuses (version britannique).',
  kw:'4 canons de 77 mm et 7 mitrailleuses MG 08 prévus.',obs:'1 canon de 37 ou 57 mm et 2 mitrailleuses MG 08 (projet).',
  fi2:'1 canon de 65 mm et 7 mitrailleuses FIAT-Revelli.',f21:'2 mitrailleuses FIAT-Revelli de 6,5 mm.',f30:'1 canon de 37 mm.',
  tsar:'2 canons de 76,2 mm prévus dans les nacelles latérales (montage non attesté) et 8 à 10 mitrailleuses Maxim prévues.'
};
export const INFO={
  willie:['Little Willie, prototype',1915,'prototype lincoln machine'],
  willieT:['Little Willie, projet à tourelle',1915,'prototype lincoln machine tourelle factice'],
  mk1:['Tank Mark I',1916,'i 1 mk1'],mk2:['Tank Mark II',1917,'ii 2 mk2'],mk3:['Tank Mark III',1917,'iii 3 mk3'],
  mk4:['Tank Mark IV',1917,'iv 4 mk4'],mark5:['Tank Mark V',1918,'v 5 mk5'],mk5s:['Tank Mark V* (V étoile)',1918,'v* 5* mk5* étoile'],
  mk8:['Tank Mark VIII « Liberty »',1918,'viii 8 mk8 international americain'],
  ftR:['Renault FT mitrailleur, tourelle coulée Renault',1917,'ft17 ft-17 char léger français'],
  ftOm:['Renault FT mitrailleur, tourelle octogonale',1918,'ft17 ft-17 char léger français rivetée omnibus'],
  ftOc:['Renault FT canon de 37 mm, tourelle octogonale',1918,'ft17 ft-17 char léger français rivetée omnibus'],
  ftGm:['Renault FT mitrailleur, tourelle arrondie Girod',1918,'ft17 ft-17 char léger français berliet omnibus'],
  ftGc:['Renault FT canon de 37 mm, tourelle arrondie Girod',1918,'ft17 ft-17 char léger français berliet omnibus'],
  ft75:['Renault FT 75 BS, canon de 75 mm',1918,'ft17 ft-17 char léger français'],
  ftTSF:['Renault FT TSF, char radio',1918,'ft17 ft-17 char léger français signal transmissions'],
  a7:['Sturmpanzerwagen A7V, canon de 57 mm',1918,'a7v'],
  a7F:['Sturmpanzerwagen A7V femelle n° 501 « Gretchen »',1917,'a7v'],
  a7U:['Sturmpanzerwagen A7V-U, prototype à chenilles enveloppantes',1918,'a7v a7vu'],
  a7L:['Überlandwagen, transporteur sur châssis A7V',1917,'a7v uberlandwagen ravitaillement'],
  mkD:['Mark IV femelle D51 « Deborah »',1917,'mk4 iv 4 cambrai flesquieres'],
  medB:['Medium Mark B',1918,'whippet moyen'],
  whip:['Medium Mark A « Whippet »',1917,'moyen levrier'],
  sch:['Char Schneider CA1',1916,'ca-1','France'],
  sc1:['Char Saint-Chamond M1, toit plat',1917,'st chamond','France'],
  sc2:['Char Saint-Chamond M2, toit à deux pentes',1918,'st chamond','France'],
  scA:['Canon automoteur Saint-Chamond de 194 mm',1918,'st chamond artillerie gpf 1917','France'],
  a7M:['Sturmpanzerwagen A7V n° 506 « Mephisto »',1918,'a7v 506'],
  lk2:['Leichter Kampfwagen LK II',1918,'lk2 leger','Allemagne'],
  kw:['K-Wagen, super-lourd inachevé',1918,'kwagen k wagen','Allemagne'],
  obs:['Sturmpanzerwagen Oberschlesien II, projet',1918,'haute silesie','Allemagne'],
  fi2:['Char Fiat 2000',1917,'lourd','Italie'],
  f21:['Char Fiat 3000 modèle 21',1921,'leger l5/21','Italie'],
  f30:['Char Fiat 3000 B modèle 30',1930,'leger l5/30','Italie'],
  tsar:['Char Tsar (Lebedenko)',1915,'netopyr roues','Russie']
};
// Étiquettes de chaque modèle ; un modèle peut en avoir plusieurs.
export const TYPES={
  willie:['Prototype'],willieT:['Prototype'],mk1:['Char lourd'],mk2:['Char lourd'],mk3:['Char lourd'],mk4:['Char lourd'],mark5:['Char lourd'],mk5s:['Char lourd'],mk8:['Char lourd'],mkD:['Char lourd'],
  ftR:['Char léger'],ftOm:['Char léger'],ftOc:['Char léger'],ftGm:['Char léger'],ftGc:['Char léger'],ft75:['Char léger'],ftTSF:['Char léger','Char radio'],
  a7:['Char lourd'],a7F:['Char lourd'],a7M:['Char lourd'],a7U:['Char lourd','Prototype'],a7L:['Transporteur'],
  medB:['Char moyen'],whip:['Char moyen'],sch:['Char moyen'],sc1:['Char lourd'],sc2:['Char lourd'],scA:['Canon automoteur'],
  lk2:['Char léger','Prototype'],kw:['Char super-lourd','Prototype'],obs:['Char moyen','Prototype'],fi2:['Char lourd'],f21:['Char léger'],f30:['Char léger'],tsar:['Prototype']
};
console.assert(Object.keys(INFO).every(m=>TYPES[m]),'type manquant dans TYPES');
// Variante -> version la plus connue de sa famille, seule affichée dans le menu.
export const FAMILY={
  willieT:'willie',
  mk1:'mk4',mk2:'mk4',mk3:'mk4',mark5:'mk4',mk5s:'mk4',mk8:'mk4',mkD:'mk4',
  ftR:'ftOc',ftOm:'ftOc',ftGm:'ftOc',ftGc:'ftOc',ft75:'ftOc',ftTSF:'ftOc',
  a7F:'a7',a7M:'a7',a7U:'a7',a7L:'a7',sc2:'sc1',f30:'f21'
};
export const FAMILY_NAMES={willie:'Little Willie',mk4:'Chars Mark',ftOc:'Renault FT',a7:'Sturmpanzerwagen A7V',sc1:'Char Saint-Chamond',f21:'Fiat 3000'};
export const single=m=>!['mk1','mk2','mk3','mk4','mark5','mk5s'].includes(m);
export const slug=v=>single(v.m)?v.m:v.m+(v.male?'-male':'-femelle');
export const nation=m=>INFO[m][3]?INFO[m][3]:m.startsWith('ft')?'France':m.startsWith('a7')?'Allemagne':'Royaume-Uni';
// Minuscules sans accents, pour la recherche
export const plain=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
export const NATION_WORDS={'Royaume-Uni':'royaume-uni britannique anglais','France':'france français','Allemagne':'allemagne allemand','Italie':'italie italien','Russie':'russie russe','Suède':'suède suédois'};
export const ORDER=Object.keys(NATION_WORDS);
export const fullName=(m,male)=>INFO[m][0]+(single(m)?'':male?', mâle':', femelle')+' ('+INFO[m][1]+')';
export function armament(m,male){
  if(m==='willie')return 'Non armé.';
  if(EXTRA[m])return EXTRA[m];
  if(m.startsWith('a7'))return{a7:'1 canon de 57 mm et 6 mitrailleuses MG 08.',a7F:'8 mitrailleuses MG 08.',a7U:'2 canons de 57 mm et 4 mitrailleuses.',a7L:'Non armé.'}[m];
  if(m.startsWith('ft'))return m==='ftTSF'?'Non armé.':m==='ft75'?'1 canon court de 75 mm.':m.endsWith('c')?'1 canon Puteaux SA 18 de 37 mm.':'1 mitrailleuse Hotchkiss de 8 mm.';
  const type=m==='mk4'||m==='mk3'?'Lewis':m==='mark5'||m==='mk5s'?'Hotchkiss':male?'Hotchkiss':'Vickers et Hotchkiss';
  const n=m==='mark5'||m==='mk5s'?(male?4:6):(male?3:5);
  return (male?'2 canons de 6 livres et ':'')+n+' mitrailleuses '+type+'.';
}
