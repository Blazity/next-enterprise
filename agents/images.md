# Images

Render photos with [Image](../components/image.tsx) from `@/components/image`, including photos behind text. It accepts `next/image` props except `unoptimized`. Write alt text for the image's purpose or use `alt=""` for decoration.

- Pass `sizes` when using `fill` or responsive CSS. Describe the rendered width at each breakpoint so the browser can pick an appropriate file.
- Use `loading="eager"` for images visible on first paint. Reserve `preload` for the single largest image if needed and omit `loading` on that image.
- When the optimizer cannot apply, pass `native="generated"` for a browser-generated URL, `native="external"` for a host the optimizer must avoid or `native="vector"` for a CSS-sized SVG. This renders a plain image with native props.

Check the selected resource and rendered dimensions in a narrow and a wide viewport.
