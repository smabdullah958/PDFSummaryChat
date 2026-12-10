let js = require("@eslint/js");
let globals = require("globals");

module.exports = [
  {
    ignores: ["node_modules/**", "uploads/**", "coverage/**", "dist/**"],
  },
  {
    files: ["**/*.js"],

    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "commonjs",
      globals: globals.node,
    },

    rules: {
      ...js.configs.recommended.rules,
      "no-unused-vars": [
        "warn",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
        },
      ],
      "no-undef": "error",
    },
  },
];
