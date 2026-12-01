import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "About HEMBOX Tech | A Zambian Digital Agency",
  description: "Meet HEMBOX Tech, a Zambian technology company helping businesses build a stronger presence through brand identity, websites and digital products.",
}

export default function AboutLayout({ children }: { children: React.ReactNode }) { return children }
