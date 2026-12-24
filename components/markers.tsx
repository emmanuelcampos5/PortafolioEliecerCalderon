import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

type Tone = "light" | "dark"

export function ReviewBadge({
  className,
  tone = "light",
}: {
  className?: string
  tone?: Tone
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-dashed px-2.5 py-0.5 text-[13px] font-medium leading-tight",
        tone === "dark"
          ? "border-accent-light/70 text-accent-light"
          : "border-accent/60 bg-accent/5 text-accent-hover",
        className,
      )}
    >
      Por revisar
    </span>
  )
}

export function PendingChip({
  className,
  tone = "light",
}: {
  className?: string
  tone?: Tone
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-lg border border-dashed px-2 py-0.5 text-[13px] font-medium leading-tight",
        tone === "dark"
          ? "border-primary-foreground/60 text-primary-foreground"
          : "border-primary/55 text-primary",
        className,
      )}
    >
      [Pendiente: dato]
    </span>
  )
}

export function Pending({
  detail,
  tone = "light",
  className,
}: {
  detail?: ReactNode
  tone?: Tone
  className?: string
}) {
  return (
    <span className={cn("inline-flex flex-wrap items-center gap-x-2 gap-y-1", className)}>
      <PendingChip tone={tone} />
      {detail ? (
        <span
          className={cn(
            "text-[15px] leading-relaxed",
            tone === "dark" ? "text-primary-foreground/80" : "text-muted-foreground",
          )}
        >
          {detail}
        </span>
      ) : null}
    </span>
  )
}
