---
title: Shield Teensy 2024
description: Shield qui permet à une Teensy 3,3 V de piloter des composants 5 V (servos, pont en H, écran) grâce à des logic level shifters.
sidebar_label: Shield Teensy
sidebar_position: 2
tags: [cdr, paris, electronique, kicad, teensy, robot-principal]
---

:::note[Année estimée]
La page Notion « Shield Teensy » n'est pas datée : elle est rattachée à la saison 2023-2024 par
estimation (sous-page de l'ancienne page « Électronique »). Son contenu recoupe la section Shield
Teensy du rapport élec 2023/24, qui est daté et dont cette page reprend le texte.
:::

Le shield Teensy permet de connecter des composants en **5 V** (servos, pont en H, écran, ...) à la
Teensy, qui fonctionne en **3,3 V**, et de communiquer avec eux.

:::note[Contenu non exportable]
La page Notion d'origine commence par un objet intégré (probablement le projet KiCad) qui n'a pas
pu être exporté. Voir la
[page Notion « Shield Teensy »](https://app.notion.com/p/87b3d08b8ab94a35854c8670a113c0d4).
:::

## PCB et explication {/* #pcb */}

![Empreinte du shield Teensy : Teensy au centre, pass-through 3,3 V et logic level shifters](/img/cdr/paris/2024/elek/shield-teensy-empreinte.png)

La **Teensy** est placée au milieu avec un **pass-through** en 3,3 V, puis les **logic level
shifters** qui permettent de **connecter du 5 V** à la Teensy. Le pass-through permet de connecter
d'éventuelles broches en 3,3 V.

Connecter le connecteur JST **BC1** à l'alimentation 5 V et les broches **BC2** au
[shield moteur](./shield-moteur.md), en l'emboîtant normalement (ce n'est pas le cas sur le robot à
cause d'un problème de dimensions).

La Teensy n'est pas soudée directement sur le shield : elle s'emboîte dans une rangée de
pin sockets.

:::warning[Connecteur BC1 au pas de 2 mm]
Le connecteur JST **BC1** est au pas de **2 mm**, et non de 2,54 mm comme la plupart des JST.
:::

## Schéma électronique {/* #schema */}

![Schéma électronique du shield Teensy](/img/cdr/paris/2024/elek/shield-teensy-schema.png)

## Logic level shifter {/* #logic-level-shifter */}

Ce montage, composé d'un transistor et de deux résistances, transforme un signal 3,3 V en 5 V et
inversement.

![Schéma d'un logic level shifter à transistor](/img/cdr/paris/2024/elek/logic-level-shifter.png)

Fonctionnement détaillé :
[Logic Level Converter - How it Works?](https://electrocredible.com/logic-level-converter-circuit-schematic-working/)
