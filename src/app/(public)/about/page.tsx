import { readFileSync } from "node:fs"
import path from "node:path"
import { Navbar } from "@/components/landing/navbar"
import { Footer } from "@/components/landing/footer"

function getAboutContent() {
  const markdown = readFileSync(path.join(process.cwd(), "docs/company/about.md"), "utf8")
  const lines = markdown.trim().split(/\r?\n/)
  const title = lines.find((line) => line.startsWith("# "))?.slice(2) ?? "About HEMBOX Tech"
  const sections: { heading: string; paragraphs: string[] }[] = []
  let current: { heading: string; paragraphs: string[] } | null = null

  for (const line of lines) {
    if (line.startsWith("## ")) {
      current = { heading: line.slice(3), paragraphs: [] }
      sections.push(current)
    } else if (line.trim() && !line.startsWith("# ") && current) {
      current.paragraphs.push(line.trim())
    }
  }

  return { title, sections }
}

export default function AboutPage() {
  const { title, sections } = getAboutContent()

  return (
    <div className="min-h-screen bg-white text-navy">
      <Navbar />
      <main className="px-6 pb-24 pt-32 sm:pb-32 sm:pt-40">
        <article className="mx-auto max-w-[760px]">
          <h1 className="text-4xl font-black tracking-tight sm:text-5xl">{title}</h1>
          {sections.map((section, index) => (
            <section key={section.heading} className={`${index === 0 ? "mt-14 sm:mt-16" : "mt-12 border-t border-slate-200 pt-10 sm:mt-14 sm:pt-12"}`}>
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{section.heading}</h2>
              {section.paragraphs.map((paragraph, paragraphIndex) => (
                <p key={paragraphIndex} className="mt-5 text-lg leading-[1.8] text-slate-600">{paragraph}</p>
              ))}
            </section>
          ))}
        </article>
      </main>
      <Footer />
    </div>
  )
}
