# @plopaton42/waypoint-mcp

Serveur MCP du design system Roadtrip. Un agent y lit les composants, leurs props, les tokens et les règles d'usage, sans ouvrir le code.

Le catalogue (`dist/catalog.json`) est généré par `tools/mcp/build.mjs` depuis les contrats, les fichiers d'usage, les guides de choix, le CSS et les tokens. Il ne s'édite pas : `pnpm build` le reconstruit, avec un `dist/llms.txt` qui résume le design system pour un agent sans MCP.

## Outils

| Outil             | Ce qu'il rend                                                                                                                                                                                |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `list_components` | Les composants et leur résumé, filtrables par catégorie ou par mots, avec les règles générales                                                                                               |
| `get_component`   | Import, exemple d'appel, props de code (types, valeurs, défauts), combinaisons permises, slots, événements, clavier et accessibilité, animations, guide de choix, nombre de tokens consommés |
| `get_tokens`      | Les tokens trouvés : variable CSS `--rt-*`, valeur résolue, alias. Filtres `query`, `tier`, `type`, `component`, `limit`                                                                     |
| `get_usage_rules` | Le texte d'usage d'un composant, ses paires à faire / à éviter, ses règles d'accessibilité                                                                                                   |

Les recherches se font en français ou en anglais : `modale` trouve Drawer, `bordure` trouve les tokens `border`. Une recherche sans réponse le dit, avec ce qui existe et ce que Roadtrip ne livre pas encore (`tools/mcp/missing.json`, dont une entrée s'efface quand son composant arrive). Les autres noms d'un composant s'écrivent dans son contrat, `keywords`.

Les quatre outils sont en lecture seule. Un nom de composant s'écrit `tab-bar`, `TabBar` ou `tabbar`.

## Lancer

```sh
pnpm --filter @plopaton42/waypoint-mcp build
node packages/mcp/bin/waypoint-mcp.mjs
```

Le serveur parle sur l'entrée et la sortie standard. Déclaration type dans un client MCP :

```json
{
  "mcpServers": {
    "roadtrip": {
      "command": "node",
      "args": ["packages/mcp/bin/waypoint-mcp.mjs"]
    }
  }
}
```

Le chemin de `args` part de la racine du repo : ailleurs, écrire un chemin absolu. Le serveur lit `dist/` : relancer le build après un changement de composant ou de token.
