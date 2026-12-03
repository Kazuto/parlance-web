// @ts-check
import oxlint from "eslint-plugin-oxlint";
import withNuxt from "./.nuxt/eslint.config.mjs";

// Oxlint runs every rule it can (see .oxlintrc.json). It can't read Vue
// templates, so ESLint checks only .vue files, for the rules oxlint lacks: the
// template rules, a few Vue script rules and unused variables, which only
// ESLint can match against the template.
export default withNuxt(
  {
    ignores: ["**/*.{js,mjs,cjs,ts,tsx,mts,cts}"],
  },
  {
    rules: {
      "vue/no-multiple-template-root": "off",
      // Oxlint runs it through its JS plugin support.
      "nuxt/prefer-import-meta": "off",
    },
  },
  ...oxlint.buildFromOxlintConfigFile("./.oxlintrc.json"),
);
