# Captain Milo — Mission 01 : La ville dans le noir
Version 1.0 — 17 décembre 2026
Fiche de production pour Claude Code. À lire avec le cahier des charges pédagogique v1.0 et le référentiel pédagogique v1.0. Les identifiants sont logiques et peuvent être adaptés au code existant. Ne pas modifier les récompenses, l'univers graphique ni les décisions UX déjà actées.

## 1. Mission et scénario

ID : `mission.01.blackout`

Texte d'introduction à lire par le parent : « Oh non ! Le Docteur Panne a coupé l'électricité de toute la ville. Les maisons sont dans le noir et le générateur ne fonctionne plus. Captain Milo a besoin de toi pour retrouver les bonnes lettres, réparer les machines et rallumer la ville ! »

Décor suggéré : ville nocturne, radar, centrale électrique, batteries et panneaux de commande. Chaque défi constitue une étape narrative. L'illustration finale et les gratifications relèvent des décisions déjà prises avec le créateur. Ce document ne prescrit ni attribution de pièces de puzzle ni animation de validation.

Durée cible : 10 minutes par session. La mission peut s'étendre sur plusieurs sessions. Ne pas raccourcir artificiellement une activité en imposant un chronomètre. Le moteur peut différer un défi de lecture ou remplacer son contenu par une variante autorisée.

## 2. Objectifs et choix adaptatif initial

Objectif dominant : découvrir le lien entre un graphème et son phonème, apprendre à repérer un premier son dans des mots et amorcer la fusion de deux phonèmes si possible.

Notions : A/a = /a/ (`gp.a.a`), M/m = /m/ (`gp.m.m`). A et M constituent le réservoir principal, non deux nouveautés obligatoires. Les éventuels autres sons connus ne sont utilisables que dans les items explicitement annotés.

Prérequis de départ : reconnaissance des lettres déclarée par le parent ; inventaire réel des sons inconnu. Ne pas présumer que A est acquis. Ne pas exiger de lecture de syllabes pour accéder à la mission.

### Sélection du parcours

| Situation observée | Son à enseigner | Conséquence |
|---|---|---|
| A connu, M non connu ou incertain | M | Parcours de référence ; MA après enseignement guidé |
| M connu, A non connu ou incertain | A | Même parcours en inversant les cibles des activités de sons ; MA après enseignement guidé |
| Aucun des deux sons n'est suffisamment connu | A uniquement | Défis 3–4 sur A et activités orales ; défis 5–6 remplacés par leurs variantes sans fusion ; M pourra être introduit dans une session ultérieure |
| Les deux sons semblent connus | Pas de nouveau graphème obligatoire | Réviser A/M ; enseigner ou consolider la fusion /ma/ ; les nouveautés peuvent concerner une compétence plutôt qu'un graphème |
| Difficultés répétées ou fatigue | Aucune nouveauté supplémentaire | Simplifier, différer ou arrêter et reprendre |

Le statut « semble connu » permet de choisir des exercices guidés, pas de déclarer la notion acquise. Une seule observation ne suffit pas. Le parent peut signaler une connaissance antérieure, enregistrée comme déclarative. Pour cette mission, `ready` pour la fusion guidée signifie A et M enseignés ou connus selon le parent et confirmés par au moins une réponse correcte sans modèle récent pour chacun (ou état acquis/consolidé). Si le contrôle échoue, simplifier plutôt que forcer. Pour lecture/encodage non guidé, il faut en plus une première démonstration de la fusion dans le sens travaillé, et si nécessaire une réussite guidée. Ce seuil est un prérequis fonctionnel, pas un seuil de maîtrise.

Plafond : une nouvelle correspondance graphème-phonème par session ; ne pas compter la simple exposition à MAISON comme enseignement de AI/S/ON. Pour un parcours sans fusion, les autres lettres visuellement familières peuvent apparaître comme distracteurs de reconnaissance ou d'association son→lettre ; ne pas créditer leur son ni demander leur lecture.

## 3. Orchestration des six défis

