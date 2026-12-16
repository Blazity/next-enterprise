# Loading states

Place Suspense around the smallest part worth revealing independently. For a list, leave the heading, filters and form usable while rows load. Fast or prerendered content should appear immediately.

For example, let the async `InvoiceList` read the data inside the boundary. Awaiting the list in `InvoicesSection` would delay the filters too.

```tsx
import { Suspense } from "react"
import { InvoiceFilters } from "@/features/invoices/components/invoice-filters"
import { InvoiceList } from "@/features/invoices/components/invoice-list"

export function InvoicesSection() {
  return (
    <section aria-label="Invoices">
      <InvoiceFilters />
      <Suspense fallback={<InvoiceListSkeleton />}>
        <InvoiceList />
      </Suspense>
    </section>
  )
}

function InvoiceListSkeleton() {
  return (
    <div role="status">
      <span className="sr-only">Loading invoices</span>
      <div aria-hidden="true" className="divide-y divide-neutral-200">
        {["65%", "50%"].map((width) => (
          <div key={width} className="flex h-14 items-center">
            <div className="h-4 rounded bg-neutral-200" style={{ width }} />
          </div>
        ))}
      </div>
    </div>
  )
}
```

| State                   | What to show                                                                                                                                                      |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| First read pending      | Use a skeleton for a noticeable wait when the shape is predictable. Match representative rows and reserve their space. A client query can show the same skeleton. |
| Refresh pending         | Keep valid content visible while the account and selection still match.                                                                                           |
| Successful empty result | Explain what is empty and what the user can do next.                                                                                                              |
| Failure                 | Explain what failed and offer recovery.                                                                                                                           |
| Button action pending   | Show progress on the button and prevent duplicate submissions.                                                                                                    |

Use early returns for blocking failures, initial loading and empty results. Keep the normal result at the end. Separate an empty collection from a filter with no matches. Offer a reset for the latter and preserve any shared summary or retention notice in both filtered views. Keep controls outside these branches so they retain focus.

Give loading one accessible status. Hide decorative shapes from assistive technology and keep them out of the tab order.

Hold the read open in a test. Type a draft, release the read and check that focus and text survive. Check the transition at narrow and wide viewport sizes.
