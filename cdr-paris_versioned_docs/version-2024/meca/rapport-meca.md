---
title: Rapport méca 2023/2024
description: Montage et rôle des éléments mécaniques du robot 2024 (base roulante, actionneurs, étage élec, toit) et prototype de structure du calcul déporté.
sidebar_label: Rapport méca
sidebar_position: 0
tags: [cdr, paris, mecanique, robot-principal, calcul-deporte]
---

Ce rapport explique comment monter le robot de la Coupe 2024 et à quoi servent ses différents
éléments.

## 1. Base roulante {/* #base-roulante */}

![Vue d'ensemble de la base roulante](/img/cdr/paris/2024/meca/base-roulante-apercu.png)

### 1.1 Plaque de base roulante

La plaque est en **aluminium**, pour abaisser le centre de gravité du robot et donc améliorer
l'adhérence des roues sur la table.

![Plaque de base roulante en aluminium](/img/cdr/paris/2024/meca/plaque-base-roulante.png)

### 1.2 Blocs moteurs verticaux

Les blocs moteurs sont montés **verticalement** pour gagner de la place dans le robot.

![Bloc moteur vertical](/img/cdr/paris/2024/meca/bloc-moteur-vertical.png)

Ils sont usinés en aluminium pour rendre la base roulante plus solide et le robot plus stable, et
pour limiter l'usure des pièces, notamment au niveau des fixations.

![Bloc moteur usiné en aluminium](/img/cdr/paris/2024/meca/bloc-moteur-aluminium.png)

### 1.3 Roues encodeuses

Les roues encodeuses mesurent la position réelle du robot. Montées sur suspensions, elles restent en
contact permanent avec le sol, ce qui permet de corriger la position du robot quand les roues
motrices perdent le contact.

![Roue encodeuse sur suspension](/img/cdr/paris/2024/meca/roue-encodeuse-1.png)

![Autre vue d'une roue encodeuse](/img/cdr/paris/2024/meca/roue-encodeuse-2.png)

### 1.4 Roues folles

Les roues folles, aux quatre coins du robot, assurent sa stabilité. Celles de l'avant sont réglées
légèrement plus haut que celles de l'arrière pour que le robot ne se bloque pas sur les bosses ou
les creux de la table : ce jeu dans la stabilité est volontaire.

![Roue folle](/img/cdr/paris/2024/meca/roue-folle-1.png)

![Autre vue d'une roue folle](/img/cdr/paris/2024/meca/roue-folle-2.png)

### 1.5 Compartiment batterie

Le compartiment batterie empêche la batterie de bouger dans le robot et permet d'y accéder
facilement et rapidement.

### 1.6 Profilés

Les profilés, aux quatre angles du robot, forment sa structure verticale : on y glisse équerres et
inserts pour fixer les différents étages.

### Assemblage

![Assemblage de la base roulante](/img/cdr/paris/2024/meca/base-roulante-assemblage.png)

## 2. Actionneurs {/* #actionneurs */}

### 2.1 Main de Dieu

![Actionneur Main de Dieu](/img/cdr/paris/2024/meca/main-de-dieu.webp)

Cet actionneur ramasse les plantes pour les amener dans les zones.

Il est composé de **quatre pinces** actionnées par des servomoteurs. Ces pinces se replient
verticalement grâce à un gros servomoteur. L'actionneur se déplace aussi verticalement grâce à un
**ascenseur à courroie**, entraîné par un moteur pas-à-pas fixé sur l'étage élec et guidé par des
tiges.

:::info[À documenter]
La procédure d'assemblage de la Main de Dieu n'a pas été rédigée.
:::

### 2.2 Joute Solaire

![Actionneur Joute Solaire](/img/cdr/paris/2024/meca/joute-solaire.png)

L'actionneur de Joute Solaire servait à orienter les panneaux solaires. Fixé de part et d'autre du
robot sur les profilés, il déploie un bras à l'aide d'un servomoteur.

:::info[À documenter]
La procédure d'assemblage de la Joute Solaire n'a pas été rédigée.
:::

## 3. Étage électronique {/* #etage-elec */}

![Vue d'ensemble de l'étage électronique](/img/cdr/paris/2024/meca/etage-elec-apercu.png)

### 3.1 Plaque en plexi

Base de l'étage élec, cette plaque était à l'origine en MDF de 3 mm. À cause des tensions générées
par la courroie de l'ascenseur, on est passé à du **plexiglas transparent de 4 mm**, plus rigide (et
plus esthétique).

### 3.2 Montage des cartes

Lors de l'assemblage, vérifier qu'en fixant une carte on n'empêche pas d'en fixer une autre. Utiliser
des **entretoises** pour ne pas coller les cartes directement contre la plaque : sinon la fixation
devient impossible et l'air ne circule plus.

Le repérage des cartes sur l'étage est dans la [documentation électronique](../elek/index.md#etage-elec).

## 4. Toit {/* #toit */}

![Vue d'ensemble du toit du robot](/img/cdr/paris/2024/meca/toit-apercu.png)

### 4.1 Plaque en plexi

Base sur laquelle reposent les éléments du toit, avec un trou à l'arrière pour faire passer les
câbles.

### 4.2 Lidar

Le lidar détermine la position du robot adverse sur la table pour éviter les collisions. Comme le
demande le règlement, il est dans un boîtier : seule une fine ouverture (2 cm au maximum) laisse
passer le laser.

### 4.3 Bouton d'arrêt d'urgence (BAU)

Le BAU permet d'arrêter le robot en cas d'urgence. Il doit donc être facile d'accès, d'où sa place
sur le toit.

### 4.4 Poignées et inserts

Les poignées sont pratiques pour transporter le robot, mais elles ne respectent pas les dimensions
imposées par le règlement. L'alternative retenue : de grosses rondelles en PLA, qui évitent
d'abîmer la plaque en plexi en la fixant aux profilés.

## 5. Calcul déporté {/* #calcul-deporte */}

![Prototype de structure du calcul déporté](/img/cdr/paris/2024/meca/calcul-deporte-apercu.png)

Le calcul déporté est une structure placée hors de l'aire de jeu, qui réalise les tâches coûteuses
en calcul. Il n'a pas été utilisé cette année et en est donc resté au **stade de prototype**.

Côté mécanique, il devait peser **5 kg au maximum** et ne pas dépasser **1,60 m** de haut, une
contrainte de poids importante. Le but était de placer une caméra le plus haut possible pour obtenir
la position des plantes.

![Boîte du calcul déporté](/img/cdr/paris/2024/meca/calcul-deporte-boite.png)

La boîte contient les éléments nécessaires au calcul déporté : l'écran (sur le montant avant, à
l'extérieur de la boîte), la Raspberry Pi et la batterie.

![Pièce de maintien des tubes PVC](/img/cdr/paris/2024/meca/calcul-deporte-maintien-tubes-1.png)

![Autre pièce de maintien des tubes PVC](/img/cdr/paris/2024/meca/calcul-deporte-maintien-tubes-2.png)

Pour tenir les tubes en PVC qui permettent d'atteindre 1,60 m, ces pièces sont placées à leur base
et à leur sommet.

![Fixation des tubes PVC](/img/cdr/paris/2024/meca/calcul-deporte-tubes.png)

Enfin, on place la plaque et le support de caméra, dans lequel on glisse la caméra.

![Plaque et support de caméra](/img/cdr/paris/2024/meca/calcul-deporte-support-camera-1.png)

![Caméra en place dans son support](/img/cdr/paris/2024/meca/calcul-deporte-support-camera-2.png)
