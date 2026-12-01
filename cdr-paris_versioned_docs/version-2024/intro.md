---
title: Documentation CDR Paris 2023/2024
description: Archive de la documentation de l'équipe DaVinciBot Paris pour la Coupe de France de Robotique 2024 (thème plantes et panneaux solaires).
slug: intro
sidebar_label: Introduction
sidebar_position: 0
tags: [cdr, paris]
---

Archive de la documentation de la **Coupe de France de Robotique 2024** (saison 2023-2024) de l'équipe
DaVinciBot Paris (ESILV). Le thème de l'édition était l'agriculture : le robot devait **récolter et
déplacer des plantes** et **orienter des panneaux solaires** placés en bordure de table.

:::info[Une archive, pas la doc courante]
Ces pages décrivent le robot et le code **tels qu'ils étaient en 2023-2024**. Elles proviennent
de l'ancien espace Notion de l'équipe et ont été reprises telles quelles, à quelques corrections
près. Pour la saison en cours, utilisez le sélecteur de version en haut à droite.
:::

## Ce que contient cette archive {/* #contenu */}

| Partie                                     | Contenu                                                                                            |
| ------------------------------------------ | -------------------------------------------------------------------------------------------------- |
| [Électronique](./elek/index.md)            | Architecture électronique du robot, carte d'alimentation, shields Teensy et moteur, étage élec    |
| [Mécanique](./meca/rapport-meca.md)        | Base roulante, actionneurs, étage élec, toit et prototype de structure du calcul déporté          |
| [Informatique](./info/index.md)            | Organisation du dépôt, arène, lidar, Brain, websockets, Teensy, calcul déporté et stratégie       |
| [PAMIs](./pami/index.md)                   | Premiers PAMIs (ESP32-C3) : objectifs, rapport, choix des composants et PCB                      |

## Le robot de 2024 en bref {/* #robot-2024 */}

- Une **Raspberry Pi** exécute le code haut niveau en Python et communique en USB avec **deux
  Teensy** (base roulante et actionneurs) et un **lidar**.
- Une **carte d'alimentation** distribue le 5 V, le 12 V et le 15 V à partir d'une batterie
  lithium-ion 15 V, avec un bouton d'arrêt d'urgence en série.
- Les actionneurs : un bras pour tourner les panneaux solaires (« Joute Solaire »), une pince pour
  saisir les plantes (« Main de Dieu ») et un ascenseur entraîné par un moteur pas-à-pas.
- C'était aussi la première année des **PAMIs**, à base d'ESP32-C3.
