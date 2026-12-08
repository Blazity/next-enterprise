import { describe, expect, it } from "vitest"

import { addNote, listNotes, NOTES_LIMIT, removeNote } from "./store"

async function titles() {
  return (await listNotes()).map((note) => note.title)
}

describe("notes store", () => {
  it("lists notes newest first and removes them by id", async () => {
    const first = await addNote("First")
    await addNote("Second")
    expect(await titles()).toEqual(["Second", "First"])

    await removeNote(first!.id)
    await removeNote(first!.id)
    expect(await titles()).toEqual(["Second"])
  })

  it("refuses a note when the list is full", async () => {
    for (const note of await listNotes()) await removeNote(note.id)
    for (let count = 0; count < NOTES_LIMIT; count++) expect(await addNote(`Note ${count}`)).not.toBeNull()

    expect(await addNote("One too many")).toBeNull()
    expect(await listNotes()).toHaveLength(NOTES_LIMIT)
  })
})
