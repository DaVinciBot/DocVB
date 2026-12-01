---
title: Équipe méca
description: Rôle de l'équipe mécanique de la CDR Paris, programme de la saison 2025-2026, matériel et procédés disponibles, ressources et conseils tirés de l'année.
sidebar_label: Équipe méca
sidebar_position: 6
tags: [cdr, paris, mecanique]
---

Cette page rassemble les rapports méca de la saison 2025-2026 (rapport général et rapport
technique). Les travaux détaillés sont rangés avec chaque sous-projet :
[actionneurs du robot principal](../robot-principal/meca/actionneurs-recherches.md),
[structure des PAMIs](../pami/meca/structure.md) et
[structure du calcul déporté](../calcul-deporte/meca/structure.md). Les cotes des éléments de jeu
sont dans le [résumé du règlement 2026](./reglement-2026.md).

## Rôle de l'équipe méca {/* #role */}

L'équipe mécanique travaille sur toutes les structures et tous les systèmes mécaniques : la base
roulante du robot principal, les actionneurs qui manipulent les éléments de jeu, les structures des
PAMIs et celle du calcul déporté.

Son travail est le **support** qui permet ensuite aux équipes info et élec de tester leur travail. Il
est donc crucial d'ordonner les tâches en fonction des dépendances entre les équipes.

## Programme de la saison 2025-2026 {/* #programme */}

La consigne de début d'année : s'appuyer sur la base roulante existante, considérée comme
fonctionnelle, concevoir des actionneurs et les intégrer à la structure du robot.

- Construire le robot principal : modélisation, organisation des actionneurs, tests des
  servomoteurs, liste des besoins matériels, usinage de la plaque en aluminium, itérations puis
  intégration des actionneurs.
- Construire un PAMI, à dupliquer ensuite en plusieurs exemplaires.
- Construire le calcul déporté.
- Fabriquer l'arène : estrade surélevée, collage du vinyle.
- Faire une nouvelle boîte de transport.

:::info[À documenter]
Le rapport technique prévoyait de décrire la structure actuelle (base roulante, actionneurs,
intégration élec), son état des lieux et les choix techniques (matériaux, moteurs, dimensions,
procédés, compromis), ainsi qu'une roadmap pour l'année suivante. Ces sections n'ont pas été
rédigées. Pour les actionneurs, voir les
[recherches et processus](../robot-principal/meca/actionneurs-recherches.md).
:::

## Matériel et procédés disponibles {/* #materiel */}

### Tiroirs sous la table de la CDR

- **Tiroir général** : du matériel utilisable par tous (vis, tournevis de précision, écrous, ...).
  Il faut parfois chercher un peu.
- **Tiroir CDR méca** : le matériel des années précédentes (tests d'impression en PLA, pièces de
  rechange comme les élastiques des roues, encodeurs encore inutilisés, anciens actionneurs avec leurs
  servos, ...).

### FabLab

Le FabLab prête beaucoup de matériel aux membres des projets, à condition de **toujours le remettre à
sa place**.

- **Imprimantes 3D** : gérées par l'association du FabLab, elles sont utilisables par les membres des
  projets pour imprimer des pièces en PLA avec le filament DaVinciBot dédié à la CDR. Des formations
  sont proposées en début d'année (changer le filament depuis l'écran de l'imprimante, préparer ses
  plateaux avec le slicer OrcaSlicer, lancer une impression, ...).
- **Autres outils** : pieds à coulisse (rangés dans un tiroir), tournevis, pinces, pistolet à colle
  chaude, perceuse.

### Atelier du sous-sol (-1)

- **Découpe laser** : pour découper des plaques en bois, par exemple pour prototyper la base
  roulante.
- **Découpe de profilés** : pour couper des profilés en aluminium, demander aux enseignants du -1.
- **Usinage de plaques en aluminium** (pour la base roulante notamment) : demander aux enseignants
  du -1.

:::warning[Anticiper l'usinage]
Prévenir les enseignants du -1 à l'avance de vos besoins, et préparer les usinages comme celui de la
plaque en aluminium **au moins deux semaines avant** la date à laquelle vous en avez besoin.
:::

## Compétences à acquérir {/* #competences */}

- Usinage : découpe laser, préparation des fichiers, fonction gravure, insertion d'une image.
- Fonctions de CAO : tolérances, perçages, empreintes, mises en plan, ...

## Organisation et ressources {/* #organisation */}

- **Formations** proposées par DaVinciBot et par le FabLab (SolidWorks, impression 3D, ...).
- **Discord officiel d'Eurobot** : les salons méca (base roulante, actionneurs, PAMIs, calcul
  déporté, ...) montrent le travail des autres équipes et permettent de poser des questions ;
  certaines équipes sont très actives pour aider.
- **Documentation du projet** : beaucoup d'informations sur les choix techniques et les références se
  trouvent dans cette documentation et dans les archives des saisons précédentes.

## Conseils tirés de la saison {/* #conseils */}

- **Mettre en place dès le début un espace de partage clair et organisé** pour s'échanger en
  permanence les modélisations SolidWorks. Si vous avez des licences 3DEXPERIENCE, activez-les tout
  de suite et créez un espace partagé pour y enregistrer vos modélisations.
- **Prioriser la base roulante sur les actionneurs** si des problèmes restent à régler au début du
  second semestre : si le robot ne se déplace pas comme prévu, les actionneurs ne peuvent pas être
  bien utilisés, voire pas du tout. Un diagramme de Gantt prévisionnel de toutes les tâches des pôles
  et de leurs dépendances aide à voir les échéances et les priorités.
- **PAMIs : établir avec l'équipe élec, dès le début, la liste des composants nécessaires**, et
  vérifier qu'ils répondent aux besoins électroniques sans être trop contraignants pour la méca. Cette
  année, les moteurs des PAMIs étaient trop volumineux et trop lourds ; d'autres auraient été
  préférables.
- **PAMIs : trouver une autre alimentation que la batterie de perceuse**, qui s'est révélée très
  contraignante.

:::info[À documenter]
Les rubriques « conseils de prototypage », « communication » et « erreurs historiques » sont restées
vides. Une note sur l'emplacement de la batterie, placée à l'avant du PAMI, s'interrompt au milieu
d'une phrase dans la page d'origine.
:::

### Démarche conseillée pour concevoir un système mécanique

Pour chaque sous-ensemble, documenter le besoin exprimé, les pistes explorées, les choix réalisés et
les idées abandonnées ou poursuivies, pour que les nouveaux membres comprennent le montage, les
dépendances et les possibilités d'évolution ou de démontage :

1. comprendre le besoin et le règlement (cahier des charges, objectifs), se documenter ;
2. explorer plusieurs pistes, puis choisir procédés, matériaux et composants ;
3. modéliser (calculs, estimations) ;
4. prototyper, usiner et itérer ;
5. tester et consigner les résultats.
