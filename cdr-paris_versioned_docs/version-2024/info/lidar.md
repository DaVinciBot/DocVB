---
title: Lidar SICK TiM561
description: Le lidar 2D SICK TiM561 du robot 2024 - caractéristiques, câblage, utilisation depuis la Raspberry Pi avec pysicktim et système anticollision.
sidebar_label: Lidar
sidebar_position: 2
tags: [cdr, paris, info, robot-principal, lidar]
---

import DownloadButton from '@site/src/components/DownloadButton';

:::note[Année estimée]
La fiche Notion « Lidar » n'est pas datée : elle est rattachée à 2023-2024 par estimation (robot à
base de Raspberry Pi et bibliothèque Python `bot` de cette saison). Les parties sur la gestion des
collisions viennent du rapport code 2023/24, qui est daté. Le même modèle de lidar équipe encore le
robot principal en 2025-2026.
:::

Le lidar détermine la position des obstacles dans l'arène, sans tenir compte de ceux qui sont à
l'extérieur. C'est un lidar 2D **SICK TiM561-2050101**.

## Caractéristiques {/* #caracteristiques */}

- Fréquence de scan : 15 Hz
- Portée : de 0,05 m à 8 m (typique)
- Alimentation : 9 V à 28 V, environ 4 W
- Masse : 250 g
- Résolution angulaire : 1/3° (ou 1°)

![Résumé de la datasheet du TiM561, première partie](/img/cdr/paris/2024/info/lidar-datasheet-1.png)

![Résumé de la datasheet du TiM561, seconde partie](/img/cdr/paris/2024/info/lidar-datasheet-2.png)

<DownloadButton href="/files/cdr/paris/2024/info/datasheet-tim561.pdf" icon="📄" size="md">
  Datasheet TiM561-2050101 (PDF)
</DownloadButton>

Documentation des trames SICK :
[Telegram Listing, capteurs de mesure de distance](https://cdn.sick.com/media/docs/7/27/927/Technical_information_Telegram_Listing_Ranging_sensors_LMS1xx_LMS5xx_TiM5xx_MRS1000_MRS6000_NAV310_LD_OEM15xx_LD_LRS36xx_LMS4000_en_IM0045927.PDF).

## Câblage {/* #cablage */}

Le lidar peut être connecté en **USB** ou en **Ethernet** ; il est alimenté par un connecteur
**M12 5 broches codage A**.

Sur le robot, il est connecté à la Raspberry Pi en USB pour récupérer les mesures, et alimenté par le
connecteur M12 (en 15 V depuis la carte d'alimentation). Sur les 5 broches du M12, seules 2 sont
utilisées (DC et GND) :

![Brochage du connecteur M12 du lidar](/img/cdr/paris/2024/info/lidar-brochage-m12.png)

Pour l'alimentation, il faut un connecteur M12 femelle 5 broches à monter sur panneau.

## Utilisation logicielle {/* #logiciel */}

:::warning
Il faut être superutilisateur (`sudo`) pour accéder au lidar.
:::

On contrôle le lidar depuis la Raspberry Pi avec la bibliothèque
[pysicktim](https://github.com/ansarid/pysicktim). Utilisée directement, `lidar.scan.distances`
renvoie un tableau de **810 valeurs** `float` (3 par degré) : chaque valeur est la distance mesurée
pour l'angle correspondant, en mètres (0 signifie plus de 10 m).

En pratique, on passe surtout par la classe `Lidar` :

```py
from bot import Lidar

lidar = Lidar()
# Point le plus proche, tous azimuts. Méthode « safe » : elle effectue
# plusieurs mesures pour éviter les erreurs (10 par défaut).
nearest_point = lidar.safe_get_nearest_point()
# Tableau des 810 distances
full_values = lidar.get_values()
```

## Gestion des collisions {/* #collisions */}

La détection de l'adversaire se fait dans `compute_ennemy_position()` : quand un point dans l'arène
est détecté sous une distance seuil, un ennemi est identifié. L'énumération `AntiCollisionMode`
définit où un objet doit se trouver pour être considéré comme un obstacle (devant le robot, sur le
côté, ...).

Une fois l'obstacle identifié, il est pris en charge par l'**ACS** (*Anti Collision System*), qui
propose plusieurs comportements `AntiCollisionHandle`, de l'arrêt à l'évitement. Ils sont traités
dans `handle_acs()` de `controllers_brain`, par un `match case`. Si un `go_to_and_wait` était en
cours, il constate qu'il a été interrompu de l'extérieur (voir
[base roulante](./base-roulante.md#rb-queue)).

```py
class AntiCollisionMode(Enum):
    # Pas d'anticollision (non implémenté)
    DISABLED = 0
    # Arrêt dès qu'un obstacle est détecté (non implémenté)
    CIRCULAR = 1
    # Arrêt quand un obstacle est détecté devant le robot (non implémenté)
    FRONTAL = 2
    # Lidar avec son capot : ne regarde pas derrière, mais détecte sur les côtés
    SEMI_CIRCULAR = 3

class AntiCollisionHandle(Enum):
    DO_NOTHING = 0
    WAIT_AND_FAIL = 1
    WAIT_AND_RETRY = 2
    AVOID = 3
```
