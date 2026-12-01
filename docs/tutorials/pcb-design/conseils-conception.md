---
title: Conseils de conception PCB
description: Règles de routage, découplage, cavaliers d'isolation, erreurs KiCad courantes et retours d'expérience tirés du PCB des PAMIs 2024.
sidebar_position: 4
tags: [electronique, pcb, kicad]
---

Ces conseils viennent du projet de PCB des PAMIs de la CDR Paris en 2023-2024 (voir
[la page du projet](/cdr/paris/2024/pami/pcb)). Ils valent pour n'importe quel PCB de l'association.

## Prérequis {/* #prerequis */}

- Savoir lire un schéma et connaître les bases de KiCad (voir
  [Comment ajouter des bibliothèques](./ajouter_bibliotheques_kicad.md) et le [glossaire](./glossary.md)).
- Pour les questions de compatibilité électromagnétique, lire aussi
  [Meilleures pratiques pour l'EMC](./best_practices.md).

:::tip[À regarder avant de commencer]
Une vidéo courte qui résume les erreurs de conception à éviter :
[PCB design mistakes](https://www.youtube.com/watch?v=hkSad4n76Lc).
:::

## Placement et routage {/* #routage */}

### Commencer par les lignes de puissance

**Toujours commencer par les lignes de puissance et placer les composants en fonction d'elles.**
Elles déterminent la forme du plan de masse et facilitent le reste du routage. Oubliées et placées à
la fin, elles donnent des pistes bien trop longues avec une multitude de vias (c'est ce qui est
arrivé au PCB des PAMIs 2024).

### Établir le brochage d'après le placement mécanique

Préparer le placement des composants côté méca, sortir la datasheet de la puce (ESP, Raspberry Pi,
...) et **établir consciencieusement le brochage en fonction de la position des composants**. Sur le
PCB des PAMIs, cette étape a sauvé le routage : sans elle, il aurait fallu des heures pour obtenir des
pistes correctes. Voir [ce guide de placement](https://www.proto-electronics.com/blog/placements-of-components-pcb).

### Séparer numérique et analogique

Ne pas faire courir de signaux numériques ou rapides en parallèle de signaux analogiques critiques
(les capteurs IR, par exemple) : la piste analogique capterait leur bruit.

### Largeur des pistes

- Faire de vrais calculs de largeur et de longueur de piste, et utiliser les pistes en goutte
  (*teardrops*) : [vidéo](https://www.youtube.com/watch?v=IclJ9nbtYgI),
  [calculateur de largeur de piste](https://www.4pcb.com/trace-width-calculator.html).
- Pistes d'alimentation longues :
  [discussion sur Electronics Stack Exchange](https://electronics.stackexchange.com/questions/64357/question-about-power-line-on-pcb).
  Ajouter des condensateurs de réservoir (*bulk*) sur les pistes longues (pertinence à vérifier).
- Se limiter à **une ou deux tensions** sur le PCB ; si c'est impossible, passer à un PCB avec plus
  de couches.

### Plans de masse

- Déplacer les pistes pour que les plans de masse puissent se rejoindre : sinon on obtient beaucoup
  de plans quasi isolés qui peinent à rejoindre la masse. **Ne pas hésiter à tracer des pistes
  exprès pour relier les plans de masse.**
- Retirer les plans de puissance ou de masse là où ils sont inutiles :

  ![Zone de plan de masse inutile sur le PCB des PAMIs](/img/tutorials/pcb-design/plan-de-masse-inutile.png)

- **Sous l'antenne d'un module Wi-Fi** (ESP32 par exemple), retirer les pistes et le plan de masse,
  sur les deux faces. La datasheet du module donne en général la zone de dégagement à respecter. Ce
  n'est pas nécessaire sous le reste du module.

### USB

- Ne pas mettre de points de test sur les pistes USB : cela perturbe la paire différentielle. Pour
  sonder l'USB, le faire directement au bord des broches du microcontrôleur.
- Garder les deux pistes de la paire différentielle les plus courtes possible, entourées de masse
  (face avant et arrière), avec des vias de masse le long du routage :

  ![Exemple de vias de masse le long d'une paire différentielle USB](/img/tutorials/pcb-design/usb-vias-masse.webp)

- Ajouter des protections sur le connecteur USB, au moins des diodes TVS :
  [exemple de schéma micro-USB](https://electronics.stackexchange.com/questions/505545/unknown-components-in-a-schematics-of-a-micro-usb-connection),
  [une protection plus complète](https://www.reddit.com/r/AskElectronics/comments/12qivof/micro_usb_schematic_question_groundchassis_pin/).

## Composants de protection et de mise au point {/* #protection */}

### Condensateurs de découplage

Ils sont essentiels face aux variations de charge et stabilisent l'alimentation.

- Les placer **au plus près de la broche**.
- En mettre un sur chaque broche d'alimentation de chaque puce :
  - broches d'alimentation : condensateur de réservoir de **10 µF**, contre les variations brutales
    du courant de charge ;
  - broches haute fréquence : **0,1 µF**, pour filtrer le bruit haute fréquence.

### Diodes de protection

- Mettre des diodes contre les courants inverses partout où c'est possible, en particulier après un
  relais : à la coupure, la bobine du relais renvoie du courant en sens inverse. Une alternative est
  de remplacer le relais par un opto-coupleur.

  ![Emplacement d'une diode de protection contre le courant inverse](/img/tutorials/pcb-design/diode-courant-inverse.png)

- Ajouter des MOSFET de protection contre le courant inverse côté moteurs, comme dans
  [cet exemple autour du TB6612FNG](https://www.seeedstudio.com/blog/2020/09/30/brief-introduction-of-tb6612fng-and-its-design-of-dc-motor-control-system-with-single-chip-microcomputer/).

### Cavaliers d'isolation

Ajouter des cavaliers (ou ponts de soudure) pour pouvoir isoler chaque partie au débogage : un par
alimentation de circuit intégré (capteur inertiel, driver moteurs, chaque capteur IR, ruban de LED,
chaque LDO, ...).

- Bonnes pratiques : [Solder bridge jumper best practices (Altium)](https://resources.altium.com/fr/p/solder-bridge-jumper-best-practices-pcb-design).
- Les ponts de soudure conviennent ; on trouve une empreinte dédiée dans
  [cette discussion](https://electronics.stackexchange.com/questions/8589/choosing-configuration-jumpers-solder-bridges-0-ohm-resistors-dip-switches).
- Les broches de l'ESP32 peuvent être mises en pull-up ou pull-down logiciel :
  [documentation Espressif](https://docs.espressif.com/projects/esp-idf/en/latest/esp32s3/api-reference/peripherals/gpio.html#gpio-rtc-gpio).

### Trous de fixation avec pastille

Utiliser des trous de fixation **avec pastille** plutôt que de simples trous : on pourra les relier à
la masse plus tard si besoin.

![Trou de fixation avec pastille dans KiCad](/img/tutorials/pcb-design/trou-fixation-pastille-1.png)

![Trou de fixation avec pastille relié à la masse](/img/tutorials/pcb-design/trou-fixation-pastille-2.png)

### Régulateurs et thermique

- Router et choisir son LDO correctement : [vidéo](https://www.youtube.com/watch?v=_CHY8Z-fSa0).
- Concevoir pour la dissipation thermique : [vidéo](https://www.youtube.com/watch?v=8v-wC5cM_Yk).

### Connecteurs entre cartes

[Guide complet pour choisir ses connecteurs carte à carte (Octopart)](https://octopart.com/pulse/p/complete-guide-to-selecting-board-to-board-connectors).

## Sérigraphie et nomenclature {/* #serigraphie */}

- Faire une sérigraphie de **plus de 1 mm** de haut : à 0,635 mm, on risque de ne rien lire.
- On peut mettre de la sérigraphie dans la zone d'encombrement (*courtyard*) d'un composant
  ([discussion](https://www.reddit.com/r/KiCad/comments/pa2fmt/is_it_ok_to_draw_copper_tracks_or_filled_zones/))
  et par-dessus des pistes ([forum KiCad](https://forum.kicad.info/t/silkscreen-and-trace/46864)).
- Suivre les conventions de repères de composants :
  [PCB markings, reference designators (DigiKey)](https://forum.digikey.com/t/pcb-markings-reference-designator-meanings-part-identification/24464).
- Limiter le nombre de valeurs de résistances différentes (sur les PAMIs : 592 Ω, 640 Ω, ...) :
  sinon on commande beaucoup de composants qui ne resserviront pas.
- Dimensions des boîtiers CMS : [tableau de Positron-libre](https://www.positron-libre.com/cours/tableaux-formulaires/tableau-dimension-cms.php).

## Erreurs et avertissements KiCad courants {/* #erreurs-kicad */}

| Message                                                                                                   | Piste de résolution                                                                                                                                                                                                                                               |
| --------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| *Text height out of range* / *Text too thick*                                                             | [Forum KiCad](https://forum.kicad.info/t/warning-text-height-out-of-range/40189)                                                                                                                                                                                  |
| *Thermal relief connection to zone incomplete (min spoke count 2; actual 1)*                              | [Forum KiCad](https://forum.kicad.info/t/ground-plane-error-thermal-relief-connection-to-zone-incomplete/41191), [documentation Pcbnew](https://docs.kicad.org/master/it/pcbnew/pcbnew_create_board.html)                                                         |
| *Text thickness out of range (TrueType font characters with insufficient stroke weight)*                  | [Forum KiCad](https://forum.kicad.info/t/drc-text-thickness-text-thickness-out-of-range-truetype-font-characters-with-insufficient-stroke-weight/43625)                                                                                                            |

## Fabrication et assemblage {/* #fabrication */}

- Paneliser les cartes la prochaine fois. Les PAMIs 2024 ne l'ont pas fait pour éviter des délais
  supplémentaires (questions du fabricant, fabrication des *mouse bites*) :
  [vidéo sur la panelisation](https://www.youtube.com/watch?v=JMQgIM53zQM).
- Vérifier ses fichiers de fabrication avec un visualiseur Gerber en ligne, par exemple
  [celui de NextPCB](https://www.nextpcb.com/free-online-gerber-viewer.html).
- Pour le nettoyage, préférer l'alcool isopropylique à l'acétone : il est moins agressif (les
  plastiques des composants résistent en général à l'acétone, mais autant éviter).
- On peut importer un DXF dans KiCad et le retoucher : [vidéo](https://www.youtube.com/watch?v=hHURDpH471o).

## Idées pour les prochains PCB {/* #idees */}

- Ajouter un **buzzer** pour rendre le robot plus interactif : un circuit simple avec un seul
  MOSFET, comme sur le [PCB du micromouse Mushak](https://www.pcbway.com/project/shareproject/Mushak_A_half_size_micromouse_f1889e61.html).
- Utiliser un module de capteur IR qui génère lui-même l'impulsion : il ne demande plus qu'une seule
  broche ([exemple](https://circuitdigest.com/microcontroller-projects/interfacing-ir-sensor-module-with-arduino)).

## Ressources {/* #ressources */}

- [Build custom ESP32 boards from scratch](https://www.roboticworx.io/p/build-custom-esp32-boards-from-scratch) :
  guide complet pour intégrer un module ESP32-S3.
- [Test points sur des signaux moyenne et haute vitesse (EEVblog)](https://www.eevblog.com/forum/eda/test-points-for-mediumhigh-speed-signals/).
