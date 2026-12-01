---
title: Brain 2024
description: Le Brain qui orchestre toutes les tâches du robot 2024 - décorateur Brain.task, one-shot, routines, timeouts, multiprocessing et leurs limites.
sidebar_label: Brain
sidebar_position: 3
tags: [cdr, paris, info, robot-principal]
---

Le Brain est essentiel au fonctionnement global du robot : il gère l'exécution de toutes les tâches.
Il s'appuie largement sur la bibliothèque **asyncio** de Python, pour exécuter du code asynchrone,
ainsi que sur le **multiprocessing**.

Avantages :

- gestion des erreurs ;
- isolation des exécutions ;
- journaux détaillés de l'exécution des tâches ;
- toutes les méthodes partagent les attributs de la classe via `self`, ce qui rend la communication
  entre elles transparente.

## Task {/* #task */}

Pour transformer une méthode du Brain en tâche, et contrôler son exécution, on utilise le
décorateur `Brain.task()` :

```py
@Brain.task(...)
async def ma_methode(self):
    pass
```

Le décorateur a deux paramètres obligatoires : `process` et `run_on_start`. Ils sont obligatoires
pour la clarté du code : on voit tout de suite quelle méthode s'exécute dans un processus secondaire
et quelles méthodes démarrent au lancement du Brain.

### One-shot

Pour les tâches qui ne s'exécutent qu'une seule fois, on crée une « one_shot_task » :

```py
@Brain.task(process=[True / False], run_on_start=[True / False])
async def methode_one_shot(self):
    pass
```

### Routine

Pour les tâches qui s'exécutent à l'infini, on précise un `refresh_rate` : la méthode est appelée
en boucle (même si elle plante), avec une pause de `refresh_rate` secondes entre deux exécutions.

```py
@Brain.task(process=[True / False], run_on_start=[True / False], refresh_rate=0.5)
async def methode_routine(self):
    pass
```

Ici, la méthode est exécutée à l'infini avec une pause de 0,5 s entre chaque exécution.

### Timeout

On peut ajouter un `timeout` à une routine ou à un one-shot : la tâche est interrompue au bout de
cette durée. C'est utile pour définir des phases de jeu : on associe chaque phase à une durée
maximale et, en cas de dépassement, la phase est interrompue et la suite de la stratégie prend le
relais.

```py
# Routine avec timeout
@Brain.task(process=[True / False], run_on_start=[True / False], refresh_rate=[durée en secondes], timeout=10)
async def methode_timed_routine(self):
    pass

# One-shot avec timeout
@Brain.task(process=[True / False], run_on_start=[True / False], timeout=10)
async def methode_timed_one_shot(self):
    pass
```

Ces deux méthodes s'interrompent quoi qu'il arrive au bout de 10 secondes.

### Codes de retour

Une fois exécutée, une tâche renvoie un code qui indique comment elle s'est terminée :

```py
class ExecutionStates(IntEnum):
    CORRECTLY = 0       # Exécution normale : ni timeout ni crash
    TIMEOUT = 1         # Interrompue car le timeout a été dépassé
    ERROR_OCCURRED = 2  # Interrompue par une erreur (crash de la fonction)
```

## Multiprocessing {/* #multiprocessing */}

