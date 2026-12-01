import type { Metadata } from "next"
import { Footer } from "@/components/landing/footer"
import { Navbar } from "@/components/landing/navbar"
import { LegalDocument } from "@/components/legal/legal-document"

export const metadata: Metadata = {
  title: "Terms and Conditions | HEMBOX Tech",
  description: "Read the terms that apply when you use HEMBOX Tech websites, order services, register domains or work with us on a digital project.",
}

export default async function TermsPage() {
  return <div className="min-h-screen bg-white"><Navbar /><main><LegalDocument fileName="terms-and-conditions.md" /></main><Footer /></div>
}
