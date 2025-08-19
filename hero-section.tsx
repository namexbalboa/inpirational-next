"use client"

import { LiquidButton } from "@/components/ui/liquid-glass-button"
import { TypewriterAnimation } from "@/components/ui/typewriter-animation"
import { Menu, ChevronLeft, ChevronRight, X } from "lucide-react"
import { useState, useEffect } from "react"

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const slides = [
    {
      image: "/images/truck_4.jpg",
      alt: "Caminhão profissional em movimento",
    },
    {
      image: "/images/truck_5.jpg",
      alt: "Motorista profissional dirigindo",
    },
    {
      image: "/images/truck_6.jpg",
      alt: "Frota de caminhões em operação",
    },
  ]

  const navItems = [
    { name: "Início", href: "#hero" },
    { name: "Missão", href: "#mission" },
    { name: "Como Funciona", href: "#community" },
    { name: "Depoimentos", href: "#testimonials" },
    { name: "Cadastre-se", href: "#join" },
  ]

  // Auto-slide effect - changes image every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000) // 5 seconds

    return () => clearInterval(interval)
  }, [])


  const scrollToSection = (href: string) => {
    if (typeof document !== 'undefined') {
      const element = document.querySelector(href)
      if (element) {
        element.scrollIntoView({ behavior: "smooth" })
      }
    }
    setIsMenuOpen(false)
  }

  return (
    <div id="hero" className="relative h-screen w-full overflow-hidden bg-black">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-1000 ease-in-out"
        style={{
          backgroundImage: `url('${slides[currentSlide].image}')`,
          filter: 'blur(5px)',
        }}
      >
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Navigation */}
      <nav className="relative z-20 flex items-center justify-between p-6 md:p-8">
        {/* Logo/Brand */}
        <div className="text-white font-bold text-xl tracking-wider">MOTORISTAJÁ!</div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <button
              key={item.name}
              onClick={() => scrollToSection(item.href)}
              className="relative text-white hover:text-gray-300 transition-colors duration-300 font-medium tracking-wide pb-1 group"
            >
              {item.name}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white transition-all duration-300 ease-out group-hover:w-full"></span>
            </button>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white hover:text-gray-300 transition-colors"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          <span className="sr-only">Toggle menu</span>
        </button>
      </nav>

      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
        <div className="absolute top-0 left-0 w-full h-full bg-black/90 z-30 md:hidden">
          <div className="flex flex-col items-center justify-center h-full space-y-8">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.href)}
                className="text-white text-2xl font-bold tracking-wider hover:text-gray-300 transition-colors duration-300"
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Hero Content */}
      <div className="h-2/3 flex justify-center items-center px-4 sm:px-6 md:px-8">
        <h3 className="
          text-2xl 
          xs:text-3xl 
          sm:text-4xl 
          md:text-5xl 
          font-black 
          italic
          text-center
          leading-tight
          max-w-full
          " 
          style={{ 
            fontFamily: 'Montserrat, sans-serif', 
            fontWeight: 900, 
            zIndex: 10,
            color: 'white'
          }}>
            Conectando Empresas e Motoristas
        </h3>
        {/* Animation text with animejs */}
        <div className="mt-4 text-center">
          <span className="text-2xl md:text-3xl font-light text-white mr-2">Somos</span>
          <TypewriterAnimation 
            words={["Rápidos", "Práticos", "Transparentes", "Confiáveis", "Eficientes"]}
            className="text-2xl md:text-3xl font-bold text-white"
            speed={120}
            pauseDuration={2500}
          />
        </div>
      </div>


      {/* Side Navigation Indicators */}
      <div className="absolute right-8 top-1/2 transform -translate-y-1/2 z-20 hidden md:block">
        <div className="flex flex-col space-y-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-1 h-8 transition-all duration-300 ${
                currentSlide === index ? "bg-white" : "bg-white/40 hover:bg-white/60"
              }`}
              aria-label={`Slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