| ID | Défi | Mécanique | Modalité | Quantité indicative |
|---|---|---|---|---|
| M01.D01 | Réactiver le radar | Recherche de lettres + micro-diagnostic | Auto avec consigne orale / parentale | 2 lettres + jusqu'à 2 sons |
| M01.D02 | Découvrir une nouvelle énergie | Cartes de découverte | Non évaluée, parent prononce | 1 activité de 3 cartes |
| M01.D03 | Retrouver les batteries compatibles | Chasse au son et lettre mystère | Auto avec intervention orale | 2–3 items |
| M01.D04 | Réparer le réseau de câbles | Train des syllabes ou tri de batteries | Auto avec intervention orale | 2–3 items |
| M01.D05 | Réparer le générateur | Machine à fusionner ou panneau des lettres | Guidée non évaluée, puis auto/parent selon variante | 1–2 items |
| M01.D06 | Entrer le code du générateur | Code secret, construction ou lecture orale | Auto ou parentale | 1–2 items |

Ces quantités sont un réservoir ; ne pas obliger à tout réaliser en une session. Premier plan de 10 items environ : radar 3–4, découverte 1, batteries 2, câbles 1–2, machine 1, code 1. Si le temps le permet, ajouter des items. Les 50 % acquis / 30 % acquisition / 20 % nouveaux restent une cible souple : au démarrage aucun son n'est objectivement acquis ; utiliser reconnaissance visuelle familière et diagnostics, ne pas inscrire fictivement des acquis pour obtenir les quotas. Une découverte et son application immédiate ne doivent pas être séparées par une longue série de nouveautés. Enregistrer pour chaque item une catégorie principale : `review_acquired`, `practice`, `new`, ou `diagnostic` si l'état n'est pas connu (rapport distinct ; ne pas fausser les quotas).

## 4. Fiches détaillées

### M01.D01 — Réactiver le radar
Mécanique `letter_hunt` + variante `oral_graph_sound`. Objectifs `VIS`, éventuellement `CASE` et `GP_DEC`. Démarrer par une activité familière, établir l'état des sons sans transformer la mission en examen.

**Écran enfant :** décor radar, 3 ou 4 grandes cartes de lettres dispersées mais immobiles, une zone centrale. Aucun mot écrit, aucune cible écrite si l'objectif est de reconnaître la lettre nommée. Pas de chronomètre. Le parent voit une consigne séparée ou masquable.

| Item | Consigne parent | Cartes (ordre à mélanger) | Attendu | Objectif |
|---|---|---|---|---|
| RAD-V1 | « Touche la lettre A. » (nom de lettre) | M, A, O | A | VIS.A.upper |
| RAD-V2 | « Touche la lettre m. » (nom ème) | n, l, m | m | VIS.M.lower |
| RAD-V3 (variante) | « Retrouve la même lettre en minuscule. » modèle A affiché | o, a, i | a | CASE.A |
| RAD-V4 (variante) | « Retrouve la même lettre en minuscule. » modèle M affiché | n, m, l | m | CASE.M |

Clic = soumission automatique. Correction : mettre en évidence la lettre correcte ; bonne réponse en vert, erreur en rouge avec solution indiquée. Ne pas lire le son dans ces items visuels sauf après résultat, hors évaluation.

