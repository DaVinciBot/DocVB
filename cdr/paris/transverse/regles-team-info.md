---
title: Règles de l'équipe info
description: Les règles de code de l'équipe info de la CDR Paris - lisibilité, fonctions courtes, réutilisation, PEP 8, tests, simplicité et processus de pull request.
sidebar_label: Règles de l'équipe info
sidebar_position: 10
tags: [cdr, paris, info, git]
---

:::note[Année estimée]
Cette page a été créée en mars 2025 et mise à jour jusqu'en 2026 : elle est rattachée à la saison
2024-2025 par estimation et s'applique toujours.
:::

## Pourquoi ces règles ? {/* #pourquoi */}

À la CDR, on a besoin d'un code **rapide à écrire, simple, facile à tester et à déboguer**, et
surtout **simple à transmettre** aux générations suivantes.

Le principe à la CDR (et dans presque tous les projets) : **si ça marche, on ne change pas, on
réutilise**. Dans le meilleur des cas, on optimise, mais sans compromettre ce qui fonctionne.

**Vous n'êtes pas seul.** D'autres vous suivront et reliront votre code : ils doivent pouvoir le
comprendre simplement, même sans votre expertise.

## Règles de base {/* #regles */}

- **Lire la documentation** : avant de coder, lisez la documentation des fonctions et classes que
  vous allez utiliser ou modifier.
- **Lisibilité** : ajoutez des **docstrings et des commentaires**, et choisissez des noms de
  variables **clairs et explicites**. Votre code doit être compréhensible par un étudiant de première
  année, voire un lycéen.
- **Fonctions courtes** : découpez le code en petites fonctions ou méthodes qui accomplissent **une
  seule tâche**. Le code devient bien plus simple à comprendre.
- **Réutilisabilité** : évitez la duplication en créant des fonctions réutilisables. La
  programmation orientée objet est faite pour ça : pensez **héritage, polymorphisme** et autres
  concepts de la POO. Avant de développer une nouvelle fonctionnalité, regardez si elle peut
  s'appuyer sur une fonction ou une classe existante.

## Normes à utiliser : PEP 8 {/* #pep8 */}

- [PEP 8 – Style Guide for Python Code](https://peps.python.org/pep-0008/)
- Les outils de formatage et de lint du projet (Ruff, isort, Pylint, Pyright) sont décrits dans le
  [setup de l'environnement de dev](./setup_dev.md#outils-de-formatage-et-lint). En cas de
  divergence avec la liste ci-dessous, la configuration du dépôt fait foi.

1. **Longueur des lignes** : 79 caractères au maximum pour le code, 72 pour les commentaires.
2. **Espaces** : autour des opérateurs et après les virgules, mais **pas à l'intérieur** des
   parenthèses, crochets ou accolades.
3. **Commentaires** : clairs et utiles. Commentaires en ligne pour expliquer les parties complexes,
   docstrings pour documenter modules, fonctions, classes et méthodes.
4. **Nommage** :
   - des noms **explicites** pour les variables, fonctions, classes et modules ;
   - variables et fonctions en **minuscules** avec des mots séparés par des **underscores**
     (`my_variable`) ;
   - classes en **CamelCase** (`MyClass`).
5. **Imports** : absolus plutôt que relatifs.
6. **Espaces superflus** : aucun en fin de ligne ni à l'intérieur des parenthèses, crochets ou
   accolades.
7. **Structures de contrôle** : des lignes vides pour séparer les blocs logiquement distincts, et
   des parenthèses pour les expressions complexes dans les `if`, `for`, `while`, ...

## Tests {/* #tests */}

Vos fonctionnalités doivent **toujours** être testées. Cela paraît évident, mais il faut le faire.

- **Testez sur le robot**, ou, quand ce n'est pas possible, écrivez des **tests unitaires** (voir le
  [tutoriel sur les tests unitaires](/tutorials/info/unit-testing)).
- **Faites des tests de non-régression** : vérifiez que votre changement ne modifie pas le
  comportement du reste du code. Pour un refactoring, c'est pareil : le comportement ne doit pas se
  dégrader.

Vidéo conseillée : [The 3 Laws of Writing Bug Free Code](https://www.youtube.com/watch?v=YMPlQCYp7xg).

## Rester simple {/* #kiss */}

**KISS : *Keep It Simple*.** Évitez la complexité inutile : si une solution simple fonctionne,
utilisez-la.

**Prenez du recul.** Quand on a la tête dans le guidon, on fonce vers la solution qu'on croit la
meilleure, alors que ce n'est pas toujours la plus simple.

## Pull requests {/* #pull-requests */}

:::info[À mettre à jour chaque saison]
Les rôles ci-dessous sont ceux de la saison où la règle a été écrite. Mettez-les à jour avec
l'organisation de la saison en cours.
:::

- Seules trois personnes peuvent fusionner dans la branche `dev` : le responsable info des PAMIs, le
  responsable info du robot principal et le chef de projet.
- Pour fusionner, il faut ouvrir une **pull request** : ces relecteurs la relisent, la testent,
  demandent des modifications si besoin, puis la fusionnent dans `dev`.
- Les pull requests sont traitées **une fois par semaine** (le jeudi).

Relire des pull requests prend beaucoup de temps, surtout avec une dizaine de développeurs. Pour que
ça aille vite, **toutes** les règles ci-dessus doivent être respectées ; sinon la pull request vous
est renvoyée jusqu'à ce que tout soit corrigé. Si tout le monde les respecte, tout ira beaucoup plus
vite.

Les conventions de nommage des branches et des commits sont dans le
[setup de l'environnement de dev](./setup_dev.md#conventions-de-nommage-des-branches-et-des-commits).
