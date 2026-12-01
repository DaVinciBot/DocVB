---
title: Informatique du robot 2024
description: Vue d'ensemble du code de la Coupe 2024 - organisation du dépôt, mise en place de l'environnement, configuration, logger et géométrie.
sidebar_label: Vue d'ensemble
sidebar_position: 0
tags: [cdr, paris, info, robot-principal]
---

Rapport informatique de la saison 2023-2024. La grande nouveauté de l'année est l'ajout d'une
**Raspberry Pi** pour la prise de décision : elle exécute le code haut niveau en Python et pilote deux
Teensy (base roulante et actionneurs).

## Les modules {/* #modules */}

| Page                                        | Contenu                                                                                  |
| ------------------------------------------- | ---------------------------------------------------------------------------------------- |
| [Arène](./arena.md)                         | Modélisation géométrique de la table avec shapely, autorisation des déplacements         |
| [Lidar](./lidar.md)                         | Lidar SICK TiM561, détection de l'adversaire et système anticollision (ACS)              |
| [Brain](./brain.md)                         | Exécution des tâches (asyncio, multiprocessing), routines, timeouts                      |
| [Websockets](./websockets.md)               | Bibliothèque client/serveur websocket et mode zombie                                     |
| [Base roulante](./base-roulante.md)         | Teensy 1 : déplacements, profils d'accélération, odométrie                               |
| [Intercom](./intercom.md)                   | Protocole série entre la Raspberry Pi et les Teensy                                      |
| [Actionneurs](./actionneurs.md)             | Teensy 2 : servos, moteur pas-à-pas, écran LCD, ajout d'une nouvelle action              |
| [Raspberry Pi](./raspberry-pi.md)           | Notes d'exploitation de la Raspberry Pi du robot                                         |
| [Calcul déporté](./calcul-deporte.md)       | Serveur, API websocket et WebUI du calcul déporté 2024                                   |
| [Stratégie](./strategie.md)                 | Table, points, convention de repère et stratégie de match                                |

## Organisation du dépôt {/* #depot */}

Le dépôt de la CDR est organisé en trois dossiers :

- `common` contient toutes les bibliothèques maison dont le robot et le calcul déporté ont besoin
  (par exemple [Intercom](./intercom.md), les [websockets](./websockets.md), le système de
  vérification de géométrie) ;
- `robot1` contient le code Python de la Raspberry Pi du robot **et** le code C++ des deux Teensy ;
- `server` contient le code du calcul déporté (WebUI et serveur websocket).

## Mettre en place son environnement {/* #setup */}

Prérequis : Visual Studio Code et un client Git (en ligne de commande ou graphique).

1. Cloner le dépôt GitHub de la CDR.
2. Installer les extensions conseillées (PlatformIO et les extensions Python).
3. Ouvrir le workspace `rolling_basis`, ou simplement le dossier complet, selon le développement en
   cours (voir [l'organisation du dépôt](#depot)).

## À connaître : le GIL de Python {/* #gil */}

Python possède un *Global Interpreter Lock* (GIL) qui empêche l'exécution de plusieurs threads en
même temps. C'est ce qui justifie l'usage du multiprocessing dans le [Brain](./brain.md#multiprocessing).
Vidéo conseillée :
[The Python Global Interpreter Lock - Explained](https://www.youtube.com/watch?v=XVcRQ6T9RHo).

## Configuration {/* #config */}

Un fichier `config.json` est à la racine du projet, avec un script `config_loader.py` dans
`/robot1/rasp` et un autre dans `/server/computer`. Ces scripts chargent le fichier de configuration
dans des constantes (plus lisibles qu'un dictionnaire à plusieurs niveaux) et mettent à jour le
chemin système pour accéder au contenu de `common`.

:::note
Si la structure du projet change, il faut mettre à jour `config_loader.py`.
:::

Le contenu de `config.json` est séparé selon qui l'utilise : `general`, `computer` (le calcul
déporté), `rob`, et `arena` (utilisé par tous les éléments qui modélisent l'espace ; contient les
marges utilisées).

## Logger {/* #logger */}

Le `Logger` permet de journaliser de façon visuelle, reproductible et systématique. Les logs
contiennent l'heure du message, si possible sa source et son niveau d'urgence, qui peut aussi être
transmis à un bandeau de LED. On crée un logger par composant important dans `main.py`, pour pouvoir
les paramétrer indépendamment.

- `__init__` prend un identifiant (affiché avant chaque message), le niveau de log à partir duquel
  afficher et celui à partir duquel enregistrer dans un fichier dédié (un fichier par jour, créé
  automatiquement). Les logs du fichier n'ont pas de couleur : les couleurs sont des caractères ANSI
  que seuls les terminaux interprètent.
- `log` traite un message selon son niveau de priorité (par défaut `WARNING`) et, si on lui fournit
  un `led_strip`, appelle `led_strip.log(level)` (qui affiche un historique récent des niveaux de
  log).
- `__call__` permet de décorer une fonction avec `@Logger` : chaque appel de la fonction déclenche
  alors un log avec ses paramètres.

## Géométrie {/* #geometrie */}

On utilise principalement **shapely** pour les opérations géométriques et la modélisation de
l'espace. Comme on a besoin de points orientés, on a ajouté `OrientedPoint` par-dessus shapely. Le
code utilisateur importe tous les outils shapely nécessaires via le module `geometry`.

`OrientedPoint` se comporte autant que possible comme `Point`. Toutes les méthodes de shapely qui
prennent des `Point` acceptent des `OrientedPoint`, mais les nouveaux `Point` générés par la
bibliothèque ne sont pas des `OrientedPoint` : l'angle ne se propage pas.

- `OrientedPoint` porte un angle `theta` (`float`) et ses propres représentations texte.
- Le constructeur accepte `[x, y], theta` ou `x, y, theta` (l'angle est optionnel).
- `OrientedPoint.from_Point(Point, float)` crée une copie d'un `Point` avec l'angle donné.
