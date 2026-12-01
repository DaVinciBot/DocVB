---
title: Raspberry Pi du robot 2024
description: Notes d'exploitation de la Raspberry Pi du robot 2024 - broche GPIO défectueuse, version de Python, lancement des scripts, accès SSH et ancien service systemd.
sidebar_label: Raspberry Pi
sidebar_position: 8
tags: [cdr, paris, info, robot-principal, linux]
---

:::note[Année estimée]
La page Notion « Raspberry Pi (Robot) » n'est pas datée : elle est rattachée à 2023-2024 par
estimation (robot à base de Raspberry Pi avec tirette ; la page a été retouchée jusqu'en
octobre 2025). Elle a pu rester valable les saisons suivantes : vérifier sur le robot actuel avant de
s'y fier.
:::

:::warning[Broche défectueuse]
La broche physique 33 (**GPIO 13**) ne peut plus lire son état.
:::

- Brochage de la Raspberry Pi : [pinout.xyz](https://pinout.xyz/).
- Version de Python : 3.11 ou plus.
- OS : Raspbian.
- S'il faut réinstaller `RPi.GPIO`, installer d'abord `python3-dev` :
  `sudo apt install python3-dev`.

## Lancer des scripts Python {/* #scripts */}

```shell
cd robot1/rasp
. venv/bin/activate
```

## Accès SSH {/* #ssh */}

Une fois connecté au Wi-Fi du robot :

```shell
ssh dvb@rob.local
```

Pour le mot de passe, demander au référent info ou consulter le gestionnaire de mots de passe de
l'association. Pour éviter de le taper à chaque fois, ajouter sa clé SSH (voir le
[setup de la saison en cours](/cdr/paris/2026/transverse/setup-info)).

## Ancien service systemd (obsolète) {/* #service */}

Le script de la tirette tournait autrefois comme un service, `tirette.service`, dans
`/etc/systemd/system/` :

```ini
[Unit]
Description=Service tirette

[Install]
WantedBy=multi-user.target

[Service]
ExecStart=/usr/bin/python /home/dvb/Code_Rasp/main_led_states.py
Type=simple
User=root
Group=root
WorkingDirectory=/home/dvb/Code_Rasp
Restart=on-failure
```
