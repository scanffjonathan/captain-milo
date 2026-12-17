// Référentiel pédagogique v1 (docs/referentiel-pedagogique.md) : identifiants stables des objectifs.
// Les fiches de mission fournissent les items concrets ; ce fichier ne contient que des identifiants et des libellés.

// Correspondances graphème -> phonème, dans l'ordre de progression proposé (groupes G1 à G3 ;
// les groupes suivants seront ajoutés avec les fiches qui les enseignent).
export const GP = [
  { id: 'gp.a.a', group: 1, graph: 'a', upper: 'A', phon: '/a/', say: 'aaa' },
  { id: 'gp.m.m', group: 1, graph: 'm', upper: 'M', phon: '/m/', say: 'mmmm' },
  { id: 'gp.i.i', group: 1, graph: 'i', upper: 'I', phon: '/i/', say: 'iii' },
  { id: 'gp.l.l', group: 1, graph: 'l', upper: 'L', phon: '/l/', say: 'llll' },
  { id: 'gp.o.o', group: 2, graph: 'o', upper: 'O', phon: '/o/', say: 'ooo' },
  { id: 'gp.s.s', group: 2, graph: 's', upper: 'S', phon: '/s/', say: 'ssss' },
  { id: 'gp.r.r', group: 2, graph: 'r', upper: 'R', phon: '/ʁ/', say: 'rrrr' },
  { id: 'gp.u.y', group: 2, graph: 'u', upper: 'U', phon: '/y/', say: 'uuu' },
  { id: 'gp.eacute.e', group: 2, graph: 'é', upper: 'É', phon: '/e/', say: 'ééé' },
  { id: 'gp.f.f', group: 2, graph: 'f', upper: 'F', phon: '/f/', say: 'ffff' },
  { id: 'gp.p.p', group: 3, graph: 'p', upper: 'P', phon: '/p/', say: 'p (bref)' },
  { id: 'gp.t.t', group: 3, graph: 't', upper: 'T', phon: '/t/', say: 't (bref)' },
  { id: 'gp.v.v', group: 3, graph: 'v', upper: 'V', phon: '/v/', say: 'vvvv' },
  { id: 'gp.n.n', group: 3, graph: 'n', upper: 'N', phon: '/n/', say: 'nnnn' },
  { id: 'gp.b.b', group: 3, graph: 'b', upper: 'B', phon: '/b/', say: 'b (bref)' },
  { id: 'gp.d.d', group: 3, graph: 'd', upper: 'D', phon: '/d/', say: 'd (bref)' },
  { id: 'gp.j.zh', group: 3, graph: 'j', upper: 'J', phon: '/ʒ/', say: 'jjjj' },
];
export const gpById = id => GP.find(g => g.id === id);

export const COMPETENCES = {
  VIS: 'Reconnaissance visuelle des lettres',
  CASE: 'Association des écritures (majuscule, minuscule)',
  GP_DEC: 'Son des graphèmes (lettre → son)',
  GP_ENC: 'Association sons → graphèmes',
  OR_SYL: 'Comptage des syllabes orales',
  PH_INIT: 'Identification du premier son',
  FUS: 'Fusion des sons',
  SYL_READ: 'Lecture de syllabes écrites',
  SYL_ENC: 'Construction de syllabes',
  initial_map: 'Lettre du premier son (application)',
  syl: 'Syllabes précises (suivi)',
};

export const competenceOf = id => id.split('.')[0];

const PH_INIT_LABEL = { vowel: 'voyelles', continuant: 'sons qui durent (m, l, s…)', stop: 'sons brefs (p, t…)' };

export function objectiveLabel(id) {
  const parts = id.split('.');
  const c = parts[0];
  const gp = gpById(parts.slice(1).join('.'));
  if (c === 'GP_DEC' && gp) return `${gp.upper} ${gp.graph} → ${gp.phon}`;
  if (c === 'GP_ENC' && gp) return `${gp.phon} → ${gp.upper} ${gp.graph}`;
  if (c === 'initial_map' && gp) return `Premier son ${gp.phon} → ${gp.upper}`;
  if (c === 'PH_INIT' && parts[1] === 'target') return `Premier son ${parts[2] ? '/' + parts[2] + '/' : ''} (suivi)`;
  if (c === 'PH_INIT') return `Premier son : ${PH_INIT_LABEL[parts[1]] || parts[1]}`;
  if (c === 'OR_SYL') return `Mots de ${parts[1] === '4plus' ? '4 syllabes et plus' : parts[1] + ' syllabe' + (parts[1] === '1' ? '' : 's')}`;
  if (c === 'FUS') return `Fusion ${parts[1]} (m + a = ma)`;
  if (c === 'SYL_READ') return `Lire une syllabe ${parts[1]}`;
  if (c === 'SYL_ENC') return `Construire une syllabe ${parts[1]}`;
  if (c === 'syl') return `« ${parts[1]} » (${parts[2] === 'read' ? 'lecture' : 'construction'})`;
  if (c === 'VIS') return `${parts[1]} (${parts[2] === 'upper' ? 'majuscule' : 'minuscule'})`;
  if (c === 'CASE') return `${parts[1]} / ${parts[1].toLowerCase()}`;
  return id;
}

// Objectifs agrégés : une seule cible ne suffit pas (ex. PH_INIT.continuant ne s'acquiert pas sur le seul M).
export const isAggregate = id => /^(PH_INIT|PH_POS|PH_DISC|PH_SEG|FUS|SYL_READ|SYL_ENC|SYL_MAN|WORD_BUILD|WORD_READ|WORD_COMP|SENT_READ|SENT_COMP|OR_SYL)\.[^.]+$/.test(id);

// Un gadget par notion acquise : correspondance son-lettre (sens lettre → son) et compétences,
// jamais une syllabe précise ni une reconnaissance visuelle déjà connue.
export const gadgetWorthy = id => /^GP_DEC\./.test(id) || /^(PH_INIT|OR_SYL|FUS|SYL_READ|SYL_ENC)\.[^.]+$/.test(id) && !/\.target$/.test(id);

// Objectifs affichés d'office dans le tableau parent (vue initiale G1) ; les autres apparaissent une fois travaillés.
export function dashboardObjectives() {
  const g1 = GP.filter(g => g.group === 1);
  return [...g1.map(g => `GP_DEC.${g.id}`), ...g1.map(g => `GP_ENC.${g.id}`)];
}
