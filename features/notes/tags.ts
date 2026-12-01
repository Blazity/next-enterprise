// Cache tags for the notes feature. queries.ts tags its reads with them and actions.ts updates them after a
// change. They live here because a "use server" file may only export async functions.
export const NOTES_TAG = "notes"
