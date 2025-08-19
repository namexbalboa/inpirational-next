"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

const SQRT_5000 = Math.sqrt(5000)

// MotoristaJÁ! testimonials data with randomly generated icons
const testimonials = [
  {
    tempId: 0,
    testimonial:
      "A MotoristaJÁ! revolucionou nossa operação. Reduzimos 40% dos custos com motoristas e aumentamos a eficiência da frota. Agora só pagamos quando realmente precisamos.",
    by: "Carlos Silva, Diretor Logística TransBrasil",
    imgSrc: "https://api.dicebear.com/7.x/initials/svg?seed=CarlosSilva&backgroundColor=3b82f6&textColor=ffffff",
  },
  {
    tempId: 1,
    testimonial:
      "Como motorista, encontrei na MotoristaJÁ! a liberdade que sempre busquei. Escolho meus horários, ganho bem e não preciso me preocupar com veículo próprio.",
    by: "Ana Santos, Motorista Autônoma",
    imgSrc: "https://api.dicebear.com/7.x/initials/svg?seed=AnaSantos&backgroundColor=10b981&textColor=ffffff",
  },
  {
    tempId: 2,
    testimonial:
      "A plataforma é incrível! Em poucos cliques conseguimos motoristas qualificados para nossas demandas urgentes. O suporte é excepcional.",
    by: "Roberto Lima, CEO ExpressLog",
    imgSrc: "https://api.dicebear.com/7.x/initials/svg?seed=RobertoLima&backgroundColor=8b5cf6&textColor=ffffff",
  },
  {
    tempId: 3,
    testimonial:
      "Depois de anos como CLT, a MotoristaJÁ! me deu a oportunidade de ser meu próprio chefe. Hoje tenho renda fixa e flexibilidade total.",
    by: "João Pereira, Motorista MEI",
    imgSrc: "https://api.dicebear.com/7.x/initials/svg?seed=JoaoPereira&backgroundColor=ef4444&textColor=ffffff",
  },
  {
    tempId: 4,
    testimonial:
      "A MotoristaJÁ! não é apenas uma plataforma, é uma solução completa. Eliminamos a burocracia e focamos no que realmente importa: resultados.",
    by: "Mariana Costa, Gerente RodoviaBR",
    imgSrc: "https://api.dicebear.com/7.x/initials/svg?seed=MarianaCosta&backgroundColor=f59e0b&textColor=ffffff",
  },
  {
    tempId: 5,
    testimonial:
      "Em 3 meses consegui triplicar minha renda. A plataforma me conecta com empresas sérias e o pagamento é sempre em dia. Recomendo!",
    by: "Pedro Oliveira, Motorista Profissional",
    imgSrc: "https://api.dicebear.com/7.x/initials/svg?seed=PedroOliveira&backgroundColor=6366f1&textColor=ffffff",
  },
  {
    tempId: 6,
    testimonial:
      "A verificação de motoristas da MotoristaJÁ! nos dá total segurança. Sabemos que estamos contratando profissionais qualificados e confiáveis.",
    by: "Fernanda Alves, Supervisora CargoExpress",
    imgSrc: "https://api.dicebear.com/7.x/initials/svg?seed=FernandaAlves&backgroundColor=ec4899&textColor=ffffff",
  },
  {
    tempId: 7,
    testimonial:
      "Mudei de cidade e a MotoristaJÁ! me ajudou a recomeçar. Encontrei trabalho rapidamente e hoje tenho uma renda estável. Gratidão total!",
    by: "Ricardo Souza, Motorista Relocado",
    imgSrc: "https://api.dicebear.com/7.x/initials/svg?seed=RicardoSouza&backgroundColor=06b6d4&textColor=ffffff",
  },
  {
    tempId: 8,
    testimonial:
      "A MotoristaJÁ! celebra cada conquista, seja grande ou pequena. Minha primeira viagem foi como ganhar na loteria com todo o suporte que recebi.",
    by: "Lucia Ferreira, Motorista Iniciante",
    imgSrc: "https://api.dicebear.com/7.x/initials/svg?seed=LuciaFerreira&backgroundColor=f97316&textColor=ffffff",
  },
  {
    tempId: 9,
    testimonial:
      "O sistema de qualificação da MotoristaJÁ! é incrível. Saí de motorista comum para especialista em cargas especiais em apenas 1 ano.",
    by: "Marcos Ribeiro, Especialista em Cargas",
    imgSrc: "https://api.dicebear.com/7.x/initials/svg?seed=MarcosRibeiro&backgroundColor=84cc16&textColor=ffffff",
  },
  {
    tempId: 10,
    testimonial:
      "O que amo na MotoristaJÁ! é a diversidade. Empresas de todos os portes e motoristas de todas as idades se conectam com um objetivo comum: sucesso.",
    by: "Sofia Rodrigues, Coordenadora LogiSul",
    imgSrc: "https://api.dicebear.com/7.x/initials/svg?seed=SofiaRodrigues&backgroundColor=a855f7&textColor=ffffff",
  },
  {
    tempId: 11,
    testimonial:
      "A confiabilidade da MotoristaJÁ! é incomparável. Quando sabemos que temos motoristas disponíveis, nossa operação flui perfeitamente.",
    by: "Thiago Barbosa, Gerente UrbanLog",
    imgSrc: "https://api.dicebear.com/7.x/initials/svg?seed=ThiagoBarbosa&backgroundColor=059669&textColor=ffffff",
  },
  {
    tempId: 12,
    testimonial:
      "A MotoristaJÁ! me apresentou rotas e oportunidades que eu nunca imaginei. Trabalhar se tornou minha forma de conhecer o Brasil.",
    by: "Nina Prado, Motorista Exploradora",
    imgSrc: "https://api.dicebear.com/7.x/initials/svg?seed=NinaPrado&backgroundColor=0ea5e9&textColor=ffffff",
  },
  {
    tempId: 13,
    testimonial:
      "As conversas pós-viagem na MotoristaJÁ! são tão valiosas quanto o trabalho. Resolvemos desafios logísticos quilômetro a quilômetro.",
    by: "Roberto Kim, Motorista Veterano",
    imgSrc: "https://api.dicebear.com/7.x/initials/svg?seed=RobertoKim&backgroundColor=dc2626&textColor=ffffff",
  },
  {
    tempId: 14,
    testimonial:
      "Nunca pensei que seria motorista, mas a abordagem acolhedora da MotoristaJÁ! tornou isso possível. Hoje não imagino outra profissão.",
    by: "Jessica Martinez, Nova na Profissão",
    imgSrc: "https://api.dicebear.com/7.x/initials/svg?seed=JessicaMartinez&backgroundColor=7c3aed&textColor=ffffff",
  },
  {
    tempId: 15,
    testimonial:
      "O suporte da MotoristaJÁ! durante minha licença médica foi incrível. Quando voltei, eles me ajudaram a retomar com força total.",
    by: "Daniel Parque, História de Superação",
    imgSrc: "https://api.dicebear.com/7.x/initials/svg?seed=DanielParque&backgroundColor=ea580c&textColor=ffffff",
  },
  {
    tempId: 16,
    testimonial:
      "As ações sociais da MotoristaJÁ! dão propósito ao nosso trabalho. Não transportamos apenas cargas, transportamos esperança.",
    by: "Rachel Verde, Embaixadora Social",
    imgSrc: "https://api.dicebear.com/7.x/initials/svg?seed=RachelVerde&backgroundColor=16a34a&textColor=ffffff",
  },
  {
    tempId: 17,
    testimonial:
      "Os workshops de direção defensiva da MotoristaJÁ! transformaram minha técnica. Sou mais seguro e eficiente graças ao treinamento.",
    by: "Kevin Wong, Perfeccionista da Direção",
    imgSrc: "https://api.dicebear.com/7.x/initials/svg?seed=KevinWong&backgroundColor=2563eb&textColor=ffffff",
  },
  {
    tempId: 18,
    testimonial:
      "O sistema virtual da MotoristaJÁ! durante a pandemia nos manteve conectados. Mesmo distantes, permanecemos unidos como comunidade.",
    by: "Amanda Foster, Guerreira Virtual",
    imgSrc: "https://api.dicebear.com/7.x/initials/svg?seed=AmandaFoster&backgroundColor=be185d&textColor=ffffff",
  },
  {
    tempId: 19,
    testimonial:
      "A mentoria na MotoristaJÁ! mudou minha vida. Motoristas experientes acolhem novatos e compartilham conhecimento generosamente.",
    by: "Carlos Mendes, Aprendiz Grato",
    imgSrc: "https://api.dicebear.com/7.x/initials/svg?seed=CarlosMendes&backgroundColor=0891b2&textColor=ffffff",
  },
]

