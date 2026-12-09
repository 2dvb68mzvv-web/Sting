# Sting

Application STING : https://2dvb68mzvv-web.github.io/Sting/

## Catalogue des repas

Le catalogue des aliments génériques provient de Ciqual. Les produits
commercialisés en France sont issus d’[Open Food Facts](https://world.openfoodfacts.org/data),
sous [licence ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) :

- `off-selection-v3.json.gz` : sélection nettoyée, consultée en premier par le scanner ;
- `off-fr-v1/` : index complet découpé, utilisé en secours. Le script
  `tools/build-off-catalog.py` le produit à partir du JSON filtré de STING
  (arguments : chemin du JSON source et dossier de sortie vide).

## Illustrations des exercices

`movements/` contient les démonstrations des mouvements (CC BY-SA 4.0, voir
`movements/CREDITS.txt`). `movement-data.js` décrit le matériel, les consignes et
les erreurs à éviter ; `muscle-data.js` associe chaque exercice à ses muscles.

## Données des utilisateurs

Toutes les données restent sur l’appareil (`localStorage`, clé `sting_v1`).
Préférences : `sting_preferences_v1`. Séance en cours : `sting_workout_draft_v2`.
Le service worker (`sw.js`) ne gère que des caches préfixés `sting-app-` et ne
touche jamais aux données.

## Tests

```
node --test tests/muscle-map.test.cjs
node --test tests/training-builder.test.cjs
```