On peut exécuter une tâche (routine ou one-shot) dans un autre processus pour mieux répartir la
charge CPU. C'est particulièrement utile pour les tâches gourmandes, qui bloqueraient sinon le
processus principal (voir [le GIL](./index.md#gil)).

La principale difficulté du multiprocessing est de faire communiquer des objets Python entre
processus. Avec le Brain, c'est transparent : au lancement d'un processus, une copie des attributs du
Brain est créée et partagée entre tous les processus. Quand un attribut est modifié (du processus
principal vers le secondaire ou l'inverse), le Brain synchronise automatiquement la copie avec
l'instance initiale. Cette copie partagée est un dictionnaire proxy, issu de la classe `Manager` de
la bibliothèque `multiprocessing`.

### Limite : les attributs doivent être sérialisables

Seuls les attributs **sérialisables** peuvent être partagés via le dictionnaire proxy. Les types pris
en charge :

```py
serialized_types = (
    Logger,
    int,
    float,
    str,
    list,
    set,
    dict,
    tuple,
    OrientedPoint,
    Point,
    type(None),
)
```

Il est donc compliqué de partager un objet complexe à utiliser dans un autre processus. Pour
contourner le problème, on instancie l'objet directement dans le processus. Exemple avec une
caméra : son utilisation est gourmande, donc idéale pour du multiprocessing, mais l'objet caméra
n'est pas sérialisable. On récupère donc sa configuration via un attribut, puis on l'instancie dans
le processus :

```py
@Brain.task(process=True, run_on_start=[True / False])
def camera_in_other_process(self):
    camera = Camera(
        res_w=self.config.CAMERA_RESOLUTION[0],
        res_h=self.config.CAMERA_RESOLUTION[1],
        captures_path=self.config.CAMERA_SAVE_PATH,
        undistorted_coefficients_path=self.config.CAMERA_COEFFICIENTS_PATH,
    )
```

:::warning
Une tâche exécutée dans un processus séparé est **synchrone** : écrire `def` et non `async def`.
:::

La configuration est accessible via `self` (qui pointe en réalité vers la copie partagée du Brain).

### Routine dans un autre processus : `define_loop_later`

Une fois la caméra instanciée, il faut capturer et traiter des images en continu, donc une routine.
Or on ne peut pas créer de routine à l'intérieur d'une tâche, surtout dans un processus séparé.
L'option `define_loop_later` répond à ce besoin : elle définit une tâche comme une routine, avec une
partie qui ne s'exécute qu'une fois (la création de l'objet caméra).

```py
@Brain.task(process=True, run_on_start=[True / False], refresh_rate=0.1, define_loop_later=True)
def camera_in_other_process(self):
    camera = Camera(
        res_w=self.config.CAMERA_RESOLUTION[0],
        res_h=self.config.CAMERA_RESOLUTION[1],
        captures_path=self.config.CAMERA_SAVE_PATH,
        undistorted_coefficients_path=self.config.CAMERA_COEFFICIENTS_PATH,
    )

    # ---Loop--- #
    camera.capture()
    # ... traitement d'image ... #
```

:::tip
La tâche est une routine (avec une partie exécutée une seule fois) : ne pas oublier le
`refresh_rate`. Comme elle tourne hors du processus principal, on peut baisser fortement le
`refresh_rate` pour une routine à haute fréquence.
:::

C'est le commentaire `# ---Loop--- #` qui sépare la partie one-shot de la routine : ce simple
commentaire modifie l'exécution du code, par métaprogrammation. Ce code revient en réalité à :

```py
@Brain.task(process=False, run_on_start=False)
async def one_shot_part(self):
    return Camera(
        res_w=self.config.CAMERA_RESOLUTION[0],
        res_h=self.config.CAMERA_RESOLUTION[1],
        captures_path=self.config.CAMERA_SAVE_PATH,
        undistorted_coefficients_path=self.config.CAMERA_COEFFICIENTS_PATH,
    )

@Brain.task(process=False, run_on_start=False, refresh_rate=0.1)
async def routine_part(self, camera):
    camera.capture()
    # ... traitement d'image ... #

@Brain.task(process=True, run_on_start=[True / False])
def camera_in_other_process(self):
    # Initialisation des objets
    camera = asyncio.run(self.one_shot_part())
    # Exécution infinie
    asyncio.run(self.routine_part(camera))
```

On peut aussi définir son propre marqueur de boucle :

```py
@Brain.task(process=True, run_on_start=[True / False], refresh_rate=0.1, define_loop_later=True, start_loop_marker="#- My Custom Loop Marker -#")
def camera_in_other_process(self):
    camera = Camera(...)

    #- My Custom Loop Marker -#
    camera.capture()
    # ... traitement d'image ... #
```

## Points de vigilance et limitations {/* #limitations */}

Le Brain est pratique, mais certains points sont à bien comprendre pour en tirer tout le potentiel.

### `__init__` dynamique

Pour alléger l'`__init__`, qui consiste surtout à recopier les paramètres dans des attributs :

```py
def __init__(self, logger: Logger, obj1: type_obj1, obj2: type_obj2, obj3: type_obj3) -> None:
    self.logger = logger
    self.obj1 = obj1
    self.obj2 = obj2
    self.obj3 = obj3
```

l'`__init__` du Brain le fait automatiquement. Il suffit d'écrire :

```py
def __init__(self, logger: Logger, obj1: type_obj1, obj2: type_obj2, obj3: type_obj3) -> None:
    super().__init__(logger, self)
```

### Attributs partagés entre processus

Pour qu'un attribut créé dans l'`__init__` soit partagé entre les processus, il faut le définir
**avant** `super().__init__(logger, self)`. Sinon, il n'est disponible que dans le processus
principal.

```py
def __init__(self, logger: Logger, obj1: type_obj1) -> None:
    # Attribut disponible dans tous les processus
    self.attr_multi_process = 0

    super().__init__(logger, self)

    # Attribut disponible uniquement dans le processus principal
    self.attr_main_process = 0
```

### Sérialisation des attributs

À l'appel de l'`__init__`, le Brain sérialise automatiquement tous les attributs. Comme la plupart
des objets manipulés ne sont pas sérialisables, le logger affiche un avertissement pour chacun d'eux.
Ce n'est pas une erreur, mais un attribut non sérialisé n'est pas disponible dans les autres
processus.

![Exemple d'avertissement du logger pour un attribut non sérialisable](/img/cdr/paris/2024/info/brain-warning-serialisation.png)

### Limites du `refresh_rate`

L'exécution des tâches est asynchrone : c'est du pseudo-parallélisme. Une routine avec un
`refresh_rate` très faible monopolise le temps CPU et peut ralentir tout le Brain.

:::danger
Ne jamais mettre un `refresh_rate` à 0. Régler ce paramètre avec attention.
:::

### Latence de la communication entre processus

La synchronisation entre le Brain partagé et son instance passe par une routine à très haute
fréquence (`refresh_rate` de 0,01 s par défaut). Même optimisée, elle n'est pas instantanée : en
tenir compte avant de déplacer un traitement dans un autre processus.
