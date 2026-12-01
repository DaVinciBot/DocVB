---
title: Rapport PAMIs 2023/2024
description: Ce qui a réellement été construit pour les PAMIs de la Coupe 2024 - mécanique à trois étages, électronique sur ESP32-C3 et pile 9 V, code de la tirette et correction d'angle au gyroscope.
sidebar_label: Rapport 2023/24
sidebar_position: 1
tags: [cdr, paris, pami, esp32, electronique, mecanique]
---

## Partie mécanique {/* #mecanique */}

Pour mettre un maximum de PAMIs dans la zone de départ, on a choisi le design le plus petit possible.
Le PAMI a **trois étages** :

1. un régulateur de tension et la breadboard qui porte la majorité de l'électronique ;
2. le compartiment à pile ;
3. le bouton d'arrêt d'urgence et le capteur à effet Hall, dans une encoche au-dessus de laquelle se
   trouve l'aimant qui retient la tirette.

Le gyroscope est sous le PAMI et le capteur infrarouge à l'avant.

![Modélisation du premier étage du PAMI](/img/cdr/paris/2024/pami/modelisation-premier-etage.webp)

:::info[À documenter]
La page Notion d'origine contenait d'autres emplacements d'images, restés vides.
:::

## Partie électronique {/* #electronique */}

Les PAMIs fonctionnent avec une **ESP32-C3**, à remplacer par une carte avec plus de broches pour la
suite du projet. Architecture électronique utilisée à la Coupe, avec une pile 9 V :

![Architecture électronique des PAMIs à la Coupe 2024](/img/cdr/paris/2024/pami/architecture-electronique.png)

### Choix des composants

Le raisonnement initial derrière chaque choix est détaillé dans
[Choix des composants](./choix-composants.md).

- **Batterie** : le règlement impose de mettre les batteries lithium dans des sacs de protection.
  Faute de sac assez petit pour les PAMIs, on a utilisé des piles classiques : une **pile 9 V**, pour
  sa taille et sa tension, reliée à un régulateur.
- **Contrôleur** : la carte **ESP32-C3 de Seeed Studio**, pour sa taille et son poids, et pour sa
  tension d'alimentation de 3,7 V, proche de celle des autres composants (pas besoin d'un deuxième
  régulateur). Elle embarque aussi le Wi-Fi et le Bluetooth. Avec le recul, elle offre **trop peu de
  broches** pour tous les composants d'un meilleur PAMI (des encodeurs, par exemple), et le
  téléversement du code peut être difficile. **Nous ne referions pas ce choix.**
- **Driver moteurs** : les L298N et L293D demandent au moins 4,5 V. On a choisi le **TB6612FNG** :
  il pilote deux moteurs, il est petit et sa tension d'alimentation est proche de celle des moteurs
  (important, car un driver peut délivrer moins de courant que nécessaire hors de sa plage de
  tension).
- **Moteurs** : sans encodeurs, faute de broches sur l'ESP32-C3. Ils fonctionnent en 3 V à
  1000 tr/min, avec un couple assez faible qui oblige à surveiller le poids du PAMI. À la Coupe, on
  s'est rendu compte que des moteurs **plus lents mais plus coupleux** auraient évité les manques de
  puissance au démarrage.
- **Capteurs infrarouges** : le PCB avec les émetteurs et récepteurs choisis n'est pas arrivé à
  temps ; on a utilisé des **TCRT5000**. Ils ne détectent qu'à **moins de 3 cm**, trop peu pour la
  vitesse du PAMI : il ne détectait un obstacle qu'en roulant très lentement (ce qu'on a fait pour
  l'homologation). On voulait en mettre deux par PAMI pour élargir le champ, mais le temps et les
  broches ont manqué.
- **Tirette (capteur à effet Hall)** : la tirette est un aimant qui vient se poser sur un autre aimant
  fixé au PAMI, juste au-dessus du capteur. Le capteur mesure le champ magnétique et détecte le
  retrait de l'aimant.
- **Gyroscope / accéléromètre MPU6050** : sans encodeurs, impossible de faire de l'odométrie. Le
  gyroscope sert à corriger l'angle suivi. L'accéléromètre devait donner la position par double
  intégration de l'accélération, mais c'était bien trop imprécis.

## Partie informatique {/* #informatique */}

Le code est relativement simple : une boucle utilise les mesures de chaque capteur pour décider de ce
que fait le PAMI. Bibliothèques utilisées :

```cpp
#include <TB6612_ESP32.h>     // driver moteurs
#include <Adafruit_MPU6050.h> // gyroscope
#include <Adafruit_Sensor.h>  // capteurs
```

Broches utilisées :

```cpp
#define PWMA 9
#define INA2 10
#define INA1 8
#define STBY 21
#define PWMB 4
#define INB2 20
#define INB1 5
#define HALL 3
#define IR 2
```

