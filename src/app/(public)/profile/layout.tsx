import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { default: "Your Account | HEMBOX Tech", template: "%s | HEMBOX Tech" },
  description: "Manage your HEMBOX Tech account and domain details.",
  robots: { index: false, follow: false },
}

export default function ProfileLayout({ children }: { children: React.ReactNode }) { return children }
