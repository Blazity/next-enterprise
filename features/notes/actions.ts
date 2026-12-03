"use server"

import { updateTag } from "next/cache"
import { z } from "zod"

import { actionClient, ActionError } from "@/lib/safe-action"

import { addNote, noteIdSchema, removeNote, TITLE_MAX_LENGTH } from "./store"
import { NOTES_TAG } from "./tags"

const createNoteSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Enter a title.")
    .max(TITLE_MAX_LENGTH, `Keep the title under ${TITLE_MAX_LENGTH} characters.`),
})

export const createNote = actionClient.inputSchema(createNoteSchema).action(async ({ parsedInput }) => {
  const note = addNote(parsedInput.title)
  updateTag(NOTES_TAG)
  return { id: note.id }
})

const deleteNoteSchema = z.object({ id: noteIdSchema })

export const deleteNote = actionClient.inputSchema(deleteNoteSchema).action(async ({ parsedInput }) => {
  const removed = removeNote(parsedInput.id)
  // Refresh the list either way: a note already deleted elsewhere should disappear from this view too.
  updateTag(NOTES_TAG)
  if (!removed) throw new ActionError("This note no longer exists.")
})
