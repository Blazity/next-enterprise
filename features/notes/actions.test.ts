import { beforeEach, expect, it, vi } from "vitest"
import { createNote, deleteNote } from "@/features/notes/actions"
import { addNote, listNotes, NOTES_LIMIT, removeNote } from "@/features/notes/repository"

// Only the Next.js request context is unavailable in Vitest.
vi.mock("next/cache", () => ({ updateTag: vi.fn() }))

beforeEach(async () => {
  for (const note of await listNotes()) await removeNote(note.id)
})

it("keeps a rejected title and allows the same submission after space is freed", async () => {
  for (let i = 0; i < NOTES_LIMIT; i++) await addNote(String(i))
  const form = new FormData()
  form.set("title", "Keep me")
  const rejected = await createNote({}, form)
  expect(rejected.data).toEqual({ ok: false, reason: "full", values: { title: "Keep me" } })
  const [first] = await listNotes()
  if (!first) throw new Error("Missing first note")
  await removeNote(first.id)
  expect((await createNote(rejected, form)).data).toEqual({ ok: true })
  expect((await listNotes())[0]?.title).toBe("Keep me")
})

it("deletes only the selected note even when two titles match and deletion is retried", async () => {
  const first = await addNote("Repeat")
  const second = await addNote("Repeat")
  if (!first || !second) throw new Error("Expected two notes")
  expect(await listNotes()).toEqual([second, first])
  const form = new FormData()
  form.set("id", first.id)
  await deleteNote({}, form)
  await deleteNote({}, form)
  expect(await listNotes()).toEqual([second])
})
