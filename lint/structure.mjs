import path from "node:path"

function projectPath(context) {
  return path.relative(context.cwd, context.filename).replaceAll("\\", "/")
}

const kebabCase = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

/** @type {import("eslint").Rule.RuleModule} */
export const fileLayout = {
  meta: {
    type: "suggestion",
    messages: {
      index:
        "Name the module for what it defines. Import it directly instead of adding an index file. See agents/modules.md.",
      name: "Use kebab-case for filenames, including tests and stories (invoice-card.tsx, use-copy.test.ts). See agents/components.md.",
      folder: "Move this component up one directory. Keep tests and stories beside it. See agents/components.md.",
      feature:
        "Name feature folders in kebab-case and put feature components in features/<name>/components/. See agents/modules.md.",
    },
    schema: [],
  },
  create(context) {
    return {
      Program(node) {
        const file = projectPath(context)
        const [root, feature, folder] = file.split("/")
        const name = path.posix.basename(file).replace(/(?:\.(?:test|stories))?\.[jt]sx?$/, "")
        const report = (messageId) => context.report({ node, messageId })

        if (name === "index") return report("index")
        if (!kebabCase.test(name)) return report("name")
        if (root === "features" && (!kebabCase.test(feature) || (file.endsWith(".tsx") && folder !== "components"))) {
          return report("feature")
        }
        if (file.includes("components/") && path.posix.basename(path.posix.dirname(file)) === name) report("folder")
      },
    }
  },
}

/** @type {import("eslint").Rule.RuleModule} */
export const moduleBoundaries = {
  meta: {
    type: "problem",
    messages: {
      alias: "Import project files directly through @/ without relative segments. See agents/modules.md.",
      barrel: "Import the defining module directly. Do not re-export imports. See agents/modules.md.",
      app: "Move reusable code out of app/ into a feature or shared module. See agents/modules.md.",
      shared: "Shared code cannot import a feature. Pass the data as props or arguments. See agents/modules.md.",
    },
    schema: [],
  },
  create(context) {
    const [root] = projectPath(context).split("/")
    const imports = new Set()

    function check(node) {
      const specifier =
        node.type === "TemplateLiteral" && !node.expressions.length ? node.quasis[0].value.cooked : node.value
      if (typeof specifier !== "string") return
      if (/^(?:\.{1,2}(?:\/|$)|\/)/.test(specifier) || specifier.split("/").includes("..")) {
        return context.report({ node, messageId: "alias" })
      }
      if (!specifier.startsWith("@/")) return
      const target = specifier.slice(2)
      if (target.startsWith("/") || target !== path.posix.normalize(target) || target.includes("\\")) {
        return context.report({ node, messageId: "alias" })
      }
      const [layer] = target.split("/")
      if (layer === "app") return context.report({ node, messageId: "app" })
      if (layer === "features" && (root === "components" || root === "lib")) {
        context.report({ node, messageId: "shared" })
      }
    }

    return {
      Program(node) {
        for (const statement of node.body) {
          if (statement.type === "ImportDeclaration") {
            for (const specifier of statement.specifiers) imports.add(specifier.local.name)
          }
        }
      },
      ImportDeclaration: (node) => check(node.source),
      ImportExpression: (node) => check(node.source),
      CallExpression(node) {
        if (node.callee.name === "require" && node.arguments.length) check(node.arguments[0])
      },
      ExportAllDeclaration: (node) => context.report({ node, messageId: "barrel" }),
      ExportNamedDeclaration(node) {
        if (node.source || node.specifiers.some((specifier) => imports.has(specifier.local.name))) {
          context.report({ node, messageId: "barrel" })
        }
      },
      ExportDefaultDeclaration(node) {
        if (imports.has(node.declaration.name)) context.report({ node, messageId: "barrel" })
      },
    }
  },
}
