import "server-only"

/**
 * Notes are kept in memory, per server process. They are lost on restart and not shared between
 * instances; replace this module with a database client before relying on the data.
 */
export type Note = {
  id: string
  title: string
  createdAt: string
}

export const TITLE_MAX_LENGTH = 120

const notes = new Map<string, Note>()

export function listNotes(): Note[] {
  // A Map keeps insertion order, so reversing it lists the newest note first.
  return [...notes.values()].reverse()
}

export function addNote(title: string): Note {
  const note: Note = { id: crypto.randomUUID(), title, createdAt: new Date().toISOString() }
  notes.set(note.id, note)
  return note
}

/** Returns false when no note has this id. */
export function removeNote(id: string): boolean {
  return notes.delete(id)
}
