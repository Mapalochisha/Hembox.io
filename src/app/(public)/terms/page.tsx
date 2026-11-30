import type { Metadata } from "next"
import { Footer } from "@/components/landing/footer"
import { Navbar } from "@/components/landing/navbar"
import { LegalDocument } from "@/components/legal/legal-document"

export const metadata: Metadata = {
  title: "Terms and Conditions | HEMBOX Tech",
  description: "Terms governing HEMBOX Tech websites, projects, hosting, domains and technology services.",
}

export default async function TermsPage() {
  return <div className="min-h-screen bg-white"><Navbar /><main><LegalDocument fileName="terms-and-conditions.md" /></main><Footer /></div>
}
