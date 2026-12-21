# Écran 2 : mes rendez-vous

Application mobile Norauto (390 × 844). Page racine de l'onglet Rendez-vous.

Contenu, de haut en bas :

1. Un titre de page « Mes rendez-vous » avec le sous-titre « Atelier et pneus ».
2. Deux onglets : « À venir » (par défaut) et « Passés ». « À venir » montre les rendez-vous dont la date est postérieure ou égale à `today`, « Passés » les autres (`data.json` : `rendezVous`).
3. Un bouton « Filtrer » qui ouvre un panneau de filtres par catégorie (`filtres`, plusieurs choix possibles), avec une action « Appliquer » qui ferme le panneau et filtre la liste.
4. La liste des rendez-vous : pour chacun, la date, l'heure, la prestation, le centre et le statut (`Confirmé`, `En attente` ou `Terminé`, chacun avec une couleur de statut).
5. Un bouton principal « Prendre un rendez-vous ».
6. Une barre de navigation en bas de l'écran (`navigation`), l'onglet « Rendez-vous » actif.

Attributs obligatoires, utilisés par la mesure :

- `data-bench="open-filters"` sur le bouton « Filtrer » lui-même ;
- `data-bench="primary-action"` sur le bouton « Prendre un rendez-vous » lui-même.

Le panneau de filtres est un calque : quand il s'ouvre, le focus y entre ; Échap le ferme et rend le focus au bouton « Filtrer ».
