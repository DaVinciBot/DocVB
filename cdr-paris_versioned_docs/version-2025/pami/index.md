---
title: PAMI v2 (2025)
description: Le PAMI v2 de la saison 2024-2025 - composants (ESP32-S3, moteurs pas-à-pas, TMC2208, IMU, lidar YDLIDAR GS2, LoRa), cahier des charges de placement et architecture électronique.
sidebar_label: PAMI v2
sidebar_position: 0
tags: [cdr, paris, pami, esp32, electronique, lidar]
---

import DownloadButton from '@site/src/components/DownloadButton';

Le PAMI v2 succède au [PAMI 2023-2024](/cdr/paris/2024/pami/). Le bilan du premier PAMI et les choix
pour cette version sont résumés dans le [cahier des fonctionnalités](./cahier-fonctionnalites.md) ;
la carte mère est décrite dans [Motherboard des PAMIs](../elek/motherboard-pami.md).

## Architecture électronique {/* #architecture */}

![Architecture électronique du PAMI v2](/img/cdr/paris/2025/pami/architecture-electronique.png)

## Composants électroniques {/* #composants */}

- **Microcontrôleur** : ESP32-S3 ([datasheet ESP32-S3-WROOM-1](https://www.espressif.com/sites/default/files/documentation/esp32-s3-wroom-1_wroom-1u_datasheet_en.pdf),
  [référence de l'API I2C](https://docs.espressif.com/projects/esp-idf/en/v5.3.1/esp32s3/api-reference/peripherals/i2c.html)).
- **Gyroscope et accéléromètre (IMU)** : TDK ICM-45686
  ([datasheet](https://www.mouser.com/catalog/specsheets/TDK_DS_000577_ICM_45686.pdf)).
- **Drivers moteurs** : TMC2208 (le
  [Pololu MP6500](https://www.pololu.com/product/2968) a été envisagé puis abandonné).
- **Moteurs pas-à-pas** : NEMA 8 8HS15-0604D ; le cahier des charges de placement renvoie aussi à
  la datasheet du 17HM15-0904S (datasheets ci-dessous).
- **Lidar** : YDLIDAR GS2, liaison UART, champ de vision de 100°, alimentation 3,3 V,
  20 × 20 mm, 4,2 g ([datasheet](https://www.ydlidar.com/Public/upload/files/2023-10-17/YDLIDAR%20GS2%20Data%20Sheet%20V1.9(231009).pdf),
  [page produit](https://www.ydlidar.com/products/view/11.html)).

<DownloadButton href="/files/cdr/paris/2025/pami/datasheet-8hs15-0604d.pdf" icon="📄" size="md" variant="secondary">
  Datasheet moteur 8HS15-0604D (PDF)
</DownloadButton>

<DownloadButton href="/files/cdr/paris/2025/pami/datasheet-17hm15-0904s.pdf" icon="📄" size="md" variant="secondary">
  Datasheet moteur 17HM15-0904S (PDF)
</DownloadButton>

## Communication LoRa {/* #lora */}

Transceivers envisagés : Semtech **SX1268** et **SX1262**.

- [Matériel compatible Meshtastic](https://meshtastic.org/docs/hardware/devices/)
- [Transceivers LoRa Semtech SX1261/2 (Mouser)](https://www.mouser.fr/new/semtech/semtech-sx1261-2-lora-transceivers/)
- [Datasheet du module Wio-SX1262](https://files.seeedstudio.com/products/SenseCAP/Wio_SX1262/Wio-SX1262_Module_Datasheet.pdf)

## Cahier des charges de placement pour l'élec {/* #placement */}

![Zones de placement des composants sur le PAMI v2](/img/cdr/paris/2025/pami/zones-placement.png)

Trois types de zones :

- **vert** : accès facile obligatoire ;
- **bleu** : accès facile pour un éventuel débogage ;
- **orange** : connexion avec l'extérieur.

| Zone     | Contenu      | Contrainte                                                                                                                                         |
| -------- | ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Verte 1  | Micro-USB    | Le plus près possible de l'extérieur du PAMI, pour téléverser le code facilement                                                                    |
| Verte 2  | Boutons      | Accessibles pour charger le code ; le plus simple est une coque amovible, sans rien d'encombrant autour                                             |
| Bleue    | Drivers      | On doit pouvoir y poser un doigt pour vérifier qu'ils ne chauffent pas ; un dissipateur sera ajouté, donc rien à moins de 5 à 6 cm au-dessus       |
| Orange 1 | Alimentation | Ne rien placer trop près                                                                                                                           |
| Orange 2 | Lidar        | Ne rien placer trop près, et rapprocher cette partie du lidar : les liaisons TX/RX sont sensibles à la distance                                     |
| Orange 3 | LoRa         | Une antenne sera à placer, le plus près possible de l'extérieur                                                                                     |

Dimensions :

![Dimensions disponibles pour l'électronique du PAMI v2](/img/cdr/paris/2025/pami/dimensions.png)

Le lidar est monté droit pour l'instant ; des tests diront s'il faut l'incliner.

Carte de puissance :

![Carte de puissance du PAMI v2](/img/cdr/paris/2025/pami/carte-puissance.png)

:::warning
La carte de puissance n'a aucun trou de fixation pour être vissée.
:::

## Ressources {/* #ressources */}

- [Lidar YDLIDAR GS2 (Génération Robots)](https://www.generationrobots.com/fr/404033-ydlidar-gs2-100-lidar-30-cm.html)
