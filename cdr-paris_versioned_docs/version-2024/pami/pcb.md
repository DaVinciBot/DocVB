---
title: PCB des PAMIs 2024
description: Cahier des charges des PCB des PAMIs conçus en 2023-2024 (carte de puissance, carte ESP32-S3, mini-PCB IR), nomenclatures et défauts constatés.
sidebar_label: PCB
sidebar_position: 3
tags: [cdr, paris, pami, electronique, pcb, kicad, esp32]
---

Pendant la saison 2023-2024, l'équipe élec a conçu un jeu de PCB pour les PAMIs (tâche « PAMIs PCB
MAIN TASK », terminée en mai 2024). Le PCB n'a pas été reçu à temps pour la Coupe : les PAMIs ont
joué sur breadboard (voir [rapport](./rapport.md)).

Les conseils de conception tirés de ce projet (routage, découplage, erreurs KiCad, améliorations
pour les prochains PCB) ont été rassemblés dans un tutoriel réutilisable :
[Conseils de conception PCB](/tutorials/pcb-design/conseils-conception).

:::note[Contenu non exportable]
La page Notion d'origine intègre une source d'inspiration (exemples de cartes à base d'ESP32-S3) qui
n'a pas pu être exportée. Voir la
[page Notion « PAMIs PCB MAIN TASK »](https://app.notion.com/p/90e2f7c679364b24b8ff2fc6a6273e1a).
:::

## Évolutions décidées {/* #evolutions */}

### Ajouts au PCB

- Une LED d'état pour le choix de la zone (reste à définir comment l'indiquer).
- Une LED qui indique si le PAMI pense être en position finale, face à une bonne plante.
- Un **indicateur de charge de batterie** : très important, sinon on va en abîmer beaucoup.

### Changer de microcontrôleur : ESP32-S3

L'ESP32-C3 manquait de broches (voir le [choix du microcontrôleur](./choix-composants.md#microcontroleur)).
Pistes :

- vérifier le modèle d'ESP de la carte de développement disponible, chercher des modèles avec moins
  de broches mais une consommation plus faible, et commander un ESP32-WROOM ;
- tutoriels : [flasher un ESP32 en production](https://colasante-francesco.medium.com/how-to-flash-an-esp32-on-production-5bea17bcdc15)
  et [cette vidéo](https://www.youtube.com/watch?v=tQ0dL_9M1wI) ;
- guide principal pour intégrer un module ESP32-S3 :
  [Build custom ESP32 boards from scratch](https://www.roboticworx.io/p/build-custom-esp32-boards-from-scratch).

## Cahier des charges {/* #cahier-des-charges */}

### Liste générale

- LED d'état : alimentation 3,7 V correcte, alimentation 5 V correcte (après les élévateurs de
  tension), LED intégrée de l'ESP32-S3 pour le débogage.
- Emplacements reliés aux GPIO :
  - connecteurs JST pour 2 à 3 servos (actionneurs) ;
  - connecteurs JST pour 2 encodeurs (pour pouvoir les ajouter plus tard) ;
  - un emplacement pour un MPU6050, avec des cavaliers d'isolation sur CS et MISO pour pouvoir passer
    en SPI (pas de bit d'acquittement ni de bit de start, donc plus rapide) ;
  - des emplacements pour 3 (ou 5) émetteurs IR, et autant de récepteurs (reliés aux rails
    d'alimentation ou aux GPIO, à vérifier).
- Un petit PCB par paire émetteur/récepteur IR.
- Le driver moteurs TB6612FNG relié à l'ESP, alimenté en 3,7 V par la batterie logique.
- L'équipe (bleue ou jaune), une tirette, un interrupteur de mise sous tension.
- L'ESP32-S3 a un port USB qui permet de téléverser le code.
- Bouton d'arrêt d'urgence (BAU) : prévoir son emplacement, une broche qui relance le code après un
  arrêt d'urgence, et éventuellement un bouton pour reprendre là où le code s'était arrêté. Voir
  [cette vidéo sur une implémentation correcte du BAU](https://www.youtube.com/watch?v=Mpv7g0WLDYQ).

### Carte de puissance

Entrées :

- batterie 1 (3,7 V) par un connecteur JST : partie logique ;
- batterie 2 (3,7 V) par un second connecteur JST : partie puissance (servos, moteurs, capteurs IR).

Sorties :

- batterie 1 : 3,3 V vers la carte ESP ;
- batterie 2 : 3,7 V vers les moteurs de la carte ESP, **par un câble séparé** ;
- batterie 2 : 5 V vers le rail 5 V des servos de la carte ESP, par le même câble que les moteurs.

Entrées/sorties :

- LED d'état (3,7 V correct, 5 V correct après les élévateurs) ;
- **BAU sur la batterie 2 uniquement** : il ne coupe que la partie puissance.

Alimentation : masse commune aux deux batteries ; la carte se place 1 cm au-dessus, sur l'étage
intermédiaire.

Fonction : prendre les batteries 1 et 2 en entrée et sortir 3,7 V pour la batterie 1, 3,7 V et 5 V
pour la batterie 2 (LDO et élévateur). Dimensions : les plus petites possibles.

### Carte ESP32 + driver + entrées/sorties

Entrées : 3,3 V de la batterie 1 et les tensions de la batterie 2 fournies par la carte de puissance.

Entrées/sorties :

- connecteurs JST pour 2 servos et 2 encodeurs, emplacement MPU6050 (avec cavaliers d'isolation sur
  CS et MISO), emplacements pour 3 émetteurs et 3 à 5 récepteurs IR ;
- `LED_BUILTIN` pour le débogage, et 2 LED d'équipe (une jaune, une bleue) ;
- le driver TB6612FNG, alimenté en 3,7 V par la batterie logique ;
- une tirette et un interrupteur de choix d'équipe ;
- **un port USB (probablement micro-USB) pour téléverser le code** ;
- une broche qui relance le code après un arrêt d'urgence, éventuellement avec un bouton ;
- **un indicateur de batterie faible** ;
- **des drivers pour les émetteurs IR** (ils demandent 10 mA, les broches de l'ESP32 sont limitées à
  40 mA).

Dimensions : adaptées au design mécanique des PAMIs. Pour démarrer le schéma, suivre
[Build custom ESP32 boards from scratch](https://www.roboticworx.io/p/build-custom-esp32-boards-from-scratch).

### Mini-PCB IR

- Entrées : un connecteur JST GND + DO pour l'émetteur et un connecteur JST GND + VCC + DI pour le
  récepteur, reliés à la carte d'entrées/sorties.
- Des trous de fixation pour le visser au châssis du PAMI.

### Règles communes aux trois cartes

Chaque PCB doit appliquer les
[conseils de conception](/tutorials/pcb-design/conseils-conception) : diodes de protection,
condensateurs de découplage (en particulier sur la broche VM du driver), cavaliers d'isolation,
points de test et crochets de test.

## Nomenclatures {/* #bom */}

Trois nomenclatures ont été tenues dans Notion (générale, carte de puissance, carte ESP32), calculées
pour **5 PCB** grâce à une propriété « multiplicateur ».

:::info[Non publié]
Ces nomenclatures contiennent les prix et quantités commandés : elles n'ont pas été reprises sur le
site. Demander au référent élec pour y accéder.
:::

## Défauts du PCB actuel {/* #defauts */}

### Trou traversant non relié à la masse

Observé au multimètre : un pad traversant n'est pas relié à la masse. Probablement un plan de masse
isolé, à identifier dans la vue PCB et à corriger.

![Pad traversant non relié à la masse sur le PCB des PAMIs](/img/cdr/paris/2024/pami/pcb-pad-non-relie.png)

### Tirette et choix d'équipe

La broche de la tirette et celle du choix de l'équipe ne sont reliées à rien.

:::info[À documenter]
La page Notion de suivi des défauts était incomplète : d'autres défauts avaient été notés ailleurs et
n'ont pas été retrouvés.
:::
