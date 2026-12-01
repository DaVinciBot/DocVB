---
title: Protocole Intercom 2024
description: Le protocole série Intercom entre la Raspberry Pi et les Teensy en 2024 - format des trames, bibliothèques Python et C++, identifiants des messages.
sidebar_label: Intercom
sidebar_position: 6
tags: [cdr, paris, info, robot-principal, teensy]
---

:::note[Année estimée]
La page Notion « Intercom » n'est pas datée : elle est rattachée à 2023-2024 par estimation (page
ancienne, référencée par la page Teensy de 2025). La partie sur les messages Teensy → Raspberry Pi
vient du rapport code 2023/24, qui est daté. Le protocole a encore servi en 2024-2025 ; en
2025-2026, le robot utilise `common/usb_com`, qui en reprend le principe (voir la
[doc courante du robot principal](/cdr/paris/2026/robot-principal)).
:::

Intercom est le protocole de communication série (USB) entre la Raspberry Pi et les Teensy. Il
existe une bibliothèque de chaque côté, en Python et en C++.

## Format d'une trame {/* #trame */}

Une trame Intercom est composée, dans l'ordre :

1. d'un octet d'identification (le type d'action) ;
2. de $n-1$ octets de données ;
3. d'un octet de CRC (contrôle d'erreur) ;
4. d'un octet contenant la longueur $n$ du message ;
5. de 4 octets de signature.

Une trame transporte donc au maximum 254 octets de données (la bibliothèque C++ ne peut peut-être
recevoir que des paquets de 250 octets).

![Format d'une trame Intercom](/img/cdr/paris/2024/info/intercom-trame.png)

## Fonctionnement général {/* #fonctionnement */}

Chaque bibliothèque (C++ et Python) utilise un thread qui récupère le buffer série et analyse son
contenu.

:::info[À documenter]
La suite de cette explication s'arrête au milieu d'une phrase dans la page Notion d'origine.
:::

## Python {/* #python */}

Pour un usage normal, on utilise la classe `RollingBasis`, avec le numéro de série de la Teensy qui
gère les moteurs et l'odométrie (voir [base roulante](./base-roulante.md#communication)) :

```py
from bot import RollingBasis, Shapes

robot = RollingBasis(ser=NUMERO_DE_SERIE)  # initialise la connexion
robot.Go_To(Shapes.OrientedPoint(10, 0))   # envoie une instruction
print(robot.odometrie)                     # donne la position
```

Pour un usage avancé, on peut utiliser la classe `Teensy`.

### Envoi

```py
self.send_bytes()
```

### Réception

Pour recevoir des données, on associe un type de message (l'identifiant du schéma) à une fonction
(*handler*), qui reçoit en paramètre le message binaire. Cela se fait dans le constructeur d'une
classe qui hérite de `Teensy`, ou après sa création avec la fonction `add_callback` :

```py
# Méthode 1 : dans le constructeur d'une classe qui hérite de Teensy
self.messagetype = {
    128: self.rcv_odometrie,     # \x80
    129: self.rcv_action_finish, # \x81
    130: self.rcv_print,         # \x82
    255: self.rcv_unknown_msg,
}

# Méthode 2 : sur une instance d'une classe qui hérite de Teensy
def ma_fonction(msg: bytes):
    print("message avec l'ID 180 reçu")

robot = RollingBasis(...)  # RollingBasis hérite de Teensy
robot.add_callback(ma_fonction, 180)  # ma_fonction est appelée à chaque message d'ID 180
```

La fonction est appelée à la réception par `__receiver__()` de la classe `Teensy`, avec l'instruction :

```py
self.messagetype[msg[0]](msg[1:-1])
```

Les fonctions de réception prennent toutes en paramètre `msg`, de type `bytes` :

```py
def rcv_odometrie(self, msg: bytes):
    self.odometrie = OrientedPoint(
        (struct.unpack("<f", msg[0:4])[0], struct.unpack("<f", msg[4:8])[0]),
        struct.unpack("<f", msg[8:12])[0],
    )
```

## C++ {/* #cpp */}

```cpp
#include <com.h>
#include <Arduino.h>

Com *com;
com = new Com(&Serial, 115200);
Serial.begin(115200);

com->send_msg(Message, sizeof(Message_obj));
com->print("test 1 2 1 2"); // 253 caractères au maximum, en ASCII
```

Rappel de la table ASCII :

![Table ASCII](/img/cdr/paris/2024/info/table-ascii.png)

## Messages et identifiants {/* #messages */}

Par convention, les messages de la Raspberry Pi vers la Teensy ont les identifiants 0 à 126, ceux
de la Teensy vers la Raspberry Pi les identifiants 128 à 255, et les messages bidirectionnels
l'identifiant 127.

| Nom                   | ID  |
| --------------------- | --- |
| Go To                 | 00  |
| Curve Go To           | 01  |
| Keep Current Position | 02  |
| Disable PID           | 03  |
| Enable PID            | 04  |
| Reset Odo             | 05  |
| Set PID               | 06  |
| Set Home              | 07  |
| Préshot (obsolète)    | 126 |
| NACK                  | 127 |
| Update Odo            | 128 |
| Action Finished       | 129 |
| String (debug)        | 130 |
| Message inconnu       | 255 |

## Messages Teensy → Raspberry Pi {/* #teensy-vers-rasp */}

On peut envoyer des messages dans les deux sens. Pour un message Raspberry Pi → Teensy, voir
[Comment définir une nouvelle action ?](./actionneurs.md#nouvelle-action). Le sens inverse suit des
étapes presque identiques.

### Exemple : action terminée

Quand une action est terminée, la Teensy envoie un `msg_Action_Finished` à la Raspberry Pi avec la
fonction `handle()`. Ce message contient l'identifiant de la fonction qui vient de se terminer (et
son identifiant propre). Côté Python, `rcv_action_finish()` est appelée ; si un message attend dans
la file de la base roulante, il est alors envoyé automatiquement à la Teensy.

### Ajouter un nouveau message

1. Définir le message côté C++, dans `messages.h` :

   ```cpp
   struct msg_Update_Position
   {
       byte command = UPDATE_POSITION;
       float x;
       float y;
       float theta;
   };
   ```

2. L'envoyer depuis la Teensy :

   ```cpp
   com->send_msg((byte *)&pos_msg, sizeof(msg_Update_Position));
   ```

3. Côté Python, associer l'identifiant du message à une fonction de réception dans
   `self.messagetype` (voir [Réception](#python)).
