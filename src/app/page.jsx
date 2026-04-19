'use client'

import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import Link from 'next/link'

export default function Home() {
  return (
    <main className="page-transition">
      <Navigation />

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center pt-24 pb-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 right-0 w-96 h-96 bg-gradient-to-br from-[#00D9FF] to-[#2D1B4E] rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-br from-[#2D1B4E] to-[#00D9FF] rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 leading-tight">
              Tu <span className="gradient-accent">Sandbox de R&D</span> en IA
            </h1>

            <p className="text-xl md:text-2xl text-[#B0B0B0] mb-8 leading-relaxed">
              Automatización inteligente, contenido generativo y consultoría de IA.
              Dos caminos. Un ecosistema.
            </p>

            <div className="flex flex-col md:flex-row gap-4 mb-12">
              <Link href="/iglesias" className="btn-primary text-center">
                Para Iglesias & Brands
              </Link>
              <Link href="/enterprise" className="btn-secondary text-center">
                Enterprise 3-en-1
              </Link>
            </div>

            <p className="text-sm text-[#666] max-w-xl">
              Diseñamos soluciones personalizadas que se adaptan a tu escala.
              Desde lead generation automatizado hasta arquitectura CRM empresarial.
            </p>
          </div>
        </div>
      </section>

      {/* Your Photo & Positioning */}
      <section className="py-24 bg-gradient-to-b from-[#0F0F1A] to-[#1A1528]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-serif font-bold mb-6">
                Enrique Martínez Gallardo
              </h2>
              <p className="text-[#B0B0B0] mb-6 text-lg leading-relaxed">
                Consultor de IA e implementación con 10+ años en operaciones, sales y RevOps.
              </p>
              <p className="text-[#999] mb-8">
                Vision4AI es mi sandbox donde experimentamos, validamos e implementamos soluciones
                de automatización y GenAI en producción. Aquí no ofrecemos templates genéricos.
                Diseñamos arquitecturas que crecen con tu negocio.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <span className="text-[#00D9FF] font-bold">→</span>
                  <p>
                    <strong>Content Generation & RAG:</strong> Transformamos datos en activos de marketing.
                  </p>
                </div>
                <div className="flex items-start gap-4">
                  <span className="text-[#00D9FF] font-bold">→</span>
                  <p>
                    <strong>CRM Architecture:</strong> Diseño, implementación y optimización de pipelines.
                  </p>
                </div>
                <div className="flex items-start gap-4">
                  <span className="text-[#00D9FF] font-bold">→</span>
                  <p>
                    <strong>AI Consulting:</strong> Estrategia de adopción y operacionalización.
                  </p>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-center">
              <div className="w-80 h-80 rounded-lg overflow-hidden border-2 border-[#00D9FF]/30 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop"
                  alt="Diego E"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Servicios Destacados */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-serif font-bold mb-16 text-center">
            Servicios Principales
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: 'Generación de Contenido',
                desc: 'Content generation con RAG y GenAI. ToFu, awareness, nurturing automático.',
                icon: '✨',
              },
              {
                title: 'Arquitectura CRM',
                desc: 'Diseño y optimización de sistemas CRM. Pipelines automáticos, lead scoring, workflows.',
                icon: '🔧',
              },
              {
                title: 'Consultoría IA',
                desc: 'Estrategia de adopción, evaluación de herramientas, roadmap de implementación.',
                icon: '🧠',
              },
              {
                title: 'Automatización',
                desc: 'Procesos end-to-end con n8n, Make, Ollama. Integración con tu stack existente.',
                icon: '⚡',
              },
            ].map((service, idx) => (
              <div
                key={idx}
                className="p-8 rounded-lg border border-[#00D9FF]/20 hover:border-[#00D9FF]/50 transition bg-gradient-to-br from-[#1A1528] to-[#0F0F1A] hover:shadow-lg hover:shadow-[#00D9FF]/10"
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-serif font-bold mb-3">{service.title}</h3>
                <p className="text-[#999]">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-[#2D1B4E] to-[#0F0F1A] relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="text-4xl font-serif font-bold mb-6">
            ¿Listo para transformar tu operación?
          </h2>
          <p className="text-xl text-[#B0B0B0] mb-8 max-w-2xl mx-auto">
            Iniciamos con una consulta sin compromiso. Exploramos tu stack, tus retos y diseñamos
            una estrategia personalizada.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/523332472775?text=Hola%2C+me+interesa+conocer+más+sobre+Vision4AI"
              className="btn-primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Iniciar Conversación (WhatsApp)
            </a>
            <a href="mailto:thevision4ai@gmail.com" className="btn-secondary">
              O envíame un email
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
