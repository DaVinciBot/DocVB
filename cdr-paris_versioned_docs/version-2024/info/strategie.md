---
title: Stratégie 2024
description: Table de jeu, barème de points, stratégie de navigation par liste de points et convention de repère utilisées par le code de la Coupe 2024.
sidebar_label: Stratégie
sidebar_position: 10
tags: [cdr, paris, info, robot-principal]
---

## Table {/* #table */}

![Plan de la table de jeu 2024](/img/cdr/paris/2024/info/strategie-table-1.webp)

![Autre vue de la table de jeu 2024](/img/cdr/paris/2024/info/strategie-table-2.png)

## Points {/* #points */}

Maximum de points possible : 180 (plantes) + 30 (panneaux solaires) + 60 (PAMIs) = **270**.

![Barème des points de la Coupe 2024](/img/cdr/paris/2024/info/strategie-points.png)

## Stratégie {/* #strategie */}

La stratégie est une liste de tuples, chacun composé d'un point et d'un identifiant d'action. Le
robot se rend au premier point ; une fois arrivé, il exécute la fonction correspondant à
l'identifiant, puis passe au point suivant.

Si le robot détecte un obstacle, il interrompt son déplacement jusqu'à ce que l'obstacle s'en aille,
puis reprend sa navigation (voir [lidar](./lidar.md#collisions)). Les objets hors de la table ne sont
pas exclus de la navigation : le seuil de détection doit donc être bas.

## Convention de repère {/* #convention */}

- Origine : en haut à gauche.
- x : du haut vers le bas.
- y : de gauche à droite.

Identifiants des zones :

![Identifiants des zones de la table 2024](/img/cdr/paris/2024/info/strategie-zones.webp)

Rectangle :

![Convention de définition d'un rectangle dans le repère de la table](/img/cdr/paris/2024/info/strategie-rectangle.png)

:::warning
Si cette convention n'est pas respectée, le code ne fonctionnera pas.
:::

La [checklist avant chaque match](/cdr/paris/2026/transverse/checklist-coupe#avant-match), rédigée
cette saison, est désormais dans la documentation transverse.
