---
title: Électronique du robot 2024
description: Architecture électronique du robot de la Coupe 2024 (alimentation, Raspberry Pi, Teensy, moteurs, servos) et repérage de l'étage élec.
sidebar_label: Architecture
sidebar_position: 0
tags: [cdr, paris, electronique, robot-principal, teensy]
---

Rapport électronique de la saison 2023-2024. Les cartes sont détaillées dans des pages dédiées :
[carte d'alimentation](./carte-alimentation.md), [shield Teensy](./shield-teensy.md) et
[shield moteur](./shield-moteur.md).

## Architecture électronique {/* #architecture */}

![Schéma de l'architecture électronique du robot 2024 : batterie, carte d'alimentation, Raspberry Pi, Teensy, shields, moteurs et servos](/img/cdr/paris/2024/elek/architecture.png)

L'architecture du robot est assez simple.

### Partie logique

- Une **carte d'alimentation** alimente tous les composants à partir d'une batterie lithium-ion
  15 V.
- Une **Raspberry Pi** est alimentée en 5 V sur le port USB-C (simple alimentation, sans
  négociation USB-C). Elle communique en USB avec les deux Teensy et le lidar, et fournit
  l'alimentation 3,3 V des Teensy par un câble micro-USB. Un **jack** (tirette) est aussi connecté à
  la Raspberry Pi pour démarrer les matchs.
- Le **lidar** est alimenté en 15 V directement par la carte d'alimentation et connecté en USB à la
  Raspberry Pi.

### Partie moteur

- La **Teensy 1** est alimentée par un câble micro-USB depuis la Raspberry Pi et branchée sur un
  [shield Teensy](./shield-teensy.md), lui-même connecté (par l'arrière, voir le schéma) à un
  [shield moteur](./shield-moteur.md). Ce dernier alimente la partie 5 V du shield.
- Le shield moteur contient un **pont en H** commandé par la Teensy, qui délivre un signal PWM aux
  moteurs en passant par des diodes de redressement (« Bridge » sur le schéma). Les **encodeurs** y
  sont aussi connectés et communiquent avec la Teensy par interruptions. Le shield est alimenté en
  5 V par la carte d'alimentation (partie logique) et reçoit du 12 V pour les moteurs.
- Les **moteurs** sont alimentés en 12 V par le shield moteur. Pour simplifier, le schéma les montre
  alimentés directement par la carte d'alimentation en 12 V.
- Les **encodeurs** sont alimentés en 5 V par la carte d'alimentation.

### Partie servomoteurs

- Une **carte d'alimentation 5 V** dédiée regroupe toute l'alimentation des servos. Elle alimente
  les servos et le shield de la deuxième Teensy.
- La **Teensy 2** est alimentée par un câble micro-USB depuis la Raspberry Pi et branchée sur un
  shield Teensy alimenté en 5 V par la carte d'alimentation 5 V.
- Les servos des actionneurs **Joute Solaire** (bras pour les panneaux solaires) et **Main de Dieu**
  (pour saisir les plantes) sont connectés en 5 V à la carte d'alimentation 5 V et à la Teensy 2.
- Le **moteur pas-à-pas de l'ascenseur** est piloté par un driver (voir
  [plus bas](#driver-stepper)) connecté en 5 V à la carte d'alimentation 5 V et à la Teensy 2. Le
  moteur pas-à-pas est alimenté en 12 V par la carte d'alimentation.

## Étage élec {/* #etage-elec */}

Schémas pour se repérer sur l'étage élec. Pour le montage, voir le rapport méca.

![Vue d'ensemble de l'étage élec](/img/cdr/paris/2024/elek/etage-elec-vue-ensemble.webp)
_Vue d'ensemble._

![Étage élec vu de dessus](/img/cdr/paris/2024/elek/etage-elec-dessus.webp)
_Vue de dessus._

![Étage élec vu de dessous](/img/cdr/paris/2024/elek/etage-elec-dessous.webp)
_Vue de dessous._

### Ensemble shield moteur et Teensy 1

![Emboîtement du shield moteur sur le shield Teensy](/img/cdr/paris/2024/elek/emboitement-shields.webp)
_Emboîtement des cartes._

![Détail du shield Teensy monté](/img/cdr/paris/2024/elek/detail-shield-teensy.webp)
_Détail du shield Teensy._

![Détail du shield moteur monté](/img/cdr/paris/2024/elek/detail-shield-moteur.webp)
_Détail du shield moteur._

:::note
Les photos montrent l'**ancien shield moteur** (même fonctionnement, plus petit, avec moins de
broches disponibles). Le nouveau n'a pas pu être réalisé à temps à cause de livraisons tardives.
:::

### Ascenseur

![Câblage de l'ascenseur](/img/cdr/paris/2024/elek/ascenseur.png)
_Détail de l'ascenseur._

## Driver du moteur pas-à-pas de l'ascenseur {/* #driver-stepper */}

![Carte driver du moteur pas-à-pas](/img/cdr/paris/2024/elek/driver-stepper.png)

Le driver contrôle la puissance envoyée au moteur pas-à-pas. Un moteur pas-à-pas possède des
électroaimants placés autour d'un rotor aimanté : en les activant tour à tour, on attire le rotor
vers des positions successives pour le faire tourner.

Câblage :

- les **fils jaunes** sur les broches **1A et 1B**, les **fils verts** sur **2A et 2B** ;
- **5 V** sur **VDD** pour la partie logique, **12 V** sur **VMOT** pour le moteur ;
- les broches **13 et 14** de la Teensy sur **STEP** et **DIR** : STEP donne le nombre de pas à
  effectuer, DIR le sens de rotation ;
- la broche **15** de la Teensy sur **ENABLE**.

:::warning[ENABLE est actif à l'état bas]
Mettre **ENABLE à HIGH désactive le driver**. On le laisse désactivé la plupart du temps pour éviter
qu'il chauffe, et on l'active seulement quand on veut utiliser le moteur.
:::
