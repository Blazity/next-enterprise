import { defineConfig, globalIgnores } from "eslint/config"
import nextVitals from "eslint-config-next/core-web-vitals"
import nextTs from "eslint-config-next/typescript"
import prettier from "eslint-config-prettier/flat"
import storybook from "eslint-plugin-storybook"
import * as fs from "fs"

import project from "./lint/plugin.mjs"

// Application source the project conventions apply to. Config files and scripts at the root are excluded.
const SOURCE_FILES = ["app/**", "features/**", "components/**", "lib/**", "lp-items.tsx", "instrumentation.ts"]
const SHARED_FILES = ["components/**", "lib/**"]
const IMG_COMPONENT = "components/Img.tsx"

const PARENT_DIRECTORY = {
  group: ["../*"],
  message:
    "Import project files through the @/ alias, for example @/lib/safe-action. Inside a feature, import its files with ./.",
}
const FEATURE_INTERNALS = {
  group: ["@/features/*/*"],
  message:
    "Import a feature only through its entry, for example @/features/notes. If other code needs this file, export it from that feature's index.ts, or move it to components/ or lib/ when several features use it.",
}
const APP_IMPORTS = {
  group: ["@/app", "@/app/*"],
  message: "Nothing imports from app/. Move the shared code to a feature, components/ or lib/.",
}
const SHARED_TO_FEATURE = {
  group: ["@/features", "@/features/*"],
  message:
    "Shared code in components/ and lib/ must not depend on a feature. Pass what it needs as props or arguments, or move the code into the feature.",
}
const ENV_MESSAGE = "Read environment variables through `env` from env.mjs, where each one is declared and validated."
const ENV_PROPERTY = { object: "process", property: "env", message: ENV_MESSAGE }
// Timers in product code usually patch over an ordering or state problem, and copies of the patch spread.
const PRODUCT_FILES = ["app/**", "features/**"]
const TIMER_MESSAGE =
  "Do not use timers in app/ or features/; they usually hide an ordering or state problem. Derive the value during render, use useTransition or useOptimistic for pending UI, useDeferredValue instead of a debounce, and CSS transitions for visual delays. If the feature truly needs a timer, use a hook from lib/: useTimedFlag for a state that reverts after a moment, useDebouncedCallback to wait for a pause in typing. Add a new named hook there only for a case those do not cover (for example polling)."
const TIMERS = ["setTimeout", "setInterval", "requestAnimationFrame", "requestIdleCallback"]

const NEXT_IMAGE = {
  name: "next/image",
  message: "Render images with <Img> from @/components/Img. It takes the same props as next/image.",
}

