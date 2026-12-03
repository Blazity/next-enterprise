import "server-only"

import { z } from "zod"

/**
 * Notes are kept in memory, per server process. They are lost on restart and not shared between
 * instances; replace this module with a database client before relying on the data.
 */
/** A note id is its own type, so an id of another kind cannot be passed where a note id belongs. */
export const noteIdSchema = z.uuid().brand<"NoteId">()
export type NoteId = z.infer<typeof noteIdSchema>

export type Note = Readonly<{
  id: NoteId
  title: string
  createdAt: string
}>

export const TITLE_MAX_LENGTH = 120

const notes = new Map<NoteId, Note>()

export function listNotes(): Note[] {
  // A Map keeps insertion order, so reversing it lists the newest note first.
  return [...notes.values()].reverse()
}

export function addNote(title: string): Note {
  const note: Note = { id: noteIdSchema.parse(crypto.randomUUID()), title, createdAt: new Date().toISOString() }
  notes.set(note.id, note)
  return note
}

/** Returns false when no note has this id. */
export function removeNote(id: NoteId): boolean {
  return notes.delete(id)
}
