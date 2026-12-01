---
title: Cahier des charges de la caméra du calcul déporté
description: Le cahier des charges rédigé en début de saison 2025-2026 pour la caméra zénithale du calcul déporté - placement, interface, capteur, focale et exemples de modèles.
sidebar_label: Choix de la caméra
sidebar_position: 1
tags: [cdr, paris, calcul-deporte, vision]
---

Cahier des charges rédigé en octobre 2025, au lancement du calcul déporté, pour choisir la caméra
zénithale et l'unité de calcul. La caméra finalement utilisée en 2026 est une **caméra CSI IMX219
(Raspberry Pi Camera v2)** sur une **Jetson Nano Orin** : voir la
[vue d'ensemble du calcul déporté](../index.md#architecture).

Légende : 🔴 important, 🟡 moins important.

## Placement et distance {/* #placement */}

- Caméra placée à **1,4 à 1,5 m au-dessus de l'arène** : plus elle est haute, moins la focale doit
  être courte, donc moins il y a de distorsion.
- Caméra au plus près de l'unité de calcul (**3 m au maximum**) pour limiter la latence 🔴.

## Interface et communication {/* #interface */}

- Interface : USB3 Vision 🔴
- Communication avec les robots : LoRa 🔴

## Caractéristiques de la caméra {/* #caracteristiques */}

| Critère              | Valeur visée                          | Importance |
| -------------------- | ------------------------------------- | ---------- |
| Obturateur           | Global shutter (limite la distorsion) | 🔴         |
| Capteur              | CMOS global shutter                   | 🔴         |
| Résolution           | 2 à 3 MP                              | 🔴         |
| Taille des pixels    | 3 à 5 µm                              | 🔴         |
| Fréquence d'images   | 60 à 120 fps                          | 🔴         |
| Monture              | C-Mount ou S-Mount selon le modèle    | 🟡         |

## Focale et champ de vision {/* #focale */}

- Zone à couvrir : 3,00 m × 2,00 m 🔴
- Distance caméra → scène : 1,50 m 🔴
- Capteur 1/1,8″ avec une focale de 3,6 mm
- Ouverture : f/4 (f/2,8 si la luminosité est bonne en permanence) 🔴
- Objectif fixe, sans zoom ni autofocus 🟡
- Filtre IR-cut 🔴

## Exemples de caméras {/* #exemples */}

Une caméra haut de gamme et des options moins chères :

1. [ZED X Stereo Camera (Stereolabs)](https://www.stereolabs.com/en-fr/store/products/zed-x-stereo-camera) 🔴
2. [MER2-302-56U3C (capteur Sony IMX265)](https://va-imaging.com/products/usb3-0-camera-3mp-color-sony-imx265-mer2-302-56u3c)
   avec un [objectif Computar M0814-MP2](https://www.baslerweb.com/en/shop/computar-lens-m0814-mp2-f1-4-f8mm-2-3/) 🔴
3. Une caméra industrielle USB d'entrée de gamme : la priorité est de voir tout le terrain avec une
   fréquence d'images élevée.

## Plateforme de calcul {/* #calcul */}

- Jetson Nano 🔴 (c'est finalement une Jetson Nano Orin qui a été utilisée).
