import { cn } from "@/lib/utils"

type BrandLogoProps = {
  variant?: "wordmark" | "mark"
  className?: string
  label?: string
}

/** Uses the same currentColor SVG mask as the public homepage wordmark. */
export function BrandLogo({ variant = "wordmark", className, label = "HEMBOX Tech" }: BrandLogoProps) {
  return (
    <span
      role="img"
      aria-label={label}
      className={cn(
        "block shrink-0 bg-navy transition-colors duration-200 group-hover:bg-gradient-to-r group-hover:from-teal group-hover:to-coral",
        variant === "wordmark" ? "h-8 w-[190px]" : "h-10 w-10",
        className,
      )}
      style={{
        maskImage: "url('/hembox-logo.svg')",
        maskRepeat: "no-repeat",
        maskPosition: "left center",
        maskSize: variant === "wordmark" ? "contain" : "auto 100%",
        WebkitMaskImage: "url('/hembox-logo.svg')",
        WebkitMaskRepeat: "no-repeat",
        WebkitMaskPosition: "left center",
        WebkitMaskSize: variant === "wordmark" ? "contain" : "auto 100%",
      }}
    />
  )
}
