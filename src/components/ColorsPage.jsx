import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Palette, Sun, Leaf, Droplets, Flame, Sparkles } from 'lucide-react'

// Importando imagens das paletas
import colorPalette1 from '../assets/lRjJvKGCC5fk.jpg'
import colorPalette2 from '../assets/cUZN0EKVLl4A.jpg'
import colorPalette3 from '../assets/OFDCbEjlwGZ0.jpg'
import colorPalette4 from '../assets/w1EChxxnALXH.jpg'
import colorPalette5 from '../assets/6AbKiMHLNog8.png'
import colorPalette6 from '../assets/rVgWiFnOiCrt.jpg'

const ColorsPage = () => {
  const colorTrends = [
    {
      id: 1,
      title: 'Tons Terrosos e Neutros',
      description: 'Cores que trazem aconchego, naturalidade e elegância. Perfeitas para casamentos ao ar livre e estilos rústicos.',
      image: colorPalette6,
      icon: <Leaf className="h-6 w-6" />,
      colors: ['#D2B48C', '#F5DEB3', '#CD853F', '#8B4513', '#DEB887'],
      colorNames: ['Terracota', 'Bege', 'Areia', 'Marrom', 'Argila'],
      bestFor: ['Casamento Campestre', 'Boho Chic', 'Rústico'],
      season: 'Outono/Inverno',
      combinations: 'Combine com dourado ou cobre para elevar a sofisticação'
    },
    {
      id: 2,
      title: 'Verdes Naturais',
      description: 'Do verde-esmeralda vibrante ao verde-sálvia suave, ideais para casamentos sustentáveis e conexão com a natureza.',
      image: colorPalette4,
      icon: <Leaf className="h-6 w-6" />,
      colors: ['#228B22', '#9ACD32', '#6B8E23', '#556B2F', '#8FBC8F'],
      colorNames: ['Esmeralda', 'Verde Limão', 'Oliva', 'Verde Escuro', 'Sálvia'],
      bestFor: ['Campestre', 'Sustentável', 'Jardim'],
      season: 'Primavera/Verão',
      combinations: 'Harmoniza com branco, dourado e tons amadeirados'
    },
    {
      id: 3,
      title: 'Azuis Serenos',
      description: 'Do serenity ao marinho profundo, oferecendo versatilidade e elegância para diferentes momentos do dia.',
      image: colorPalette5,
      icon: <Droplets className="h-6 w-6" />,
      colors: ['#87CEEB', '#4682B4', '#191970', '#6495ED', '#B0C4DE'],
      colorNames: ['Serenity', 'Azul Aço', 'Marinho', 'Cornflower', 'Azul Claro'],
      bestFor: ['Clássico', 'Romântico', 'Praia'],
      season: 'Todas as estações',
      combinations: 'Combine com branco, prata, dourado ou tons de rosa'
    },
    {
      id: 4,
      title: 'Rosas e Pêssegos',
      description: 'Tons delicados que transmitem romance, alegria e um toque de conto de fadas para celebrações femininas.',
      image: colorPalette1,
      icon: <Sparkles className="h-6 w-6" />,
      colors: ['#FFB6C1', '#FFC0CB', '#FF69B4', '#FFCCCB', '#F08080'],
      colorNames: ['Rosa Claro', 'Rosa', 'Rosa Choque', 'Rosa Pêssego', 'Salmão'],
      bestFor: ['Romântico', 'Shabby Chic', 'Feminino'],
      season: 'Primavera/Verão',
      combinations: 'Perfeito com branco, dourado, verde ou tons mais fortes'
    },
    {
      id: 5,
      title: 'Cores Vibrantes',
      description: 'Para casais que desejam energia e personalidade. Combinações ousadas que trazem alegria e modernidade.',
      image: colorPalette3,
      icon: <Flame className="h-6 w-6" />,
      colors: ['#FF1493', '#FF8C00', '#FFD700', '#32CD32', '#FF4500'],
      colorNames: ['Fúcsia', 'Laranja', 'Amarelo', 'Verde Limão', 'Vermelho'],
      bestFor: ['Moderno', 'Tropical', 'Festivo'],
      season: 'Primavera/Verão',
      combinations: 'Ideal para casamentos diurnos e ao ar livre'
    },
    {
      id: 6,
      title: 'Paleta Marsala',
      description: 'Tons profundos e sofisticados que adicionam drama e elegância, perfeitos para celebrações noturnas.',
      image: colorPalette2,
      icon: <Sun className="h-6 w-6" />,
      colors: ['#800020', '#722F37', '#A0522D', '#CD853F', '#DEB887'],
      colorNames: ['Marsala', 'Bordô', 'Siena', 'Peru', 'Trigo'],
      bestFor: ['Vintage', 'Clássico', 'Outonal'],
      season: 'Outono/Inverno',
      combinations: 'Combine com dourado, cobre e tons neutros'
    }
  ]

  const tips = [
    {
      title: 'Considere o Local e a Estação',
      description: 'O ambiente e a época do ano influenciam a escolha. Cores claras para primavera/verão, tons quentes para outono/inverno.'
    },
    {
      title: 'Harmonia com o Estilo',
      description: 'A paleta deve estar em sintonia com o estilo geral do casamento (clássico, rústico, boho, etc.).'
    },
    {
      title: 'Reflita sua Personalidade',
      description: 'Escolha cores que vocês amam e que tragam boas sensações. O casamento deve ser autêntico.'
    },
    {
      title: 'Crie um Mood Board',
      description: 'Reúna amostras de cores, tecidos, flores e imagens para visualizar como a paleta funciona em conjunto.'
    }
  ]

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Paletas de{' '}
            <span className="bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">
              Cores
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A paleta de cores é um dos elementos mais importantes na criação da atmosfera do seu casamento. 
            Descubra as tendências para 2025/2026 e encontre a combinação perfeita para o seu grande dia.
          </p>
        </div>

        {/* Color Trends */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {colorTrends.map((trend) => (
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
                  <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                    {trend.season}
                  </Badge>
                </div>
              </div>
              
              <CardContent className="p-6">
                <CardDescription className="text-gray-600 mb-4 text-base leading-relaxed">
                  {trend.description}
                </CardDescription>
                
                <div className="space-y-4">
                  {/* Color Swatches */}
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Paleta de Cores:</h4>
                    <div className="flex flex-wrap gap-2 mb-2">
                      {trend.colors.map((color, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <div 
                            className="w-6 h-6 rounded-full border-2 border-gray-200 shadow-sm"
                            style={{ backgroundColor: color }}
                          ></div>
                          <span className="text-xs text-gray-600">{trend.colorNames[index]}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Ideal Para:</h4>
                    <div className="flex flex-wrap gap-2">
                      {trend.bestFor.map((style, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {style}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Dica de Combinação:</h4>
                    <p className="text-sm text-gray-600">{trend.combinations}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Tips Section */}
        <div className="bg-gradient-to-r from-rose-50 to-pink-50 rounded-2xl p-8 mb-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Como Escolher a Paleta Perfeita
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Algumas dicas importantes para ajudar você a escolher a combinação de cores ideal para o seu casamento.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {tips.map((tip, index) => (
              <Card key={index} className="bg-white/70 backdrop-blur-sm border-0 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                    <div className="p-2 bg-gradient-to-r from-rose-400 to-pink-400 rounded-full">
                      <Palette className="h-4 w-4 text-white" />
                    </div>
                    {tip.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{tip.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center bg-gradient-to-r from-rose-500 to-pink-500 rounded-2xl p-8 text-white">
          <h2 className="text-2xl font-bold mb-4">
            Pronta para Escolher suas Cores?
          </h2>
          <p className="mb-6 max-w-2xl mx-auto opacity-90">
            Lembre-se que a paleta de cores é um guia, não uma regra rígida. Sinta-se à vontade para 
            adaptá-la e criar combinações únicas que tornem o seu casamento verdadeiramente especial.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/estilos" 
              className="inline-flex items-center justify-center px-6 py-3 bg-white text-rose-600 font-medium rounded-lg hover:bg-gray-50 transition-all duration-300"
            >
              Ver Estilos de Casamento
            </a>
            <a 
              href="/tendencias" 
              className="inline-flex items-center justify-center px-6 py-3 border border-white text-white font-medium rounded-lg hover:bg-white/10 transition-all duration-300"
            >
              Descobrir Tendências
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ColorsPage

