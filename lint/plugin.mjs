// Project-specific lint rules. Each message says what to do instead, so a coding agent can fix the
// problem from the lint output alone.

const SERVER_ACTIONS_FILE = /(^|\/)features\/[^/]+\/actions\.ts$/
// An arbitrary colour value in a Tailwind class, for example `bg-[#ff0000]` or `text-[#fff]/50`.
const HEX_COLOR_CLASS = /(^|[\s"'`:])[\w-]+-\[#[0-9a-fA-F]{3,8}\]/
// A Tailwind class that sets a background image from a URL, for example `bg-[url(/team.jpg)]` or, with a type
// hint, `bg-[image:url(/team.jpg)]`.
const URL_BACKGROUND_CLASS = /(^|[\s"'`:])bg-\[(?:image:|url:)?url\(/
// A comment that changes ESLint's behaviour: a disable or enable directive, or inline rule or globals config.
const LINT_DIRECTIVE = /^\s*(?:eslint-disable|eslint-enable|eslint-env|eslint\s|globals?\s|exported\s)/
// A note that marks code as unfinished or as a stopgap.
const STOPGAP_NOTE = /\b(?:todo|fixme|hack|xxx|workaround)\b/i

function isUseServer(statement) {
  return statement.type === "ExpressionStatement" && statement.directive === "use server"
}

/** Server actions live only in `features/<name>/actions.ts`, built with `actionClient`. */
const useServerLocation = {
  meta: {
    type: "problem",
    messages: {
      wrongFile:
        "Put server actions in features/<name>/actions.ts and build them with actionClient from @/lib/safe-action. " +
        '"use server" is not allowed in other files.',
      inline:
        'Do not mark single functions with "use server". Add the action to features/<name>/actions.ts and build it with actionClient.',
    },
    schema: [],
  },
  create(context) {
    const allowedFile = SERVER_ACTIONS_FILE.test(context.filename.replaceAll("\\", "/"))
    const checkFunctionBody = (node) => {
      const statements = node.body?.type === "BlockStatement" ? node.body.body : []
      for (const statement of statements) {
        if (isUseServer(statement)) context.report({ node: statement, messageId: "inline" })
      }
    }
    return {
      Program(node) {
        if (allowedFile) return
        for (const statement of node.body) {
          if (isUseServer(statement)) context.report({ node: statement, messageId: "wrongFile" })
        }
      },
      FunctionDeclaration: checkFunctionBody,
      FunctionExpression: checkFunctionBody,
      ArrowFunctionExpression: checkFunctionBody,
    }
  },
}

/** Class names built with template literals hide conflicts that `cn()` resolves. */
const noClassNameTemplate = {
  meta: {
    type: "problem",
    messages: {
      useCn:
        'Build the class name with cn() from the cn package (import { cn } from "cn"), for example cn("px-4", isActive && "bg-neutral-900").',
    },
    schema: [],
  },
  create(context) {
    return {
      JSXAttribute(node) {
        if (node.name?.name !== "className") return
        const expression = node.value?.type === "JSXExpressionContainer" ? node.value.expression : null
        if (expression?.type === "TemplateLiteral" && expression.expressions.length > 0) {
          context.report({ node: node.value, messageId: "useCn" })
        }
      },
    }
  },
}

/** Every image goes through the Img component, which renders next/image unless `native` gives a reason not to. */
const noRawImg = {
  meta: {
    type: "problem",
    messages: {
      useImg:
        'Render images with <Img> from @/components/Img (same props as next/image). For an image the optimizer cannot handle, pass native="generated" | "external" | "vector".',
    },
    schema: [],
  },
  create(context) {
    return {
      JSXOpeningElement(node) {
        if (node.name?.type === "JSXIdentifier" && node.name.name === "img") {
          context.report({ node, messageId: "useImg" })
        }
      },
    }
  },
}

/** A photo set as a CSS background (inline style or Tailwind class) skips image optimization and loads at full size. */
const noBackgroundImage = {
  meta: {
    type: "problem",
    messages: {
      useImgFill:
        "Draw photos with <Img fill sizes=...> inside a relatively positioned element instead of a CSS background, so they are optimized. Gradients belong in Tailwind classes.",
    },
    schema: [],
  },
  create(context) {
    const checkClassText = (node, text) => {
      if (typeof text === "string" && URL_BACKGROUND_CLASS.test(text)) context.report({ node, messageId: "useImgFill" })
    }
    return {
      Literal(node) {
        checkClassText(node, node.value)
      },
      TemplateElement(node) {
        checkClassText(node, node.value.cooked)
      },
      JSXAttribute(node) {
        if (node.name?.name !== "style" || node.value?.type !== "JSXExpressionContainer") return
        const style = node.value.expression
        if (style?.type !== "ObjectExpression") return
        for (const property of style.properties) {
          if (property.type !== "Property") continue
          const key =
            property.key.type === "Identifier"
              ? property.key.name
              : property.key.type === "Literal"
                ? property.key.value
                : null
          if (key === "backgroundImage") context.report({ node: property, messageId: "useImgFill" })
        }
      },
    }
  },
}

/** Colours come from the theme tokens in styles/tailwind.css, not from arbitrary hex values. */
const noHexColorClass = {
  meta: {
    type: "problem",
    messages: {
      useToken:
        "Use a colour from the theme (for example bg-neutral-900, text-accent). If the colour is missing, add it to @theme in styles/tailwind.css instead of using a hex value.",
    },
    schema: [],
  },
  create(context) {
    const check = (node, text) => {
      if (typeof text === "string" && HEX_COLOR_CLASS.test(text)) context.report({ node, messageId: "useToken" })
    }
    return {
      Literal(node) {
        check(node, node.value)
      },
      TemplateElement(node) {
        check(node, node.value.cooked)
      },
    }
  },
}

/**
 * A file is named for what it exports, so imports, editor tabs and search results show what it is: a
 * component is `components/<Name>.tsx` with its test and stories beside it, a hook is `use<Name>.ts`, and
 * the only index file is a feature's entry.
 */
const fileLayout = {
  meta: {
    type: "suggestion",
    messages: {
      componentFolder:
        "Move this component to {{suggested}} and keep its test and stories beside it (for example {{name}}.test.tsx). Do not wrap a single component in a folder named after it.",
      indexFile:
        "Name this file for what it exports instead of index. Only a feature's entry, features/<name>/index.ts, is an index file.",
      hookFile:
        "Name a hook's file after the hook, in camelCase: {{suggested}}. Before adding a hook, check lib/ for one that already does the job (useTimedFlag, useDebouncedCallback).",
    },
    schema: [],
  },
  create(context) {
    const filename = context.filename.replaceAll("\\", "/")
    return {
      Program(node) {
        const folderComponent = filename.match(/(?:^|\/)components\/(?:.+\/)?([^/]+)\/\1\.(tsx|ts)$/)
        if (folderComponent) {
          const [, name, extension] = folderComponent
          const suggested = filename.slice(filename.lastIndexOf("components/")).replace(`${name}/${name}.`, `${name}.`)
          context.report({
            node,
            messageId: "componentFolder",
            data: { name, suggested: suggested.replace(/\.(tsx|ts)$/, `.${extension}`) },
          })
        }
        const kebabHook = filename.match(/(?:^|\/)(use(?:-[a-z0-9]+)+)(\.test)?\.(tsx|ts)$/)
        if (kebabHook) {
          const [, name, test = "", extension] = kebabHook
          const camel = name.replace(/-([a-z0-9])/g, (_, letter) => letter.toUpperCase())
          context.report({ node, messageId: "hookFile", data: { suggested: `${camel}${test}.${extension}` } })
        }
        if (/(?:^|\/)index\.(tsx|ts)$/.test(filename) && !/(?:^|\/)features\/[^/]+\/index\.ts$/.test(filename)) {
          context.report({ node, messageId: "indexFile" })
        }
      },
    }
  },
}

/**
 * Lint exceptions live in eslint.config.mjs, where a reviewer sees them, never in the code. Inline
 * directives are also ignored through `noInlineConfig`; this rule says what to do instead.
 */
const noLintDirective = {
  meta: {
    type: "problem",
    messages: {
      fixCause:
        "Fix the code instead of disabling the rule. If the rule is wrong for a whole file, turn it off for that file in eslint.config.mjs with a comment that gives the reason.",
    },
    schema: [],
  },
  create(context) {
    return {
      Program() {
        for (const comment of context.sourceCode.getAllComments()) {
          if (LINT_DIRECTIVE.test(comment.value)) context.report({ loc: comment.loc, messageId: "fixCause" })
        }
      },
    }
  },
}

/** A stopgap note in a comment gets copied as the pattern by the next change, so it is not allowed. */
const noStopgapNote = {
  meta: {
    type: "problem",
    messages: {
      fixNow:
        "Do not leave TODO, FIXME, HACK, XXX or workaround notes: the next change copies them as the pattern. Fix the cause in this change, or track the follow-up as an issue. A comment states why the code is as it is, for example a constraint of a library.",
    },
    schema: [],
  },
  create(context) {
    return {
      Program() {
        for (const comment of context.sourceCode.getAllComments()) {
          if (STOPGAP_NOTE.test(comment.value)) context.report({ loc: comment.loc, messageId: "fixNow" })
        }
      },
    }
  },
}

const EFFECT_HOOKS = new Set(["useEffect", "useLayoutEffect"])
const ACTION_HOOKS = new Set(["useAction", "useOptimisticAction", "useStateAction"])
const ACTION_HOOK_MODULE = /^next-safe-action(\/|$)/
const EXECUTE_METHODS = new Set(["execute", "executeAsync"])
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
 * and execute or executeAsync from next-safe-action's hooks. Calls inside a function the effect only
 * registers (for example an event listener) run later and are not reported.
 */
const noEffectDataFetch = {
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
const plugin = {
  meta: { name: "project" },
  rules: {
    "use-server-location": useServerLocation,
    "no-classname-template": noClassNameTemplate,
    "no-raw-img": noRawImg,
    "no-background-image": noBackgroundImage,
    "no-hex-color-class": noHexColorClass,
    "file-layout": fileLayout,
    "no-lint-directive": noLintDirective,
    "no-stopgap-note": noStopgapNote,
    "no-effect-data-fetch": noEffectDataFetch,
  },
}

export default plugin
