---
title: Régler les PID
description: Une méthode rapide pour régler les gains d'un PID de la base roulante, et où trouver une méthode plus rigoureuse.
sidebar_label: Régler les PID
sidebar_position: 2
tags: [cdr, paris, info, robot-principal]
---

:::note[Origine]
Procédure rédigée en mars 2024 (saison 2023-2024). Les gains PID du robot actuel se règlent dans
`config.json` ou depuis la WebUI (voir [Vue d'ensemble](../index.md#architecture)).
:::

## Méthode rapide {/* #methode-rapide */}

1. Mettre tous les gains à 0 (Kp, Ki, Kd).
2. Augmenter Kp jusqu'à ce que le robot se mette à trembler.
3. Augmenter Kd jusqu'à ce que le robot redevienne stable.

## Méthode rigoureuse {/* #methode-rigoureuse */}

:::info[À documenter]
La méthode rigoureuse n'a pas été rédigée. En attendant, la formation
[asservissement de l'équipe Nantes](/cdr/nantes/2026/formation/asservissement) présente les bases.
:::

## Ressources {/* #ressources */}

- [PID instables : oscillations, dépassements](../info/debug.md#pid-instables)
