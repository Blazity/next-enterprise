# Application design

Start with a task a person needs to complete. Trace one read and one change. Who may see the result? Who can change it? How long can it be stale? What must stay usable while the result is pending?

Decide per resource. A product description and its stock count can have different lifetimes. Start with a Server Component reading through the feature's queries. Pass the result into a Client Component where state, events or a browser API are needed. An interactive control alone needs no client cache.

| Product      | Starting point                                                                                                      | When to adapt                                                                                                 |
| ------------ | ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Storefront   | Prerender descriptions. Keep the customer's cart separate from shared catalogue data.                               | A variant picker may need live stock. Confirm price and availability on the server when placing the order.    |
| Dashboard    | Render the first authorized result on the server when it can read the session. A chart can take that data as props. | Several panels following the same changing job can share a browser query until the job finishes.              |
| Landing page | Prerender copy, links and imagery.                                                                                  | Keep calculator inputs local. A signup form can submit a Server Action. Neither needs a page-wide data cache. |

## Routes and layouts

Give independently reachable screens their own pages. Use a dynamic segment for instances of one resource, such as `app/invoices/[id]/page.tsx`. A catch-all fits a variable-depth path such as a documentation tree. Keep unrelated screens out of a client-side pathname switch.

Put shared UI in the closest common layout. A route group such as `app/(account)/layout.tsx` can wrap signed-in pages in a session boundary and sidebar while `app/sign-in/page.tsx` stays public. Leave transient state such as an open drawer in the interactive component. For shareable filters and pagination, see [URL state](interactions.md#url-state).

## Freshness

Trace a change made elsewhere. When will the user see it? Follow [server data](server-data.md) if the next server read supplies the update, or [browser data](browser-data.md) if the client keeps the result current.
