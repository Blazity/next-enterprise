// An arbitrary colour value in a Tailwind class, for example `bg-[#ff0000]` or `text-[#fff]/50`.
const HEX_COLOR_CLASS = /(^|[\s"'`:])[\w-]+-\[#[0-9a-fA-F]{3,8}\]/
// A Tailwind class that sets a background image from a URL, for example `bg-[url(/team.jpg)]` or, with a type
// hint, `bg-[image:url(/team.jpg)]`.
const URL_BACKGROUND_CLASS = /(^|[\s"'`:])bg-\[(?:image:|url:)?url\(/

/** Class names built with template literals hide conflicts that `cn()` resolves. */
export const noClassNameTemplate = {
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

/** Every image goes through the Image component, which renders next/image unless `native` gives a reason not to. */
export const noRawImg = {
  meta: {
    type: "problem",
    messages: {
      useImg:
        'Render images with <Image> from @/components/image (same props as next/image). For an image the optimizer cannot handle, pass native="generated" | "external" | "vector".',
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
export const noBackgroundImage = {
  meta: {
    type: "problem",
    messages: {
      useImgFill:
        "Draw photos with <Image fill sizes=...> inside a relatively positioned element instead of a CSS background, so they are optimized. Gradients belong in Tailwind classes.",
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
export const noHexColorClass = {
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