export default defineConfig([
  {
    // Inline eslint-disable comments and rule config have no effect: an exception is a block in this file,
    // scoped to the files that need it, with the reason beside it. project/no-lint-directive reports them.
    linterOptions: { noInlineConfig: true, reportUnusedDisableDirectives: "error" },
    plugins: { project },
    rules: {
      "project/no-lint-directive": "error",
      "project/no-stopgap-note": "error",
    },
  },
  ...nextVitals,
  ...nextTs,
  ...storybook.configs["flat/recommended"],
  {
    rules: {
      // eslint-plugin-import rules that TypeScript does not already check. The plugin is registered by
      // eslint-config-next; its recommended rules for unresolved and missing imports are left to TypeScript.
      "import/export": "error",
      "import/no-duplicates": "warn",
      "import/no-named-as-default": "warn",
      "@typescript-eslint/no-unused-expressions": "error",
      "@typescript-eslint/no-unused-vars": [
        "warn",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
        },
      ],
      "sort-imports": [
        "error",
        {
          ignoreCase: true,
          ignoreDeclarationSort: true,
        },
      ],
      "import/order": [
        "warn",
        {
          groups: ["external", "builtin", "internal", "sibling", "parent", "index"],
          pathGroups: [
            ...getDirectoriesToSort().map((singleDir) => ({
              pattern: `${singleDir}/**`,
              group: "internal",
            })),
            {
              pattern: "env",
              group: "internal",
            },
            {
              pattern: "public/**",
              group: "internal",
              position: "after",
            },
          ],
          pathGroupsExcludedImportTypes: ["internal"],
          alphabetize: {
            order: "asc",
            caseInsensitive: true,
          },
        },
      ],
    },
  },
  // Project conventions. Module boundaries: app/ composes features, features use shared code
  // (components/, lib/), and shared code never depends on a feature. The blocks below restate every
  // import pattern because a later block replaces a rule's options instead of merging them.
  {
    files: SOURCE_FILES,
    rules: {
      "project/use-server-location": "error",
      "project/no-classname-template": "error",
      "project/no-raw-img": "error",
      // Replaced by project/no-raw-img, which points to the Img component instead of next/image.
      "@next/next/no-img-element": "off",
      "project/no-background-image": "error",
      "project/no-hex-color-class": "error",
      "project/file-layout": "error",
      "import/no-cycle": "error",
      "no-restricted-imports": [
        "error",
        { patterns: [PARENT_DIRECTORY, FEATURE_INTERNALS, APP_IMPORTS], paths: [NEXT_IMAGE] },
      ],
      "no-restricted-properties": ["error", ENV_PROPERTY],
      "no-restricted-syntax": [
        "error",
        {
          selector: "VariableDeclarator[init.name='process'] > ObjectPattern > Property[key.name='env']",
          message: ENV_MESSAGE,
        },
      ],
    },
  },
  {
    files: SHARED_FILES,
    ignores: [IMG_COMPONENT],
    rules: {
      "no-restricted-imports": [
        "error",
        { patterns: [PARENT_DIRECTORY, FEATURE_INTERNALS, APP_IMPORTS, SHARED_TO_FEATURE], paths: [NEXT_IMAGE] },
      ],
    },
  },
  {
    // The Img component is the one file that may import next/image, and the one place a plain <img> is
    // rendered: callers reach it only by passing `native` with the reason the optimizer does not apply.
    files: [IMG_COMPONENT],
    rules: {
      "project/no-raw-img": "off",
      "no-restricted-imports": [
        "error",
        { patterns: [PARENT_DIRECTORY, FEATURE_INTERNALS, APP_IMPORTS, SHARED_TO_FEATURE] },
      ],
    },
  },
  {
    // Repeats the process.env entry because this block replaces the rule's options for these files.
    files: PRODUCT_FILES,
    ignores: ["**/*.test.{ts,tsx}", "**/*.stories.tsx"],
    rules: {
      "project/no-effect-data-fetch": "error",
      "no-restricted-globals": ["error", ...TIMERS.map((name) => ({ name, message: TIMER_MESSAGE }))],
      "no-restricted-properties": [
        "error",
        ENV_PROPERTY,
        ...["window", "globalThis", "self"].flatMap((object) =>
          TIMERS.map((property) => ({ object, property, message: TIMER_MESSAGE }))
        ),
      ],
    },
  },
  {
    // Type-aware rules: an unhandled promise fails silently, so every promise is awaited or handled.
    files: SOURCE_FILES.map((pattern) => (pattern.endsWith("/**") ? `${pattern}/*.{ts,tsx}` : pattern)),
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      "@typescript-eslint/no-floating-promises": "error",
      // React ignores an event handler's return value, so async handlers in JSX attributes are fine.
      "@typescript-eslint/no-misused-promises": ["error", { checksVoidReturn: { attributes: false } }],
    },
  },
  // Turns off stylistic rules that Prettier owns. Keep it last.
  prettier,
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Project output:
    "coverage/**",
    "storybook-static/**",
    "playwright-report/**",
    "test-results/**",
  ]),
])

function getDirectoriesToSort() {
  const ignoredSortingDirectories = [".git", ".next", ".vscode", "node_modules"]
  return fs
    .readdirSync(process.cwd())
    .filter((file) => fs.statSync(process.cwd() + "/" + file).isDirectory())
    .filter((f) => !ignoredSortingDirectories.includes(f))
}
