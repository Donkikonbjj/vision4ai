'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-[#0F0F1A]/80 border-b border-[#00D9FF]/10">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-serif font-bold text-[#00D9FF]">
          V4AI
        </Link>

        <div className="hidden md:flex gap-8 items-center">
          <Link href="/iglesias" className="text-sm font-medium hover:text-[#00D9FF] transition">
            Iglesias & Brands
          </Link>
          <Link href="/enterprise" className="text-sm font-medium hover:text-[#00D9FF] transition">
            Enterprise 3-en-1
          </Link>
          <Link
            href="https://wa.me/523332472775?text=Hola%2C+me+interesa+saber+más+sobre+Vision4AI"
            target="_blank"
            className="btn-primary text-xs"
          >
            WhatsApp
          </Link>
        </div>

        <button
          className="md:hidden text-[#00D9FF]"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-[#1A1528]/95 backdrop-blur-md p-4 border-t border-[#00D9FF]/10 flex flex-col gap-4">
          <Link href="/iglesias" className="text-sm font-medium hover:text-[#00D9FF] transition">
            Iglesias & Brands
          </Link>
          <Link href="/enterprise" className="text-sm font-medium hover:text-[#00D9FF] transition">
            Enterprise 3-en-1
          </Link>
          <Link
            href="https://wa.me/523332472775?text=Hola%2C+me+interesa+saber+más+sobre+Vision4AI"
            target="_blank"
            className="btn-primary text-xs"
          >
            WhatsApp
          </Link>
        </div>
      )}
    </nav>
  )
}
