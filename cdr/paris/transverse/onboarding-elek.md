---
title: Onboarding de l'équipe élec
description: Le parcours d'arrivée dans l'équipe élec de la CDR Paris - lire le rapport de la saison passée, poser des questions, se former, premières tâches et conseils pour l'année.
sidebar_label: Onboarding élec
sidebar_position: 9
tags: [cdr, paris, electronique]
---

Ce guide vous accompagne dans l'électronique de la CDR. Elle peut paraître compliquée au premier
abord, mais avec un peu d'aide elle l'est beaucoup moins. L'objectif est de vous éviter de tout
apprendre de zéro pour faire fonctionner l'électronique du robot.

:::note
Rédigé pour la rentrée 2025 : « la saison dernière » désigne ici la saison 2024-2025.
:::

## Étape 1 : lire le rapport de la saison dernière {/* #etape-1 */}

Lisez le [rapport élec 2024/2025](/cdr/paris/2025/elek/). Vraiment. Au moins tout ce qui est rempli.

Ce qu'il faut en retenir :

- Une **carte d'alimentation** centrale alimente les moteurs, le lidar et les autres cartes, dont la
  Raspberry Pi et les Teensy.
- La **Raspberry Pi** est le cerveau logique du robot.
- Deux **Teensy** (microcontrôleurs) gèrent les actionneurs et les moteurs. Elles sont montées sur un
  **shield Teensy**, qui adapte les signaux entre le 5 V des éléments du shield (écran, pont en H,
  servos) et le 3,3 V des Teensy. La différence entre les deux :
  - l'une est montée sur un **shield moteur**, qui envoie le bon signal aux moteurs grâce à un pont
    en H et récupère les données des encodeurs (la distance réellement parcourue) ;
  - l'autre est seulement sur son shield Teensy et pilote tous les autres servomoteurs.
- Une **carte 5 V** distincte alimente différentes parties du robot ; elle sert surtout à rendre les
  branchements plus propres.

Pour consulter les cartes dans KiCad, demandez-les au référent élec.

En plus du rapport, regardez le robot : dévissez le bouton d'arrêt d'urgence puis le toit pour voir
l'étage élec. C'est un peu dense, mais tout est étiqueté pour rester lisible.

## Étape 2 : poser des questions {/* #etape-2 */}

Vous avez tout compris du rapport et du robot ? Parfait, passez à l'étape 3.

Sinon, et c'est tout à fait normal, demandez des explications au référent élec.

## Étape 3 : se former {/* #etape-3 */}

Ce qu'il faut savoir faire en électronique pour la CDR :

- souder des fils ;
- souder des composants traversants (THT) ;
- souder des composants montés en surface (CMS) ;
- concevoir des PCB avec KiCad (voir les [tutoriels PCB](/tutorials/pcb-design/)) ;
- manipuler des câbles (souder, dénuder, brancher) ;
- sertir des cosses ;
- fabriquer un PCB avec la graveuse de l'atelier (optionnel mais très utile) ;
- programmer avec Arduino (optionnel mais utile) ;
- déboguer un circuit électronique (très utile).

Il vous manque une compétence ? Adressez-vous au référent élec ou au responsable formation.

## Étape 4 : les premières tâches {/* #etape-4 */}

Quelques tâches pour bien commencer la saison (certaines n'avaient pas pu être faites la saison
précédente) :

- revoir en profondeur les Teensy et leurs shields, qui commencent à dater ;
- commencer à revoir la carte d'alimentation pour la mettre à jour, notamment pour intégrer la
  [carte Power Delivery](./elek/power-delivery.md) et les actionneurs ; réfléchir aussi à passer le
  robot en 12 V avec une batterie de perceuse ou à rester en 15 V ;
- commencer à travailler sur les PAMIs (un gros objectif) ;
- réfléchir à l'intégration des nouveaux actionneurs.

## Conseils pour l'année {/* #conseils */}

- **Réfléchissez vite aux actionneurs**, avec la méca : c'est le cœur du robot et de la compétition.
- **Communiquez activement avec les deux autres pôles** : vous dépendez les uns des autres.
- En décembre, la base roulante devrait fonctionner : il faudra y déplacer moteurs et encodeurs. Deux
  options : déplacer les cartes (l'ancien robot ne sera alors plus utilisable, donc à faire dès que la
  base roulante est prête côté méca), ou recommander des cartes. Dans tous les cas, le plus tôt est le
  mieux.
- **Commandez en avance** : les cartes et les composants mettent du temps à arriver.
- Sans électronique, l'info ne peut pas tester : chaque fois que l'élec bouge, l'info prend du
  retard. Là encore, le plus tôt est le mieux.
- **Posez des questions.**

Bienvenue à la CDR !
