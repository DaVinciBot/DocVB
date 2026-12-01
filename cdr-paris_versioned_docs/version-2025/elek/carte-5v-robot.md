---
title: Carte 5 V du robot 2025
description: Carte qui distribue le 5 V du robot 2025 (Raspberry Pi, servos, écran, shield moteur) et porte le driver A4988 du moteur pas-à-pas.
sidebar_label: Carte 5 V
sidebar_position: 2
tags: [cdr, paris, electronique, kicad, robot-principal]
---

La carte 5 V gère l'alimentation 5 V du robot ainsi que le moteur pas-à-pas.

## Schéma du PCB {/* #pcb */}

![PCB de la carte 5 V du robot 2025](/img/cdr/paris/2025/elek/carte-5v-pcb.png)

L'élément principal est le **driver A4988**, qui contrôle le moteur pas-à-pas :

- il reçoit les signaux de commande de la Teensy (`Teensy1`) ;
- il pilote le moteur pas-à-pas (`Moteurs1`) en lui fournissant le courant nécessaire.

### Partie 5 V

L'alimentation vient du buck 5 V de la [carte d'alimentation](./carte-alimentation.md)
(`To_BC5V1`), qui arrive par le port `FromBC5V1` en haut de la carte. Le courant est réparti vers :

- la Raspberry Pi 5 (`ToRasp1`) ;
- le module I2C (`ToI2C1`) qui alimente les servomoteurs ;
- la broche VDD du driver A4988 (broche 2), qui a besoin de 5 V pour sa logique ;
- le shield moteur (`ToShieldMoteur1`) ;
- l'écran (`ToEcran1`), pour soulager la Raspberry Pi qui serait sinon seule à l'alimenter ;
- deux connecteurs JST supplémentaires (`JST1` et `JST2`), en réserve.

### Partie 12 V

- L'alimentation vient du buck 12 V de la carte d'alimentation (`To_BC12V1`), par le port `12Vin1`.
- Le courant passe par un condensateur qui stabilise la tension (nécessaire à partir de 12 V).
- Il arrive sur la broche VMOT du driver A4988, qui a besoin de 12 V pour alimenter le moteur.

## Schéma électrique {/* #schema */}

![Schéma électrique de la carte 5 V du robot 2025](/img/cdr/paris/2025/elek/carte-5v-schema.png)
