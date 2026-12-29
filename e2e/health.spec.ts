import { expect, test } from "@playwright/test"

test("health probes reach the live handler without a redirect", async ({ request }) => {
  for (const path of ["/api/health", "/healthz", "/api/healthz", "/health", "/ping"]) {
    const response = await request.get(path, { maxRedirects: 0 })
    expect(response.status(), path).toBe(200)
    expect(await response.json(), path).toEqual({ status: "ok" })
  }

  const missing = await request.get("/api/health-missing", { maxRedirects: 0 })
  expect(missing.status()).toBe(404)
})
