import { createEnv } from "@t3-oss/env-nextjs"

// Declare each variable the app reads in `server` or `client` with a zod schema, and map it in
// `runtimeEnv`. See https://env.t3.gg/docs/nextjs
export const env = createEnv({
  server: {},
  client: {},
  runtimeEnv: {},
})
