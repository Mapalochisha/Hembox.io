import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { default: "Client Portal | HEMBOX Tech", template: "%s | HEMBOX Tech Client Portal" },
  description: "Access your HEMBOX Tech projects, deliverables, services, invoices, files and domain settings.",
  robots: { index: false, follow: false },
}

export default function PortalLayout({ children }: { children: React.ReactNode }) { return children }
