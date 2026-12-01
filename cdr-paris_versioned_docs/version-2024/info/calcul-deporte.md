---
title: Calcul déporté 2024
description: Le calcul déporté de la Coupe 2024 - rôle, ancien réseau Wi-Fi, API websocket (routes lidar, log, cmd, state) et WebUI de débogage.
sidebar_label: Calcul déporté
sidebar_position: 9
tags: [cdr, paris, info, calcul-deporte]
---

Le calcul déporté a été conçu pour réaliser des tâches coûteuses hors du robot et pour paramétrer le
robot en début de match. Quand de nombreux routeurs sont présents (c'est le cas à la Coupe), la
communication pose problème : on a donc renoncé à s'en servir en match.

Il reste un vrai plus pour le **débogage**, car il permet de modifier et d'afficher simplement les
paramètres du robot. À terme, il devait aussi analyser les images de la caméra avant de transmettre
les résultats au robot ; la caméra fonctionnait déjà pour la détection de couleurs.

La structure mécanique du prototype 2024 est décrite dans le
[rapport méca](../meca/rapport-meca.md#calcul-deporte).

:::note[Année estimée pour les parties API et WebUI]
Les parties Wi-Fi, API et WebUI viennent d'une ancienne page Notion « Calcul Déporté » qui n'est pas
datée. Elles sont rattachées à 2023-2024 par estimation : l'API et la WebUI y étaient déjà marquées
comme obsolètes.
:::

## Wi-Fi {/* #wifi */}

### Ancienne méthode : point d'accès sur la Raspberry Pi (obsolète)

Avant l'arrivée d'un routeur, la Raspberry Pi créait elle-même un point d'accès au démarrage, via une
commande placée dans `/etc/rc.local` :

```shell
sudo nmcli device wifi hotspot ssid <SSID> password <MOT_DE_PASSE>
```

Voir la [documentation Raspberry Pi](https://www.raspberrypi.com/documentation/computers/configuration.html#enable-hotspot).

### Routeur

Un routeur TP-Link gère ensuite le Wi-Fi : il doit être allumé pour se connecter au robot
(normalement, il l'est toujours). Pour le nom du réseau, les mots de passe et l'accès à
l'administration du routeur, demander au référent info ou consulter le gestionnaire de mots de passe
de l'association.

## API (obsolète) {/* #api */}

L'API repose sur les [websockets](./websockets.md) pour obtenir des données en temps réel sur le
robot. Le principe : on ouvre un tunnel (websocket) entre le client et le serveur, le client est
automatiquement abonné au sujet concerné et reçoit les données dès qu'elles changent.

Points d'accès :

- `/lidar` (get, set, new)
- `/log` (get, set, update, new)
- `/cmd` (broadcast)
- `/state` (système de requêtes complet en JSON)

### Routes `lidar`, `log` et `cmd`

- Pour récupérer les données actuelles, envoyer `get` dans le canal.
- Pour modifier les données, envoyer `set$=$` suivi des informations.
- Ces routes envoient automatiquement les nouveautés, avec l'en-tête `new$=$`.

```text
- /lidar
    get
    set$=$[0.0, 0.0, ... , 0.0]
- /log
    get
    update$=$[ligne1, ..., ligne_n]
    set$=$[ligne1, ..., ligne_n]
- /cmd
    get
    set$=$goto[0,0,0]
```

### Route `state`

Les requêtes de cette route, plus complexes, se font en JSON :

```json
{"operation": "", "key": "", "value": ""}
```

```text
- Lire la valeur des broches de la Raspberry Pi
    {"operation": "get", "key": "pins"}
- Modifier la position du robot
    {"operation": "set", "key": "position", "value": "[50.1165231,1.16541841,15.16514]"}
```

## WebUI {/* #webui */}

La WebUI est une interface web pratique pour suivre et régler le robot.

Ancienne commande de diffusion vidéo (obsolète) :

```shell
ffmpeg -y -loglevel warning -f dshow -i video="OBS Virtual Camera" -r 30 -s 1920x1080 -threads 4 -vcodec libx264 -f flv rtmp://localhost/live/livestream
```

:::note[Contenu non exportable]
La page Notion d'origine contient un objet intégré qui n'a pas pu être exporté. Voir la
[page Notion « Calcul Déporté »](https://app.notion.com/p/8edd730aa2aa45b8865f0e05967d5b09).
:::

:::info[À documenter]
La partie JavaScript de la WebUI n'a pas été documentée.
:::
