// Project-specific lint rules. Each message says what to do instead, so a coding agent can fix the
// problem from the lint output alone.

import { noExportedStyles } from "./component-styles.mjs"
import { noEffectDataFetch } from "./no-effect-data-fetch.mjs"
import { noBackgroundImage, noClassNameTemplate, noHexColorClass, noRawImg } from "./presentation.mjs"
import { fileLayout, moduleBoundaries } from "./structure.mjs"

const SERVER_ACTIONS_FILE = /(^|\/)features\/[^/]+\/actions\.ts$/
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

const plugin = {
  meta: { name: "project" },
  rules: {
    "use-server-location": useServerLocation,
    "no-classname-template": noClassNameTemplate,
    "no-raw-img": noRawImg,
    "no-exported-styles": noExportedStyles,
    "no-background-image": noBackgroundImage,
    "no-hex-color-class": noHexColorClass,
    "file-layout": fileLayout,
    "module-boundaries": moduleBoundaries,
    "no-lint-directive": noLintDirective,
    "no-stopgap-note": noStopgapNote,
    "no-effect-data-fetch": noEffectDataFetch,
  },
}

export default plugin
