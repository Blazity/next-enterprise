import { connection } from "next/server"

export async function GET() {
  // Opt out of prerendering, so each probe reaches the running server instead of a cached response.
  await connection()
  return Response.json({ status: "ok" })
}
