module.exports = {
  plugins: ["prettier-plugin-tailwindcss"],
  // Sort Tailwind classes inside these calls too, not only in className attributes.
  tailwindFunctions: ["cn", "cva"],
  trailingComma: "es5",
  tabWidth: 2,
  printWidth: 120,
  semi: false,
}
