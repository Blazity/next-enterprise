import NextImage, { type ImageProps } from "next/image"
import type { ImgHTMLAttributes } from "react"

/**
 * Why an image skips the optimizer. Each value is recorded on the element as `data-native`.
 * - `generated`: made in the browser (a blob or canvas URL).
 * - `external`: a host the optimizer must not fetch.
 * - `vector`: an SVG drawn at a size set by CSS.
 */
export type NativeImageReason = "generated" | "external" | "vector"

type OptimizedImageProps = Omit<ImageProps, "sizes" | "priority"> & {
  /**
   * How wide the image is drawn at each breakpoint, for example `"(min-width: 1024px) 50vw, 92vw"`.
   * The browser uses it to pick the smallest file that still looks sharp.
   */
  sizes: string
  native?: never
}

type NativeImageProps = ImgHTMLAttributes<HTMLImageElement> & {
  src: string
  alt: string
  native: NativeImageReason
}

export type ImgProps = OptimizedImageProps | NativeImageProps

/**
 * The project's only way to render an image. By default it renders `next/image`, which resizes the
 * image to the width it is drawn at and serves a modern format; `sizes` is required for that. Use
 * `preload` for an image visible on first paint. Pass `native` with a reason only when optimization
 * cannot apply.
 */
export function Img(props: ImgProps) {
  if (props.native !== undefined) {
    const { native, alt, ...rest } = props
    // eslint-disable-next-line project/no-raw-img -- The one sanctioned <img>: callers pass `native` with the reason optimization does not apply.
    return <img alt={alt} {...rest} data-native={native} />
  }
  return <NextImage {...props} />
}