interface TestimonialCardProps {
  position: number
  testimonial: (typeof testimonials)[0]
  handleMove: (steps: number) => void
  cardSize: number
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ position, testimonial, handleMove, cardSize }) => {
  const isCenter = position === 0
  return (
    <div
      onClick={() => handleMove(position)}
      className={cn(
        "absolute left-1/2 top-1/2 cursor-pointer border-2 p-8 transition-all duration-500 ease-in-out",
        isCenter
          ? "z-10 bg-gray-900 text-white border-gray-900"
          : "z-0 bg-white text-gray-900 border-gray-200 hover:border-gray-400",
      )}
      style={{
        width: cardSize,
        height: cardSize,
        clipPath: `polygon(50px 0%, calc(100% - 50px) 0%, 100% 50px, 100% 100%, calc(100% - 50px) 100%, 50px 100%, 0 100%, 0 0)`,
        transform: `
          translate(-50%, -50%) 
          translateX(${(cardSize / 1.5) * position}px)
          translateY(${isCenter ? -65 : position % 2 ? 15 : -15}px)
          rotate(${isCenter ? 0 : position % 2 ? 2.5 : -2.5}deg)
        `,
        boxShadow: isCenter ? "0px 8px 0px 4px hsl(var(--border))" : "0px 0px 0px 0px transparent",
      }}
    >
      <span
        className="absolute block origin-top-right rotate-45 bg-gray-300"
        style={{
          right: -2,
          top: 48,
          width: SQRT_5000,
          height: 2,
        }}
      />
      <img
        src={testimonial.imgSrc || "/placeholder.svg"}
        alt={`${testimonial.by.split(",")[0]}`}
        className="mb-4 h-14 w-12 bg-gray-100 object-cover object-top"
        style={{
          boxShadow: "3px 3px 0px hsl(var(--background))",
        }}
      />
      <h3 className={cn("text-base sm:text-xl font-medium", isCenter ? "text-white" : "text-gray-900")}>
        "{testimonial.testimonial}"
      </h3>
      <p
        className={cn(
          "absolute bottom-8 left-8 right-8 mt-2 text-sm italic",
          isCenter ? "text-gray-300" : "text-gray-600",
        )}
      >
        - {testimonial.by}
      </p>
    </div>
  )
}

