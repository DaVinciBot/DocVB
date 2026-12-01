---
title: Choix des composants des PAMIs 2024
description: Pourquoi chaque composant des PAMIs 2024 a été choisi (microcontrôleur, moteurs, driver, batterie, capteurs, encodeurs, régulateur, roue folle) et ce qu'il en est ressorti à la Coupe.
sidebar_label: Choix des composants
sidebar_position: 2
tags: [cdr, paris, pami, esp32, electronique]
---

import DownloadButton from '@site/src/components/DownloadButton';

:::note[Année estimée]
Les pages Notion « Choix … » ne sont pas datées : elles sont rattachées à 2023-2024 par estimation
(sous-pages de la page PAMI de cette saison, qui décrivent le PAMI à ESP32-C3). Certaines ont été
retouchées en 2024-2025.
:::

Cette page regroupe les justifications rédigées pendant la conception des premiers PAMIs. Chaque
section se termine par le **retour d'expérience** tiré du [rapport PAMIs 2023/24](./rapport.md) :
plusieurs choix n'ont finalement pas été tenus à la Coupe.

## Microcontrôleur {/* #microcontroleur */}

Contraintes :

- **le plus petit format possible, en module de développement** (il faut pouvoir prototyper avant de
  l'intégrer à notre propre PCB) ;
- une tension d'entrée inférieure à 3,7 V serait un plus ;
- un module de communication sans fil intégré (Bluetooth, Wi-Fi, Zigbee, ...).

Choix : le plus petit module de développement avec Bluetooth, la
[Seeed Studio XIAO ESP32-C3](https://www.gotronic.fr/art-carte-xiao-esp32c3-35643.htm).

:::warning[Retour d'expérience]
Trop peu de broches et un téléversement difficile : « nous ne referions pas ce choix ». Le PCB
suivant passe à l'ESP32-S3 (voir [PCB des PAMIs](./pcb.md)).
:::

## Moteurs {/* #moteurs */}

Hypothèses de dimensionnement :

- poids approximatif du robot : 1,5 kg (3 kg avec la marge de sécurité) ;
- vitesse maximale voulue : 1,5 m/s ;
- diamètre des roues : 3 cm.

Vitesse de rotation des roues à la vitesse maximale :

$$
N_r = \frac{V_{max} \times 60}{\pi D_r} = \frac{1{,}5 \times 60}{\pi \times 0{,}03} \approx 955 \text{ tr/min}
$$

Force de traction pour déplacer la masse : $F_t = M g = 3 \times 9{,}81 \approx 29{,}4$ N.

Couple nécessaire par moteur :

$$
T_r = \frac{1}{2} \times \frac{D_r}{2} \times F_t = \frac{1}{2} \times \frac{0{,}03}{2} \times 29{,}4 \approx 0{,}22 \text{ N·m}
$$

Moteurs choisis : 3 V, 1000 tr/min, couple de décrochage de **0,01569 N·m**.

:::note[Contenu non exportable]
Un bloc synchronisé de la page Notion n'a pas pu être exporté. Voir la
[page Notion « Explication choix moteurs »](https://app.notion.com/p/bc697fc25b0c4d37b75e162d65d8a0cd).
:::

Poids maximal admissible avec ces moteurs :

$$
P_m = T_r \times \frac{2}{D_r} \times 2 \times \frac{1}{9{,}81} = 0{,}01569 \times \frac{2}{0{,}03} \times 2 \times \frac{1}{9{,}81} \approx 0{,}106 \text{ kg}
$$

soit **0,212 kg** pour deux roues : les moteurs sont nettement sous-dimensionnés par rapport aux
hypothèses de départ.

:::warning[Retour d'expérience]
À la Coupe, des moteurs plus lents mais plus coupleux auraient évité les manques de puissance au
démarrage.
:::

## Driver moteurs {/* #drivers */}

Contraintes :

- piloter les moteurs avec une tension d'entrée d'au plus 3,7 V ;
- le plus petit format possible.

Non retenus :

- **L293D** et **L298N** : inadaptés en dessous de 4,5 V. Un driver délivre moins de courant en
  dehors de sa plage de fonctionnement : il est important d'y rester si on veut que le PAMI avance.
  Voir la [comparaison L293D / L298N](https://robu.in/what-is-the-difference-between-l293d-and-l298n-motor-driver/).
- **[DRV8833](https://www.mouser.fr/ProductDetail/Texas-Instruments/DRV8833PWPR)** : driver
  intéressant utilisé dans le projet Mushak. Il délivre au plus 2 A par canal contre 3,2 A pour le
  TB6612FNG, mais cet argument ne tient pas : les moteurs consomment au plus 0,98 A.

Retenu : **[TB6612FNG](https://www.mouser.fr/ProductDetail/Toshiba/TB6612FNGC8EL)**, repéré dans
[cette vidéo](https://youtu.be/PVyAcgYkzDs). Pour aller plus loin :
[TB6612FNG, mieux que le L298N](https://www.hackster.io/news/tb6612fng-motor-driver-better-than-the-l298n-7499a7574e63).

## Batterie {/* #batterie */}

Contraintes : le plus petit format et le plus léger possible. Toutes les batteries de plus de 3,7 V
étaient trop grosses et trop lourdes : le choix s'est porté sur une batterie lithium 3,7 V.

:::warning[Retour d'expérience]
Une pile 9 V a finalement été utilisée à la Coupe, faute de sac de protection lithium assez petit
(voir [rapport](./rapport.md#electronique)).
:::

## Capteurs de distance {/* #capteurs-distance */}

### Pourquoi un émetteur et un récepteur sur un PCB maison

- Probablement moins cher que d'acheter un capteur tout fait.
- Bien plus intéressant à concevoir pour l'équipe élec.
- En solution de repli si la version maison ne fonctionne pas :
  [capteur de distance infrarouge 20-150 cm](https://www.otronic.nl/fr/capteur-de-distance-infrarouge-20-150cm.html).

### Pourquoi le récepteur TSSP77038

Récepteurs écartés : **BPV10NF** et **TSSP4P38**. Ils mettent trop de temps à se stabiliser entre
deux lectures (voir le bas de la page 1 de *TSSP4P38 explained* et le premier paragraphe de
*TSSP4056 vs TSSP4P38*, ci-dessous). La plupart des récepteurs ne conviennent pas à une mesure de
distance précise, mais le **TSSP77038** si : il mesure la position d'une cible qui se déplace à
1,4 m/s avec une précision de 3 à 4 cm. Les options écartées n'étaient d'ailleurs pas sensiblement
moins chères.

<DownloadButton href="/files/cdr/paris/2024/pami/tssp4p38-explications.pdf" icon="📄" size="md" variant="secondary">
  TSSP4P38 explained (PDF)
</DownloadButton>

<DownloadButton href="/files/cdr/paris/2024/pami/tssp4056-vs-tssp4p38.pdf" icon="📄" size="md" variant="secondary">
  TSSP4056 vs TSSP4P38 (PDF)
</DownloadButton>

### Pourquoi l'émetteur TSAL6200

L'émetteur **SFH4554** (850 nm) a été écarté : il n'était pas moins cher et sa longueur d'onde ne
correspond pas au récepteur. Le **TSAL6200** (940 nm, 72 mW/sr, ±17°) est un bon choix.

Retenus :

- [émetteur IR TSAL6200](https://www.mouser.fr/ProductDetail/782-TSAL6200) ;
- [récepteur IR TSSP77038](https://www.mouser.fr/ProductDetail/78-TSSP77038TT).

Défis identifiés pour la suite :

- générer les impulsions à 38 kHz pour le TSAL6200 sans trop solliciter l'ESP32-C3 (cela semble
  faisable) : voir [cette discussion](https://www.edaboard.com/threads/generating-40khz-pulses-with-a-microcontroller.156630/) ;
- choisir les bons composants CMS pour le PCB des capteurs.

Ressource : [vidéo sur les capteurs laser et IR](https://www.youtube.com/watch?v=DlG6LY84MUU).

:::warning[Retour d'expérience]
Le PCB des capteurs n'ayant pas été reçu à temps, des **TCRT5000** (portée inférieure à 3 cm) ont
été utilisés à la Coupe.
:::

## Encodeurs {/* #encodeurs */}

Contraintes : le format avant tout, idéalement sans dépasser l'entraxe du PAMI.

Retenu : l'**encodeur magnétique
[AS5048B](https://www.mouser.fr/ProductDetail/ams-OSRAM/AS5048B-HTSP)**, compact, avec une
résolution annoncée de 0,0219° (qui paraissait presque trop belle).

Non retenus :

- un [encodeur optique incrémental Kübler](https://fr.farnell.com/kuebler/05-2400-1122-1024/codeur-incremental-1024ppr-2400/dp/4729535) ;
- le [kit moteur encodeur FIT0450](https://www.gotronic.fr/art-kit-moteur-encodeur-fit0450-27583.htm) :
  16 impulsions par tour, soit une résolution de 1920 et 360/1920 = 0,1875° par pas, bien moins fin
  que l'encodeur magnétique.

:::warning[Retour d'expérience]
À la Coupe, les PAMIs n'avaient finalement pas d'encodeurs : pas assez de broches sur l'ESP32-C3.
:::

## Régulateur de tension {/* #regulateur */}

Ressources sur les régulateurs linéaires (LDO) :

- [Voltage regulators (Circuit Basics)](https://www.circuitbasics.com/voltage-regulators/) ;
- une référence : [ROHM BA30BC0FP-E2](https://www.mouser.fr/ProductDetail/ROHM-Semiconductor/BA30BC0FP-E2).

## Roue folle {/* #roue-folle */}

Retenue : [Pololu 950](https://www.pololu.com/product/950).

Non retenues (pour l'instant) :

- [Pololu 951](https://www.pololu.com/product/951) : version métal, 0,14 oz contre 0,03 oz ; on
  cherche à minimiser le poids. Si la version plastique se révèle mauvaise, on pourra y passer.
- [Roulette à bille métal mini Q (Gotronic)](https://www.gotronic.fr/art-roulette-a-bille-metal-mini-q-19394.htm) :
  en rupture de stock au moment du choix, à garder à l'œil.
