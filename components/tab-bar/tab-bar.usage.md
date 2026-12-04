# TabBar

La tab bar bascule entre des vues de même niveau : une seule est visible à la fois, et changer d'onglet ne quitte pas la page.

## Quand l'utiliser

Pour découper un même objet en vues parallèles : les périodes d'un planning (Jour, Semaine, Mois), les volets d'une fiche véhicule (Entretien, Historique, Documents).

Avant, trois boutons côte à côte dont l'un semble sélectionné : rien ne dit que ce sont des vues du même contenu.

Après, une tab bar : le soulignement épais marque la vue active, les flèches du clavier passent de l'une à l'autre.

## Quand ne pas l'utiliser

Pour aller vers une autre page, prendre la navigation principale. Pour filtrer une liste, prendre des chips de filtre : un onglet remplace toute la vue, un filtre la réduit. Au-delà de six onglets, ou quand les libellés ne tiennent plus sur une ligne, prendre une liste déroulante.

## Les onglets

Chaque onglet a un libellé d'un ou deux mots, de même nature grammaticale que ses voisins. Le sous-libellé donne une précision qui change (« Aujourd'hui », « S. 49 ») ; s'il est présent sur un onglet, il l'est sur tous, sinon la barre danse. Le compteur annonce un nombre d'éléments à voir dans la vue, pas un total décoratif. L'icône double le libellé, elle ne le remplace pas.

Un onglet indisponible reste visible et grisé quand l'utilisateur doit savoir que la vue existe. Si elle n'a aucun sens pour lui, on retire l'élément de la liste.

## La variante

`primary` souligne l'onglet actif en couleur de marque : c'est la barre principale d'une page. `secondary` le souligne en neutre foncé, pour une barre de second niveau placée sous une barre `primary` ou dans un panneau.

## La valeur

`v-model` porte la `value` de l'onglet actif. Un onglet est toujours actif : on initialise le `v-model` avec la première vue utile, pas avec une valeur vide.
