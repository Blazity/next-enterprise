"use server"

import { updateTag } from "next/cache"
import { z } from "zod"

import { addNote, noteIdSchema, removeNote, TITLE_MAX_LENGTH } from "@/features/notes/repository"
import { NOTES_TAG } from "@/features/notes/tags"
import { actionClient, type ActionOutcome, formErrors, formInput } from "@/lib/safe-action"

const createNoteSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Enter a title.")
    .max(TITLE_MAX_LENGTH, `Keep the title under ${TITLE_MAX_LENGTH} characters.`),
})

type CreateNoteOutcome = ActionOutcome<"full", z.infer<typeof createNoteSchema>>

export const createNote = actionClient
  .inputSchema(formInput(createNoteSchema), { handleValidationErrorsShape: formErrors })
  .stateAction(async ({ parsedInput }): Promise<CreateNoteOutcome> => {
    const note = await addNote(parsedInput.title)
    if (!note) return { ok: false, reason: "full", values: parsedInput }
    updateTag(NOTES_TAG)
    return { ok: true }
  })

const deleteNoteSchema = z.object({ id: noteIdSchema })

export const deleteNote = actionClient
  .inputSchema(formInput(deleteNoteSchema), { handleValidationErrorsShape: formErrors })
  .stateAction(async ({ parsedInput }) => {
    await removeNote(parsedInput.id)
    updateTag(NOTES_TAG)
  })
