---
title: Arène 2024
description: La classe Arena qui modélise la table avec shapely - validité des positions, autorisation des déplacements et calcul des destinations dans une zone.
sidebar_label: Arène
sidebar_position: 1
tags: [cdr, paris, info, robot-principal]
---

En début d'année, on écrivait nous-mêmes les algorithmes de géométrie. Pour simplifier le
développement de nouvelles fonctionnalités tout en réduisant le temps de calcul, on a décidé de faire
tous les calculs géométriques avec **shapely** (voir [Géométrie](./index.md#geometrie)).

La classe **`Arena`** représente une arène générique de la CDR. Elle gère les interactions
géométriques dans l'arène en tenant compte des marges de sécurité du robot et des bordures, et
fournit des fonctions pour vérifier la validité des déplacements et réaliser des opérations
géométriques.

:::note
Cette année, la plupart des zones ont fini par être définies avec une nouvelle classe,
`Plants_zone`, car il fallait pouvoir compter les plantes dans une zone. Le dictionnaire de zones
`self.zones` d'`Arena` a donc peu servi. On pourrait adapter `Arena` pour gérer ce genre de
fonctionnalité dans son propre dictionnaire. À part ça, cette approche n'a pas posé de problème.
:::

## Fonctionnalités {/* #fonctionnalites */}

- **`__init__`** : initialise l'arène avec les paramètres donnés et prépare les zones pour optimiser
  les calculs.
- **`prepare_zones`** : prépare les zones pour optimiser les futurs calculs d'intersection.
- **`valide_position`** : vérifie qu'une position est valide dans l'arène, après application d'une
  marge.
- **`contains`** : vérifie qu'un élément géométrique (point, polygone, ...) est entièrement dans les
  limites de l'arène.
- **`zone_intersects`** : vérifie si une zone donnée intersecte un élément géométrique.
- **`enable_go_to_point`** : vérifie qu'un déplacement d'un point de départ vers un point cible est
  possible en évitant les zones interdites.
- **`enable_go_on_path`** : vérifie qu'un déplacement le long d'un chemin est possible en évitant
  les bordures et les zones interdites.
- **`compute_go_to_destination`** : calcule la position finale à atteindre dans une zone en tenant
  compte des bordures et des marges.
- **`check_collision_by_distances`** : vérifie les collisions potentielles à partir des distances
  mesurées et de la position du robot.
- **`translate_relative_polar`** : convertit des distances polaires relatives en coordonnées
  cartésiennes par rapport à la position du robot.
- **`remove_outside`** : enlève les points situés hors des bordures (avec marge) de l'arène.

## Autorisation des déplacements {/* #deplacements */}

![Représentation des go_to interdits sur mars_arena en équipe bleue](/img/cdr/paris/2024/info/arena-go-to-interdits.png)

La configuration définit une largeur et une longueur pour le robot. L'objectif est d'interdire, à
partir de ces dimensions, les déplacements qui entraîneraient une collision avec les bordures de
l'arène. Sur la figure, les `go_to` trop proches des bords sont bien interdits ; ils le sont aussi
quand une zone interdite (en rouge) est sur la trajectoire.

## Calcul d'une destination à partir d'une zone {/* #destination */}

![Calcul des destinations par défaut pour chaque zone de dépôt](/img/cdr/paris/2024/info/arena-destinations.png)

La destination par défaut d'une zone est son **centre**. Si aller au centre implique une collision
avec les bords, la destination est adaptée au mieux selon les dimensions du robot.

On peut désactiver ce comportement en donnant à la main un **delta**. Le robot se rend alors sur le
segment entre sa position actuelle et le centre de la zone, à une distance delta de ce centre : avec
un delta positif, il parcourt delta de moins que pour aller au centre ; avec un delta négatif, il
parcourt delta de plus.

## MarsArena {/* #mars-arena */}

`MarsArena` est la modélisation de l'arène 2024 ; elle hérite d'`Arena`. Elle n'est pas
réutilisable telle quelle les années suivantes, mais c'est une bonne source d'inspiration.

:::tip
Implémentez des fonctions personnalisées pour définir l'ordre de navigation selon la distance des
zones et, si possible, selon les valeurs mesurées par les capteurs, en adaptant les fonctions de tri.
:::
