# Server data

Keep server reads in the feature's `queries.ts`. Mark the module with `import "server-only"`. Check permissions before returning private data. Keep results within their authorized scope.

If the feature owns stored data, put persistence in a server-only `repository.ts`. Use durable storage with access checks for real data. Process memory is shared by visitors, can diverge across instances and disappears on restart. If a service owns the data, call its [named operations](api-clients.md) directly from the query.

## Choose a cache lifetime

Identify every writer and how soon readers must see its changes.

- **Only this feature's actions write.** A cacheable read can use `"use cache"`, `cacheTag` and `cacheLife("max")` if every successful change calls `updateTag` for the affected tags.
- **Other writers exist.** A provider dashboard or another application can change the data without updating tags. Choose a short `cacheLife` if brief staleness is acceptable.
- **Every request needs a fresh result.** Omit `"use cache"`, call `await connection()` before the read and check whether the underlying source also caches responses.

Define cache tags in `tags.ts` so reads and writes share them. A `"use server"` file can only export async functions.

Cached reads can run during `next build`. Check the source is available then. Test the first read after a write and, for private results, a read as a different user.