export const StaggerTestimonials: React.FC = () => {
  const [testimonialsList, setTestimonialsList] = useState(testimonials)
  const [cardSize, setCardSize] = useState(365)
  const [isClient, setIsClient] = useState(false)
  const [idCounter, setIdCounter] = useState(1000)

  const handleMove = (steps: number) => {
    const newList = [...testimonialsList]
    if (steps > 0) {
      for (let i = steps; i > 0; i--) {
        const item = newList.shift()
        if (!item) return
        setIdCounter(prev => prev + 1)
        newList.push({ ...item, tempId: idCounter + i })
      }
    } else {
      for (let i = steps; i < 0; i++) {
        const item = newList.pop()
        if (!item) return
        setIdCounter(prev => prev + 1)
        newList.unshift({ ...item, tempId: idCounter + Math.abs(i) })
      }
    }
    setTestimonialsList(newList)
  }

  useEffect(() => {
    setIsClient(true)
    
    const updateSize = () => {
      if (typeof window !== 'undefined') {
        const { matches } = window.matchMedia("(min-width: 640px)")
        setCardSize(matches ? 365 : 290)
      }
    }
    
    updateSize()
    
    if (typeof window !== 'undefined') {
      window.addEventListener("resize", updateSize)
      return () => window.removeEventListener("resize", updateSize)
    }
  }, [])

  return (
    <div className="relative w-full overflow-hidden bg-white" style={{ height: 600 }}>
      {testimonialsList.map((testimonial, index) => {
        const position =
          testimonialsList.length % 2 ? index - (testimonialsList.length + 1) / 2 : index - testimonialsList.length / 2
        return (
          <TestimonialCard
            key={testimonial.tempId}
            testimonial={testimonial}
            handleMove={handleMove}
            position={position}
            cardSize={cardSize}
          />
        )
      })}
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
        <button
          onClick={() => handleMove(-1)}
          className={cn(
            "flex h-14 w-14 items-center justify-center text-2xl transition-colors",
            "bg-white border-2 border-gray-300 hover:bg-gray-900 hover:text-white",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-500 focus-visible:ring-offset-2",
          )}
          aria-label="Previous testimonial"
        >
          <ChevronLeft />
        </button>
        <button
          onClick={() => handleMove(1)}
          className={cn(
            "flex h-14 w-14 items-center justify-center text-2xl transition-colors",
            "bg-white border-2 border-gray-300 hover:bg-gray-900 hover:text-white",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-500 focus-visible:ring-offset-2",
          )}
          aria-label="Next testimonial"
        >
          <ChevronRight />
        </button>
      </div>
    </div>
  )
}
