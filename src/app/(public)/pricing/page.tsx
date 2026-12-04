import type { Metadata } from "next"
import { redirect } from "next/navigation"

export const metadata: Metadata = {
  title: "Service Pricing | HEMBOX Tech",
  description: "Explore HEMBOX Tech services and see the available options on each offering page. Compare what is included, then send an enquiry with the option that suits your business.",
}

// Pricing now belongs to each product page. Preserve old bookmarks by
// returning visitors to the service catalogue instead of a universal grid.
export default function PricingPage() {
  redirect("/#services")
}
