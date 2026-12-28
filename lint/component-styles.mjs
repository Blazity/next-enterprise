import path from "node:path"

const componentModule = /^(?:components|features\/[^/]+\/components)\//
const classHelpers = new Set(["cn", "cva", "clsx", "twMerge"])

function styleName(name) {
  if (!name || /^[A-Z][a-z]/.test(name)) {
    return false
  }

  const words = name.replace(/([a-z0-9])([A-Z])/g, "$1_$2").toLowerCase()
  return /(?:^|_)(?:class(?:es|_?names?)?|styles?)$/.test(words)
}

// In cn(enabled && base) only base supplies a class.
function suppliesClass(node, helpers) {
  const parent = node.parent
  switch (parent.type) {
    case "JSXExpressionContainer":
      return parent.parent.type === "JSXAttribute" && parent.parent.name.name === "className"
    case "MemberExpression":
      return parent.object === node && suppliesClass(parent, helpers)
    case "CallExpression":
      return parent.callee === node ? suppliesClass(parent, helpers) : helpers.has(parent.callee.name)
    case "LogicalExpression":
      return (parent.operator !== "&&" || parent.right === node) && suppliesClass(parent, helpers)
    case "ConditionalExpression":
      return parent.test !== node && suppliesClass(parent, helpers)
    case "ArrayExpression":
    case "TSAsExpression":
    case "TSSatisfiesExpression":
    case "TSNonNullExpression":
      return suppliesClass(parent, helpers)
    default:
      return false
  }
}

/** @type {import("eslint").Rule.RuleModule} */
export const noExportedStyles = {
  meta: {
    type: "problem",
    schema: [],
    messages: {
      privateStyles:
        "Keep styles inside the component. Accept className and merge it last with cn(). See agents/components.md.",
    },
  },
  create(context) {
    const source = context.sourceCode
    const file = path.relative(context.cwd, context.filename).replaceAll("\\", "/")
    const component = componentModule.test(file) && !/\.(?:stories|test|spec)\.[jt]sx?$/.test(file)
    const helpers = new Set(classHelpers)
    const usedAsClass = (binding) => binding?.references.some((ref) => suppliesClass(ref.identifier, helpers))
    const report = (node) => context.report({ node, messageId: "privateStyles" })

    function checkExport(node, local, exported = local) {
      const binding = source.getScope(node).set.get(local)
      let value = binding?.defs[0]?.node.init ?? node

      while (value.type === "TSAsExpression" || value.type === "TSSatisfiesExpression") {
        value = value.expression
      }

      const built = value.type === "CallExpression" && helpers.has(value.callee.name)
      const defaultString =
        exported === "default" && (value.type === "TemplateLiteral" || typeof value.value === "string")

      if (styleName(local) || styleName(exported) || built || defaultString || usedAsClass(binding)) {
        report(node)
      }
    }

    return {
      Program(program) {
        for (const statement of program.body) {
          if (statement.type !== "ImportDeclaration") {
            continue
          }

          for (const specifier of statement.specifiers) {
            if (classHelpers.has(specifier.imported?.name)) {
              helpers.add(specifier.local.name)
            }
          }
        }
      },
      ImportDeclaration(node) {
        const specifier = node.source.value.replace(/^@\//, "")

        if (!componentModule.test(specifier) || /\.module\.(?:css|s[ac]ss|less)$/.test(specifier)) {
          return
        }

        for (const binding of source.getDeclaredVariables(node)) {
          if (usedAsClass(binding)) {
            report(binding.identifiers[0])
          }
        }
      },
      ExportNamedDeclaration(node) {
        if (!component || node.exportKind === "type") {
          return
        }

        const declaration = node.declaration
        if (declaration?.type === "VariableDeclaration") {
          for (const item of declaration.declarations) {
            for (const variable of source.getDeclaredVariables(item)) {
              checkExport(item, variable.name)
            }
          }
        }

        if (declaration?.type === "FunctionDeclaration") {
          checkExport(node, declaration.id.name)
        }

        for (const specifier of node.specifiers) {
          if (specifier.exportKind !== "type") {
            checkExport(specifier, specifier.local.name, specifier.exported.name ?? specifier.exported.value)
          }
        }
      },
      ExportDefaultDeclaration(node) {
        if (component) {
          const value = node.declaration
          checkExport(value, value.name ?? value.id?.name, "default")
        }
      },
    }
  },
}
