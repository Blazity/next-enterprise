import type { Metadata } from "next"
import { NotesSection } from "@/features/notes/components/notes-section"

export const metadata: Metadata = { title: "Notes" }

export default function NotesPage() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-12 text-neutral-900 sm:px-8 sm:py-24">
      <NotesSection />
    </main>
  )
}
