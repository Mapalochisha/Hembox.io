import type { Metadata } from "next"
import { Footer } from "@/components/landing/footer"
import { Navbar } from "@/components/landing/navbar"
import { LegalDocument } from "@/components/legal/legal-document"

export const metadata: Metadata = {
  title: "Privacy Policy | HEMBOX Tech",
  description: "How HEMBOX Tech collects, uses, shares and protects personal data.",
}

export default async function PrivacyPage() {
  return <div className="min-h-screen bg-white"><Navbar /><main><LegalDocument fileName="privacy-policy.md" /></main><Footer /></div>
}
