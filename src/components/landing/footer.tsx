"use client"

import { LEGAL_ENTITY_NAME } from "@/lib/brand"

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="py-12 border-t border-black/5 relative">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center gap-2 md:items-start">
            <img
              src="/hembox-technologies-logo.svg"
              alt="Hembox Technologies"
              className="h-8 w-auto max-w-[min(62vw,280px)] object-contain"
            />
            <p className="text-xs font-semibold tracking-wide text-gray-500">Ideas, Built Better.</p>
          </div>
          <p className="text-gray-500 text-sm">© {year} {LEGAL_ENTITY_NAME}. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="/about" className="text-sm text-gray-500 hover:text-navy transition">About</a>
            <a href="/privacy" className="text-sm text-gray-500 hover:text-navy transition">Privacy</a>
            <a href="/terms" className="text-sm text-gray-500 hover:text-navy transition">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
