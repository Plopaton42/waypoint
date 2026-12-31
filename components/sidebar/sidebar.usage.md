# Sidebar

La sidebar porte la navigation d'une application de bureau : ses pages en haut, le compte en bas. Dépliée, elle montre les libellés ; repliée, elle ne garde que les icônes et rend la place au contenu.

## Quand l'utiliser

Pour un outil que l'on garde ouvert toute la journée et dont on change souvent de page : le planning d'atelier, le suivi des véhicules, un tableau de bord.

Avant, un menu déroulant dans l'en-tête : deux clics pour chaque changement de page, et rien ne dit où l'on se trouve.

Après, une sidebar : chaque page est à un clic, et la page active reste teintée.

## Quand ne pas l'utiliser

Sur un téléphone, prendre une bottom nav. Pour passer d'une vue à l'autre dans une même page, prendre une tab bar. Pour parcourir une arborescence de plus de deux niveaux, prendre un tree view : la sidebar n'a que des pages et des sous-pages. Sur un site e-commerce, la navigation est dans l'en-tête.

## Repliée ou dépliée

La barre s'ouvre dépliée. Le bouton rond la replie, et `v-model:collapsed` donne sa valeur : l'application la garde pour la visite suivante. Repliée, une bulle montre le nom de chaque icône au survol et au focus. Toute entrée a donc une icône, différente de ses voisines.

## Les catégories

`showCategories` regroupe les entrées sous leur `category`, dans l'ordre où elles arrivent. En dessous de sept entrées, une liste plate se lit plus vite.

## Les sections

Une entrée qui a des `children` devient une section : elle s'ouvre au clic et ne mène nulle part elle-même. La section qui contient la page active s'ouvre toute seule. Barre repliée, un clic sur une section déplie la barre, puis montre ses sous-pages.

## Le bas de barre

`footerItems` reçoit deux ou trois lignes : le compte, l'aide, la déconnexion. Une `description` transforme la ligne en carte de profil, avec la photo donnée par `picture`. Ces lignes émettent `select`. Pour un visiteur non connecté, le slot `footer` reçoit un bouton « Se connecter ».
