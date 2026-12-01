---
title: Électronique du robot 2025
description: Architecture électronique du robot de la Coupe 2025 - alimentation, Raspberry Pi 5, Teensy, shields, carte 5 V et servos sur PCA9685.
sidebar_label: Architecture
sidebar_position: 0
tags: [cdr, paris, electronique, robot-principal, teensy]
---

Rapport électronique de la saison 2024-2025.

## Architecture électronique {/* #architecture */}

![Schéma de l'architecture électronique du robot 2025](/img/cdr/paris/2025/elek/architecture.png)

### Partie logique

- La [carte d'alimentation 2025](./carte-alimentation.md) alimente tous les composants à partir
  d'une batterie lithium-ion 15 V.
- La **Raspberry Pi 5** est alimentée en 5 V / 3 A par le **module Power Delivery** de la carte
  d'alimentation, via un câble USB.
- Le **lidar** est alimenté en 15 V par la carte d'alimentation et connecté en USB à la
  Raspberry Pi 5.
- Le **bouton marche/arrêt** contrôle l'alimentation globale (logique et moteurs), tandis que le
  **bouton d'arrêt d'urgence (BAU)** coupe uniquement les moteurs et les servomoteurs.

### Partie moteurs

- La **Teensy** calcule les positions et l'odométrie pour diriger les moteurs.
- Le [shield Teensy](#shield-teensy) adapte les tensions, grâce à des logic level shifters, pour la
  communication entre le pont en H (L298N) et la Teensy.
- Les moteurs sont alimentés en 12 V par la carte d'alimentation.
- Les encodeurs, les moteurs et le pont en H sont branchés sur le [shield moteur](./shield-moteur.md).
- La Teensy s'emboîte sur le shield Teensy, qui s'emboîte sur le shield moteur.

### Partie servomoteurs

- La Teensy réalise tous les calculs pour les servomoteurs.
- Le **PCA9685** est l'interface I2C qui contrôle les servomoteurs ; il est alimenté par la
  [carte 5 V](./carte-5v-robot.md).

## Les cartes {/* #cartes */}

| Carte                                           | Rôle                                                                                   |
| ----------------------------------------------- | -------------------------------------------------------------------------------------- |
| [Carte d'alimentation 2025](./carte-alimentation.md) | Distribue le courant de la batterie 15 V (zones 15 V, transition et 12 V) et alimente la Raspberry Pi via un module Power Delivery |
| [Carte 5 V](./carte-5v-robot.md)                | Alimentation 5 V du robot et driver du moteur pas-à-pas                                |
| [Shield moteur](./shield-moteur.md)             | Pont en H L298N, diodes de redressement, connexion des moteurs et des encodeurs        |
| [Carte Power Delivery](./power-delivery.md)     | Carte KiCad fournissant un rail 5 V / 5 A à la Raspberry Pi 5                          |
| [Motherboard des PAMIs](./motherboard-pami.md)  | Carte mère ESP32-S3 des PAMIs                                                          |

## Shield Teensy {/* #shield-teensy */}

Le shield Teensy est **le même qu'en 2024** : il permet à la Teensy, qui fonctionne en 3,3 V, de
communiquer avec des composants 5 V grâce à des logic level shifters. Sa documentation complète
(empreinte, schéma, connecteurs, logic level shifter) est dans
[l'archive 2023/2024](/cdr/paris/2024/elek/shield-teensy).
