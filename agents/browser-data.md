# Browser data

Use [TanStack Query](https://tanstack.com/query/latest/docs/framework/react/overview) when the browser must own a shared copy of changing server data. Typical cases include a service that authenticates browser requests directly and several views following the same job. Add `@tanstack/react-query` only when needed. If the server supplies initial data, let the client query own subsequent refreshes.

## Keep the policy with the resource

- Define [query options](https://tanstack.com/query/latest/docs/framework/react/guides/query-options) beside the resource's [API operations](api-clients.md). Include the account and every input that changes the answer in the key. Keep credentials out of keys.
- Put mutation and invalidation policy together. Setting and removing a spending limit should refresh the same affected results.
- Use the library's polling and cancellation options. Poll only while the result can change. Pass the cancellation signal through to the request. Give status reads a deadline so an unanswered request can reach retry. Transfers may need longer.

## Check identity changes

When multiple screens need the signed-in identity, let one session boundary own the read, refresh and expired-session redirect. Give consumers the verified identity and actions they need. See [feature ownership](modules.md#when-several-screens-share-a-capability). Check access again at every protected server read and write. Keep public sign-in outside the redirect handler so a refusal cannot send the page back to itself.

When switching accounts, clear private results and drafts before showing the new account. Cancel pending reads and ignore late replies from the previous identity. Test by switching while a request is pending and delivering the old reply last. Check both the visible result and the next refresh.
