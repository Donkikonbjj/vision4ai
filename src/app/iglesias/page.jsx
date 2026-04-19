'use client'

import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import Link from 'next/link'

export default function Iglesias() {
  return (
    <main className="page-transition">
      <Navigation />

      {/* Hero */}
      <section className="min-h-screen flex items-center justify-center pt-24 pb-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 right-0 w-96 h-96 bg-gradient-to-br from-[#00D9FF] to-[#2D1B4E] rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 leading-tight">
              Iglesias & <span className="gradient-accent">Brands Challengers</span>
            </h1>

            <p className="text-xl md:text-2xl text-[#B0B0B0] mb-8 leading-relaxed">
              Contenido automático, awareness y lead generation para creadores con presencia pero sin estructura operativa.
            </p>

            <p className="text-lg text-[#999] max-w-2xl mb-12">
              Analizamos tus videos, contenido existente y audiencia. Luego, generamos automáticamente
              posts, emails, seguimiento y engagement. <strong>Bajo ticket. Alto impacto.</strong>
            </p>

            <a
              href="https://wa.me/523332472775?text=Hola%2C+quiero+saber+más+sobre+el+programa+para+Iglesias+y+Brands"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Agendar Consulta (Low-Ticket Entry)
            </a>
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-24 bg-gradient-to-b from-[#0F0F1A] to-[#1A1528]">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-serif font-bold mb-16 text-center">
            ¿Qué incluye?
          </h2>

          <div className="space-y-8">
            {[
              {
                title: 'Análisis RAG',
                desc: 'Procesamos tus últimos videos. Extraemos temas, mensajes clave, audiencia.',
              },
              {
                title: 'Generación de Contenido',
                desc: 'Posts en redes, emails de seguimiento, transcripciones, summaries automáticos.',
              },
              {
                title: 'Lead Generation Loop',
                desc: 'Formularios, lead scoring, nurturing automático con contexto de tu contenido.',
              },
              {
                title: 'Conversational Bot',
                desc: 'Responde preguntas frecuentes en WhatsApp/Web basado en tu contenido.',
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="p-8 rounded-lg border border-[#00D9FF]/20 hover:border-[#00D9FF]/50 transition bg-[#1A1528]"
              >
                <h3 className="text-2xl font-serif font-bold mb-3 text-[#00D9FF]">
                  {idx + 1}. {item.title}
                </h3>
                <p className="text-[#B0B0B0]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-serif font-bold mb-16 text-center">
            Precios Low-Ticket
          </h2>

          <div className="max-w-2xl mx-auto">
            <div className="p-12 rounded-lg border-2 border-[#00D9FF]/30 bg-gradient-to-br from-[#1A1528] to-[#0F0F1A]">
              <div className="text-center">
                <p className="text-[#999] mb-4">Setup + Primeros 30 Días</p>
                <p className="text-5xl font-serif font-bold mb-2 text-[#00D9FF]">
                  $500-800 MXN
                </p>
                <p className="text-[#B0B0B0] mb-8">
                  Recurrente: $150-250 MXN/mes
                </p>

                <div className="space-y-3 text-left mb-8">
                  <div className="flex items-center gap-3">
                    <span className="text-[#00D9FF]">✓</span>
                    <p>Setup de RAG con tus últimos 10-20 videos</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[#00D9FF]">✓</span>
                    <p>Generación automática de 4-8 posts/semana</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[#00D9FF]">✓</span>
                    <p>Bot conversacional básico en WhatsApp</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[#00D9FF]">✓</span>
                    <p>Seguimiento automático de leads</p>
                  </div>
                </div>

                <a
                  href="https://wa.me/523332472775?text=Perfecto%2C+quiero+empezar+con+Iglesias+%26+Brands"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Comenzar Ahora
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Next Step */}
      <section className="py-24 bg-gradient-to-r from-[#2D1B4E] to-[#0F0F1A]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-serif font-bold mb-6">
            Esto es tu "Foot in the Door"
          </h2>
          <p className="text-lg text-[#B0B0B0] max-w-2xl mx-auto mb-8">
            Muchos clientes comienzan aquí y, después de 3-6 meses, escalan a nuestro programa
            <Link href="/enterprise" className="text-[#00D9FF] font-bold hover:underline">
              {' '}Enterprise 3-en-1
            </Link>
            con arquitectura CRM más robusta.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  )
}
