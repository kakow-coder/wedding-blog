import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Sparkles, Minimize2, Flower2, Lightbulb, Sofa, Palette, Cloud } from 'lucide-react'

// Importando imagens das tendências
import trendImage1 from '../assets/nsyMmBT7LQZL.jpeg'
import trendImage2 from '../assets/v8JUTdGScsGd.jpg'
import trendImage3 from '../assets/oArO9r1Hpii8.jpg'
import trendImage4 from '../assets/TDlWDqBHnURF.jpeg'
import trendImage5 from '../assets/ovFxRADY7wnT.jpg'
import trendImage6 from '../assets/r1KDaP0PJPs7.jpg'
import trendImage7 from '../assets/QeEEKtopgs89.jpeg'
import trendImage8 from '../assets/i8borbVajTni.jpeg'

const TrendsPage = () => {
  const designTrends = [
    {
      id: 1,
      title: 'Experiências Imersivas e Personalizadas',
      description: 'Mais do que apenas um evento, o casamento se torna uma experiência completa. Decorações que contam uma história, com elementos que remetem à trajetória do casal.',
      image: trendImage1,
      icon: <Sparkles className="h-6 w-6" />,
      features: ['Storytelling visual', 'Elementos pessoais', 'Cenários temáticos', 'Memórias duradouras'],
      impact: 'Alto',
      difficulty: 'Média',
      budget: 'Médio-Alto'
    },
    {
      id: 2,
      title: 'Minimalismo Elegante',
      description: 'A filosofia do "menos é mais" ganha força, com decorações mais leves, clean e sofisticadas. Foco na qualidade dos materiais e iluminação estratégica.',
      image: trendImage2,
      icon: <Minimize2 className="h-6 w-6" />,
      features: ['Paletas neutras', 'Linhas limpas', 'Qualidade premium', 'Elegância discreta'],
      impact: 'Alto',
      difficulty: 'Baixa',
      budget: 'Médio'
    },
    {
      id: 3,
      title: 'Arranjos Florais Esculturais',
      description: 'Os arranjos florais se tornam verdadeiras obras de arte. Menos flores, mas com maior impacto visual, explorando formas orgânicas e texturas variadas.',
      image: trendImage4,
      icon: <Flower2 className="h-6 w-6" />,
      features: ['Formas orgânicas', 'Texturas variadas', 'Alturas diferentes', 'Sustentabilidade'],
      impact: 'Alto',
      difficulty: 'Alta',
      budget: 'Médio-Alto'
    },
    {
      id: 4,
      title: 'Iluminação como Arte',
      description: 'A iluminação ganha destaque como parte integrante do design. Luzes de fada, varais, velas, lustres e projeções mapeadas transformam ambientes.',
      image: trendImage7,
      icon: <Lightbulb className="h-6 w-6" />,
      features: ['Luzes de fada', 'Projeções mapeadas', 'Velas estratégicas', 'Atmosfera mágica'],
      impact: 'Muito Alto',
      difficulty: 'Média',
      budget: 'Médio'
    },
    {
      id: 5,
      title: 'Mobiliário de Design',
      description: 'O mobiliário se torna elemento de design por si só. Peças diferenciadas criam lounges aconchegantes e espaços instagramáveis.',
      image: trendImage5,
      icon: <Sofa className="h-6 w-6" />,
      features: ['Peças statement', 'Mistura de estilos', 'Lounges aconchegantes', 'Espaços fotogênicos'],
      impact: 'Alto',
      difficulty: 'Média',
      budget: 'Alto'
    },
    {
      id: 6,
      title: 'Toques de Cor Ousados',
      description: 'Inclusão de toques de cor ousados e inesperados através de arranjos vibrantes, detalhes na papelaria ou elementos de destaque únicos.',
      image: trendImage6,
      icon: <Palette className="h-6 w-6" />,
      features: ['Cores vibrantes', 'Pontos de interesse', 'Elementos surpresa', 'Contraste visual'],
      impact: 'Médio',
      difficulty: 'Baixa',
      budget: 'Baixo-Médio'
    },
    {
      id: 7,
      title: 'Decoração Aérea',
      description: 'Aproveitamento do espaço vertical com instalações suspensas. Folhagens, flores, luzes e elementos inusitados criam impacto visual impressionante.',
      image: trendImage3,
      icon: <Cloud className="h-6 w-6" />,
      features: ['Instalações suspensas', 'Aproveitamento vertical', 'Impacto visual', 'Otimização de espaço'],
      impact: 'Muito Alto',
      difficulty: 'Alta',
      budget: 'Alto'
    }
  ]

  const sustainabilityTrends = [
    {
      title: 'Flores da Estação',
      description: 'Uso de flores locais e da estação para reduzir impacto ambiental'
    },
    {
      title: 'Decoração Reutilizável',
      description: 'Elementos que podem ser reaproveitados após o casamento'
    },
    {
      title: 'Materiais Naturais',
      description: 'Preferência por madeira, bambu e outros materiais sustentáveis'
    },
    {
      title: 'Menos Desperdício',
      description: 'Técnicas que minimizam o desperdício de materiais e flores'
    }
  ]

  const getBudgetColor = (budget) => {
    switch(budget) {
      case 'Baixo-Médio': return 'bg-green-100 text-green-800'
      case 'Médio': return 'bg-yellow-100 text-yellow-800'
      case 'Médio-Alto': return 'bg-orange-100 text-orange-800'
      case 'Alto': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getDifficultyColor = (difficulty) => {
    switch(difficulty) {
      case 'Baixa': return 'bg-green-100 text-green-800'
      case 'Média': return 'bg-yellow-100 text-yellow-800'
      case 'Alta': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getImpactColor = (impact) => {
    switch(impact) {
      case 'Médio': return 'bg-blue-100 text-blue-800'
      case 'Alto': return 'bg-purple-100 text-purple-800'
      case 'Muito Alto': return 'bg-pink-100 text-pink-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Tendências de{' '}
            <span className="bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">
              Design
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            O design e a decoração são a alma de qualquer casamento. Descubra as principais tendências 
            para 2025/2026 que prometem transformar sonhos em realidade e criar experiências inesquecíveis.
          </p>
        </div>

        {/* Trends Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {designTrends.map((trend) => (
            <Card key={trend.id} className="overflow-hidden hover:shadow-xl transition-all duration-300 group">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={trend.image} 
                  alt={trend.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute top-4 left-4">
                  <div className="p-2 bg-white/90 rounded-full">
                    {trend.icon}
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-2xl font-bold text-white mb-2">{trend.title}</h3>
                  <div className="flex gap-2">
                    <Badge className={getImpactColor(trend.impact)}>
                      Impacto: {trend.impact}
                    </Badge>
                  </div>
                </div>
              </div>
              
              <CardContent className="p-6">
                <CardDescription className="text-gray-600 mb-4 text-base leading-relaxed">
                  {trend.description}
                </CardDescription>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Características:</h4>
                    <div className="flex flex-wrap gap-2">
                      {trend.features.map((feature, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 mb-2">Dificuldade:</h4>
                      <Badge className={getDifficultyColor(trend.difficulty)}>
                        {trend.difficulty}
                      </Badge>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 mb-2">Orçamento:</h4>
                      <Badge className={getBudgetColor(trend.budget)}>
                        {trend.budget}
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Sustainability Section */}
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-8 mb-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Sustentabilidade em Foco
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              A preocupação com o meio ambiente também chegou aos casamentos. Conheça as tendências 
              sustentáveis que estão ganhando força.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {sustainabilityTrends.map((trend, index) => (
              <Card key={index} className="bg-white/70 backdrop-blur-sm border-0 shadow-sm text-center">
                <CardHeader>
                  <div className="mx-auto p-3 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full w-fit mb-2">
                    <Flower2 className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-lg font-semibold text-gray-900">
                    {trend.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-sm">{trend.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Tips Section */}
        <div className="bg-gradient-to-r from-rose-50 to-pink-50 rounded-2xl p-8 mb-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Dicas para Implementar as Tendências
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-white/70 backdrop-blur-sm border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-rose-500" />
                  Comece Pequeno
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm">
                  Não precisa implementar todas as tendências. Escolha 2-3 que mais combinam com seu estilo e orçamento.
                </p>
              </CardContent>
            </Card>
            
            <Card className="bg-white/70 backdrop-blur-sm border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <Lightbulb className="h-5 w-5 text-yellow-500" />
                  Planeje com Antecedência
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm">
                  Algumas tendências requerem mais tempo de planejamento. Comece a organizar com pelo menos 6 meses de antecedência.
                </p>
              </CardContent>
            </Card>
            
            <Card className="bg-white/70 backdrop-blur-sm border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <Palette className="h-5 w-5 text-purple-500" />
                  Mantenha a Coerência
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm">
                  Certifique-se de que as tendências escolhidas se harmonizam com o estilo geral do seu casamento.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center bg-gradient-to-r from-rose-500 to-pink-500 rounded-2xl p-8 text-white">
          <h2 className="text-2xl font-bold mb-4">
            Pronto para Inovar?
          </h2>
          <p className="mb-6 max-w-2xl mx-auto opacity-90">
            Ao planejar o design do seu casamento, lembre-se de que a autenticidade é a chave. 
            Escolha elementos que ressoem com a sua história e criem uma atmosfera única.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/estilos" 
              className="inline-flex items-center justify-center px-6 py-3 bg-white text-rose-600 font-medium rounded-lg hover:bg-gray-50 transition-all duration-300"
            >
              Explorar Estilos
            </a>
            <a 
              href="/cores" 
              className="inline-flex items-center justify-center px-6 py-3 border border-white text-white font-medium rounded-lg hover:bg-white/10 transition-all duration-300"
            >
              Ver Paletas de Cores
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TrendsPage

