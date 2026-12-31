# @plopaton42/waypoint-mcp

## 0.1.0

### Minor Changes

- `waypoint-check` suit les composants réexportés par l'application, même renommés, et contrôle les champs des listes (`items`) écrites en clair. Le MCP comprend les mots français (« modale », « bordure », « fond ») et dit ce que Roadtrip ne livre pas encore.
- Première version : 19 composants Vue 3, leur CSS, les tokens de la marque Norauto importés de Figma, et le serveur MCP qui les décrit aux agents. Les cinq packages avancent au même numéro.

### Patch Changes

- 243d467: Nouvelle commande `waypoint-check` : une application contrôle son code et ses pages contre Roadtrip, en local ou dans sa CI. Le MCP la signale aux agents.
