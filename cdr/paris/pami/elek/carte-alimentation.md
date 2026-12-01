---
title: Carte d'alimentation des PAMIs
description: La carte qui transforme le 12 V de la batterie de perceuse des PAMIs en 12 V, 5 V et 3,3 V - lexique, zones du schéma et buck converter MPM3632C.
sidebar_label: Carte d'alimentation
sidebar_position: 2
tags: [cdr, paris, electronique, kicad, pami]
---

import DownloadButton from '@site/src/components/DownloadButton';

Cette carte reçoit le 12 V de la batterie du PAMI et le transforme en trois tensions propres (12 V,
5 V et 3,3 V), distribuées en toute sécurité au reste du robot. Elle complète la
[motherboard des PAMIs](./motherboard-pami.md).

## Lexique {/* #lexique */}

- **Tension** (en volts, V) : la « force » avec laquelle l'électricité est poussée dans un circuit.
  Une pile AA fournit 1,5 V, une prise murale 230 V. En robotique, on utilise des tensions précises
  pour faire fonctionner les composants (en général 3,3 V, 5 V, 12 V ou 15 V).
- **Schéma électrique et routage** (dans KiCad) : le schéma définit les liens logiques entre les
  composants, c'est « la logique électrique » ; le routage organise le rendu physique de la carte
  (PCB) en dimensions réelles.
- **Régulateur de tension** : composant qui transforme une tension d'entrée en une tension de sortie
  stable et précise. C'est lui qui fabrique le 5 V ou le 3,3 V à partir du 12 V.
- **Convertisseur à découpage (buck)** : un régulateur qui abaisse la tension de façon très
  efficace, en hachant le courant des milliers de fois par seconde plutôt qu'en dissipant le surplus
  en chaleur. Idéal quand l'écart de tension ou le courant sont importants.
- **Régulateur linéaire (LDO)** : un régulateur plus simple, qui abaisse la tension en dissipant la
  différence sous forme de chaleur. Sa tension de sortie est très propre, mais il chauffe si on lui
  demande trop de courant. LDO signifie *Low Dropout* (faible chute de tension).
- **Fusible** : sécurité qui coupe le courant s'il devient trop élevé, par exemple en cas de
  court-circuit. Il protège la carte et la batterie.
- **Bouton d'arrêt d'urgence (BAU)** : bouton qui coupe instantanément l'alimentation du robot. Il est
  obligatoire selon le règlement.
- **PWR_FLAG** : pas un composant, mais un repère sur le schéma qui indique au logiciel de conception
  où le courant entre dans le circuit. Il n'apparaît pas sur la carte physique.
- **JST** : petit connecteur à détrompeur qui ne se branche que dans un sens, ce qui évite les
  inversions de câblage. Très répandu en robotique, il existe en plusieurs tailles (séries PH, XH,
  ...) et sert à relier des cartes entre elles ou à brancher une batterie ou un servomoteur. JST est le
  nom du fabricant japonais qui a popularisé ces connecteurs, en général blancs.

## Fonctionnement {/* #fonctionnement */}

Le PAMI est alimenté en 12 V par une **batterie de perceuse**. Comme tous ses composants ne
fonctionnent pas en 12 V, il faut convertir cette tension : un **buck converter** et un **LDO**
produisent le 5 V et le 3,3 V.

- Entrée : 12 V de la batterie de perceuse.
- Sorties : 12 V, 5 V et 3,3 V.

![Schéma électrique complet de la carte d'alimentation des PAMIs](/img/cdr/paris/2026/pami/elek/carte-alimentation-schema.png)

Le schéma comporte quatre zones :

- **en rouge**, l'arrivée d'alimentation : le 12 V de la batterie de perceuse ;
- **en vert**, une zone de conversion : le 12 V devient du 5 V grâce à un buck converter ;
- **en orange** (en haut à droite), une autre zone de conversion : le 5 V devient du 3,3 V grâce à un
  LDO ;
- **en bleu**, la sortie d'alimentation : les différentes tensions sortent par des connecteurs JST.

Cela fait beaucoup d'informations, mais chaque zone est détaillée ci-dessous.

## Arrivée d'alimentation (zone rouge) {/* #arrivee */}

![Zone d'arrivée d'alimentation du schéma](/img/cdr/paris/2026/pami/elek/zone-arrivee.png)

On y trouve :

- `Batterie_IN1`, le connecteur qui reçoit la tension de la batterie ;
- un `PWR_FLAG` (voir le [lexique](#lexique)) ;
- le **BAU**, qui arrête l'intégralité du PAMI quand on appuie dessus : sur le schéma, si on l'enlève,
  plus rien ne passe ;
- un **fusible** ;
- une étiquette `12V`, appelée *label*, qui fait office de fil (en plus lisible).

Rien de compliqué ici : le courant arrive du connecteur et repart vers le reste de la carte, en
passant par des protections comme le BAU et le fusible.

## Conversion 12 V → 5 V (zone verte) {/* #buck */}

![Zone du buck converter 12 V vers 5 V](/img/cdr/paris/2026/pami/elek/zone-buck.png)

- L'élément principal, `U1`, est le **buck converter** (MPM3632C).
- Le label `12V` (à droite) amène le 12 V de la zone précédente.
- Le label `5V` (à gauche) correspond à la sortie du buck converter.

Les résistances et condensateurs autour viennent de la **datasheet du composant** : la plupart des
datasheets comportent un « schéma d'application » avec des configurations précises, et c'est le cas
ici.

<DownloadButton href="/files/cdr/paris/2026/pami/elek/datasheet-mpm3632c.pdf" icon="📄" size="md" variant="secondary">
  Datasheet MPM3632C (PDF)
</DownloadButton>

![Schéma d'application tiré de la datasheet du MPM3632C](/img/cdr/paris/2026/pami/elek/mpm3632c-schema-application.png)

:::tip
Prenez le temps de lire attentivement les schémas et la datasheet dans leur globalité.
:::

:::danger[Composants « NS »]
Les composants marqués **NS** (*not soldered*) **ne doivent pas être soudés**. Ils ne servent que
dans des cas précis, qui ne nous concernent généralement pas. Cette erreur a déjà été commise.
:::

## Conversion 5 V → 3,3 V et sorties (zones orange et bleue) {/* #ldo-sorties */}

:::info[À documenter]
La page Notion d'origine ne détaille pas encore la zone LDO (orange) ni les sorties JST (bleue).
:::
