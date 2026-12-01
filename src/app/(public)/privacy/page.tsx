import type { Metadata } from "next"
import { Footer } from "@/components/landing/footer"
import { Navbar } from "@/components/landing/navbar"
import { LegalDocument } from "@/components/legal/legal-document"

export const metadata: Metadata = {
  title: "Privacy Policy | HEMBOX Tech",
  description: "Learn what personal information HEMBOX Tech collects, why we use it, when it may be shared and how we protect your privacy.",
}

export default async function PrivacyPage() {
  return <div className="min-h-screen bg-white"><Navbar /><main><LegalDocument fileName="privacy-policy.md" /></main><Footer /></div>
}
