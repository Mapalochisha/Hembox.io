import type { Metadata } from "next"
import { redirect } from "next/navigation"

export const metadata: Metadata = {
  title: "Service Pricing | HEMBOX Tech",
  description: "Compare service options and pricing on each HEMBOX Tech offering page. Choose the right scope for your business and send an enquiry with your selection.",
}

// Pricing now belongs to each product page. Preserve old bookmarks by
// returning visitors to the service catalogue instead of a universal grid.
export default function PricingPage() {
  redirect("/#services")
}
