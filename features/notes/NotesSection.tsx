import { CreateNoteForm } from "./CreateNoteForm"
import { NotesList } from "./NotesList"

export function NotesSection() {
  return (
    <div className="flex flex-col gap-8">
      <CreateNoteForm />
      <NotesList />
    </div>
  )
}
