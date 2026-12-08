"use server"

import { updateTag } from "next/cache"
import { z } from "zod"

import { actionClient, formErrors, formInput } from "@/lib/safe-action"

import { addNote, noteIdSchema, removeNote, TITLE_MAX_LENGTH } from "./store"
import { NOTES_TAG } from "./tags"

const createNoteSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Enter a title.")
    .max(TITLE_MAX_LENGTH, `Keep the title under ${TITLE_MAX_LENGTH} characters.`),
})

// A full list is an outcome the form handles, so it is part of the result and not a thrown error. The
// title comes back with it, so the form can keep the text that was not saved.
export const createNote = actionClient
  .inputSchema(formInput(createNoteSchema), { handleValidationErrorsShape: formErrors })
  .stateAction(async ({ parsedInput }) => {
    const note = await addNote(parsedInput.title)
    if (!note) return { status: "full" as const, values: parsedInput }
    updateTag(NOTES_TAG)
    return { status: "created" as const }
  })

const deleteNoteSchema = z.object({ id: noteIdSchema })

export const deleteNote = actionClient
  .inputSchema(formInput(deleteNoteSchema), { handleValidationErrorsShape: formErrors })
  .stateAction(async ({ parsedInput }) => {
    await removeNote(parsedInput.id)
    // Refresh the list even when the note was already gone, so it disappears from this view too.
    updateTag(NOTES_TAG)
  })
