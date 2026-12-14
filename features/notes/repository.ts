import "server-only"

import { z } from "zod"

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

// Shared by every visitor to this process. A restart loses the list and each replica has its own.
const notes = new Map<NoteId, Note>()

export async function listNotes(): Promise<Note[]> {
  // A Map keeps insertion order, so reversing it lists the newest note first.
  return [...notes.values()].reverse()
}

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
