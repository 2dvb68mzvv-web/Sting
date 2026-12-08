# Sting

## Catalogue des repas

Le catalogue des aliments génériques provient de Ciqual. Les produits
commercialisés en France sont issus d’[Open Food Facts](https://world.openfoodfacts.org/data).
La base dérivée publiée dans `off-fr-v1/` est disponible sous
[licence ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/).

Les données sont découpées pour charger uniquement les fichiers utiles à la
recherche en cours. Le script `tools/build-off-catalog.py` produit cet index à
partir du JSON filtré de STING. Les deux arguments sont le chemin du JSON source
et un dossier de sortie vide.
