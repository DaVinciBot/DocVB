---
title: Actionneurs 2024
description: La Teensy des actionneurs du robot 2024 - servos, moteur pas-à-pas, écran LCD, déclaration des broches et ajout d'une nouvelle action de bout en bout.
sidebar_label: Actionneurs
sidebar_position: 7
tags: [cdr, paris, info, robot-principal, teensy]
---

La **Teensy 2** (« actuators ») gère les actionneurs du robot. Un objet Python envoie les commandes
de la Raspberry Pi à la Teensy ; il faut lui donner le numéro de série USB de la carte (voir
[base roulante](./base-roulante.md#communication) pour l'obtenir).

Le code est conçu pour **ne pas avoir à déclarer les broches en dur côté C++**. C'est un vrai
avantage, à reproduire. Le mécanisme mérite toutefois d'être amélioré : il n'est pas optimisé en
mémoire.

:::tip[Où mettre son code]
Les classes de `controllers` commandent les actions bas niveau des Teensy. Toute logique propre à
l'édition de la Coupe doit aller dans un brain spécifique (`controllers_brain.py` en 2024). Par
exemple, faire tourner le moteur pas-à-pas de n pas est dans `actuators.py`, mais faire remonter
l'ascenseur se programme dans `controllers_brain.py`.
:::

## Déclaration des broches {/* #broches */}

- Côté Raspberry Pi, toutes les broches de la Teensy sont déclarées dans `constants.py`. Pour
  utiliser `servo_go_to()` sur une broche, il faut la déclarer comme servomoteur en l'ajoutant à la
  liste `SERVOS_PIN`.
- Côté Teensy, les broches sont définies dans `pins.h`. Les broches de servomoteurs doivent figurer
  dans la liste `servo_pins` du `main`.

:::warning
Vérifier que les broches déclarées côté Raspberry Pi correspondent à celles déclarées côté Teensy, et
aux branchements physiques réels.
:::

```py
actuators = Actuators()  # initialisation de l'objet actionneurs
# angle compris entre 0 et 180
actuators.servo_go_to(pin=SERVO1_PIN, angle=10)  # écrit un angle de 10 degrés sur la broche
```

Côté Teensy, on utilise la bibliothèque [Servo](https://www.arduino.cc/reference/en/libraries/servo/),
qui contrôle jusqu'à 12 servomoteurs.

## Fonctionnalités {/* #fonctionnalites */}

### Servo

`update_servo()` écrit un angle sur un servo et le maintient en position. Avec l'option `detach` à
`true`, l'asservissement en position n'est pas maintenu : si on force la rotation du servo à la main,
il ne reprend pas sa position.

:::warning
Pour des raisons de fonctionnement interne, il est déconseillé d'utiliser `detach` à `true` puis à
`false` sur un même servo sans l'avoir testé au préalable.
:::

### Moteur pas-à-pas

`stepper_step()` commande un moteur pas-à-pas avec un nombre de pas ; un nombre négatif inverse le
sens de rotation.

:::warning
Les broches des drivers de moteurs pas-à-pas doivent être définies en dur côté C++. Il faut maintenir
une de leurs broches sous tension pour éviter la surchauffe (voir la broche ENABLE dans la
[documentation électronique](../elek/index.md#driver-stepper)).
:::

### Écran LCD

`lcd_print` affiche du texte sur un écran LCD.

## Comment définir une nouvelle action ? {/* #nouvelle-action */}

On développe d'abord la fonctionnalité bas niveau en C++, puis on définit en Python la manière de
l'appeler. Par convention, les fonctions de communication de base sont dans `Actuators` ; une action
propre à l'édition de la Coupe va dans un fichier annexe (`controllers_brain.py` en 2024).

### 1. Ajouter une bibliothèque si nécessaire

Avec PlatformIO, il suffit d'ajouter la bibliothèque à la section `lib_deps` de `platformio.ini` :

```ini
[env:teensy41]
platform = teensy
board = teensy41
framework = arduino
lib_deps =
    com=symlink://../../common/com-cpp
    Bonezegei_A4988
    LiquidCrystal_I2C
```

### 2. Définir un message

Pour exécuter une action, la Teensy a besoin d'informations. Chaque message a un identifiant et un
ensemble de variables, qui sont les paramètres de la fonction à exécuter.

L'identifiant de la nouvelle action est défini dans `commands.h` :

```cpp
#define STEPPER_STEP 2
```

Puis le message dans `message.h` :

```cpp
struct msg_Stepper_Go_To
{
    byte command = STEPPER_STEP;
    int steps;       // nombre total de pas
    bool dir;        // sens de rotation
    int speed;       // vitesse
    byte pin_dir;    // broche reliée à DIR
    byte pin_step;   // broche reliée à STEP
    byte pin_driver; // broche reliée à ENABLE du driver
};
```

### 3. Définir la fonction de réception

Dans `main.cpp`, on définit comment l'instruction est traitée :

```cpp
void call_stepper_step(byte *msg, byte size)
{
  msg_Stepper_Go_To *stepper_go_to_msg = (msg_Stepper_Go_To *)msg;
  if (!is_stepper_declared(stepper_go_to_msg->pin_dir))
  {
    Bonezegei_A4988 *stepper = new Bonezegei_A4988(
        stepper_go_to_msg->pin_dir,
        stepper_go_to_msg->pin_step);
    stepper->begin();
    steppers[stepper_go_to_msg->pin_dir] = stepper;
    pinMode(stepper_go_to_msg->pin_driver, OUTPUT);
  }
  steppers[stepper_go_to_msg->pin_dir]->setSpeed(stepper_go_to_msg->speed);
  stepper_step(
      steppers[stepper_go_to_msg->pin_dir],
      stepper_go_to_msg->steps,
      stepper_go_to_msg->dir,
      stepper_go_to_msg->pin_driver);
}
```

### 4. Définir la fonction d'exécution

La fonction de réception appelle le plus souvent une fonction d'exécution, dans `action.cpp` :

```cpp
void stepper_step(Bonezegei_A4988 *stepper, int steps, bool forward, byte pin_driver)
{
    digitalWrite(pin_driver, LOW);

    if (forward)
        stepper->step(FORWARD, steps);
    else
        stepper->step(REVERSE, steps);

    digitalWrite(pin_driver, HIGH);
}
```

Sans oublier de la déclarer dans `action.h` :

```cpp
extern void stepper_step(Bonezegei_A4988 *stepper, int steps, bool dir, byte pin_driver);
```

### 5. Brancher la fonction sur la communication

Les fonctions de réception sont rangées dans une liste de 256 éléments nommée `functions`. Chaque
fonction est identifiée par son indice dans cette liste (entre 0 et 255). Pour ajouter la nouvelle
fonction, on l'assigne dans `main.cpp` :

```cpp
functions[STEPPER_STEP] = &call_stepper_step;
```

### 6. Définir la fonction d'appel en Python

Enfin, on définit en Python la fonction qui envoie l'instruction à la Teensy :

```py
@Logger
async def lcd_init(self, adress: int = 0x27, nb_col: int = 16, nb_line: int = 4) -> None:
    msg_ = (
        self.Command.Lcd_init
        + struct.pack("<B", adress)
        + struct.pack("<B", nb_col)
        + struct.pack("<B", nb_line)
    )
    self.send_bytes(msg_)
```

Il faut respecter l'ordre et le type des variables du message C++. Pour choisir les formats de
`struct.pack`, voir la
[documentation Python](https://docs.python.org/3/library/struct.html#format-characters).

## Idées non réalisées {/* #idees */}

- Un collecteur « brochette ».
