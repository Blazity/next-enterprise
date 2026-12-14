import "server-only"

import { cacheLife, cacheTag } from "next/cache"

import { listNotes } from "@/features/notes/repository"
import { NOTES_TAG } from "@/features/notes/tags"

/**
 * Cached until an action updates the tag. That is correct only because this feature's actions are the one
 * way notes change. Do not copy `cacheLife("max")` to data that something else can change (another
 * service, a provider's dashboard, a database other apps write to): give that read a short `cacheLife`, or
 * leave out `"use cache"` and call `await connection()` to read it on every request.
 */
export async function getNotes() {
  "use cache"
  cacheTag(NOTES_TAG)
  cacheLife("max")
  return listNotes()
}
