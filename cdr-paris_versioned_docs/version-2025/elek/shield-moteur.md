---
title: Shield moteur 2025
description: Nouvelle version du shield moteur, à base de module L298N, qui s'emboîte sur le shield Teensy et connecte les moteurs et les encodeurs de la base roulante.
sidebar_label: Shield moteur
sidebar_position: 3
tags: [cdr, paris, electronique, kicad, robot-principal]
---

:::note[Année estimée]
La page Notion de ce nouveau shield moteur n'est pas datée : elle est rattachée à 2024-2025 par
estimation (dernière modification en octobre 2024 ; c'est la version à L298N, alors que le rapport
élec 2023/24 évoquait un « nouveau shield moteur » qui n'avait pas été prêt à temps).
:::

Le shield moteur s'emboîte sur le [shield Teensy](./index.md#shield-teensy). Cette version intègre
un module **L298N** comme pont en H.

:::info[Ancienne version]
Le rapport élec 2024/25 reprend aussi, à l'identique, la description de l'ancien shield moteur
(même PCB, mêmes images) : elle est dans [l'archive 2023/2024](/cdr/paris/2024/elek/shield-moteur).
:::

## Schéma électronique {/* #schema */}

![Schéma électronique du shield moteur à L298N, avec les zones rouge, bleue, orange et verte](/img/cdr/paris/2025/elek/shield-moteur-schema.png)

- **Partie rouge** : alimentation et connexion du shield moteur au shield Teensy.
- **Partie bleue** : le module L298N, avec à gauche l'entrée des signaux de la Teensy et à droite la
  sortie vers les moteurs.
- **Partie orange** : les diodes de redressement des signaux PWM.
- **Partie verte** : les connexions des moteurs (puissance et encodeurs).

## Empreinte du PCB {/* #pcb */}

![Empreinte du PCB du shield moteur à L298N](/img/cdr/paris/2025/elek/shield-moteur-empreinte.png)

La carte s'emboîte sur le shield Teensy.
