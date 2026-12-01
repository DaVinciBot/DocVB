---
title: Carte d'alimentation 2025
description: Carte d'alimentation du robot 2025 - zones 15 V, transition et 12 V, arrêt d'urgence limité aux actionneurs et module Power Delivery pour la Raspberry Pi 5.
sidebar_label: Carte d'alimentation
sidebar_position: 1
tags: [cdr, paris, electronique, kicad, robot-principal]
---

La carte d'alimentation distribue le courant issu de la batterie lithium-ion 15 V. Elle corrige
plusieurs défauts de la [carte de 2024](/cdr/paris/2024/elek/carte-alimentation) : l'arrêt d'urgence
ne coupe plus que les actionneurs, et la Raspberry Pi est alimentée par un module Power Delivery.

## Schéma du PCB {/* #pcb */}

![PCB de la carte d'alimentation 2025 avec ses zones 15 V, transition et 12 V](/img/cdr/paris/2025/elek/carte-alimentation-pcb.png)

La carte comporte trois zones : une **zone 15 V**, une **zone de transition** pour les buck
converters et une **zone 12 V**.

**Zone 15 V** :

- reçoit l'alimentation de la batterie (`Battery_IN1`) ;
- est connectée directement à l'interrupteur de démarrage (`Switch_ON/OFF1`) ;
- a deux sorties 15 V : une pour le lidar (`Lidar Outpout1`) et une autre (`15V_Outpout1`) ;
- est reliée directement à la carte Power Delivery qui alimente la Raspberry Pi (voir
  [plus bas](#power-delivery)).

**Zone de transition** :

- est connectée au bouton d'arrêt d'urgence (`Emergency_Stop1`) : quand il est déclenché, seuls les
  actionneurs 12 V et 5 V sont coupés ; la Raspberry Pi et la Teensy continuent de fonctionner ;
- a deux sorties : une vers le buck 12 V (`To_BC12V1`), une vers le buck 5 V (`To_BC5V1`). Le buck
  5 V va directement sur la [carte 5 V](./carte-5v-robot.md).

**Zone 12 V** :

- reçoit le 12 V du buck 12 V ;
- a des sorties pour les deux moteurs et pour d'éventuels actionneurs 12 V ;
- a deux condensateurs qui lissent la tension envoyée aux moteurs.

## Schéma électrique {/* #schema */}

![Schéma électrique de la carte d'alimentation 2025](/img/cdr/paris/2025/elek/carte-alimentation-schema.png)

On y retrouve les quatre zones : 15 V, transition, 12 V et la carte Power Delivery.

## Module Power Delivery {/* #power-delivery */}

Ce module corrige un problème de la Coupe 2024 : la Raspberry Pi passait en sous-tension (*low
voltage*) au lancement du robot.

Le module délivre en temps réel la puissance demandée par la Raspberry Pi, avec le protocole USB-C
PD 3.1. Il ne fournit cependant que **5 V / 3 A au maximum** : c'est moins que ce que demande la
Raspberry Pi 5 (5 V / 5 A), mais suffisant pour l'alimenter en continu.

:::warning[À garder en tête]
Le module ne couvre pas toute la puissance demandée par la Raspberry Pi 5 : à prendre en compte les
années suivantes. Voir aussi la [carte Power Delivery 5 V / 5 A](./power-delivery.md), conçue en
KiCad pour la Raspberry Pi 5.
:::

![Module Power Delivery 65 W](/img/cdr/paris/2025/elek/module-pd-65w.webp)

Pour en retrouver un, chercher « PD 65W Fast Charging Board ».
