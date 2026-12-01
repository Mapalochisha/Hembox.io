import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Access Denied | HEMBOX Tech",
  description: "This page is restricted to authorised HEMBOX Tech account holders.",
  robots: { index: false, follow: false },
}

export default function AccessDeniedLayout({ children }: { children: React.ReactNode }) {
  return children
}
