# @plopaton42/waypoint-check

## 0.1.0

### Minor Changes

- 243d467: Nouvelle commande `waypoint-check` : une application contrôle son code et ses pages contre Roadtrip, en local ou dans sa CI. Le MCP la signale aux agents.
- `waypoint-check` suit les composants réexportés par l'application, même renommés, et contrôle les champs des listes (`items`) écrites en clair. Le MCP comprend les mots français (« modale », « bordure », « fond ») et dit ce que Roadtrip ne livre pas encore.
- 12c18fa: `waypoint-check --usage` compte les composants Roadtrip d'une application face aux contrôles refaits à la main, en texte ou en JSON.
