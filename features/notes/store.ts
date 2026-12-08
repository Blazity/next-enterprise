import "server-only"

import { z } from "zod"

/**
 * Notes are kept in memory, per server process. They are lost on restart and not shared between
 * instances. The functions are async and are the only way to reach the data, so a database client can
 * replace the Map without changing their callers.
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
/** Memory is the only storage, so the list is capped: a public deployment cannot be filled without limit. */
export const NOTES_LIMIT = 100

const notes = new Map<NoteId, Note>()

export async function listNotes(): Promise<Note[]> {
  // A Map keeps insertion order, so reversing it lists the newest note first.
  return [...notes.values()].reverse()
}

/** Adds a note, or returns null when the list already holds NOTES_LIMIT notes. */
export async function addNote(title: string): Promise<Note | null> {
  if (notes.size >= NOTES_LIMIT) return null
  const note: Note = { id: noteIdSchema.parse(crypto.randomUUID()), title, createdAt: new Date().toISOString() }
  notes.set(note.id, note)
  return note
}

/** Removes the note with this id. Removing a note that is already gone does nothing. */
export async function removeNote(id: NoteId): Promise<void> {
  notes.delete(id)
}
