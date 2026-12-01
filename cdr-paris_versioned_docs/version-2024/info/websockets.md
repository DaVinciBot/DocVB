---
title: Websockets 2024
description: La bibliothèque websocket symétrique client/serveur du dépôt CDR 2024 - routes, Sender, Receiver, format des messages WSmsg et mode zombie.
sidebar_label: Websockets
sidebar_position: 4
tags: [cdr, paris, info, robot-principal]
---

:::note[Année estimée]
La page Notion « Com Websockets » n'est pas datée : elle est rattachée à 2023-2024 par estimation
(bibliothèque Python du dépôt de cette saison ; sa dernière modification, en octobre 2025, n'était
qu'une réorganisation). Son contenu recoupe la section websockets du rapport code 2023/24, qui est
daté.
:::

Le module websocket a été développé de manière **symétrique** côté serveur et côté client. Seule
l'instanciation diffère ; les autres fonctionnalités portent le même nom et s'utilisent de la même
manière des deux côtés.

## Fonctionnement général {/* #fonctionnement */}

![Schéma général de la bibliothèque websocket : Server, Client, RouteManager, Sender et Receiver](/img/cdr/paris/2024/info/websockets-schema.png)

Il existe deux objets principaux, `Server` et `Client`, construits de manière identique. Chacun
possède un **gestionnaire de routes** qui gère l'envoi et la réception de données sur les routes
associées. Les gestionnaires de routes utilisent deux objets : le **Sender** et le **Receiver**. Ils
gèrent l'envoi de messages et leur réception, avec un système de files d'attente configurable.

## Initialisation {/* #initialisation */}

```py
# Instanciation du client
ws_client = WSclient(logger=..., host="192.168.0.100", port=8080)

# Instanciation du serveur
ws_server = WServer(logger=..., host="0.0.0.0", port=8080)
```

### Routines en parallèle

Une fois le client ou le serveur démarré, on ne peut plus appeler de fonction ni exécuter de code.
La méthode `add_background_task` permet donc d'ajouter, **avant** le lancement, toutes les routines
ou fonctions à exécuter en parallèle. La fonction passée en paramètre doit être asynchrone : c'est du
pseudo-parallélisme basé sur asyncio.

### Démarrage

```py
# Démarrage du client
ws_client.run()

# Démarrage du serveur
ws_server.run()
```

### URL de connexion

Un client se connecte à une route avec l'URL `ws://IP:PORT/ROUTE?sender=NOM`.

## RouteManager {/* #route-manager */}

Une fois l'objet websocket créé, on lui ajoute les routes auxquelles il se connecte (client) ou
qu'il sert (serveur). À chaque route, on associe un gestionnaire composé d'un Sender et d'un
Receiver :

```py
# Côté client : le nom fourni au sender sert à signer les messages envoyés
ws_route_exemple_manager = WSclientRouteManager(WSreceiver(), WSender("Client"))
# On associe le gestionnaire à une route, sur l'instance ws_client définie plus haut
ws_client.add_route_handler("/route_exemple", ws_route_exemple_manager)

# Côté serveur
ws_route_exemple_manager = WServerRouteManager(WSreceiver(), WSender("Server"))
ws_server.add_route_handler("/route_exemple", ws_route_exemple_manager)
```

### Envoyer des messages

On utilise l'attribut `sender` du RouteManager (voir [Sender](#sender)). Côté serveur, on peut
cibler les destinataires. La méthode `get_client` du RouteManager prend le nom d'un client et
renvoie les connexions websocket associées à ce nom (plusieurs si plusieurs clients utilisent le même
nom, une liste vide si aucun ne correspond).

```py
ws_client1 = route_manager.get_client("<nom du client cible 1>")
ws_client2 = route_manager.get_client("<nom du client cible 2>")

# Envoi du message à un client
await route_manager.sender.send(
    WSmsg(sender="le server", msg="message server -> client", data={"data": "donnée en tout genre", 1: "d'autres données"}),
    clients=ws_client1,
)

# Envoi du message à deux clients
await route_manager.sender.send(
    WSmsg(sender="le server", msg="message server -> [client1, client2]", data={"data": "donnée en tout genre", 1: "d'autres données"}),
    clients=[ws_client1, ws_client2],
)
```

### Lire des messages

On utilise l'attribut `receiver` du RouteManager (voir [Receiver](#receiver)).

## Receiver {/* #receiver */}

Le Receiver gère la réception des messages sur la route écoutée.

- Avec l'option **`use_queue`**, il empile tous les messages reçus jusqu'à ce qu'on les lise
  (dépile). Sans file, on accède toujours au dernier message reçu : les messages arrivés entre-temps
  sont perdus.
- Avec l'option **`keep_memory`**, le dernier élément reste toujours disponible : même quand la
  file a été vidée parce que tous les messages ont été lus, on peut relire la dernière valeur.

Par défaut, `use_queue` et `keep_memory` valent `False`.

```py
receiver = WSreceiver(use_queue=True, keep_memory=True)
```

Lire les messages reçus, selon les options choisies (fonction **asynchrone**, à appeler avec
`await`) :

```py
message = await route_manager.receiver.get()
```

Connaître le nombre de messages en attente dans la file (fonction **synchrone**, sans `await`) :

```py
queue_size = route_manager.receiver.get_queue_size()
```

## Sender {/* #sender */}

Le Sender n'a besoin que d'un nom, qui sert à signer les messages pour identifier leur source sur la
route.

```py
sender = WSender("<nom du sender>")
```

La fonction `send` envoie les messages. Côté client, le destinataire est toujours le serveur. Côté
serveur, on choisit les destinataires : à la connexion, chaque client fournit son nom, que le
serveur associe à la connexion websocket. On peut alors cibler un client (ou une liste de clients)
par son nom ; si aucun client n'est précisé, le message est envoyé à tout le monde.

```py
# Message d'un client vers le serveur (pas de cible à préciser)
await route_manager.sender.send(
    WSmsg(sender="un client", msg="message client -> server", data={"data": "donnée en tout genre", 1: "d'autres données"}),
)

# Message du serveur vers tous les clients (aucune cible précisée)
await route_manager.sender.send(
    WSmsg(sender="le server", msg="message server -> clients", data={"data": "donnée en tout genre", 1: "d'autres données"}),
)

# Message du serveur vers un seul client (get_client appartient à WServerRouteManager)
await route_manager.sender.send(
    WSmsg(sender="le server", msg="message server -> client", data={"data": "donnée en tout genre", 1: "d'autres données"}),
    clients=await route_manager.get_client("nom du client cible"),
)
```

`send` est **asynchrone** (à appeler avec `await`) et renvoie un booléen qui indique si l'envoi a
réussi.

:::warning[Option wait_client]
L'option `wait_client` de `send` attend qu'au moins un client soit connecté avant d'envoyer le
message. Désactivée par défaut, elle rend l'instruction **bloquante** tant qu'aucun client n'est
connecté.
:::

## Message {/* #message */}

Tous les messages échangés sont du type `WSmsg`, qui formalise les données :

```py
{
    "sender": str,
    "msg": str,
    "data": any,
    "ts": int
}
```

- `sender` : nom de l'expéditeur.
- `msg` : intitulé du message, qui permet d'appeler la bonne méthode de traitement.
- `data` : le contenu du message. Toutes les structures prises en charge par JSON sont autorisées.
- `ts` : date d'envoi (timestamp). Facultatif ; utile pour déboguer ou garder une trace datée.

### Constructeurs

- À partir d'un objet JSON :

  ```py
  message = WSmsg.from_json(
      {
          "sender": "expediteur",
          "msg": "exemple",
          "data": [1, 2, 3],
          "ts": 1700000000,
      }
  )
  ```

- À partir de texte (JSON sérialisé) :

  ```py
  message = WSmsg.from_str('{"sender": "expediteur", "msg": "exemple", "data": [1, 2, 3]}')
  ```

- À partir d'une réponse aiohttp :

  ```py
  message = WSmsg.from_aiohttp_message(response)  # response : aiohttp.WSMessage
  ```

### Préparer un message avant l'envoi

La méthode `prepare` transforme par défaut le message en chaîne de caractères (le type de base pour
l'envoi en websocket). Avec `str_format=False`, elle le prépare au format JSON. La préparation
vérifie les champs du message et remplit `ts` avec la date actuelle, sauf si un `ts` a déjà été
renseigné.

```py
message = WSmsg.from_json(
    sender="expediteur",
    msg="exemple",
    data=[1, 2, 3],
)

str_prepared_message = message.prepare()
json_prepared_message = message.prepare(str_format=False)
```

### Comparaison

Les opérateurs `==` et `!=` sont redéfinis : ils comparent un à un chaque champ du message.

## Mode zombie {/* #mode-zombie */}

Le mode zombie permet d'envoyer des commandes au robot par websocket, au [format Message](#message).
On utilise un client websocket comme Postman, depuis le même réseau Wi-Fi que le robot, à l'adresse :

```text
ws://rob.local:8080/cmd?sender=p
```

Si l'alias `rob.local` ne fonctionne pas, vérifier qu'il n'a pas été modifié ; en dernier recours,
utiliser directement l'adresse IP du robot.

Le code Python envoyé est évalué puis exécuté. Le mode zombie est défini dans le Brain du robot :
`self` désigne donc ce Brain.

Exécuter une fonction synchrone :

```json
{
    "sender": "dev",
    "msg": "eval",
    "data": "self.actuators.stepper_step(20,21,22)"
}
```

Exécuter une fonction asynchrone (ajouter `await`) :

```json
{
    "sender": "dev",
    "msg": "eval",
    "data": "await undeploy_god_hand()"
}
```

Enchaîner plusieurs fonctions avec une liste de chaînes :

```json
{
    "sender": "dev",
    "msg": "eval",
    "data": ["self.actuators.stepper_step(20,21,22)", "await undeploy_god_hand()"]
}
```
