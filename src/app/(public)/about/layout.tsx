import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "About HEMBOX Tech | A Zambian Digital Agency",
  description: "Get to know HEMBOX Tech, a Zambian technology company bringing branding, websites, software and digital infrastructure together for local businesses.",
}

export default function AboutLayout({ children }: { children: React.ReactNode }) { return children }
