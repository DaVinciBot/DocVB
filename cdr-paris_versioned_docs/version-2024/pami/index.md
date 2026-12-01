---
title: PAMIs 2024
description: Objectifs, architecture et ressources des premiers PAMIs de l'équipe Paris (ESP32-C3) pour la Coupe 2024.
sidebar_label: Vue d'ensemble
sidebar_position: 0
tags: [cdr, paris, pami, esp32, robotique]
---

import DownloadButton from '@site/src/components/DownloadButton';

La saison 2023-2024 est la **première année des PAMIs** (petits robots autonomes) pour l'équipe
Paris. Cette page rassemble les objectifs fixés en début de saison, l'architecture prévue et les
ressources réunies pour la conception.

| Page                                              | Contenu                                                                  |
| ------------------------------------------------- | ------------------------------------------------------------------------ |
| [Rapport PAMIs 2023/24](./rapport.md)             | Ce qui a réellement été construit et codé pour la Coupe                  |
| [Choix des composants](./choix-composants.md)     | Justification de chaque composant, avec le retour d'expérience           |
| [PCB des PAMIs](./pcb.md)                         | Cahier des charges, nomenclatures et défauts du PCB conçu pendant l'année |

## Objectifs de départ {/* #objectifs */}

Fixés en décembre 2023 :

- Faire une base directement en PCB, pour avoir le moins de poids possible, avec le format le plus
  petit possible.
- Placer un maximum de PAMIs dans la zone de départ de 150 × 450 mm :
  - plus il y a de PAMIs, plus on a de chances d'atteindre les fleurs si les PAMIs fonctionnent sans
    tête (orientation de départ, puis tout droit, avec arrêt en cas d'obstacle) ;
  - plus le poids et la taille sont faibles, plus les PAMIs sont maniables et agiles (peu d'inertie,
    donc accélérations, freinages et virages plus rapides) ;
  - cela donne une base et de l'expérience pour les années suivantes sur la taille minimale d'un
    robot réalisable.
- Ne pas viser 1000 fonctionnalités la première année, mais un design simple (sans évitement, sans
  odométrie si besoin) qui prépare le terrain pour les années suivantes.
- Dimensions : le plus proche possible de 6 × 6 cm, pour en placer le plus possible (14 au maximum).

## Architecture prévue {/* #architecture */}

![Architecture prévue des PAMIs autour de l'ESP32-C3](/img/cdr/paris/2024/pami/architecture-prevue.png)

<DownloadButton href="/files/cdr/paris/2024/pami/architecture-pami-esp32c3.xmind" icon="🧠" size="md" variant="secondary">
  Carte mentale de l'architecture (XMind)
</DownloadButton>

L'architecture réellement utilisée à la Coupe est décrite dans le [rapport](./rapport.md#electronique).

## Ressources matériel {/* #ressources */}

- **Roues** : [roue aluminium de 30 mm (GTF Robots)](https://gtfrobots.com/product/30mm-diameter-3mm-hole-size-aluminum-robot-wheel/),
  ou les roues silicone [JSUMO](https://www.jsumo.com/wheels).
- **Microcontrôleur** : [Seeed Studio XIAO ESP32-C3](https://www.gotronic.fr/art-carte-xiao-esp32c3-35643.htm).
- **Moteurs** : [moteurs droits](https://fr.aliexpress.com/item/33022320164.html) ou
  [moteurs à renvoi d'angle](https://fr.aliexpress.com/item/1005004985367695.html).
- **Capteurs infrarouges** : [récepteur TSSP77038](https://www.mouser.fr/ProductDetail/78-TSSP77038TT)
  et [émetteur TSAL6200](https://www.mouser.fr/ProductDetail/782-TSAL6200).
- **Driver moteurs** : [TB6612FNG](https://www.mouser.fr/ProductDetail/Toshiba/TB6612FNGC8EL).
- **Encodeurs** : [encodeur magnétique AS5048B](https://www.mouser.fr/ProductDetail/ams-OSRAM/AS5048B-HTSP).
- Batteries lithium 3,7 V, leur chargeur, et des connecteurs JST miniatures.

### Projets de mini-robots pour s'inspirer

- [Vidéo 1](https://www.youtube.com/watch?v=OIdMkZyhx7E&t=405s) et
  [vidéo 2](https://www.youtube.com/watch?v=PsZszv4qHu4)
- [Robbus Kidsy (GrabCAD)](https://grabcad.com/library/robot-educacional-robbus-kidsy-1)
- [Two-Wheel Robot (Instructables)](https://www.instructables.com/Two-Wheel-Robot-Design-Simulate/) :
  l'écran LCD au-dessus des moteurs est une idée intéressante.
- [Mushak, micromouse demi-taille (PCBWay)](https://www.pcbway.com/project/shareproject/Mushak_A_half_size_micromouse_f1889e61.html) :
  un design complet et soigné.

### Dimensionner les moteurs

- [10 steps to choosing the right motors for your robotic project](https://medium.com/husarion-blog/10-steps-to-choosing-the-right-motors-for-your-robotic-project-bf5c4b997407)
