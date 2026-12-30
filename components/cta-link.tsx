import type { ComponentProps } from "react"
import { cn } from "@/lib/utils"

const variants = {
  primary: "bg-primary text-primary-foreground hover:bg-primary-hover",
  outline: "border border-primary/65 text-primary hover:bg-primary-soft",
  light: "bg-primary-foreground text-primary hover:bg-surface",
  outlineLight:
    "border border-primary-foreground/65 text-primary-foreground hover:bg-primary-foreground/10 focus-visible:outline-primary-foreground",
} as const

const sizes = {
  md: "min-h-12 px-5 py-3 text-base",
  sm: "min-h-11 px-4 py-2.5 text-[15px]",
} as const

type CtaLinkProps = ComponentProps<"a"> & {
  variant?: keyof typeof variants
  size?: keyof typeof sizes
}

export function CtaLink({
  variant = "primary",
  size = "md",
  className,
  ...props
}: CtaLinkProps) {
  return (
    <a
      className={cn(
        "inline-flex items-center justify-center gap-2.5 rounded-xl text-center font-medium transition-colors duration-200",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    />
  )
}
