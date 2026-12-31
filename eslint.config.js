import js from "@eslint/js"
import vue from "eslint-plugin-vue"
import tseslint from "typescript-eslint"
import globals from "globals"

export default tseslint.config(
  {
    ignores: [
      "**/dist/**",
      "**/coverage/**",
      "**/node_modules/**",
      // Résultats du banc A/B/C, produits en local et non versionnés.
      "bench/results/**",
      // Script exécuté dans Figma, pas dans Node : `return` et `await` au premier niveau.
      "tools/tokens/figma-export.js",
      "tools/tokens/figma-styles-export.js",
      "tools/figma/*.js",
      "components/*/*.figma*.js",
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  // Niveau « essential » : les règles de mise en forme sont laissées à Prettier.
  ...vue.configs["flat/essential"],
  {
    files: ["**/*.vue"],
    languageOptions: { parserOptions: { parser: tseslint.parser } },
    // Les composants portent le nom du contrat (Button, Radio), en un seul mot.
    rules: { "vue/multi-word-component-names": "off" },
  },
  {
    files: ["apps/**", "components/**", "composition/**"],
    languageOptions: { globals: globals.browser },
  },
  {
    files: ["tools/**", "*.config.*", "**/vite.config.ts"],
    languageOptions: { globals: globals.node },
  },
  {
    // Le banc évalue une partie de son code dans la page mesurée (Playwright).
    files: ["tools/bench/**", "bench/**"],
    languageOptions: { globals: { ...globals.node, ...globals.browser } },
  },
)
