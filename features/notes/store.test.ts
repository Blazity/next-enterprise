import { describe, expect, it } from "vitest"

import { addNote, listNotes, removeNote } from "./store"

describe("notes store", () => {
  it("lists notes newest first and removes them by id", () => {
    const first = addNote("First")
    const second = addNote("Second")

    expect(listNotes().map((note) => note.id)).toEqual([second.id, first.id])
    expect(removeNote(first.id)).toBe(true)
    expect(removeNote(first.id)).toBe(false)
    expect(listNotes().map((note) => note.id)).toEqual([second.id])
  })
})
