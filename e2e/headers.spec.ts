import { expect, test } from "@playwright/test"

test("pages and rewritten API responses include the default security headers", async ({ request }) => {
  for (const path of ["/", "/healthz"]) {
    const response = await request.get(path, { maxRedirects: 0 })
    expect(response.status(), path).toBe(200)

    const headers = response.headers()
    expect(headers["x-powered-by"], path).toBeUndefined()
    expect(headers["x-content-type-options"], path).toBe("nosniff")
    expect(headers["referrer-policy"], path).toBe("strict-origin-when-cross-origin")
    expect(headers["x-frame-options"], path).toBe("SAMEORIGIN")
  }
})
