---
title: Rapport méca 2024/2025
description: Montage et rôle des éléments mécaniques du robot 2025 - base roulante à moteurs Faulhaber, encodeurs AMT102, patins en téflon, ascenseur, attrape-colonnes à Halbach array et pince à planches.
sidebar_label: Rapport méca
sidebar_position: 0
tags: [cdr, paris, mecanique, robot-principal]
---

Ce rapport explique comment monter le robot de la Coupe 2025 et à quoi servent ses différents
éléments.

## 1. Base roulante {/* #base-roulante */}

![Vue d'ensemble de la base roulante 2025](/img/cdr/paris/2025/meca/base-roulante-apercu.png)

### 1.1 Plaque de base roulante

La plaque est en **aluminium**, pour abaisser le centre de gravité du robot et donc améliorer
l'adhérence des roues sur la table.

![Plaque de base roulante 2025](/img/cdr/paris/2025/meca/plaque-base-roulante.png)

### 1.2 Blocs moteurs

Les blocs moteurs entraînent les roues en **transmission directe**, pour limiter au maximum le jeu
et gagner en précision.

**Choix des moteurs.** Les moteurs ont été choisis dans le catalogue Faulhaber et dimensionnés avec
l'[outil de dimensionnement d'un moteur d'entraînement (RobotShop Community)](https://community.robotshop.com/blog/show/dimensionnement-dun-moteur-dentranement).
Résultat :

- moteur : **3242G012CR** ([série 3242 CR](https://www.faulhaber.com/fr/produits/series/3242cr/)) ;
- réducteur : **32GPT 6,6:1** ([série 32GPT](https://www.faulhaber.com/fr/produits/series/32gpt/)).

**Fabrication des roues.**

![Assemblage d'une roue motrice](/img/cdr/paris/2025/meca/roue-motrice-assemblage.png)

Les blocs sont usinés en aluminium pour rendre la base roulante plus solide et le robot plus stable,
et pour limiter l'usure des pièces, notamment au niveau des fixations.

![Bloc moteur usiné en aluminium](/img/cdr/paris/2025/meca/bloc-moteur.png)

### 1.3 Roues encodeuses

Les roues encodeuses mesurent la position réelle du robot. Montées sur suspensions, elles restent en
contact permanent avec le sol, ce qui permet de corriger la position quand les roues motrices perdent
le contact.

Encodeurs : **AMT102-V** de Same Sky
([fiche produit](https://www.sameskydevices.com/product/motion-and-control/rotary-encoders/incremental/modular/amt102-v),
commandés chez Mouser).

![Roue encodeuse avec encodeur AMT102-V](/img/cdr/paris/2025/meca/roue-encodeuse-1.png)

![Autre vue de la roue encodeuse](/img/cdr/paris/2025/meca/roue-encodeuse-2.png)

![Suspension de la roue encodeuse](/img/cdr/paris/2025/meca/roue-encodeuse-3.png)

### 1.4 Patins en téflon

Les patins en téflon glissent bien sur le vinyle de la table. Usés, ils se remplacent facilement
(pièce du commerce). Leur hauteur se règle avec une simple entretoise imprimée en 3D.

![Patin en téflon](/img/cdr/paris/2025/meca/patin-teflon-1.png)

![Entretoise de réglage du patin en téflon](/img/cdr/paris/2025/meca/patin-teflon-2.png)

### 1.5 Compartiment batterie

Le compartiment batterie empêche la batterie de bouger dans le robot et permet d'y accéder
facilement et rapidement.

### 1.6 Profilés

Les profilés, aux quatre coins du robot, forment sa structure verticale : on y glisse équerres et
inserts pour fixer les différents éléments.

### Assemblage

![Assemblage de la base roulante](/img/cdr/paris/2024/meca/base-roulante-assemblage.png)

## 2. Actionneurs {/* #actionneurs */}

![Vue d'ensemble des actionneurs 2025](/img/cdr/paris/2025/meca/actionneurs-apercu-1.png)

![Autre vue d'ensemble des actionneurs](/img/cdr/paris/2025/meca/actionneurs-apercu-2.png)

### Manipulation des éléments de jeu

![Manipulation des boîtes de conserve et des planches](/img/cdr/paris/2025/meca/manipulation-1.png)

![Autre étape de manipulation des éléments de jeu](/img/cdr/paris/2025/meca/manipulation-2.png)

### 2.1 Ascenseur

![Ascenseur, vue avant](/img/cdr/paris/2025/meca/ascenseur-1.png)

![Ascenseur, autre vue](/img/cdr/paris/2025/meca/ascenseur-2.png)

L'ascenseur est conçu pour être **réutilisé d'une année sur l'autre** : c'est un bloc unique qui ne
demande que 4 vis pour être fixé et une alimentation.

Au dos se trouve toute l'électronique nécessaire à son fonctionnement, fixée sur des supports
coulissants.

![Électronique au dos de l'ascenseur](/img/cdr/paris/2025/meca/ascenseur-electronique.png)

:::info[À documenter]
La procédure d'assemblage de l'ascenseur n'a pas été rédigée.
:::

### 2.2 Attrape-colonnes

![Attrape-colonnes](/img/cdr/paris/2025/meca/attrape-colonnes-1.png)

![Attrape-colonnes, autre vue](/img/cdr/paris/2025/meca/attrape-colonnes-2.png)

L'attrape-colonnes saisit les boîtes de conserve grâce à des **aimants** disposés en
*Halbach array*, qui concentre le champ magnétique d'un seul côté.

![Halbach array de 5 aimants](/img/cdr/paris/2025/meca/halbach-array.png)

Il permet de déporter les deux colonnes extérieures sur les côtés pour faire des constructions.

![Déport des colonnes extérieures](/img/cdr/paris/2025/meca/attrape-colonnes-deport-1.png)

![Colonnes extérieures déportées](/img/cdr/paris/2025/meca/attrape-colonnes-deport-2.png)

:::info[À documenter]
La procédure d'assemblage de l'attrape-colonnes n'a pas été rédigée.
:::

### 2.3 Pince à planches

![Pince à planches](/img/cdr/paris/2025/meca/pince-planches.png)

La pince attrape la planche supérieure pour faire des constructions. Elle est munie de pavés en
silicone ou en colle chaude pour mieux agripper le bois.

![Pavés d'adhérence de la pince à planches](/img/cdr/paris/2025/meca/pince-planches-paves-1.png)

![Pince à planches en prise sur une planche](/img/cdr/paris/2025/meca/pince-planches-paves-2.png)

:::info[À documenter]
La procédure d'assemblage de la pince à planches n'a pas été rédigée.
:::

## 3. Étage électronique, toit et calcul déporté {/* #reste */}

Les sections suivantes du rapport méca 2024/25 sont **identiques à celles du rapport 2023/24**
(mêmes textes, mêmes images). Elles ne sont pas dupliquées ici :

- [étage électronique](/cdr/paris/2024/meca/rapport-meca#etage-elec) : plaque en plexi de 4 mm,
  montage des cartes sur entretoises ;
- [toit](/cdr/paris/2024/meca/rapport-meca#toit) : plaque en plexi, lidar dans son boîtier, BAU,
  rondelles en PLA à la place des poignées ;
- [calcul déporté](/cdr/paris/2024/meca/rapport-meca#calcul-deporte) : prototype de mât à
  caméra.

:::note
La partie calcul déporté du rapport 2024/25 parle encore des plantes, élément de jeu de la Coupe
2024 : elle a été reprise telle quelle du rapport précédent et ne décrit pas un travail de la saison
2024-2025.
:::
