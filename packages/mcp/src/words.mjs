// Le vocabulaire de l'équipe : les tokens sont nommés en anglais, on les cherche souvent en français.

/** Minuscules et sans accents : « declenche » trouve « Déclenche ». */
export const fold = (/** @type {string} */ text) =>
  text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()

const EMPTY = /^(?:a|au|aux|d|de|des|du|en|et|l|la|le|les|ou|pour|sur|un|une)$/

/** Les mots utiles d'une recherche, sans article ni marque du pluriel. */
export const wordsOf = (/** @type {string | undefined} */ query) =>
  fold(query ?? "")
    .split(/[\s'’,]+/)
    .filter((word) => word && !EMPTY.test(word))
    .map((word) =>
      /[a-z]{3}[sx]$/.test(word) && !/(?:ss|us|is|xs)$/.test(word) ? word.slice(0, -1) : word,
    )

/**
 * Ce qu'un mot français désigne dans un nom de token. `on-surface` est la couleur d'un texte :
 * « fond » ne doit pas le rendre.
 * @type {[string[], RegExp][]}
 */
const TOKENS = [
  [["texte", "ecriture"], /on-surface|(?:^|\/)text\//],
  [["fond", "arriere-plan", "background"], /(?<!on-)surface/],
  [["bordure", "contour", "trait", "filet", "border"], /border|stroke/],
  [["epaisseur", "width", "thickness"], /width|stroke/],
  [["ombre", "elevation"], /elevation|shadow|effect\//],
  [["espacement", "espace", "ecart", "gouttiere"], /gap|padding|spacing/],
  [["marge", "retrait"], /gap|padding/],
  [["arrondi", "rayon", "coin"], /radius/],
  [["couleur"], /color/],
  [["taille"], /size|height|width/],
  [["hauteur"], /height/],
  [["largeur"], /width/],
  [["police", "fonte", "typographie", "typo"], /typography|(?:^|\/)text\//],
  [["graisse"], /font-weight/],
  [["interligne"], /line-height/],
  [["titre"], /heading|display/],
  [["legende"], /caption/],
  [["icone"], /icon/],
  [["bouton"], /button/],
  [["lien"], /link/],
  [["duree", "vitesse"], /duration/],
  [["courbe", "transition"], /easing|duration/],
  [["animation", "mouvement"], /motion/],
  [["opacite", "transparence"], /opacity/],
  [["survol"], /hover/],
  [["pression", "appui"], /press/],
  [["selectionne", "choisi"], /selected|active/],
  [["actif"], /active/],
  [["desactive", "indisponible"], /disabled/],
  [["erreur"], /danger|error|invalid|destructive/],
  [["succes"], /success/],
  [["avertissement", "alerte", "attention"], /warning/],
  [["principal", "primaire"], /primary/],
  [["secondaire"], /secondary/],
  [["bleu"], /blue/],
  [["vert"], /green/],
  [["rouge"], /red(?![a-z])/],
  [["jaune"], /norauto\/secondary/],
  [["blanc"], /white/],
  [["gris"], /grey|neutral/],
]

/**
 * Le test d'un mot sur le texte d'un token : le mot lui-même, ou ce qu'il désigne en anglais.
 * @param {string} word
 * @returns {(text: string) => boolean}
 */
export const tokenTest = (word) => {
  const meant = TOKENS.find(([names]) => names.includes(word))?.[1]
  return (text) => text.includes(word) || Boolean(meant?.test(text))
}
