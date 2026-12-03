import { DeleteNoteButton } from "./DeleteNoteButton"
import { getNotes } from "./queries"

export async function NotesList() {
  const notes = await getNotes()

  if (notes.length === 0) {
    return <p className="text-neutral-600">No notes yet. Add the first one above.</p>
  }

  return (
    <ul className="divide-y divide-neutral-200 border border-neutral-200 bg-white" aria-label="Notes">
      {notes.map((note) => (
        <li key={note.id} className="flex items-center justify-between gap-4 p-4">
          <span>{note.title}</span>
          <DeleteNoteButton id={note.id} title={note.title} />
        </li>
      ))}
    </ul>
  )
}
