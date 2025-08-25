import React from 'react'
import { Heart, Instagram, Facebook, Twitter } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo e Descrição */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="p-2 bg-gradient-to-r from-rose-400 to-pink-400 rounded-full">
                <Heart className="h-5 w-5 text-white" />
              </div>
              <h3 className="text-lg font-bold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">
                Blog de Casamentos
              </h3>
            </div>
            <p className="text-gray-600 mb-4 max-w-md">
              Seu guia completo para planejar o casamento dos seus sonhos. Descubra as últimas tendências, 
              estilos e inspirações para tornar o seu grande dia verdadeiramente especial.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-rose-500 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-rose-500 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-rose-500 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Links Rápidos */}
          <div>
            <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
              Navegação
            </h4>
            <ul className="space-y-2">
              <li><a href="/" className="text-gray-600 hover:text-rose-600 transition-colors">Início</a></li>
              <li><a href="/estilos" className="text-gray-600 hover:text-rose-600 transition-colors">Estilos</a></li>
              <li><a href="/cores" className="text-gray-600 hover:text-rose-600 transition-colors">Cores</a></li>
              <li><a href="/tendencias" className="text-gray-600 hover:text-rose-600 transition-colors">Tendências</a></li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
              Contato
            </h4>
            <ul className="space-y-2 text-gray-600">
              <li>contato@blogcasamentos.com</li>
              <li>(11) 99999-9999</li>
              <li>São Paulo, SP</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 text-sm">
              © 2025 Blog de Casamentos. Todos os direitos reservados.
            </p>
            <p className="text-gray-500 text-sm mt-2 md:mt-0">
              Feito com <Heart className="h-4 w-4 text-rose-500 inline mx-1" /> para casais apaixonados
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

