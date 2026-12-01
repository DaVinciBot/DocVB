---
title: Teensy 2025
description: La Teensy 4.1 du robot 2025 - matériel, shield, flash depuis la Raspberry Pi, communication série et numéros de série des cartes.
sidebar_label: Teensy
sidebar_position: 1
tags: [cdr, paris, info, robot-principal, teensy]
---

:::note[Année estimée]
La page Notion « Teensy » n'est pas datée : elle est rattachée à 2024-2025 par estimation (section
« Situation Teensy 2025 » ; la page est plus ancienne et a été mise à jour jusqu'en novembre 2025).
:::

Carte utilisée : **Teensy 4.1** ([documentation PJRC](https://www.pjrc.com/store/teensy41.html)).

:::info[À documenter]
La section « Architecture actuelle au niveau des Teensy » de la page Notion est vide.
:::

## Matériel {/* #materiel */}

![Teensy 4.1](/img/cdr/paris/2025/info/teensy-1.webp)

![Teensy 4.1, autre vue](/img/cdr/paris/2025/info/teensy-2.webp)

### Shield

Empreinte :

![Empreinte du shield Teensy](/img/cdr/paris/2025/info/teensy-shield-empreinte.png)

![Shield Teensy](/img/cdr/paris/2025/info/teensy-shield.png)

La documentation électronique du shield est dans
[l'archive 2023/2024](/cdr/paris/2024/elek/shield-teensy).

## Logiciel {/* #logiciel */}

- On peut flasher la Teensy **depuis la Raspberry Pi**, sans rien débrancher : voir le
  [tutoriel de la saison en cours](/cdr/paris/2026/robot-principal/tutos/flasher-teensy).
- On lui envoie des commandes par la liaison série (port USB) depuis la Raspberry Pi, avec une
  bibliothèque de chaque côté : voir le [protocole Intercom](/cdr/paris/2024/info/intercom).

## Numéros de série {/* #numeros-de-serie */}

Ils servent à distinguer les cartes depuis la Raspberry Pi :

| Carte                                  | Numéro de série |
| -------------------------------------- | --------------- |
| Teensy base roulante                   | 12678590        |
| Teensy n° 2                            | 5092330         |
| Teensy nouvelle base roulante (robot)  | 12675800        |
| Teensy base roulante Boombot           | non renseigné   |
