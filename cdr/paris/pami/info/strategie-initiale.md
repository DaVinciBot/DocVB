---
title: Stratégie initiale des PAMIs (brouillon)
description: Pseudocode rédigé en début de saison 2025-2026 pour la stratégie des PAMIs - sortir les caisses de noisettes, remplir les frigos, revenir en zone de sécurité.
sidebar_label: Stratégie initiale
sidebar_position: 4
tags: [cdr, paris, info, pami]
---

:::warning[Brouillon de début de saison]
Ce pseudocode a été écrit en octobre 2025, à la lecture du règlement. Il **ne décrit pas** le code
joué à la Coupe : en match, les PAMIs ont suivi une stratégie fixe codée en dur (voir
[Modules](./modules.md#strategy) et [État des lieux](./etat-des-lieux.md)). Il reste utile pour voir
comment la stratégie avait été pensée au départ.
:::

```text
// INITIALISATION
SETUP
...
LOOP
...

// ACTION 1 : SORTIR LES CAISSES DE NOISETTES PLEINES
FONCTION effectuer_sortie_caisses():
    Naviguer dans l'arène en évitant les obstacles
    SI caisse de noisettes détectée -> la ramener en zone sûre

    SI toutes_caisses_sorties() OU temps_limite_atteint() ALORS
        état ← "CHARGEMENT_CAISSES_VIDES"
    FIN SI

// ACTION 2 : REMPLIR LES FRIGOS AVEC LES CAISSES VIDES
FONCTION effectuer_remplissage_frigo():
    se_diriger_vers_zone_chargement()
    SI détecte_caisse_vide() ALORS
        attraper_caisse_vide()
        aller_vers_frigo_libre()
        déposer_caisse_dans_frigo()
    FIN SI

    SI tous_frigos_remplis() OU temps_limite_atteint() ALORS
        état ← "RETOUR_ZONE_SÉCURITÉ"
    FIN SI

// ACTION 3 : RETOUR AU POINT DE DÉPART (optionnel)
FONCTION retourner_zone_sécurité():
    suivre_ligne_retour()
    s'arrêter_en_zone_départ()
    arrêter_tous_moteurs()

// SOUS-FONCTIONS UTILITAIRES
FONCTION détecte_caisse_pleine(): retourne BOOL
    // Capteurs IR ou ultrasons, détection de couleur si besoin
    ...

FONCTION détecte_caisse_vide(): retourne BOOL
    ...

FONCTION attraper_caisse():
    activer_pince(fermer)
    ...

FONCTION déposer_caisse():
    activer_pince(ouvrir)
    ...

FONCTION suivre_ligne_ou_eviter_obstacles():
    // PID basique sur capteurs infrarouges ou lidar
    ...

FONCTION tous_frigos_remplis(): retourne BOOL
    // Peut être un compteur interne
    ...

FONCTION toutes_caisses_sorties(): retourne BOOL
    ...

FONCTION temps_limite_atteint(): retourne BOOL
    SI obtenir_temps_courant() - temps_départ > DURÉE_MATCH_PAMI
        retourne VRAI
    SINON
        retourne FAUX
    FIN SI
```
