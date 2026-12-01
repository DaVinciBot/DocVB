---
title: Actionneurs du robot principal, recherches et processus
description: Les pistes explorées en 2025-2026 pour les actionneurs du robot principal (curseur de température, saisie et retournement des jengas) et les processus complets envisagés.
sidebar_label: Actionneurs, recherches
sidebar_position: 1
tags: [cdr, paris, mecanique, robot-principal]
---

Travail de l'équipe méca d'octobre 2025 à janvier 2026 sur les actionneurs du robot principal. Cette
page retrace les **pistes explorées** ; ce qui a finalement été joué est décrit dans la
[vue d'ensemble du robot](../index.md) et son [état des lieux](../info/etat-des-lieux.md).

Les cotes des éléments de jeu sont dans le [résumé du règlement 2026](../../transverse/reglement-2026.md).

## Objectifs {/* #objectifs */}

- Attraper les jengas (les caisses de noisettes du règlement) et les placer au bon endroit, face de
  la couleur de l'équipe visible.
- Pousser le curseur à la bonne position (température).

Questions ouvertes au départ : faut-il un actionneur pour sortir les jengas adverses ? Un actionneur
différent pour chaque PAMI ?

## Curseur {/* #curseur */}

![Dimensions du curseur](/img/cdr/paris/2026/robot-principal/meca/curseur-dimensions.png)

Référence : [règlement Eurobot 2026](https://www.eurobot.org/wp-content/uploads/2025/10/Eurobot2026_Rules_1.0_FR.pdf).

### Piste 1 : actionneur linéaire

Sur un petit côté du robot, un arbre ou un bras sort et pousse le curseur pendant que le robot avance
d'une certaine distance dans l'axe du curseur.

Matériel : un servomoteur (couple à déterminer), des engrenages et une crémaillère imprimés en PLA.

Inspirations :

- [DIY Crank Slider - Linear Actuator](https://www.youtube.com/watch?v=WnRz8R7bjAY)

  ![Capture d'un actionneur linéaire à bielle-manivelle](/img/cdr/paris/2026/robot-principal/meca/curseur-bielle-manivelle.webp)

- [DIY Linear Servo Actuator, 3D Printed](https://www.youtube.com/watch?v=2vAoOYF3m8U)

  ![Capture d'un actionneur linéaire à crémaillère imprimé en 3D](/img/cdr/paris/2026/robot-principal/meca/curseur-cremaillere.png)

### Piste 2 : aimant

Incruster un matériau magnétique dans le curseur, si le règlement le permet. À la finale de la Coupe
2025, la plupart des robots utilisaient des aimants, permanents ou électroaimants.

## Jengas {/* #jengas */}

### Pince rotative

Une pince montée sur un arbre qui tourne autour de l'axe Z, pour retourner le jenga si la couleur de
l'équipe n'est pas visible. Elle saisit les jengas par le haut ou par le côté et, comme un bras
robotisé, fait un demi-tour (180°) si le jenga n'est pas de la bonne couleur.

![Croquis de la pince rotative](/img/cdr/paris/2026/robot-principal/meca/pince-rotative.png)

Exemples : [vidéo 1](https://youtu.be/Q0xpYwNOhbU), [vidéo 2](https://youtu.be/5-kEE1BTiqI).

### Pince large pour plusieurs jengas

Une pince assez large pour saisir plusieurs jengas d'un coup, en serrant aux deux extrémités de la
rangée. Plus efficace, mais il faut tester l'adhérence entre jengas pour que ceux du milieu ne
glissent pas.

Matériel : deux engrenages imprimés en PLA et un servomoteur (couple à déterminer).

![Pince à deux engrenages](/img/cdr/paris/2026/robot-principal/meca/pince-engrenages.webp)

Inspirations :

- [Robotic Servo gripper](https://www.youtube.com/shorts/nNpQMxfcjes)
- [2-Finger Adaptive Robot Gripper Mechanism (Robotiq)](https://www.youtube.com/watch?v=BmGoTosi3vI)
- [Autre exemple de pince](https://www.youtube.com/watch?v=vc446oTwnp0)

  ![Capture d'une pince adaptative](/img/cdr/paris/2026/robot-principal/meca/pince-adaptative.webp)

- [Premier prototype de pince pour un robot 2026 (live d'une autre équipe)](https://www.youtube.com/watch?v=QuBEDMtc8-E)

  ![Capture d'un prototype de pince pour la Coupe 2026](/img/cdr/paris/2026/robot-principal/meca/pince-prototype-2026.png)

### Garder l'ascenseur

Garder le système d'ascenseur du robot précédent (voir le
[rapport méca 2024/2025](/cdr/paris/2025/meca/rapport-meca#actionneurs)) pour lever les jengas.

### Ventouses

Le principe de la succion repose sur la différence de pression entre l'air extérieur et l'air à
l'intérieur de la ventouse. Quand on retire l'air entre la ventouse et l'objet (avec une pompe ou un
ventilateur), la pression extérieure, plus élevée, plaque la ventouse contre l'objet. Le jenga reste
maintenu jusqu'à ce que la pression soit rééquilibrée (en laissant entrer l'air).

![Préhenseur à ventouses](/img/cdr/paris/2026/robot-principal/meca/ventouses-1.png)

![Schéma de principe d'une ventouse](/img/cdr/paris/2026/robot-principal/meca/ventouses-2.avif)

Inspirations : [vidéo 1](https://youtu.be/Gmdvx8TKWOQ), [vidéo 2](https://youtu.be/eVz7mOJVvQc).

### Plateforme élévatrice

Soulever les jengas avec une plateforme élévatrice, qui pourrait aussi servir à pousser.

Question : avec la bande de vinyle et les codes ArUco collés au milieu, les jengas sont-ils
parfaitement plats une fois posés ?

![Croquis de la plateforme élévatrice](/img/cdr/paris/2026/robot-principal/meca/plateforme-1.png)

![Autre croquis de la plateforme élévatrice](/img/cdr/paris/2026/robot-principal/meca/plateforme-2.png)

### Stocker et retourner les jengas dans le robot

Une sorte de bascule, ou module de retournement. Avantage : le jenga reste maintenu pendant le
retournement.

- [Exemple 1](https://www.youtube.com/watch?v=NKv5u4bFUmw)

  ![Capture d'un module de retournement](/img/cdr/paris/2026/robot-principal/meca/retournement-1.png)

- [Exemple 2](https://www.youtube.com/watch?v=Dg5Hpsm7JAQ)

  ![Capture d'un autre module de retournement](/img/cdr/paris/2026/robot-principal/meca/retournement-2.png)

- [Exemple 3](https://youtu.be/KCJa2zRWpwg)

Variante inspirée d'un tapis roulant : le jenga de la mauvaise couleur entre dans le robot, face de
la mauvaise couleur contre le tapis.

![Croquis du retournement par tapis roulant](/img/cdr/paris/2026/robot-principal/meca/tapis-roulant.png)

:::info[À documenter]
L'explication du fonctionnement par tapis roulant est incomplète dans la page d'origine.
:::

**Problème** : le jenga sortirait du garde-manger où il a été trouvé ; il faudrait un système pour le
reprendre ou le repousser. Pistes : une colonne de stockage, un rouleau ou des crans en caoutchouc
pour faire entrer les blocs dans le robot, ou une solution avec l'ascenseur.

![Croquis d'une colonne de stockage à rouleaux](/img/cdr/paris/2026/robot-principal/meca/colonne-stockage.webp)

Autre variante, inspirée d'une pince de fête foraine : une pince attrape un jenga, rentre dans le
robot, descend et le dépose dans un bac de stockage.

![Croquis du stockage par pince de fête foraine](/img/cdr/paris/2026/robot-principal/meca/pince-fete-foraine.png)

Problème : ce stockage pourrait prendre énormément de temps et ajouter beaucoup de contraintes.

### Annexes : dessins de la réunion du 23/10/2025

![Dessin explicatif de la réunion du 23/10/2025, 1](/img/cdr/paris/2026/robot-principal/meca/reunion-2025-10-23-1.jpg)

![Dessin explicatif de la réunion du 23/10/2025, 2](/img/cdr/paris/2026/robot-principal/meca/reunion-2025-10-23-2.jpg)

![Dessin explicatif de la réunion du 23/10/2025, 3](/img/cdr/paris/2026/robot-principal/meca/reunion-2025-10-23-3.jpg)

## Vers les processus complets {/* #processus */}

### Recherches sur papier

![Recherches sur papier, 1](/img/cdr/paris/2026/robot-principal/meca/recherches-papier-1.webp)

![Recherches sur papier, 2](/img/cdr/paris/2026/robot-principal/meca/recherches-papier-2.webp)

Situation d'exemple, avec l'équipe jaune :

![Situation d'exemple pour l'équipe jaune](/img/cdr/paris/2026/robot-principal/meca/situation-jaune.webp)

Ces dessins ont été passés en revue à la réunion méca du 04/11/2025. Deux idées en sont ressorties.

**Idée 5**

![Croquis de l'idée 5 : quatre ventouses décalées](/img/cdr/paris/2026/robot-principal/meca/idee-5.png)

- Mettre simplement 4 ventouses (avec servos) et vérifier qu'elles suffisent à tenir des jengas de
  15 cm de long.
- Les décaler 2 à 2 en hauteur (ou sur le côté).
- Retourner ceux qui doivent l'être.

**Idée 6** (reprend le principe de l'idée 4) : prendre à la ventouse les jengas jaunes, les retourner
et les stocker dans le robot, pendant qu'on pousse les bleus dans les garde-mangers.

![Croquis de l'idée 6](/img/cdr/paris/2026/robot-principal/meca/idee-6.png)

### Processus complets (janvier 2026)

1. **Sans stockage interne** : le robot arrive face à la largeur des jengas (le petit côté), en prend
   4 avec 4 ventouses d'un seul côté, les monte en quinconce, les retourne avec les servomoteurs et
   les repose dans les garde-mangers.
2. **Traitement individuel** : le robot arrive dans la longueur des jengas (le grand côté), avec deux
   ventouses de chaque côté. Les jengas de la mauvaise couleur sont retournés par servomoteur puis
   stockés dans le robot ; les autres sont poussés dans le garde-manger.
3. Troisième processus : non rédigé.

Solution de repli si l'actionneur ne fonctionne pas : un moteur ferme la pince, une chaîne la fait
monter, un moteur pas-à-pas la retourne, puis elle redescend et se rouvre.

:::warning[Image manquante]
Le croquis de cette solution de repli n'existe plus dans Notion (référence
`3ea3da8e-7611-4c25-b6db-fd934bc260bc`).
:::
