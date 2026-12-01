---
title: Flasher une Teensy
description: Flasher le firmware d'une Teensy du robot principal depuis son PC via la Raspberry Pi, et compiler l'outil teensy_loader_cli.
sidebar_label: Flasher une Teensy
sidebar_position: 1
tags: [cdr, paris, info, robot-principal, teensy]
---

:::note[Origine et vérification]
Procédure rédigée en 2023-2024. La compilation de `teensy_loader_cli` a été vérifiée en 2025-2026 ;
la partie VS Code (tâche `Compile and flash robot1`) date de l'architecture 2023-2024 : vérifiez
qu'elle existe encore dans le dépôt avant de vous y fier.
:::

## Introduction {/* #introduction */}

Les Teensy du robot principal (voir [Vue d'ensemble](../index.md#architecture)) peuvent être
flashées **depuis votre PC, à travers la Raspberry Pi**, sans rien débrancher. La Raspberry Pi
utilise pour cela l'outil en ligne de commande `teensy_loader_cli`.

## Prérequis {/* #prerequis */}

- Être connecté au réseau Wi-Fi du robot.
- Avoir ajouté sa clé SSH sur la Raspberry Pi : la connexion doit se faire **sans mot de passe** (voir
  [Accès au robot](../../transverse/setup_dev.md#acces-robot)).
- Avoir le dépôt du projet ouvert dans VS Code.

## Flasher depuis VS Code {/* #vscode */}

1. Ouvrir le dossier de la Teensy (ou le workspace `rolling_basis`).

   ![Dossier de la Teensy ouvert dans VS Code](/img/cdr/paris/2026/robot-principal/tutos/flash-01-dossier.png)

2. Ouvrir la palette de commandes (`Ctrl + P`).

   ![Palette de commandes de VS Code](/img/cdr/paris/2026/robot-principal/tutos/flash-02-palette.png)

3. Taper `task` suivi d'une espace.

   ![Saisie de task dans la palette de commandes](/img/cdr/paris/2026/robot-principal/tutos/flash-03-task.png)

4. Chercher `Compile and flash robot1`.

   ![Tâche Compile and flash robot1 dans la liste](/img/cdr/paris/2026/robot-principal/tutos/flash-04-compile-and-flash.png)

5. Valider avec `Entrée`.

Le raccourci `Ctrl + Maj + B` lance aussi la tâche.

## Compiler `teensy_loader_cli` sur la Raspberry Pi {/* #teensy-loader-cli */}

```shell
git clone https://github.com/PaulStoffregen/teensy_loader_cli
sudo apt-get install libusb-dev
cd teensy_loader_cli
make
sudo mv teensy_loader_cli /bin/teensy_loader_cli
```

La même chose en une seule ligne (pas encore testée) :

```shell
git clone https://github.com/PaulStoffregen/teensy_loader_cli && sudo apt-get install libusb-dev && cd teensy_loader_cli && make && sudo mv teensy_loader_cli /bin/teensy_loader_cli
```

## Ressources {/* #ressources */}

- [teensy_loader_cli (GitHub)](https://github.com/PaulStoffregen/teensy_loader_cli)
- [Teensy non détectée ou mauvais port série](../info/debug.md#teensy-port)
