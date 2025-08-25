import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Sparkles, Heart, Leaf, Palette, Building, Flower, Clock } from 'lucide-react'

// Importando imagens dos estilos
import classicWedding from '../assets/Jyc3jiSC9fU0.jpg'
import romanticWedding from '../assets/4XioukJQCqh8.jpg'
import countrysideWedding from '../assets/6JLvh8CK1SCq.jpg'
import bohoWedding from '../assets/xUdGLDy3WWuf.jpeg'
import urbanWedding from '../assets/fENFJiBafkgH.jpg'
import shabbyChicWedding from '../assets/38N12AfAxNbP.jpg'
import vintageWedding from '../assets/ewyNHC9nBkuX.jpeg'

const StylesPage = () => {
  const weddingStyles = [
    {
      id: 1,
      title: 'Casamento Clássico',
      description: 'Elegância atemporal que nunca sai de moda. Caracterizado por sua formalidade e tradição, é ideal para casais que sonham com uma celebração grandiosa e requintada.',
      image: classicWedding,
      icon: <Sparkles className="h-6 w-6" />,
      colors: ['Branco', 'Marfim', 'Dourado', 'Rosa Pastel'],
      features: ['Cerimônia religiosa', 'Locais luxuosos', 'Decoração simétrica', 'Vestuário tradicional'],
      decorationTips: 'Flores como rosas, lírios e orquídeas em arranjos simétricos. Lustres de cristal, toalhas impecáveis e serviços requintados.',
      attireTips: 'Noiva: vestido tradicional com cauda longa e véu. Noivo: terno completo em tons escuros.'
    },
    {
      id: 2,
      title: 'Casamento Romântico',
      description: 'Inspirado em contos de fadas, é para casais que desejam que o amor esteja presente em cada detalhe. Evoca delicadeza, sonho e um toque de magia.',
      image: romanticWedding,
      icon: <Heart className="h-6 w-6" />,
      colors: ['Rosa Claro', 'Lavanda', 'Azul Serenity', 'Pêssego'],
      features: ['Celebração ao ar livre', 'Jardins floridos', 'Vistas deslumbrantes', 'Atmosfera etérea'],
      decorationTips: 'Peônias, hortênsias e gipsófilas em arranjos desconstruídos. Velas, luzes pisca-pisca e lanternas.',
      attireTips: 'Noiva: vestidos fluidos com rendas delicadas. Noivo: terno claro ou cinza para complementar a leveza.'
    },
    {
      id: 3,
      title: 'Casamento Campestre',
      description: 'Perfeito para casais que amam a natureza e desejam uma celebração descontraída. A simplicidade e o contato com a natureza são os pilares deste estilo.',
      image: countrysideWedding,
      icon: <Leaf className="h-6 w-6" />,
      colors: ['Verde', 'Marrom', 'Bege', 'Flores Vibrantes'],
      features: ['Fazendas e sítios', 'Materiais naturais', 'Flores silvestres', 'Ambiente acolhedor'],
      decorationTips: 'Madeira, palha, juta e flores silvestres. Mesas rústicas, cadeiras de madeira e arranjos orgânicos.',
      attireTips: 'Noiva: vestido leve com detalhes em renda. Noivo: blazer de linho e calças chino.'
    },
    {
      id: 4,
      title: 'Casamento Boho Chic',
      description: 'Para noivos com alma livre e espírito artístico. Fusão de elementos boêmios, hippies e rústicos, com um toque de sofisticação.',
      image: bohoWedding,
      icon: <Palette className="h-6 w-6" />,
      colors: ['Terrosos', 'Mostarda', 'Marsala', 'Turquesa'],
      features: ['Elementos artesanais', 'Atmosfera relaxada', 'Criatividade', 'Personalidade única'],
      decorationTips: 'Macramê, tapeçarias, almofadas e puffs. Flores exóticas, folhagens secas e penas.',
      attireTips: 'Noiva: vestidos fluidos com franjas e bordados. Noivo: colete, suspensórios e chapéu.'
    },
    {
      id: 5,
      title: 'Casamento Urbano',
      description: 'Ideal para casais modernos e cosmopolitas que amam a energia da cidade. A arquitetura e o cenário urbano são incorporados à celebração.',
      image: urbanWedding,
      icon: <Building className="h-6 w-6" />,
      colors: ['Cinza', 'Preto', 'Branco', 'Cores Vibrantes'],
      features: ['Lofts e galerias', 'Arte contemporânea', 'Iluminação moderna', 'Vista panorâmica'],
      decorationTips: 'Elementos industriais como concreto, metal e vidro. Luzes de néon e instalações artísticas.',
      attireTips: 'Noiva: design clean e moderno. Noivo: terno slim fit com sapatos descolados.'
    },
    {
      id: 6,
      title: 'Casamento Shabby Chic',
      description: 'Mistura encantadora entre o rústico e o sofisticado, o antigo e o moderno. Estilo romântico e feminino que valoriza a beleza da imperfeição.',
      image: shabbyChicWedding,
      icon: <Flower className="h-6 w-6" />,
      colors: ['Rosa Antigo', 'Salmão', 'Verde Azeitona', 'Bege'],
      features: ['Móveis antigos', 'Rendas e pérolas', 'Detalhes delicados', 'Aspecto envelhecido'],
      decorationTips: 'Móveis desgastados, rendas, gaiolas de pássaros. Peônias e rosas em arranjos delicados.',
      attireTips: 'Noiva: vestido com rendas e detalhes vintage. Noivo: traje claro com colete e gravata borboleta.'
    },
    {
      id: 7,
      title: 'Casamento Vintage',
      description: 'Remete às décadas passadas (1920-1960), celebrando a nostalgia, elegância e charme do passado com um toque de originalidade.',
      image: vintageWedding,
      icon: <Clock className="h-6 w-6" />,
      colors: ['Sépia', 'Marrom', 'Bege', 'Bordô'],
      features: ['Móveis antigos', 'Objetos de antiquário', 'Cores envelhecidas', 'Estilo retrô'],
      decorationTips: 'Malas de viagem, máquinas de escrever, discos de vinil. Cravos, crisântemos e dálias.',
      attireTips: 'Noiva: corte reto com rendas e pérolas. Noivo: terno clássico com suspensórios e chapéu.'
    }
  ]

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Estilos de Casamento em{' '}
            <span className="bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">
              Voga
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Escolher o estilo do casamento é o primeiro passo para criar uma celebração que realmente 
            reflita a personalidade e os sonhos do casal. Explore os estilos mais populares e encontre o seu!
          </p>
        </div>

        {/* Styles Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {weddingStyles.map((style) => (
            <Card key={style.id} className="overflow-hidden hover:shadow-xl transition-all duration-300 group">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={style.image} 
                  alt={style.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute top-4 left-4">
                  <div className="p-2 bg-white/90 rounded-full">
                    {style.icon}
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-2xl font-bold text-white mb-2">{style.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {style.colors.slice(0, 3).map((color, index) => (
                      <Badge key={index} variant="secondary" className="bg-white/20 text-white border-white/30">
                        {color}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
              
              <CardContent className="p-6">
                <CardDescription className="text-gray-600 mb-4 text-base leading-relaxed">
                  {style.description}
                </CardDescription>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Características Principais:</h4>
                    <div className="flex flex-wrap gap-2">
                      {style.features.map((feature, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Decoração:</h4>
                    <p className="text-sm text-gray-600">{style.decorationTips}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Vestuário:</h4>
                    <p className="text-sm text-gray-600">{style.attireTips}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center bg-gradient-to-r from-rose-50 to-pink-50 rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Encontrou o Seu Estilo?
          </h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Lembre-se que o mais importante é que o estilo reflita a sua história e o seu amor. 
            Sinta-se à vontade para misturar elementos de diferentes estilos e criar uma celebração única!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/cores" 
              className="inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-rose-500 to-pink-500 text-white font-medium rounded-lg hover:from-rose-600 hover:to-pink-600 transition-all duration-300"
            >
              Explorar Paletas de Cores
            </a>
            <a 
              href="/tendencias" 
              className="inline-flex items-center justify-center px-6 py-3 border border-rose-300 text-rose-600 font-medium rounded-lg hover:bg-rose-50 transition-all duration-300"
            >
              Ver Tendências de Design
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StylesPage