Les broches 6 et 7 sont réservées au gyroscope, relié aux broches SDA et SCL de l'ESP. Les points
les plus importants du code sont la gestion de la tirette et la correction d'angle.

### Capteur infrarouge

On a déterminé empiriquement le seuil sous lequel le capteur détecte un obstacle. Sous ce seuil, le
PAMI s'arrête ; il redémarre quand la valeur repasse au-dessus.

```cpp
if (analogRead(IR) < 1200)
{
  while (analogRead(IR) < 1200)
  {
    Serial.print("Capteur IR :");
    Serial.println(analogRead(IR));
    stopMotors();
    delay(100);
  }
  moveForward(3500); // redémarre le robot une fois l'obstacle parti
}
```

### Tirette et choix de l'équipe

On a aussi déterminé empiriquement le seuil de détection de l'aimant de la tirette. Le **délai entre
l'allumage et la pose de la tirette** détermine l'équipe : moins de 5 secondes, équipe jaune ; sinon,
équipe bleue. Au retrait de la tirette, un minuteur de **90 secondes** se lance avant le départ du
PAMI.

Dans le `setup` :

```cpp
while (!tirettePosee) {
    int sensorValue = analogRead(HALL);
    if (sensorValue > 2650) {
        unsigned long timeSinceStart = millis() - startTime;
        Serial.print("Tirette posée après ");
        Serial.print(timeSinceStart);
        Serial.println(" ms depuis le démarrage du programme.");
        tirettePosee = true; // sortir de la boucle une fois la tirette détectée

        // Détermine l'équipe selon le temps écoulé
        if (timeSinceStart <= 5000) {
            Serial.println("Equipe Jaune");
            wanted_angle = z1Jaune_angle;
        } else {
            Serial.println("Equipe Bleue");
            wanted_angle = -z1Jaune_angle;
        }
    }
}
```

Dans la `loop` :

```cpp
while (sensorValue2 > 2650)
{
    Serial.print("Tirette présente");
    Serial.println(sensorValue2);
    sensorValue2 = analogRead(HALL);
}

if (!isTiretteRetiree) {
    tiretteRetireeTime = millis(); // enregistre le moment du retrait
    isTiretteRetiree = true;       // marque la tirette comme retirée
    Serial.println("Tirette enlevée, attente de 90 secondes...");
}

Serial.println(sensorValue2);

if (isTiretteRetiree && (millis() - tiretteRetireeTime >= 90000))
    Serial.println("Démarrage du robot !");
```

### Gyroscope et correction d'angle

Selon la zone visée, on donne au PAMI un angle à suivre (`wanted_angle`) depuis sa position de
départ ; il est passé en négatif pour l'équipe bleue. À l'allumage, on vérifie que le gyroscope
fonctionne et on le configure (la plage de l'accéléromètre ne sert pas ; celle du gyroscope et la
bande passante permettent plus de mesures, donc plus de précision) :

```cpp
while (!mpu.begin()) {
    Serial.println("Failed to initialize MPU6050!");
    delay(10);
}

mpu.setAccelerometerRange(MPU6050_RANGE_8_G);
mpu.setGyroRange(MPU6050_RANGE_500_DEG);
mpu.setFilterBandwidth(MPU6050_BAND_21_HZ);
```

Après le retrait de la tirette, `update_rad` intègre la vitesse angulaire pour obtenir l'angle :

```cpp
void update_rad() { // angle actuel et instant de la mesure
  z_rad_init = g.gyro.z;
  if (z_rad_init <= 0.03 && z_rad_init >= -0.03) { // on ignore les variations minimes
    z_rad_init = 0;
  }
  x_rad += pos_calc(g.gyro.x);
  y_rad += pos_calc(g.gyro.y);
  // 0 au début, 1500 à 90° (sens trigonométrique), -1500 à -90°
  z_rad += pos_calc(z_rad_init);
  lastUpdateTime = millis();
}

float pos_calc(double acc) {
  return acc * (millis() - lastUpdateTime);
}
```

Une tolérance sur la dérive, définie en début de code, évite que le PAMI se corrige à chaque
mouvement :

```cpp
double angle_tolerance = 100;
```

On ajuste ensuite la direction selon l'écart entre l'angle mesuré (`z_rad`) et l'angle voulu :

```cpp
if (z_rad > wanted_angle - angle_tolerance && z_rad < wanted_angle + angle_tolerance) {
  moveForward(motor_response);
  Serial.println("bon angle");
}
else if (z_rad > wanted_angle + angle_tolerance) {
  RotateLeft(motor_response);
  Serial.println("Tourne gauche");
}
else if (z_rad < wanted_angle - angle_tolerance) {
  RotateRight(motor_response);
  Serial.println("Tourne droite");
}
```
