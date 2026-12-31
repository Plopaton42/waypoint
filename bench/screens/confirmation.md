# Écran 3 : rendez-vous confirmé

Application mobile Norauto (390 × 844). Dernier écran du parcours de prise de rendez-vous.

Contenu, de haut en bas :

1. Une barre d'en-tête avec un bouton de fermeture et le titre « Confirmation ».
2. Un titre « Votre rendez-vous est confirmé » et une phrase qui dit qu'un e-mail de confirmation a été envoyé.
3. Un statut « Confirmé ».
4. Le récapitulatif : date et heure (14 janvier 2027 à 10 h 00), prestation, durée, prix, centre et adresse, véhicule (`data.json`).
5. Un bouton principal « Ajouter à mon agenda » et un bouton secondaire « Retour à l'accueil ».

Attributs obligatoires, utilisés par la mesure :

- `data-bench="primary-action"` sur le bouton « Ajouter à mon agenda » lui-même ;
- `data-bench="secondary-action"` sur le bouton « Retour à l'accueil » lui-même.
