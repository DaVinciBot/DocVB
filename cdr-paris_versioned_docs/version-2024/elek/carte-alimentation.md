---
title: Carte d'alimentation 2024
description: Carte d'alimentation du robot 2024 qui distribue le 5 V, le 12 V et le 15 V à partir d'une batterie 15 V, avec ses buck converters et ses points d'amélioration.
sidebar_label: Carte d'alimentation
sidebar_position: 1
tags: [cdr, paris, electronique, kicad, robot-principal]
---

La carte d'alimentation alimente correctement tous les composants du robot à partir d'une batterie
15 V. Elle s'insère dans l'[architecture électronique](./index.md) du robot 2024.

## PCB et explication {/* #pcb */}

![PCB annoté de la carte d'alimentation 2024, avec les zones orange, verte et bleue](/img/cdr/paris/2024/elek/carte-alimentation-pcb.webp)

La carte est alimentée par le bornier **Battery IN**, relié en série à l'**Emergency Kill** (bouton
rouge) qui sert d'interrupteur au robot.

- **Partie orange** : alimentation des ports 5 V (borniers **5V OUT**) par un buck converter
  (borniers **BC 5V**).
- **Partie verte** : fusibles des ports 15 V.
- **Partie bleue** : alimentation des ports 12 V (borniers **12V OUT**) par un buck converter
  (borniers **BC 12V**).

:::warning[Sens de branchement des buck converters]
Les borniers **IN** de la carte vont vers le connecteur **IN** du buck, et les connecteurs **OUT** du
buck vers les borniers **OUT** de la carte. C'est valable pour le 5 V comme pour le 12 V.
:::

Les deux condensateurs **C1** et **C2** stabilisent les sauts de tension qui surviennent de temps en
temps quand on alimente les moteurs.

Les remplissages rouges correspondent aux tensions (le +) :

- en haut à gauche : 5 V ;
- en bas à gauche : 12 V ;
- à droite : 15 V.

Le remplissage bleu correspond à la masse (GND).

:::danger[Vérifier le sens des borniers]
Tous les borniers ne sont pas montés dans le même sens sur toutes les cartes. Bien regarder avant de
connecter pour éviter les courts-circuits : c'est déjà arrivé plusieurs fois.
:::

## Schéma électronique {/* #schema */}

![Schéma électronique de la carte d'alimentation 2024](/img/cdr/paris/2024/elek/carte-alimentation-schema.png)

On remarque une séparation entre les borniers **BC IN** et **BC OUT** : c'est entre ces deux
borniers qu'on connecte les buck converters.

## Composants {/* #composants */}

### Buck converter

- Régulateur abaisseur ajustable **LM2596S-ADJ** (3 A, boîtier TO-263 dans KiCad).
- Dimensions du module : 65 × 39 mm (L × l).
- Documentation : [datasheet LM2596 (Texas Instruments)](https://www.ti.com/lit/ds/symlink/lm2596.pdf)
  et [schéma d'un module buck sans LED ni connecteurs](https://electronicshub.pk/wp-content/uploads/2020/07/LM2596-datasheet.pdf).

### Traco

- Convertisseur DC-DC de la série **TEN 40N** :
  [datasheet](https://www.mouser.fr/datasheet/2/687/ten40n_datasheet-3049821.pdf).

## Points à améliorer {/* #ameliorations */}

- Séparer la partie logique de la partie moteurs/servomoteurs.
- Appliquer le bouton d'arrêt d'urgence uniquement à la partie moteurs/servomoteurs.

La [carte d'alimentation de la saison suivante](/cdr/paris/2025/elek/carte-alimentation) reprend
ces deux points.
