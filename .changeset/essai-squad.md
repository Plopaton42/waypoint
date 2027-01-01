---
"@plopaton42/waypoint-vue": patch
"@plopaton42/waypoint-mcp": patch
"@plopaton42/waypoint-check": patch
---

- FilterSelect : sur une zone étroite, le focus entre dans le tiroir dès la première ouverture et revient à la puce à la fermeture.
- MCP : « épaisseur » et « border width » trouvent les tokens de trait, une recherche de point de rupture dit qu'il n'y a pas encore de token, et une recherche à plusieurs mots sans réponse cherche aussi chaque mot dans ce qui n'existe pas encore.
- Mesure de l'usage : un `<button>` qui porte trois textes ou plus, comme une ligne de liste, n'est plus compté comme un Button refait à la main.
