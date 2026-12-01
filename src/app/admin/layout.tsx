import type { Metadata } from "next"
import AdminShell from "./admin-shell"

export const metadata: Metadata = {
  title: { default: "Management Console | HEMBOX Tech", template: "%s | HEMBOX Tech Management" },
  description: "Manage HEMBOX Tech clients, projects, services, billing, domains and website content.",
  robots: { index: false, follow: false },
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <AdminShell>{children}</AdminShell>
}
