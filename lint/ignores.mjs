import { globalIgnores } from "eslint/config"

export default globalIgnores([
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
])
