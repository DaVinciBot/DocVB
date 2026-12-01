---
title: Shield moteur 2024
description: Shield qui s'emboîte sur le shield Teensy pour piloter les moteurs de la base roulante via un pont en H et des diodes de redressement.
sidebar_label: Shield moteur
sidebar_position: 3
tags: [cdr, paris, electronique, kicad, robot-principal]
---

:::note[Année estimée]
La page Notion « Shield Moteur » n'est pas datée : elle est rattachée à la saison 2023-2024 par
estimation (sous-page de l'ancienne page « Électronique »). Son contenu recoupe la section Shield
Moteur du rapport élec 2023/24, qui est daté et dont cette page reprend le texte.
:::

Le shield moteur s'emboîte par-dessus le [shield Teensy](./shield-teensy.md) et pilote les moteurs
de la base roulante.

## PCB et explication {/* #pcb */}

![PCB annoté du shield moteur, avec les zones bleue, verte et orange](/img/cdr/paris/2024/elek/shield-moteur-pcb.webp)

- **Partie bleue** : [pont en H](https://en.wikipedia.org/wiki/H-bridge), le driver qui contrôle
  les moteurs.
- **Partie verte** : diodes de redressement des signaux en sortie du driver.
- **Partie orange** : alimentation 5 V en provenance du shield Teensy.

Les condensateurs 1 et 2 stabilisent les tensions en provenance de la carte d'alimentation : le
premier le 12 V, le second le 5 V.

Le connecteur JST marqué TX/RX ne sert pas à grand-chose, mais il est là au cas où.

:::info[À documenter]
Le fonctionnement des pistes au niveau des diodes de redressement n'a pas été documenté ; le montage
a été validé en pratique sur le robot.
:::

## Schéma électronique {/* #schema */}

![Schéma électronique du shield moteur](/img/cdr/paris/2024/elek/shield-moteur-schema.png)

Le schéma est assez simple : au centre le pont en H, en haut les alimentations 5 V et 12 V, à droite
les diodes de redressement et à gauche les pin sockets.

## Points à améliorer {/* #ameliorations */}

- Le bloc pont en H et diodes de redressement peut être réduit : regarder du côté des modules
  industriels.