**Micro-diagnostic sonore :** afficher A puis M individuellement (ou seulement le son dont l'état est incertain si le profil est déjà renseigné). Parent : « Quel son fait cette lettre ? Pas son nom, son son. » L'enfant répond oralement. Parent valide correct/incorrect ; « je ne sais pas » peut être enregistré comme incorrect si l'enfant a compris, ou non interprétable si refus/incompréhension. A → /a/ ; M → /m/ sans voyelle ajoutée. A prononcé /a/ est valide même si c'est aussi le nom de la lettre ; une réponse « ème » ne prouve pas /m/. Ne pas demander une articulation parfaite. Une réponse incertaine peut être revérifiée par un choix son→lettre (M01.D03 variante S1) après introduction, mais ce n'est pas la même direction de compétence. Ne pas créditer GP_ENC à partir de GP_DEC. Le parent peut prononcer la bonne réponse après validation, sans compter cela comme essai autonome.

**Évolution :** plus de choix, lettres visuellement proches, maj/min alternées ; rester ponctuel puisque l'enfant connaît les lettres. Ne pas transformer automatiquement une tâche de reconnaissance en tâche de sons.

### M01.D02 — Découvrir une nouvelle énergie
Mécanique `graph_sound_discovery`. Mode `discovery`, aucune note. Objectif : associer explicitement un graphème à un phonème, puis l'entendre dans plusieurs mots.

**Écran :** en haut la nouvelle lettre dans les deux casses (M m ou A a). Trois grandes illustrations en bas, sans texte initialement. Une carte ouverte affiche le mot entier avec son premier graphème en gras/souligné (couleur neutre, pas vert/rouge puisqu'il ne s'agit pas d'une réponse).

**Déroulement M :** parent « Cette lettre, M, fait le son mmmm. Écoute : mmmm-maison, mmmm-mouton, mmmm-moto. » Produire /m/ seul puis prononcer les mots normalement ; ne pas ajouter de voyelle parasite. L'enfant clique sur les trois images pour révéler MAISON, MOUTON, MOTO ; il peut répéter le son sans évaluation. Mettre M initial en évidence, pas les autres M éventuels. Pour A : « Cette lettre, A, fait le son aaa. Écoute : avion, arbre, ananas. » Même fonctionnement. Pour les deux sons déjà connus, utiliser la carte uniquement comme rappel si besoin ou remplacer par une démonstration de fusion D05.

**Données :** banque B1, choisir exactement les 3 mots du groupe découverte. Enregistrer la présentation de la correspondance, pas une réussite. Si le parent n'a pas effectué la démonstration, ne pas considérer la notion enseignée ; prévoir un bouton de poursuite à convenir avec le créateur.

**Évolution :** nouvelles illustrations, graphèmes multi-lettres quand autorisés ; comparer une correspondance nouvelle à une ancienne seulement après la présentation.

### M01.D03 — Retrouver les batteries compatibles
Deux variantes d'une même étape narrative. Interactions : sélection d'images puis sélection de lettre. Pas de validation parentale habituelle.

#### D03A — Chasse au son (`sound_hunt`)
Objectif principal `PH_INIT.vowel` pour /a/ ou `PH_INIT.continuant` pour /m/ ; suivi de la cible phonémique exacte. L'association graphème-son n'est secondaire que si la lettre est affichée.

**Écran :** 3 batteries avec chacune une image ; cible indiquée par le parent, pas nécessairement écrite. Une seule bonne image dans la première variante. Consigne : « Écoute le son mmmm. Je vais nommer les images : [liste dans l'ordre affiché]. Touche celle qui commence par ce son. » Le parent prononce normalement chaque mot, sans accentuer uniquement le bon. Pour A, même consigne avec /a/. Si l'objectif est la conscience phonologique pure, ne pas afficher la lettre ; variante ultérieure avec M ou A affiché, parent rappelle le son.

| Item | Son | Images (IDs) | Bonne réponse |
|---|---|---|---|
| BAT-M1 | /m/ | `melons`, `lapin`, `soleil` | melon |
| BAT-M2 | /m/ | `avion`, `moulin`, `velo` | moulin |
| BAT-M3 | /m/ | `marteau`, `chat`, `ananas` | marteau |
| BAT-A1 | /a/ | `abricot`, `moto`, `lapin` | abricot |
| BAT-A2 | /a/ | `soleil`, `abeille`, `mouton` | abeille |
| BAT-A3 | /a/ | `maison`, `chat`, `avion` | avion |

**Validation et correction :** clic sur une image = première réponse. Afficher sous l'image choisie son mot complet en vert si correct, rouge si incorrect. En cas d'erreur, afficher également l'image correcte et son nom avec le graphème initial cible en gras/souligné ; préciser oralement ou à l'écran parent : « [mot choisi] commence par [son], on cherchait [son]. » Les autres mots ne sont pas exigés en lecture. Si le mot choisi est SOLEIL, par exemple, mettre S en évidence ; le parent peut prononcer /s/. Ne pas enseigner un nouveau graphème au sens du compteur de nouveautés simplement parce qu'il est montré dans la correction.

**Simplification :** deux images seulement ; éliminer un distracteur ; démontrer le son sur un autre exemple non noté, puis nouvel item. **Progression :** 3–4 images, puis sélectionner deux cibles parmi quatre (soumission globale, enregistrer omissions et intrus). Exemples multi M : maison/marteau/avion/lapin → maison + marteau ; A : abeille/avion/moto/soleil → abeille + avion. Ne pas révéler les mots avant la soumission globale ; après, afficher toutes les réponses pertinentes.

#### D03B — Lettre mystère (`initial_letter_choice`)
**Écran :** une image centrale et 2–3 lettres. Parent « C'est une maison. Par quelle lettre commence ce mot ? Écoute bien le début. » L'enfant clique. Ne pas afficher le mot avant réponse.

| Item | Image | Choix | Attendu |
|---|---|---|---|
| LET-M1 | maison | L, M, A | M |
| LET-M2 | mouche | a, m, s | m |
| LET-M3 | mallette | A, M | M |
| LET-A1 | avion | M, A, L | A |
| LET-A2 | ananas | m, a, l | a |
| LET-A3 | arbre | A, M | A |

Pour A seul ou M seul, les distracteurs sont des lettres visuellement connues ; leur son n'est pas testé. Enregistrer un objectif d'application `initial_map.<gp-id>` distinct ; ne pas créditer automatiquement la capacité de produire le phonème seul (`GP_DEC`) ni les autres graphèmes. Variante S1 `sound_to_graph`: sans image, parent prononce /a/ ou /m/, enfant sélectionne A/M parmi les lettres familières ; objectif GP_ENC correspondant, correction lettre + exemple illustré après réponse.

**Correction obligatoire :** par ex. MAISON en entier sous la maison ; vert si M sélectionné, rouge sinon, M en gras/souligné dans les deux cas. Afficher la lettre correcte également ; si réponse incorrecte, conserver le premier résultat même si l'enfant corrige. Pour lettres minuscules, afficher « maison » avec m initial mis en évidence. Modalité de transition à valider avec le créateur.

### M01.D04 — Réparer le réseau de câbles
Mécanique principale `oral_syllable_train`. Travailler une compétence orale distincte sans introduire d'autre correspondance graphème-phonème.

**Écran :** image de l'objet à gauche/haut ; 3 câbles stylisés comportant 1, 2 ou 3 segments, ou trains de 1–3 wagons. Chaque groupe est cliquable. Nombres facultatifs, mais les segments doivent être visuellement dénombrables. Le parent nomme l'image sans segmenter : « C'est un éléphant. Combien de morceaux entends-tu dans ce mot ? Choisis le câble qui a autant de morceaux. » Préciser qu'on cherche des syllabes, pas des lettres.

Avant le premier item, démonstration non évaluée : « moto : mo-to », taper dans les mains deux fois et sélectionner deux segments. Puis utiliser des mots différents pour l'évaluation.

| Item | Image | Découpage oral conventionnel | Réponse | Objectif |
|---|---|---|---|---|
| CAB-1 | chat | chat | 1 | OR_SYL.1 |
| CAB-2 | lapin | la-pin | 2 | OR_SYL.2 |
| CAB-3 | éléphant | é-lé-phant | 3 | OR_SYL.3 |
| CAB-4 | ananas | a-na-nas | 3 | OR_SYL.3 |
| CAB-5 | mouton | mou-ton | 2 | OR_SYL.2 |
| CAB-6 | riz | riz | 1 | OR_SYL.1 |
| CAB-7 | abricot | a-bri-cot | 3 | OR_SYL.3 |

**Correction :** afficher le mot complet en vert/rouge, montrer le bon nombre de segments ; parent répète le mot en scandant les syllabes. Le découpage affiché est une indication orale, pas une règle de division orthographique. Pas de mot écrit avant réponse. En cas de prononciation régionale différente, éviter l'item ambigu ou le marquer non interprétable. Progression : 1–2 segments uniquement, puis jusqu'à 3 ; variante où l'enfant ajoute lui-même des segments et soumet son train.

**Variante D04B — Tri des batteries (`image_sort`) :** utiliser seulement si A et M sont tous deux enseignés ou connus et confirmés. Deux bacs A et M en haut, quatre images en bas : abricot, maison, abeille, marteau. Parent nomme toutes les images. L'enfant glisse chacune vers le bon bac. A : abricot, abeille ; M : maison, marteau. Chaque dépôt est une réponse ; afficher immédiatement le mot complet sous la carte en vert/rouge et la bonne initiale. En cas d'erreur indiquer le bon bac. Réussite du tri : enregistrer chaque dépôt séparément, ne pas donner quatre preuves à un même dépôt. Variante suivante : avion, mouton, ananas, moto. Si un seul son est enseigné, préférer le train ou la chasse orale plutôt qu'un tri A/M non expliqué.

### M01.D05 — Réparer le générateur
Mécanique `phoneme_fusion_machine`. Prérequis : A et M `ready` conformément à la section 2. Objectif : découvrir la fusion /m/ + /a/ = /ma/. Déroulement guidé, sans prétendre qu'une copie graphique prouve la fusion.

**Écran :** générateur au centre, deux emplacements côte à côte, cartes M et A en bas mélangées. Exemple schématique :

    [ M ]   [ A ]  ← cartes à déplacer
          ↓
    [   ][   ]     ← deux emplacements, de gauche à droite
          ↓
    MA            ← résultat affiché uniquement après assemblage

1. Parent produit /m/ puis /a/, montre si nécessaire la carte correspondante, sans utiliser « ème ».
2. Enfant glisse M dans l'emplacement gauche et A dans celui de droite. L'application contrôle l'ordre ; les lettres peuvent être déplacées avant soumission.
3. Après assemblage correct, rapprocher graphiquement les deux lettres pour afficher MA. Le parent dit « mmmm… aaa… ma », avec transition continue, puis invite à répéter. Enregistrer la découverte de la fusion, non une réussite autonome.
4. Option d'application orale : sur un nouvel item sans modèle de réponse, parent produit /m/ puis /a/ séparément, demande « Qu'est-ce que ça fait ensemble ? » L'enfant répond /ma/, validation parentale. Si MA vient d'être montré, annoter `near_model=true`, ne pas considérer le transfert confirmé. Le moteur doit rechercher plus tard une autre combinaison de sons connus (MI/LA après enseignement de I/L) avant d'acquérir FUS.CV.

**Correction :** montrer MA et faire entendre la fusion par le parent. Si l'ordre est incorrect, montrer la position M puis A ; ne pas confondre erreur d'ordre ou de manipulation avec une erreur de fusion orale. Modalités de réessai à valider.

**Variante sans prérequis D05-VIS — Réparer le panneau :** afficher une lettre modèle A (ou a). En bas trois cartes M, A, O (ou m,a,o). L'enfant glisse l'identique dans l'emplacement ; validation automatique, objectif appariement visuel (ne pas créditer la reconnaissance nommée VIS). Variante plus riche : modèle A et cartes a, m, o ; objectif CASE.A. Deux items possibles avec M en reconnaissance visuelle sans demander son son. Cette variante maintient l'étape narrative mais ne prétend pas enseigner la fusion.

**Progression ultérieure :** MI, LA, LI après introduction et disponibilité de I/L ; combinaisons VC (AL, IL) après démonstration spécifique ; CVC et graphèmes complexes plus tard. Ne pas générer AM comme distracteur de lecture au premier niveau (valeur ambiguë selon contexte).

### M01.D06 — Entrer le code du générateur
Mécaniques `spoken_syllable_choice`, `syllable_builder`, `oral_reading` selon variante. L'enfant ouvre le panneau par la réponse demandée ; effets visuels laissés au créateur.

**Variante principale CODE-1 (si fusion guidée réalisée) :** parent prononce « ma » sans nommer les lettres. Deux boutons MA et M, avec M présenté comme lettre isolée, pas comme syllabe. Le choix de MA prouve une association de la syllabe entendue à l'écrit dans ce contexte très simple, pas une lecture orale ni une discrimination entre deux syllabes CV. Enregistrer `SYL_ENC.CV` avec difficulté `intro` et proximité de la démonstration. Après enseignement d'I ou L, utiliser deux vraies syllabes CV : MA/MI ou MA/LA. Ne pas générer de choix contenant un graphème non enseigné pour une comparaison de syllabes.

**CODE-2 — Construire le code :** parent prononce /ma/ entier, sans épeler. Deux emplacements vides et cartes A et M. Enfant place M puis A. Validation automatique après soumission ; afficher MA en vert/rouge selon réponse et la solution en cas d'erreur. Objectif encodage SYL_ENC.CV. Si les deux cartes viennent d'être ordonnées à D05, résultat d'application immédiate, pas preuve de transfert.

**CODE-3 — Lire le code :** afficher MA (ou ma selon variante déjà présentée). Parent lit la consigne « Lis ce code à voix haute », mais ne prononce pas la syllabe. Validation parentale de /ma/. Objectif SYL_READ.CV et suivi `syl.ma.read`. Si même cible juste prononcée à D05/CODE-1, indiquer répétition proche du modèle ; privilégier un essai à une autre session ou une combinaison nouvelle. Correction : afficher MA, parent modèle la fusion après résultat.

**CODE-S1 — Sans fusion :** parent prononce /a/ (ou /m/ seulement si enseigné). Cartes A/M/O, ou a/m/o ; cible A ou M, choisie selon profil. Validation automatique, GP_ENC. Montrer la bonne lettre puis une illustration et son mot complet après réponse, par exemple A et AVION ou M et MAISON. Ne pas demander la lecture de ces mots.

**Extension facultative, non requise pour la première mission :** si les sons L, A, M ont déjà été enseignés et que LA/MA sont disponibles, proposer un défi à deux étapes : modèle oral « lama » → assembler LA et MA → choisir le lama parmi lapin/lion/lama. Enregistrer l'encodage ; la sélection d'image après avoir entendu « lama » ne valide pas le décodage autonome. En révision ultérieure, afficher `lama` seul avec images et sans prononciation préalable pour mesurer WORD_COMP. Si I est aussi enseigné, un mot différent comme `ami` peut être lu oralement (image non nécessaire). Ne pas introduire ces correspondances uniquement pour rendre cette extension disponible.

## 5. Banque de données B1 — images et mots

Toutes ces images doivent être simples, isolées, immédiatement reconnaissables, sans inscription. `asset_id` est un nom logique, pas un fichier déjà créé. Claude réutilise les visuels existants ou demande leur création au créateur. Les mots sont fournis pour la consigne parentale et la correction ; sauf annotation explicite, ils ne sont **pas autorisés comme mots à lire** dans M01.

| asset_id | Mot | Première lettre | Premier phonème | Syllabes orales usuelles | Description du visuel |
|---|---|---|---|---:|---|
| maison | maison | M | /m/ | 2 | Maison individuelle, toit, porte, fenêtres |
| mouton | mouton | M | /m/ | 2 | Mouton à laine blanche |
| moto | moto | M | /m/ | 2 | Moto à deux roues, pas un vélo |
| melons | melon | M | /m/ | 2 | Un melon coupé, chair orange, écorce visible |
| moulin | moulin | M | /m/ | 2 | Moulin à vent avec grandes pales |
| marteau | marteau | M | /m/ | 2 | Marteau de bricolage |
| mouche | mouche | M | /m/ | 1 | Mouche, pas une abeille |
| mallette | mallette | M | /m/ | 2 | Petite mallette rigide avec poignée |
| avion | avion | A | /a/ | 2 | Avion de ligne avec ailes |
| arbre | arbre | A | /a/ | 1 (prononciation usuelle sans schwa final) | Arbre avec tronc et feuilles |
| ananas | ananas | A | /a/ | 3 | Ananas entier avec couronne |
| abricot | abricot | A | /a/ | 3 | Abricot orange coupé avec noyau |
| abeille | abeille | A | /a/ | 2 | Abeille jaune/noire, ailes |
| lapin | lapin | L | /l/ | 2 | Lapin à longues oreilles |
| soleil | soleil | S | /s/ | 2 | Soleil rond avec rayons |
| velo | vélo | V | /v/ | 2 | Vélo à pédales |
| chat | chat | C (CH) | /ʃ/ | 1 | Chat domestique |
| elephant | éléphant | É | /e/ | 3 | Éléphant avec trompe |
| riz | riz | R | /ʁ/ | 1 | Bol de riz blanc, grains visibles |
| lama | lama | L | /l/ | 2 | Lama, long cou, laine, oreilles dressées |
| lion | lion | L | /l/ | 1 (souvent) | Lion mâle avec crinière |

Pour le jeu de lettre initiale, ne sélectionner que les cibles A/M. CHAT contient CH, son /ʃ/ ; ne pas présenter C comme le graphème de /ʃ/. Pour les corrections orales, si CHAT est choisi à tort, afficher CH en évidence pour le phonème initial ; si on explique une lettre initiale purement orthographique, C est la première lettre. Le parent nomme les images avant les questions orales ; les ambiguïtés de vocabulaire (mallette/valise, moulin, melon, riz) sont neutralisées par ce nommage. Si l'enfant utilise un autre mot, reformuler avant soumission, pas après pour sanctionner une réponse ambiguë. Les nombres de syllabes d'ARBRE/LION ne sont pas utilisés dans les items de comptage M01.

## 6. Exemples de planification et décisions techniques

### Parcours A déjà connu, M inconnu
- D01 : RAD-V1, RAD-V2, contrôle oral M et A si état inconnu.
- D02 : découverte M.
- D03 : BAT-M1, LET-M1, puis éventuellement BAT-A1 (révision de A).
- D04 : CAB-1 ou CAB-2 après démonstration ; variante tri si les deux sons sont prêts.
- D05 : fusion MA guidée si prête.
- D06 : CODE-2 ou CODE-1, ou lecture parentale ultérieure. Reporter si session terminée.

### Parcours A et M inconnus
- D01 : reconnaissance visuelle + deux contrôles oraux.
- D02 : découverte A uniquement.
- D03 : BAT-A1, LET-A2 (après découverte), S1 si nécessaire.
- D04 : CAB-1 et CAB-3 après démonstration, selon facilité.
- D05 : panneau des lettres D05-VIS ; D06 : CODE-S1. M et la fusion attendent une session ultérieure. La mission peut être terminée narrativement selon les choix du créateur, sans que la fusion soit déclarée acquise.

### Règles d'évaluation spécifiques

- Les activités non évaluées ne contribuent pas au taux de réussite. Les items multi-actions conservent leurs sous-résultats ; ne pas compter un seul clic comme plusieurs acquis.
- Un mot affiché en correction n'est ni un graphème enseigné ni un mot lu. Les activités de lecture en M01 se limitent à MA/ma sauf extension explicitement autorisée.
- L'intervention orale normale du parent ne constitue pas une aide. Une démonstration de la solution avant la réponse constitue une aide ou une découverte. Les boutons parentaux sont réservés aux réponses orales ou à l'indication facultative d'une aide/non-interprétabilité.
- Ne pas attribuer une preuve de fusion à la seule copie d'une séquence, ni de décodage à une image choisie après prononciation du mot. Un résultat immédiat après modèle est un entraînement, non une preuve de transfert. La maîtrise globale FUS.CV attend des combinaisons variées.
- Le système doit enregistrer les notions découvertes et testées, le résultat au premier essai, la correction affichée, les dates et les prérequis. La prochaine mission devra réutiliser les sons et compétences travaillés, que leur état soit acquis ou encore fragile.

### À discuter avec le créateur (Claude Code)

Animations et effets de validation, délai ou bouton de passage après correction, modalités de nouvelle tentative, affichage de la consigne parentale (panneau masqué/zone parent), mode de signalement d'aide, mode de glisser-déposer ou clic-clic, intégration des décors et récompenses existants. Pour chaque décision non déjà prise, proposer des options au créateur. Ne pas imposer de système de gratification.

## 7. Tests d'acceptation M01

- [ ] A/M non connus : aucune session n'introduit A et M simultanément ; variantes sans fusion disponibles.
- [ ] A connu, M inconnu : découverte de M, réutilisation de A, fusion guidée seulement après prérequis.
- [ ] A/M déjà connus : pas de nouvelle découverte forcée ; révisions et travail de fusion possibles.
- [ ] Une réponse incorrecte à MAISON → L affiche MAISON en rouge avec M mis en évidence ; M correct affiche le mot en vert ; historique premier essai conservé.
- [ ] Pour la chasse au son, les images sont nommées par le parent, les noms écrits restent cachés jusqu'à soumission, les intrus sont corrigés correctement.
- [ ] Le train d'ÉLÉPHANT possède trois segments, LAPIN deux, CHAT un ; la démonstration MOTO n'est pas notée.
- [ ] Le tri A/M est inaccessible si un des deux sons n'est pas prêt ; le glisser-déposer permet de réorganiser avant validation lorsque la fiche l'autorise.
- [ ] La machine affiche MA après assemblage, mais la copie n'est pas enregistrée comme fusion autonome.
- [ ] La lecture orale de MA est validée par le parent, les choix et assemblages par l'application ; aucun son numérique nécessaire.
- [ ] Les graphiques de maîtrise ne déclarent pas acquis un son après une seule réussite, ni 100 % sur la base de la reconnaissance visuelle déclarée.
- [ ] Quitter et reprendre la mission conserve les réponses et le profil pédagogique ; la fin narrative n'oblige pas à maîtriser toutes les notions.

**Demande à Claude :** intégrer progressivement les six défis et les variantes autorisées, réutiliser le moteur pédagogique et les composants existants, demander les choix UX manquants et signaler les images absentes. Ne pas inventer d'autres mots à lire ni augmenter le plafond de nouveautés sans validation. Les futures missions enrichiront le référentiel et les banques de contenus.
