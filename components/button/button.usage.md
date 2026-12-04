## Quand l'utiliser

Pour déclencher une action dans la page (enregistrer, valider, supprimer) ou pour une navigation qui doit ressortir comme un appel à l'action. Pour un simple lien dans un texte, utiliser un lien. Pour une action sans libellé visible (fermer, flèche précédente), passer `iconOnly` : le libellé reste obligatoire, il sert de nom accessible.

## Ergonomie

Le bouton principal se place à droite d'un groupe d'actions, l'action d'annulation à sa gauche. Dans un formulaire, le bouton d'envoi utilise `type="submit"`. Quand le bouton mène à une autre page, lui donner un `href` plutôt qu'une redirection en JavaScript. Un bouton `disabled` s'accompagne d'une explication visible : l'utilisateur doit savoir pourquoi il ne peut pas agir. Un libellé tient sur une ligne : au-delà de trois mots, reformuler.
