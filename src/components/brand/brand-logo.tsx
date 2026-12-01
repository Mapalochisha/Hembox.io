import { cn } from "@/lib/utils"

type BrandLogoProps = {
  variant?: "wordmark" | "mark"
  className?: string
  label?: string
}

/** The official Hembox Technologies footer SVG, recoloured through its alpha mask. */
export function BrandLogo({ variant = "wordmark", className, label = "Hembox Technologies" }: BrandLogoProps) {
  return (
    <span
      role="img"
      aria-label={label}
      className={cn(
        "block shrink-0 bg-white transition-[width,height,mask-size,background-color] duration-300 ease-in-out group-hover:bg-gradient-to-r group-hover:from-teal group-hover:to-coral",
        variant === "wordmark" ? "h-[30px] w-[230px]" : "h-10 w-10",
        className,
      )}
      style={{
        maskImage: "url('/hembox-technologies-logo.svg')",
        maskRepeat: "no-repeat",
        maskPosition: "left center",
        maskSize: variant === "wordmark" ? "100% auto" : "auto 100%",
        WebkitMaskImage: "url('/hembox-technologies-logo.svg')",
        WebkitMaskRepeat: "no-repeat",
        WebkitMaskPosition: "left center",
        WebkitMaskSize: variant === "wordmark" ? "100% auto" : "auto 100%",
      }}
    />
  )
}
