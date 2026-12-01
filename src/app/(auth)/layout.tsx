import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { default: "Account Access | HEMBOX Tech", template: "%s | HEMBOX Tech" },
  description: "Sign in to or create your HEMBOX Tech account to manage projects, services, invoices and domains.",
  robots: { index: false, follow: false },
}

export default function AuthLayout({ children }: { children: React.ReactNode }) { return children }
