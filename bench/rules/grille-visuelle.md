# Grille de qualité visuelle

> Fixée le 31 décembre 2026, avant les essais du soir, et complétée le même jour (critère `page`) après la remarque de Simon : un écran doit se lire comme une vraie page, pas comme une planche de concept. Elle sert au juge en aveugle (`tools/bench/juge.mjs`) comme aux designers (`tools/bench/blind.mjs`). Le juge ne sait pas quelle approche a produit la capture.

Chaque critère se note de 1 (mauvais) à 5 (très bon), sur la capture seule, rendue à 390 × 844 px.

| Critère                                   | 1                                                                    | 5                                                             |
| ----------------------------------------- | -------------------------------------------------------------------- | ------------------------------------------------------------- |
| `action` : action principale              | Plusieurs actions se disputent l'attention, ou aucune ne ressort     | Une seule action principale, évidente au premier coup d'œil   |
| `hierarchie` : hiérarchie                 | On ne sait pas quoi lire en premier                                  | Titre, contenu et détails se lisent dans l'ordre, sans effort |
| `espacement` : espacements et alignements | Marges irrégulières, éléments collés ou flottants                    | Rythme régulier, alignements nets, blocs bien séparés         |
| `typo` : typographie                      | Tailles et graisses au hasard, texte trop petit                      | Échelle cohérente, graisses qui hiérarchisent, texte lisible  |
| `etats` : états                           | On ne voit pas ce qui est choisi, désactivé ou en erreur             | Chaque état se voit et se comprend sans légende               |
| `finition` : finition                     | Aspect brut, daté ou « généré », couleurs criardes, bordures partout | Moderne et soigné, retenu, digne d'un produit en production   |

Note globale de 1 à 10 : « je livrerais cet écran tel quel » vaut 8 ou plus. Un écran joli qui ne se comprend pas comme une vraie page ne dépasse pas 5.
