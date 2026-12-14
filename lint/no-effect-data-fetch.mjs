const EFFECT_HOOKS = new Set(["useEffect", "useLayoutEffect"])
const ACTION_HOOKS = new Set(["useAction", "useOptimisticAction", "useStateAction"])
const ACTION_HOOK_MODULE = /^next-safe-action(\/|$)/
const EXECUTE_METHODS = new Set(["execute", "executeAsync", "formAction"])
const ACTIONS_MODULE = /(^|\/)actions$/
const PROMISE_METHODS = new Set(["then", "catch", "finally"])

function isFunction(node) {
  return (
    node.type === "ArrowFunctionExpression" || node.type === "FunctionExpression" || node.type === "FunctionDeclaration"
  )
}

function propertyName(node) {
  if (node.type === "Identifier") return node.name
  return node.type === "Literal" ? String(node.value) : null
}

/**
 * Data is read in server components and actions run from event handlers, so an effect never fetches or
 * calls a server action while it runs. Reported calls: fetch, functions imported from an actions module,
 * and formAction, execute or executeAsync from next-safe-action's hooks. Calls inside a function the effect only
 * registers (for example an event listener) run later and are not reported.
 */
/** @type {import("eslint").Rule.RuleModule} */
export const noEffectDataFetch = {
  meta: {
    type: "problem",
    messages: {
      noFetch:
        "Do not fetch data or call server actions from an effect. Read data in a server component through the feature's queries.ts, and run actions from the event handler that triggers them (for example execute() from useAction in onSubmit or onClick).",
    },
    schema: [],
  },
  create(context) {
    const { sourceCode } = context
    const effectNames = new Set()
    const reactNamespaces = new Set()
    const actionHookNames = new Set()
    // Variables that call a server action when called, and variables holding a next-safe-action hook result.
    const actionVariables = new Set()
    const namespaceVariables = new Set()
    const hookResultVariables = new Set()
    const calls = []

    const resolve = (identifier) => {
      for (let scope = sourceCode.getScope(identifier); scope; scope = scope.upper) {
        const reference = scope.references.find((ref) => ref.identifier === identifier)
        if (reference) return reference.resolved
      }
      return null
    }

    const isEffectCall = (node) => {
      const callee = node.callee
      if (callee.type === "Identifier") return effectNames.has(callee.name)
      return (
        callee.type === "MemberExpression" &&
        callee.object.type === "Identifier" &&
        reactNamespaces.has(callee.object.name) &&
        EFFECT_HOOKS.has(propertyName(callee.property))
      )
    }

    // True when a function inside the effect runs during the effect: called right away, a promise
    // callback, or a local helper the effect calls by name.
    const runsDuringEffect = (fn, effectCallback) => {
      const parent = fn.parent
      if (parent.type === "CallExpression" && parent.callee === fn) return true
      if (
        parent.type === "CallExpression" &&
        parent.arguments.includes(fn) &&
        parent.callee.type === "MemberExpression" &&
        PROMISE_METHODS.has(propertyName(parent.callee.property))
      ) {
        return true
      }
      const id = fn.type === "FunctionDeclaration" ? fn.id : parent.type === "VariableDeclarator" ? parent.id : null
      if (id?.type !== "Identifier") return false
      const variable = sourceCode.getDeclaredVariables(fn.type === "FunctionDeclaration" ? fn : parent)[0]
      return Boolean(
        variable?.references.some(
          (ref) =>
            ref.identifier.parent.type === "CallExpression" &&
            ref.identifier.parent.callee === ref.identifier &&
            ref.identifier.range[0] >= effectCallback.range[0] &&
            ref.identifier.range[1] <= effectCallback.range[1]
        )
      )
    }

    const runsInEffect = (node) => {
      const ancestors = sourceCode.getAncestors(node)
      for (let index = ancestors.length - 1; index > 0; index--) {
        const ancestor = ancestors[index]
        if (!isFunction(ancestor)) continue
        const parent = ancestors[index - 1]
        if (parent.type === "CallExpression" && parent.arguments[0] === ancestor && isEffectCall(parent)) return true
        const effectCallback = ancestors.find(
          (candidate, i) =>
            i > 0 &&
            isFunction(candidate) &&
            ancestors[i - 1].type === "CallExpression" &&
            ancestors[i - 1].arguments[0] === candidate &&
            isEffectCall(ancestors[i - 1])
        )
        if (!effectCallback || !runsDuringEffect(ancestor, effectCallback)) return false
      }
      return false
    }

    const callsData = (node) => {
      const callee = node.callee
      if (callee.type === "Identifier") {
        if (callee.name === "fetch" && !resolve(callee)?.defs.length) return true
        return actionVariables.has(resolve(callee))
      }
      if (callee.type !== "MemberExpression" || callee.object.type !== "Identifier") return false
      const object = resolve(callee.object)
      if (namespaceVariables.has(object)) return true
      return hookResultVariables.has(object) && EXECUTE_METHODS.has(propertyName(callee.property))
    }

    return {
      ImportDeclaration(node) {
        const source = node.source.value
        for (const specifier of node.specifiers) {
          const imported = specifier.type === "ImportSpecifier" ? propertyName(specifier.imported) : null
          if (source === "react") {
            if (specifier.type !== "ImportSpecifier") reactNamespaces.add(specifier.local.name)
            else if (EFFECT_HOOKS.has(imported)) effectNames.add(specifier.local.name)
          }
          if (ACTION_HOOK_MODULE.test(source) && ACTION_HOOKS.has(imported)) actionHookNames.add(specifier.local.name)
          if (ACTIONS_MODULE.test(source)) {
            const [variable] = sourceCode.getDeclaredVariables(specifier)
            if (specifier.type === "ImportNamespaceSpecifier") namespaceVariables.add(variable)
            else actionVariables.add(variable)
          }
        }
      },
      VariableDeclarator(node) {
        const init = node.init
        if (
          init?.type !== "CallExpression" ||
          init.callee.type !== "Identifier" ||
          !actionHookNames.has(init.callee.name)
        )
          return
        if (node.id.type === "Identifier") hookResultVariables.add(sourceCode.getDeclaredVariables(node)[0])
        if (node.id.type !== "ObjectPattern") return
        for (const property of node.id.properties) {
          if (property.type !== "Property" || !EXECUTE_METHODS.has(propertyName(property.key))) continue
          if (property.value.type !== "Identifier") continue
          const variable = sourceCode.getDeclaredVariables(node).find((v) => v.identifiers.includes(property.value))
          if (variable) actionVariables.add(variable)
        }
      },
      CallExpression(node) {
        calls.push(node)
      },
      // Bindings are collected first, so an effect written above `const { execute } = useAction(...)` is checked too.
      "Program:exit"() {
        for (const node of calls) {
          if (callsData(node) && runsInEffect(node)) context.report({ node, messageId: "noFetch" })
        }
      },
    }
  },
}
