---
title: Protocole LoRa
description: Les cinq messages LoRa échangés entre les PAMIs, le calcul déporté et le robot principal en 2026, avec leur numéro de commande et leurs données.
sidebar_label: Protocole LoRa
sidebar_position: 4
tags: [cdr, paris, info, pami, calcul-deporte, robot-principal]
---

Le robot principal (Bot Ladyyy), les PAMIs et le calcul déporté communiquent par radio **LoRa** (voir
l'[architecture globale](./architecture-globale.md)). Chaque message est identifié par un numéro de
commande. Côté Jetson, les trames ont la forme `cmd|arg|arg` (voir le module
[`src/lora/`](../calcul-deporte/info/modules.md#lora)).

Référence établie en avril 2026.

| Cmd | Nom             | Émetteur → destinataire       | Rôle                                                                 | Données                                                                     |
| --- | --------------- | ----------------------------- | -------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| 1   | `REQUEST_ID`    | PAMI → calcul déporté         | Le PAMI demande un identifiant                                       | Aucune                                                                      |
| 2   | `SEND_ID`       | Calcul déporté → PAMI         | Réponse à la demande d'identifiant                                   | Identifiant du PAMI                                                         |
| 3   | `GO_TO_ZONE`    | Calcul déporté → PAMIs        | En fin de partie, indique à chaque PAMI la zone à rejoindre          | Dictionnaire : identifiant du PAMI → zone à rejoindre                       |
| 4   | `START_GAME`    | Robot principal → calcul déporté | Au début de la partie, démarre le minuteur interne du calcul déporté | Couleur de l'équipe                                                       |
| 5   | `OBSERVED_DATA` | Calcul déporté → robot principal | Mises à jour en temps réel de l'arène                             | Robots (position et vitesse) et kaplas (zone, position et couleur)          |

:::note
Le débit du LoRa limite les échanges au strict minimum : c'est le principal frein à une stratégie
temps réel partagée entre la Jetson et le robot (voir
[ce qu'il faut retenir](./architecture-globale.md#a-retenir)).
:::
