/**
 * ESLint's flat configuration for this project.
 *
 * The file carries an .mjs extension rather than .js on purpose.
 * The configuration is written as an ES module, but package.json has
 * no "type" field, so Node has to guess the module system and emits
 * a MODULE_TYPELESS_PACKAGE_JSON warning on every lint run. Node
 * suggests curing that by adding "type": "module" to package.json,
 * but that is the wrong cure here: the dozen build files under
 * scripts/ and config/ are all CommonJS and would break. Naming
 * this file .mjs makes it unambiguously an ES module and leaves the
 * build scripts alone.
 */

import prettierRecommended from "eslint-plugin-prettier/recommended";

/* ---------------------------------------------------------------- *
 * Language Options
 * ---------------------------------------------------------------- */

/**
 * Everything under src/ is modern browser-targeted React: ES
 * modules with JSX. ESLint's default parser understands ES modules
 * but not JSX, so without this entry every component fails with
 * "Parsing error: Unexpected token <" on its first angle bracket.
 *
 * Note that this only teaches the linter to *read* our source. The
 * React-specific rule set still comes from eslint-config-react-app,
 * which the webpack build applies through eslint-webpack-plugin
 * using the eslintConfig block in package.json. That block is
 * legacy eslintrc format and cannot be extended from a flat config
 * without a compatibility shim, so the two configurations
 * deliberately stay separate: webpack lints for React correctness
 * during a build, and this file lints for formatting on demand.
 */
const languageOptions = {
  ecmaVersion: "latest",
  sourceType: "module",
  parserOptions: {
    ecmaFeatures: {
      jsx: true,
    },
  },
};

/* ---------------------------------------------------------------- *
 * Configuration
 * ---------------------------------------------------------------- */

// The language options must come before the prettier entry so that
// the files it reports on have already been parsed successfully.
const config = [
  {
    files: ["**/*.js", "**/*.jsx", "**/*.mjs"],
    languageOptions,
  },
  prettierRecommended,
];

export default config;
