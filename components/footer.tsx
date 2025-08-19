"use client"

import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Linkedin, Twitter } from "lucide-react"
import { motion } from "framer-motion"

export default function Footer() {
    return (
        <footer className="bg-gray-50 border-t border-gray-200">
            <div className="container mx-auto px-6 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Logo e Descrição */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        viewport={{ once: true }}
                        className="lg:col-span-1"
                    >
                        <p className="text-gray-600 mb-6 leading-relaxed">
                            Conectando empresas e motoristas de forma simples e eficiente. 
                            Transformando o transporte brasileiro através da tecnologia.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="text-gray-400 hover:text-gray-600 transition-colors">
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-gray-600 transition-colors">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-gray-600 transition-colors">
                                <Linkedin className="w-5 h-5" />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-gray-600 transition-colors">
                                <Twitter className="w-5 h-5" />
                            </a>
                        </div>
                    </motion.div>

                    {/* Contato */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        viewport={{ once: true }}
                    >
                        <h4 className="text-lg font-bold text-gray-900 mb-6">Contato</h4>
                        <div className="space-y-4">
                            <div className="flex items-start space-x-3">
                                <Phone className="w-5 h-5 text-gray-500 mt-0.5" />
                                <div>
                                    <p className="text-gray-600 font-medium">(11) 9 9999-9999</p>
                                    <p className="text-gray-500 text-sm">Segunda a Sexta, 8h às 18h</p>
                                </div>
                            </div>
                            <div className="flex items-start space-x-3">
                                <Mail className="w-5 h-5 text-gray-500 mt-0.5" />
                                <div>
                                    <p className="text-gray-600 font-medium">contato@motoristaja.com.br</p>
                                    <p className="text-gray-500 text-sm">Resposta em até 24h</p>
                                </div>
                            </div>
                            <div className="flex items-start space-x-3">
                                <Clock className="w-5 h-5 text-gray-500 mt-0.5" />
                                <div>
                                    <p className="text-gray-600 font-medium">Suporte 24/7</p>
                                    <p className="text-gray-500 text-sm">Atendimento online</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Endereço */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        viewport={{ once: true }}
                    >
                        <h4 className="text-lg font-bold text-gray-900 mb-6">Endereço</h4>
                        <div className="flex items-start space-x-3">
                            <MapPin className="w-5 h-5 text-gray-500 mt-0.5" />
                            <div>
                                <p className="text-gray-600 font-medium">Av. Paulista, 1000</p>
                                <p className="text-gray-600">Conjunto 101</p>
                                <p className="text-gray-600">Bela Vista - São Paulo/SP</p>
                                <p className="text-gray-600">CEP: 01310-100</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Links Úteis */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        viewport={{ once: true }}
                    >
                        <h4 className="text-lg font-bold text-gray-900 mb-6">Links Úteis</h4>
                        <div className="space-y-3">
                            <a href="#" className="block text-gray-600 hover:text-gray-900 transition-colors">
                                Para Empresas
                            </a>
                            <a href="#" className="block text-gray-600 hover:text-gray-900 transition-colors">
                                Para Motoristas
                            </a>
                            <a href="#" className="block text-gray-600 hover:text-gray-900 transition-colors">
                                Como Funciona
                            </a>
                            <a href="#" className="block text-gray-600 hover:text-gray-900 transition-colors">
                                Política de Privacidade
                            </a>
                            <a href="#" className="block text-gray-600 hover:text-gray-900 transition-colors">
                                Termos de Uso
                            </a>
                            <a href="#" className="block text-gray-600 hover:text-gray-900 transition-colors">
                                FAQ
                            </a>
                        </div>
                    </motion.div>
                </div>

                {/* Linha divisória */}
                <div className="border-t border-gray-200 mt-12 pt-8">
                    <div className="flex flex-col md:flex-row justify-between items-center">
                        <p className="text-gray-500 text-sm mb-4 md:mb-0">
                            © 2024 MotoristaJÁ!. Todos os direitos reservados.
                        </p>
                        <div className="flex space-x-6 text-sm">
                            <a href="#" className="text-gray-500 hover:text-gray-700 transition-colors">
                                Política de Privacidade
                            </a>
                            <a href="#" className="text-gray-500 hover:text-gray-700 transition-colors">
                                Termos de Uso
                            </a>
                            <a href="#" className="text-gray-500 hover:text-gray-700 transition-colors">
                                Cookies
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}
