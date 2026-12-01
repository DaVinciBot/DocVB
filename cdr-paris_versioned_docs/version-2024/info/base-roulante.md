---
title: Base roulante 2024
description: La base roulante du robot 2024 pilotée par la Teensy 1 - brochage, interface Python RollingBasis, profils d'accélération, RB_Queue et odométrie.
sidebar_label: Base roulante
sidebar_position: 5
tags: [cdr, paris, info, robot-principal, teensy]
---

import DownloadButton from '@site/src/components/DownloadButton';

La base roulante gère tous les déplacements du robot. Commandée depuis la Raspberry Pi, c'est la
**Teensy 1** qui pilote les moteurs.

Des profils d'accélération ont été développés pour accélérer les déplacements sans perdre en
précision ni abîmer les courroies.

## Brochage de la Teensy {/* #brochage */}

Pour inverser le sens des moteurs et des encodeurs, il faut inverser les broches dans `main.cpp` :

```cpp
// Motor Left
#define L_ENCA 12
#define L_ENCB 11
#define L_PWM 5
#define L_IN2 4
#define L_IN1 3

// Motor Right
#define R_ENCA 14
#define R_ENCB 13
#define R_PWM 2
#define R_IN2 0
#define R_IN1 1
```

## Roues encodeuses {/* #encodeurs */}

Les encodeurs Kübler 05.2400.1122.1024 génèrent **1024 interruptions par tour**.

<DownloadButton href="/files/cdr/paris/2024/info/encodeur-kubler.pdf" icon="📄" size="md">
  Documentation de l'encodeur Kübler (PDF)
</DownloadButton>

## Interface Python {/* #interface-python */}

Côté Raspberry Pi, on envoie les instructions via l'objet `RollingBasis`.

La fonction principale est `go_to()`, qui amène le robot à un point en ligne droite. On peut la
paramétrer pour faire le trajet en marche arrière et régler de nombreux autres paramètres. La base
roulante permet aussi d'activer, de désactiver et de modifier le PID, de changer l'odométrie et de
maintenir la position courante.

### Profils d'accélération

L'accélération et la décélération suivent des **courbes sigmoïdes**, sur une distance passée en
paramètre de `go_to()` (`acceleration_distance`, `deceleration_distance`), à partir de ou jusqu'à une
puissance donnée (`acceleration_start_speed`, `deceleration_end_speed`). La sigmoïde prend aussi un
paramètre epsilon, codé en dur dans le firmware C++ de la Teensy, qui règle à quel point la courbe
approche ces valeurs limites (il change donc la pente). Voir la
[courbe d'accélération et de décélération CDR 2024](https://www.desmos.com/calculator/xnf0x19fmr).

### `go_to_and_wait()`

`go_to_and_wait()` est une surcouche de `go_to()` qui ajoute le suivi indispensable à la logique de
commande. On peut par exemple préciser un **timeout** : une fois le temps alloué écoulé, le
déplacement est interrompu. La valeur de retour indique si le déplacement a réussi, a expiré ou a
été arrêté par un autre élément du code (typiquement le [lidar](./lidar.md#collisions)). Cela
fonctionne grâce à la classe `RB_Queue`.

### RB_Queue {/* #rb-queue */}

`RB_Queue` est la file d'envoi des messages à la base roulante. Elle suit les commandes envoyées par
leur indice dans `self.queue` ; `tracked_commands` est la liste des types de commandes suivies. Cela
permet à `go_to_and_wait()` de vérifier sans ambiguïté si sa commande est encore en cours.

Dans l'implémentation 2024, `controllers_brain` propose une méthode `smart_go_to()` qui lance un
`go_to_and_wait()` puis, selon le résultat, déclenche la procédure `handle_acs()` (et renvoie sa
valeur), ou renvoie directement le résultat : 0 = succès, 1 = timeout, 2 = interrompu (ce qui
déclenche `handle_acs()`).

`handle_acs()` peut par exemple relancer un `smart_go_to()` en incrémentant le paramètre `fails`,
tant que le nombre d'échecs n'a pas atteint une limite.

## Odométrie {/* #odometrie */}

L'odométrie estime la position d'un véhicule en mouvement. Les deux petites roues à l'extérieur du
robot tournent quand il se déplace ; un capteur mesure leur rotation en temps réel grâce à un système
de ticks. Comme on connaît leur diamètre, on en déduit le déplacement réel du robot.

Le firmware de la Teensy compare le déplacement réel du robot à la trajectoire prévue pour adapter la
vitesse en temps réel. En 2024, on a utilisé un **asservissement en position**, avec l'ambition de
passer à un asservissement en mouvement. Pour prendre des décisions pertinentes, la position calculée
par l'odométrie est envoyée en temps réel à la Raspberry Pi.

## Communication Teensy ↔ Raspberry Pi {/* #communication */}

La communication passe par le protocole [Intercom](./intercom.md). L'objet `RollingBasis`, qui hérite
de `Teensy`, s'en charge.

Comme il y a plusieurs Teensy sur le robot, il faut préciser le **numéro de série USB** de la bonne
carte. Pour l'obtenir, exécuter `get_serial_number.py` :

```py
import serial.tools.list_ports

ports = serial.tools.list_ports.comports()
print(len(ports))
for port in ports:
    print(f"Serial Number: {port.serial_number}")
```

- VID (*Vendor ID*) de la Teensy 4.1 : 5824
- PID (*Product ID*) de la Teensy 4.1 : 1155

Un débit de **115200 bauds** est conseillé.
