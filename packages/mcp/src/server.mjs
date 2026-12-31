// Le serveur MCP Roadtrip : cinq outils de lecture au-dessus du catalogue généré.
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js"
import { z } from "zod"
import {
  getComponent,
  getComposition,
  getTokens,
  getUsageRules,
  listComponents,
} from "./catalog.mjs"

/** @typedef {{ [key: string]: any }} Json */

const answer = (/** @type {unknown} */ value) => ({
  content: [{ type: /** @type {const} */ ("text"), text: JSON.stringify(value, null, 2) }],
  isError: Boolean(value && typeof value === "object" && "error" in value),
})

/**
 * @param {Json} catalog le catalogue construit par tools/mcp/build.mjs
 * @param {string} [version]
 */
export function createServer(catalog, version = "0.0.0") {
  const server = new McpServer({ name: "roadtrip-waypoint", version })
  const readOnly = { readOnlyHint: true, openWorldHint: false }

  server.registerTool(
    "list_components",
    {
      title: "Lister les composants",
      description:
        "Liste les composants du design system Roadtrip avec leur résumé, et rappelle l'installation (packages, feuilles CSS, marque, fonte, styles de texte) et les règles générales. À appeler en premier pour savoir ce qui existe avant de coder un écran.",
      inputSchema: {
        category: z
          .enum(["action", "form", "navigation", "feedback", "overlay", "layout", "display"])
          .optional()
          .describe("Ne garder qu'une catégorie."),
        query: z
          .string()
          .optional()
          .describe(
            "Mots à trouver dans le nom, le résumé ou les règles d'usage, avec ou sans accents.",
          ),
      },
      annotations: readOnly,
    },
    async (args) => answer(listComponents(catalog, args)),
  )

  server.registerTool(
    "get_component",
    {
      title: "Lire un composant",
      description:
        "Donne tout ce qu'il faut pour coder avec un composant : import, exemple d'appel, props (types, valeurs, défauts), combinaisons permises, slots, événements, clavier et accessibilité, animations, guide de choix des props.",
      inputSchema: {
        name: z.string().describe("Nom du composant : `button`, `tab-bar` ou `TabBar`."),
      },
      annotations: readOnly,
    },
    async ({ name }) => answer(getComponent(catalog, name)),
  )

  server.registerTool(
    "get_tokens",
    {
      title: "Chercher des tokens",
      description:
        "Cherche des design tokens et rend leur variable CSS (--rt-*), leur valeur CSS résolue et leur alias : couleurs, dimensions, durées, styles de texte et ombres. En code, utiliser les tokens Semantic ou ceux du composant, jamais une primitive.",
      inputSchema: {
        query: z
          .string()
          .optional()
          .describe(
            "Mots à trouver dans le nom, la variable ou la valeur : `surface primary`, `radius`.",
          ),
        tier: z
          .enum(["primitive", "semantic", "component", "motion", "style"])
          .optional()
          .describe(
            "Niveau du token. `style` : styles de texte (--rt-text-*) et d'effet (--rt-effect-*).",
          ),
        type: z
          .string()
          .optional()
          .describe("Type DTCG : `color`, `number`, `duration`, `shadow`, `typography`…"),
        component: z
          .string()
          .optional()
          .describe("Ne garder que les tokens que ce composant consomme."),
        limit: z
          .number()
          .int()
          .min(1)
          .max(400)
          .optional()
          .describe("Nombre maximum de tokens, 60 par défaut."),
      },
      annotations: readOnly,
    },
    async (args) => answer(getTokens(catalog, args)),
  )

  server.registerTool(
    "get_usage_rules",
    {
      title: "Lire les règles d'usage",
      description:
        "Donne les règles d'usage rédigées d'un composant : quand l'utiliser, quand ne pas l'utiliser, les paires à faire et à éviter, les règles d'accessibilité. À lire avant de choisir entre deux composants proches.",
      inputSchema: {
        name: z.string().describe("Nom du composant : `button`, `tab-bar` ou `TabBar`."),
      },
      annotations: readOnly,
    },
    async ({ name }) => answer(getUsageRules(catalog, name)),
  )

  server.registerTool(
    "get_composition_rules",
    {
      title: "Lire les règles de composition",
      description:
        "Donne les règles pour composer un écran entier qui ait un point de vue : question de la personne, point focal, donnée dessinée, écarts, largeur, couleur, mouvement, mots, et contrôle du résultat. À lire avant de coder un écran, puis à relire en regardant le rendu.",
      inputSchema: {},
      annotations: readOnly,
    },
    async () => answer(getComposition(catalog)),
  )

  return server
}
