import { CopyNoteButton } from "@/features/notes/components/copy-note-button"
import { DeleteNoteButton } from "@/features/notes/components/delete-note-button"
import { getNotes } from "@/features/notes/queries"

export async function NotesList() {
  const notes = await getNotes()

  if (notes.length === 0) {
    return (
      <div className="mt-8 rounded-2xl border border-dashed border-neutral-300 py-12 text-center">
        <p className="font-heading text-lg font-semibold">No notes yet</p>
        <p className="mt-1 text-sm text-neutral-700">Write your first note above and press Enter.</p>
      </div>
    )
  }

  return (
    <div className="mt-10">
      <div className="mb-3 flex items-center justify-between text-sm text-neutral-700">
        <span className="font-medium text-neutral-900">
          {notes.length} {notes.length === 1 ? "note" : "notes"}
        </span>
        <span>Newest first</span>
      </div>
      <ul
        className="divide-y divide-neutral-200 overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-xs"
        aria-label="Notes"
      >
        {notes.map((note) => (
          <li key={note.id} className="flex items-center gap-2 py-3 pr-2 pl-4 sm:pr-4 sm:pl-5">
            <span className="min-w-0 flex-1 leading-6 wrap-anywhere">{note.title}</span>
            <div className="flex items-center">
              <CopyNoteButton title={note.title} />
              <DeleteNoteButton id={note.id} title={note.title} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
