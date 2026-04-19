'use client'

import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import Link from 'next/link'

export default function Enterprise() {
  return (
    <main className="page-transition">
      <Navigation />

      {/* Hero */}
      <section className="min-h-screen flex items-center justify-center pt-24 pb-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-0 w-96 h-96 bg-gradient-to-br from-[#00D9FF] to-[#2D1B4E] rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-br from-[#2D1B4E] to-[#00D9FF] rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 leading-tight">
              Enterprise <span className="gradient-accent">3-en-1</span>
            </h1>

            <p className="text-xl md:text-2xl text-[#B0B0B0] mb-8 leading-relaxed">
              Content Generation + CRM Architecture + AI Consulting. Implementación completa de tu infraestructura operativa.
            </p>

            <p className="text-lg text-[#999] max-w-2xl mb-12">
              Para negocios listos a escalar. Diseñamos, implementamos y optimizamos sistemas que generan
              leads, cierran deals y automatizan tu crecimiento.
            </p>

            <a
              href="https://wa.me/523332472775?text=Hola%2C+quiero+explorar+el+programa+Enterprise+3-en-1"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Solicitar Propuesta
            </a>
          </div>
        </div>
      </section>

      {/* 3 Pilares */}
      <section className="py-24 bg-gradient-to-b from-[#0F0F1A] to-[#1A1528]">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-serif font-bold mb-16 text-center">
            Los 3 Pilares
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Content Generation',
                desc: 'Producción automática de contenido: ToFu, awareness, nurturing. Adaptado a tu audiencia y buyer journey.',
                points: [
                  'RAG basado en tu data',
                  'GenAI multicanal',
                  'Brand voice consistency',
                  'A/B testing automático',
                ],
              },
              {
                title: 'CRM Architecture',
                desc: 'Sistema end-to-end: lead capture, scoring, segmentación, workflows, integraciones.',
                points: [
                  'Diseño de pipelines',
                  'Automatización n8n/Make',
                  'Lead scoring AI',
                  'Reporting & dashboards',
                ],
              },
              {
                title: 'AI Consulting',
                desc: 'Estrategia continua de optimización, evaluación de herramientas y roadmap de mejora.',
                points: [
                  'Evaluación de stack',
                  'Training & onboarding',
                  'Optimización mensual',
                  'Nuevas oportunidades IA',
                ],
              },
            ].map((pilar, idx) => (
              <div
                key={idx}
                className="p-8 rounded-lg border border-[#00D9FF]/20 hover:border-[#00D9FF]/50 transition bg-[#1A1528] hover:shadow-lg hover:shadow-[#00D9FF]/10"
              >
                <h3 className="text-2xl font-serif font-bold mb-4 text-[#00D9FF]">
                  {idx + 1}. {pilar.title}
                </h3>
                <p className="text-[#B0B0B0] mb-6">{pilar.desc}</p>
                <ul className="space-y-2">
                  {pilar.points.map((point, i) => (
                    <li key={i} className="text-sm text-[#999] flex items-start gap-2">
                      <span className="text-[#00D9FF] mt-1">→</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proceso */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-serif font-bold mb-16 text-center">
            Nuestro Proceso
          </h2>

          <div className="max-w-3xl mx-auto space-y-8">
            {[
              {
                phase: 'Fase 1: Discovery',
                duration: 'Semana 1',
                desc: 'Mapeamos tu negocio, audiencia, stack actual, pain points. Definimos objetivos.',
              },
              {
                phase: 'Fase 2: Design',
                duration: 'Semana 2-3',
                desc: 'Arquitectura de contenido, CRM design, flujos de automatización. Aprobación tuya.',
              },
              {
                phase: 'Fase 3: Implementation',
                duration: 'Semana 4-6',
                desc: 'Configuración del stack, integración de herramientas, setup de automaciones.',
              },
              {
                phase: 'Fase 4: Optimization & Consulting',
                duration: 'Ongoing (mensual)',
                desc: 'Monitoreo, tweaks, nuevas oportunidades, reporting, training.',
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="p-8 rounded-lg border border-[#00D9FF]/20 bg-[#1A1528] flex items-start gap-6"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-[#00D9FF] to-[#2D1B4E] flex items-center justify-center text-[#0F0F1A] font-serif font-bold text-lg">
                  {idx + 1}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-serif font-bold text-[#00D9FF]">
                      {item.phase}
                    </h3>
                    <span className="text-sm text-[#999]">{item.duration}</span>
                  </div>
                  <p className="text-[#B0B0B0]">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Precios */}
      <section className="py-24 bg-gradient-to-b from-[#0F0F1A] to-[#1A1528]">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-serif font-bold mb-16 text-center">
            Inversión
          </h2>

          <div className="max-w-2xl mx-auto">
            <div className="p-12 rounded-lg border-2 border-[#00D9FF]/30 bg-gradient-to-br from-[#2D1B4E]/20 to-[#0F0F1A]/20">
              <div className="text-center">
                <p className="text-[#999] mb-4 text-sm">IMPLEMENTACIÓN INICIAL</p>
                <p className="text-6xl font-serif font-bold mb-2 text-[#00D9FF]">
                  $40,000 MXN
                </p>
                <p className="text-[#B0B0B0] mb-12 text-lg">
                  Recurrente: $8,000 - $12,000 MXN/mes
                </p>

                <div className="text-left space-y-4 mb-12 bg-[#0F0F1A]/50 p-8 rounded">
                  <p className="text-[#999] font-serif text-sm uppercase tracking-wide mb-6">
                    Incluye:
                  </p>
                  <div className="space-y-3">
                    {[
                      'Setup completo de Content Generation (RAG + GenAI)',
                      'Diseño e implementación de CRM (n8n/Make)',
                      'Integración con tu stack existente',
                      'Training 1:1 con tu equipo',
                      'Primeros 30 días de optimización',
                      'Soporte técnico prioritario',
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <span className="text-[#00D9FF] text-lg">✓</span>
                        <p className="text-[#B0B0B0]">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <p className="text-sm text-[#999] mb-8">
                  <strong>Recurrente:</strong> Consultoría mensual, optimizaciones, nuevas features, soporte técnico.
                </p>

                <a
                  href="https://wa.me/523332472775?text=Quiero+una+propuesta+personalizada+para+Enterprise+3-en-1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Solicitar Propuesta Personalizada
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-r from-[#2D1B4E] to-[#0F0F1A]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-serif font-bold mb-6">
            ¿Listo para escalar?
          </h2>
          <p className="text-lg text-[#B0B0B0] max-w-2xl mx-auto mb-8">
            Agende una llamada sin compromiso. Analizamos tu situación actual y diseñamos una propuesta personalizada.
          </p>
          <a
            href="https://wa.me/523332472775"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Iniciar Conversación
          </a>
        </div>
      </section>

      <Footer />
    </main>
  )
}
