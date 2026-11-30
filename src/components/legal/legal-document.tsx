"use server"

import { readFile } from "node:fs/promises"
import path from "node:path"
import type { ReactNode } from "react"

function renderInline(source: string): ReactNode[] {
  const pattern = /(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\((?:https?:\/\/|mailto:|tel:|\/)[^)]+\))/g
  return source.split(pattern).filter(Boolean).map((token, index) => {
    if (token.startsWith("**") && token.endsWith("**")) return <strong key={index}>{token.slice(2, -2)}</strong>
    if (token.startsWith("*") && token.endsWith("*")) return <em key={index}>{token.slice(1, -1)}</em>
    const link = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (link) return <a key={index} href={link[2]} className="text-coral underline underline-offset-4 hover:text-navy">{link[1]}</a>
    return token
  })
}

function renderMarkdown(markdown: string): ReactNode[] {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n")
  const blocks: ReactNode[] = []
  let i = 0

  while (i < lines.length) {
    const line = lines[i].trim()
    if (!line) { i++; continue }
    if (line === "---") { blocks.push(<hr key={i} className="my-10 border-slate-200" />); i++; continue }

    const heading = line.match(/^(#{1,3})\s+(.+)$/)
    if (heading) {
      const level = heading[1].length
      const content = renderInline(heading[2])
      if (level === 1) blocks.push(<h1 key={i} className="mb-8 text-4xl font-black tracking-tight text-navy">{content}</h1>)
      else if (level === 2) blocks.push(<h2 key={i} className="mb-4 mt-10 text-xl font-bold tracking-tight text-navy">{content}</h2>)
      else blocks.push(<h3 key={i} className="mb-3 mt-7 text-lg font-semibold text-navy">{content}</h3>)
      i++
      continue
    }

    if (/^[-*]\s+/.test(line)) {
      const items: ReactNode[] = []
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
        items.push(<li key={i}>{renderInline(lines[i].replace(/^\s*[-*]\s+/, ""))}</li>)
        i++
      }
      blocks.push(<ul key={i} className="my-4 list-disc space-y-2 pl-6 text-slate-600">{items}</ul>)
      continue
    }

    const paragraph = [line]
    i++
    while (i < lines.length && lines[i].trim() && !/^(#{1,3})\s+/.test(lines[i].trim()) && !/^[-*]\s+/.test(lines[i].trim()) && lines[i].trim() !== "---") {
      paragraph.push(lines[i].trim())
      i++
    }
    blocks.push(<p key={i} className="my-4 leading-7 text-slate-600">{renderInline(paragraph.join(" "))}</p>)
  }

  return blocks
}

export async function LegalDocument({ fileName }: { fileName: string }) {
  const filePath = path.join(process.cwd(), "docs", "legal", fileName)
  const markdown = await readFile(filePath, "utf8")
  return <article className="mx-auto max-w-[860px] px-6 pb-24 pt-32">{renderMarkdown(markdown)}</article>
}
