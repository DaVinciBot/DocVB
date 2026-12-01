---
title: Références du règlement pour le calcul déporté
description: Couleurs RAL des éléments de jeu, identifiants ArUco du règlement 2026 et liste des données que le calcul déporté doit transmettre aux robots.
sidebar_label: Références règlement
sidebar_position: 4
tags: [cdr, paris, info, calcul-deporte, vision]
---

Données de référence tirées du règlement Eurobot 2026, utilisées par la détection du calcul déporté
(voir le module [`src/detector/`](./modules.md#detector)).

## Couleurs des éléments {/* #couleurs */}

| Couleur     | RAL          | CMJN                   | RVB          |
| ----------- | ------------ | ---------------------- | ------------ |
| Bleu        | RAL 5017 mat | 100 %, 60 %, 0 %, 10 % | 0, 91, 140   |
| Jaune       | RAL 1023 mat | 0 %, 25 %, 100 %, 0 %  | 247, 181, 0  |
| Caisse vide | RAL 9017 mat | 50 %, 30 %, 50 %, 100 % | 42, 41, 42  |

## Identifiants ArUco {/* #aruco */}

| Éléments                                | ArUco    |
| --------------------------------------- | -------- |
| Équipe bleue                            | 1 à 5    |
| Équipe jaune                            | 6 à 10   |
| Aire de jeu et ses éléments             | 11 à 50  |
| Référence de l'aire de jeu (600, 1400)  | 20       |
| Référence de l'aire de jeu (2400, 1400) | 21       |
| Référence de l'aire de jeu (600, 600)   | 22       |
| Référence de l'aire de jeu (2400, 600)  | 23       |
| Caisse bleue                            | 36       |
| Caisse jaune                            | 47       |
| Caisse vide                             | 41       |
| Réservés à l'équipe bleue               | 51 à 70  |
| Réservés à l'équipe jaune               | 71 à 90  |

Les quatre ArUcos de référence (20 à 23) servent au calcul de l'homographie qui projette les
détections dans le repère de la table.

## Ce que doit transmettre le calcul déporté {/* #donnees */}

Liste établie en début de saison (octobre-novembre 2025) :

- la position du robot principal ;
- la position des PAMIs ;
- la position de l'adversaire, sa vitesse et sa direction ;
- le nombre et la position des caisses de noisettes de chaque couleur (bleue, jaune, sur la tranche)
  par zone ;
- éventuellement la position en 3D de chaque caisse, car certaines peuvent être sur la tranche.

Ce qui est réellement transmis en fin de saison est décrit dans le
[protocole LoRa](../../transverse/protocole-lora.md).
