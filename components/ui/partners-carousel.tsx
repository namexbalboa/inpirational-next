"use client"

import { motion } from "framer-motion"

interface PartnersCarouselProps {
    className?: string
}

export function PartnersCarousel({ className = "" }: PartnersCarouselProps) {
    // Lista de empresas parceiras com logos SVG
    const partners = [
        {
            name: "TransLog Brasil",
            logo: (
                <svg width="120" height="40" viewBox="0 0 120 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="2" y="8" width="20" height="12" rx="2" fill="white" opacity="0.9"/>
                    <rect x="6" y="22" width="12" height="8" rx="1" fill="white" opacity="0.7"/>
                    <text x="30" y="25" fill="white" fontSize="14" fontWeight="600" fontFamily="Arial">TransLog</text>
                </svg>
            )
        },
        {
            name: "Rodoviário Express",
            logo: (
                <svg width="120" height="40" viewBox="0 0 120 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="12" cy="20" r="8" fill="white" opacity="0.9"/>
                    <path d="M8 20 L12 16 L16 20 L12 24 Z" fill="#1f2937"/>
                    <text x="25" y="25" fill="white" fontSize="14" fontWeight="600" fontFamily="Arial">RodoExpress</text>
                </svg>
            )
        },
        {
            name: "Cargo Solutions",
            logo: (
                <svg width="120" height="40" viewBox="0 0 120 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="4" y="10" width="16" height="10" rx="2" fill="white" opacity="0.9"/>
                    <rect x="8" y="22" width="8" height="6" rx="1" fill="white" opacity="0.7"/>
                    <text x="25" y="25" fill="white" fontSize="14" fontWeight="600" fontFamily="Arial">CARGO</text>
                </svg>
            )
        },
        {
            name: "LogiTrans",
            logo: (
                <svg width="120" height="40" viewBox="0 0 120 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <polygon points="6,12 18,12 20,20 4,20" fill="white" opacity="0.9"/>
                    <circle cx="8" cy="26" r="3" fill="white" opacity="0.8"/>
                    <circle cx="16" cy="26" r="3" fill="white" opacity="0.8"/>
                    <text x="25" y="25" fill="white" fontSize="14" fontWeight="600" fontFamily="Arial">LogiTrans</text>
                </svg>
            )
        },
        {
            name: "Frota Dinâmica",
            logo: (
                <svg width="120" height="40" viewBox="0 0 120 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="2" y="14" width="20" height="8" rx="4" fill="white" opacity="0.9"/>
                    <rect x="6" y="24" width="12" height="4" rx="2" fill="white" opacity="0.7"/>
                    <text x="28" y="25" fill="white" fontSize="14" fontWeight="600" fontFamily="Arial">FROTA</text>
                </svg>
            )
        },
        {
            name: "TransBrasil",
            logo: (
                <svg width="120" height="40" viewBox="0 0 120 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="4" y="8" width="16" height="16" rx="2" fill="white" opacity="0.9"/>
                    <rect x="8" y="26" width="8" height="4" rx="1" fill="white" opacity="0.7"/>
                    <text x="25" y="25" fill="white" fontSize="14" fontWeight="600" fontFamily="Arial">TransBrasil</text>
                </svg>
            )
        }
    ]

    // Duplicamos a lista para criar o efeito de loop infinito
    const duplicatedPartners = [...partners, ...partners]

    return (
        <section className={`relative py-16 bg-gray-900 overflow-hidden ${className}`}>
            {/* Gradiente sutil nas bordas */}
            <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-gray-900 to-transparent z-10" />
            <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-gray-900 to-transparent z-10" />
            
            <div className="container mx-auto px-6 mb-8">
                <div className="text-center">
                    <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
                        Empresas que confiam na MotoristaJÁ!
                    </h2>
                    <p className="text-gray-400 text-lg">
                        Conectando as melhores empresas com motoristas qualificados
                    </p>
                </div>
            </div>

            {/* Trilho animado */}
            <div className="relative">
                <motion.div
                    className="flex gap-16 items-center"
                    animate={{
                        x: ["-50%", "0%"]
                    }}
                    transition={{
                        duration: 30,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                    style={{
                        width: "200%"
                    }}
                >
                    {duplicatedPartners.map((partner, index) => (
                        <div
                            key={`${partner.name}-${index}`}
                            className="flex-shrink-0 flex items-center justify-center min-w-[200px] h-16"
                        >
                            <div className="opacity-80 hover:opacity-100 transition-opacity duration-300">
                                {partner.logo}
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>

            {/* Linha decorativa */}
            <div className="mt-8 mx-auto w-24 h-0.5 bg-gradient-to-r from-transparent via-white to-transparent opacity-30" />
        </section>
    )
}