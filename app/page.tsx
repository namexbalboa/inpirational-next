"use client"

import HeroSection from "../hero-section"
import { TextGradientScroll } from "@/components/ui/text-gradient-scroll"
import { Timeline } from "@/components/ui/timeline"
import { StaggerTestimonials } from "@/components/ui/stagger-testimonials"
import { PartnersCarousel } from "@/components/ui/partners-carousel"
import { motion } from "framer-motion"
import Footer from "@/components/footer"


export default function Page() {
  const missionStatement =
    "Na MotoristaJÁ!, acreditamos que conectar pessoas é mais que um negócio, é transformar vidas. Nascemos da necessidade real do mercado brasileiro, unindo empresas que precisam de motoristas qualificados com profissionais que buscam autonomia e flexibilidade. Seja você uma empresa de transporte ou um motorista experiente, estamos aqui para facilitar essa conexão. Nossa plataforma prospera na confiança mútua, na eficiência operacional e no sucesso compartilhado. Junte-se a nós para revolucionar o transporte, criando oportunidades reais e soluções ágeis para todos."

  const timelineEntries = [
    {
      id: 1,
      image: "/images/truck_1.jpg",
      alt: "Empresário analisando demanda de transporte",
      title: "Para Empresas",
      description:
        "Contrate motoristas qualificados apenas quando precisar, sem custos fixos. Elimine gastos com motoristas ociosos, reduza custos trabalhistas e aumente a produtividade da sua frota. Nossa seleção rigorosa garante profissionais verificados e prontos para trabalhar. O que você está esperando?",
      layout: "left" as const,
    },
    {
      id: 2,
      image: "/images/truck_2.jpg",
      alt: "Motorista profissional ao volante",
      title: "Para Motoristas",
      description:
        "Trabalhe sem vínculo empregatício e sem necessidade de veículo próprio. Escolha suas viagens e horários, receba pagamento integral sem taxas da plataforma. Oferecemos inscrição gratuita, suporte para abertura de MEI e qualificação profissional. Tenha liberdade para trabalhar quando e onde quiser!",
      layout: "right" as const,
    },
    {
      id: 3,
      image: "/images/truck_3.jpg",
      alt: "Conexão entre empresa e motorista através da tecnologia",
      title: "Tecnologia que Conecta",
      description:
        "Nossa plataforma une tecnologia, segurança e eficiência logística. Não é apenas sobre transporte, é sobre criar oportunidades reais, gerar renda e otimizar operações. Na MotoristaJÁ!, você não está apenas usando um serviço, está fazendo parte de uma revolução no transporte brasileiro. Então, o que você está esperando?",
      layout: "left" as const,
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <HeroSection />

      {/* Mission Statement Section with Grid Background */}
      <section id="mission" className="relative min-h-screen flex items-center justify-center py-20 bg-white">
        {/* Subtle Grid Pattern */}
        <div className="absolute inset-0 bg-grid-subtle opacity-30 pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-6xl font-black tracking-wider mb-12 text-gray-900">NOSSA MISSÃO</h2>
            <TextGradientScroll
              text={missionStatement}
              className="text-2xl md:text-3xl lg:text-4xl font-medium leading-relaxed text-gray-800"
              type="word"
              textOpacity="soft"
            />
          </div>
        </div>
      </section>

      {/* Partners Carousel Section */}
      <PartnersCarousel />

      {/* Timeline Section */}
      <section id="community" className="relative py-20 bg-white">
        {/* Subtle Grid Pattern */}
        <div className="absolute inset-0 bg-grid-subtle opacity-30 pointer-events-none" />

        <div className="relative z-10">
          <div className="container mx-auto px-6 mb-16">
            <div className="text-center">
              <h2 className="text-4xl md:text-6xl font-black tracking-wider mb-6 text-gray-900">COMO FUNCIONA</h2>
              <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto">
                Conectamos empresas e motoristas de forma simples e eficiente. Veja como nossa plataforma funciona para cada perfil.
              </p>
            </div>
          </div>

          <Timeline entries={timelineEntries} />
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="relative py-20 bg-white">
        {/* Subtle Grid Pattern */}
        <div className="absolute inset-0 bg-grid-subtle opacity-30 pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-6xl font-black tracking-wider text-gray-900 mb-6">
              Veja o que nossos{" "}
              <span className="bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">CLIENTES</span>{" "}
              dizem.
            </h2>
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-12">
              Histórias reais de empresas e motoristas que encontraram sucesso com a MotoristaJÁ!
            </p>
          </motion.div>

          <StaggerTestimonials />
        </div>
      </section>

      {/* Footer */}
      <Footer />

    </div>
  )
}
