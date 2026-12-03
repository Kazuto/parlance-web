/**
 * @type {import('lint-staged').Configuration}
 */
export default {
  "*.{js,json,css,md,mdx}": ["oxfmt"],
  "*.{ts,tsx}": ["oxlint --fix", "oxfmt"],
  // ESLint checks only .vue files, for the rules oxlint lacks.
  "*.vue": [
    "oxlint --fix",
    "eslint --cache --cache-strategy content --fix",
    "oxfmt",
  ],
};
