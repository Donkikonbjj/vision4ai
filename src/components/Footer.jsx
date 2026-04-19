'use client'

export default function Footer() {
  return (
    <footer className="bg-[#0F0F1A] border-t border-[#00D9FF]/10 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h4 className="text-[#00D9FF] font-serif font-bold mb-4">Vision4AI</h4>
            <p className="text-sm text-[#B0B0B0]">
              Tu sandbox de R&D en IA. Automatización, contenido generativo y consultoría.
            </p>
          </div>

          <div>
            <h4 className="text-[#00D9FF] font-serif font-bold mb-4">Contacto</h4>
            <p className="text-sm text-[#B0B0B0] mb-2">
              <a href="tel:+523332472775" className="hover:text-[#00D9FF] transition">
                +52 333 247 2775
              </a>
            </p>
            <p className="text-sm text-[#B0B0B0]">
              <a href="mailto:thevision4ai@gmail.com" className="hover:text-[#00D9FF] transition">
                thevision4ai@gmail.com
              </a>
            </p>
          </div>

          <div>
            <h4 className="text-[#00D9FF] font-serif font-bold mb-4">Enlaces</h4>
            <ul className="text-sm text-[#B0B0B0] space-y-2">
              <li>
                <a href="/iglesias" className="hover:text-[#00D9FF] transition">
                  Iglesias & Brands
                </a>
              </li>
              <li>
                <a href="/enterprise" className="hover:text-[#00D9FF] transition">
                  Enterprise 3-en-1
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#00D9FF]/10 pt-8 text-center text-xs text-[#666]">
          <p>© 2025 Vision4AI. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
