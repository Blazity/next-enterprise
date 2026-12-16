import stylistic from "@stylistic/eslint-plugin"
import parser from "@typescript-eslint/parser"
import { defineConfig } from "eslint/config"
import ignores from "./ignores.mjs"

// Limit formatting to block structure. Other ESLint fixes can change application code.
export default defineConfig([
  ignores,
  {
    files: ["**/*.{js,jsx,ts,tsx}"],
    languageOptions: { parser },
    linterOptions: { noInlineConfig: true },
    plugins: { "@stylistic": stylistic },
    rules: {
      curly: ["error", "all"],
      "@stylistic/padding-line-between-statements": [
        "error",
        { blankLine: "always", prev: "*", next: "if" },
        { blankLine: "always", prev: "if", next: "*" },
      ],
    },
  },
])
