import { Metadata } from "next"

import { NotesSection } from "@/features/notes"

export const metadata: Metadata = {
  title: "Notes",
}

export default function NotesPage() {
  return (
    <main className="mx-auto flex max-w-2xl flex-col gap-8 px-4 py-16">
      <h1 className="text-4xl font-bold">Notes</h1>
      <NotesSection />
    </main>
  )
}
