# Hypothèses du banc A/B/C

Écrites le 21 décembre 2026, avant tout lancement réel, et validées par Simon le même jour. Elles ne se modifient pas après coup : un résultat qui les contredit se publie tel quel.

## Ce que nous attendons

| #   | Hypothèse                                                                                                                                 | Mesure qui la tranche                                 |
| --- | ----------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| H1  | B et C produisent nettement moins de code que A pour le même écran                                                                        | Lignes de code                                        |
| H2  | A produit plus de violations d'accessibilité et échoue plus souvent au scénario clavier, surtout sur le panneau de filtres et les onglets | axe graves, clavier réussi                            |
| H3  | Les écrans de A varient davantage d'une répétition à l'autre                                                                              | Écart visuel entre répétitions                        |
| H4  | C est propre du premier coup plus souvent que B, parce qu'il peut se contrôler lui-même                                                   | Propre du premier coup, tours de correction           |
| H5  | Au test d'évolution, B et C appliquent les trois changements sans agent ; A les applique avec un coût par écran et des oublis             | Changements appliqués, tokens et temps de l'évolution |

## Là où A pourrait gagner

| #   | Hypothèse                                                                                                              | Mesure qui la tranche |
| --- | ---------------------------------------------------------------------------------------------------------------------- | --------------------- |
| H6  | Sur l'écran le plus simple (confirmation), A est aussi rapide ou plus rapide que B et C                                | Temps, tokens         |
| H7  | C consomme plus de tokens en lecture que B, à cause des appels au MCP                                                  | Tokens lus            |
| H8  | Au jugement en aveugle, A peut obtenir des écrans visuellement aussi soignés, puisqu'il dessine librement              | Grille en aveugle     |
| H9  | Au test d'évolution, le changement de couleur (un token) passe aussi dans A sans agent, si A a bien utilisé les tokens | Couleur appliquée     |
