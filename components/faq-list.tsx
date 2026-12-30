import { Plus } from "lucide-react"
import { Pending, ReviewBadge } from "@/components/markers"
import { faqs } from "@/lib/content"

export function FaqList() {
  return (
    <div className="border-t border-border">
      {faqs.map((item) => (
        <details key={item.question} className="group border-b border-border">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 rounded-lg py-5 text-foreground marker:content-none [&::-webkit-details-marker]:hidden">
            <span className="text-balance font-display text-xl font-medium leading-snug">
              {item.question}
            </span>
            <span
              aria-hidden="true"
              className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-primary/35 text-primary transition-colors group-open:border-primary group-open:bg-primary group-open:text-primary-foreground"
            >
              <Plus className="size-4 transition-transform duration-200 group-open:rotate-45" />
            </span>
          </summary>
          <div className="max-w-2xl pb-6 pr-10 text-[15px] leading-relaxed text-muted-foreground sm:text-base">
            {item.pending ? (
              <Pending detail={item.pending} />
            ) : (
              <p>{item.answer}</p>
            )}
            {item.review ? <ReviewBadge className="mt-3" /> : null}
          </div>
        </details>
      ))}
    </div>
  )
}
