import NextImage, { type ImageProps as NextImageProps } from "next/image"
import type { ImgHTMLAttributes } from "react"

/**
 * Why an image skips the optimizer. Each value is recorded on the element as `data-native`.
 * - `generated`: made in the browser (a blob or canvas URL).
 * - `external`: a host the optimizer must not fetch.
 * - `vector`: an SVG drawn at a size set by CSS.
 */
export type NativeImageReason = "generated" | "external" | "vector"

type NativeImageProps = ImgHTMLAttributes<HTMLImageElement> & {
  src: string
  alt: string
  native: NativeImageReason
}

// `unoptimized` is left out: it skips the optimizer without a recorded reason, which is what `native` is for.
export type ImageProps =
  | (Omit<NextImageProps, "unoptimized"> & { native?: never; unoptimized?: never })
  | NativeImageProps

/**
 * The project's only way to render an image. It takes the props of `next/image` (all but `unoptimized`)
 * and renders it, so images are resized and served in a modern format. Pass `native` with a reason only
 * when the optimizer cannot apply; the image is then a plain `<img>`.
 */
export function Image(props: ImageProps) {
  if (props.native !== undefined) {
    const { native, alt, ...rest } = props
    return <img alt={alt} {...rest} data-native={native} />
  }
  return <NextImage {...props} />
}
