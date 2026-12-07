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
      useCn: 'Build the class name with cn() from the cn package (import { cn } from "cn"), for example cn("px-4", isActive && "bg-neutral-900").',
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
 * component is `components/<Name>.tsx` with its test and stories beside it, and the only index file is a
 * feature's entry.
 */
const fileLayout = {
  meta: {
    type: "suggestion",
    messages: {
      componentFolder:
        "Move this component to {{suggested}} and keep its test and stories beside it (for example {{name}}.test.tsx). Do not wrap a single component in a folder named after it.",
      indexFile:
        "Name this file for what it exports instead of index. Only a feature's entry, features/<name>/index.ts, is an index file.",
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
const ACTIONS_MODULE = /(^|\/)actions$/

function isEffectCall(node) {
  const callee = node.callee
  if (callee.type === "Identifier") return EFFECT_HOOKS.has(callee.name)
  return (
    callee.type === "MemberExpression" &&
    callee.object.type === "Identifier" &&
    callee.object.name === "React" &&
    callee.property.type === "Identifier" &&
    EFFECT_HOOKS.has(callee.property.name)
  )
}

function isActionHookCall(node) {
  return node?.type === "CallExpression" && node.callee.type === "Identifier" && ACTION_HOOKS.has(node.callee.name)
}

/**
 * Data is read in server components and actions run from event handlers, so an effect never fetches or
 * calls a server action. Reported calls: fetch, functions imported from an actions module, and the
 * execute functions returned by next-safe-action's hooks.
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
    // Names that call a server action: imports from an actions module, and execute functions or results
    // of useAction and the other next-safe-action hooks.
    const actionNames = new Set()
    const actionHookResults = new Set()
    const insideEffect = (node) =>
      context.sourceCode.getAncestors(node).some(
        (ancestor, index, ancestors) =>
          ancestor.type === "CallExpression" && isEffectCall(ancestor) && ancestors[index + 1] === ancestor.arguments[0]
      )
    return {
      ImportDeclaration(node) {
        if (!ACTIONS_MODULE.test(node.source.value)) return
        for (const specifier of node.specifiers) actionNames.add(specifier.local.name)
      },
      VariableDeclarator(node) {
        if (!isActionHookCall(node.init)) return
        if (node.id.type === "Identifier") actionHookResults.add(node.id.name)
        if (node.id.type !== "ObjectPattern") return
        for (const property of node.id.properties) {
          if (property.type === "Property" && property.value.type === "Identifier") actionNames.add(property.value.name)
        }
      },
      "CallExpression:exit"(node) {
        const callee = node.callee
        const callsData =
          (callee.type === "Identifier" && (callee.name === "fetch" || actionNames.has(callee.name))) ||
          (callee.type === "MemberExpression" &&
            callee.object.type === "Identifier" &&
            actionHookResults.has(callee.object.name))
        if (callsData && insideEffect(node)) context.report({ node, messageId: "noFetch" })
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
