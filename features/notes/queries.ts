import "server-only"

import { cacheLife, cacheTag } from "next/cache"

import { listNotes } from "./store"
import { NOTES_TAG } from "./tags"

export async function getNotes() {
  "use cache"
  cacheTag(NOTES_TAG)
  cacheLife("max")
  return listNotes()
}
