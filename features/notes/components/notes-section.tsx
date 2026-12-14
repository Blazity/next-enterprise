import { CreateNoteForm } from "@/features/notes/components/create-note-form"
import { NotesList } from "@/features/notes/components/notes-list"

export function NotesSection() {
  return (
    <section aria-labelledby="notes-heading">
      <header className="mb-7">
        <div className="flex items-center gap-3">
          <svg aria-hidden="true" viewBox="0 0 40 40" className="text-accent size-10 -rotate-6">
            <path fill="currentColor" d="M3 8a5 5 0 0 1 5-5h24a5 5 0 0 1 5 5v17L25 37H8a5 5 0 0 1-5-5Z" />
            <path className="fill-neutral-900" d="M25 37v-8a4 4 0 0 1 4-4h8Z" />
            <path d="M11 13h17M11 20h10" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
          <h1 id="notes-heading" className="font-heading text-4xl font-bold tracking-tight sm:text-5xl">
            Notes
          </h1>
          <span className="ml-auto rounded-full border border-neutral-300 px-3 py-1 text-xs font-medium">
            Shared demo
          </span>
        </div>
        <p className="mt-4 text-sm leading-6 text-neutral-700">
          Anyone can read or delete these temporary notes. Keep personal information out.
        </p>
      </header>
      <CreateNoteForm />
      <NotesList />
    </section>
  )
}
