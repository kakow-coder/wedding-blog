import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles, Palette, TrendingUp, Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

// Importando algumas imagens
import classicWedding from '../assets/Jyc3jiSC9fU0.jpg'
import romanticWedding from '../assets/4XioukJQCqh8.jpg'
import bohoWedding from '../assets/xUdGLDy3WWuf.jpeg'

const Home = () => {
  const featuredStyles = [
    {
      title: 'Clássico',
      description: 'Elegância atemporal que nunca sai de moda',
      image: classicWedding,
      link: '/estilos'
    },
    {
      title: 'Romântico',
      description: 'Contos de fadas que se tornam realidade',
      image: romanticWedding,
      link: '/estilos'
    },
    {
      title: 'Boho Chic',
      description: 'Liberdade e criatividade em cada detalhe',
      image: bohoWedding,
      link: '/estilos'
    }
  ]

  const features = [
    {
      icon: <Sparkles className="h-8 w-8 text-rose-500" />,
      title: 'Estilos Únicos',
      description: 'Descubra os estilos de casamento mais populares e encontre o que combina com você.',
      link: '/estilos'
    },
    {
      icon: <Palette className="h-8 w-8 text-pink-500" />,
      title: 'Paletas de Cores',
      description: 'Explore as combinações de cores mais em voga para 2025 e 2026.',
      link: '/cores'
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-purple-500" />,
      title: 'Tendências',
      description: 'Fique por dentro das últimas tendências em decoração e design de casamentos.',
      link: '/tendencias'
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-rose-100 via-pink-50 to-purple-100 opacity-70"></div>
        <div className="relative max-w-7xl mx-auto text-center">
          <div className="mb-8">
            <div className="inline-flex items-center justify-center p-3 bg-white rounded-full shadow-lg mb-6">
              <Heart className="h-8 w-8 text-rose-500" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Seu Casamento dos{' '}
              <span className="bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">
                Sonhos
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Bem-vindos ao nosso blog dedicado ao universo dos casamentos! Descubra as últimas tendências, 
              estilos e inspirações para tornar o seu grande dia verdadeiramente especial e inesquecível.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600">
                <Link to="/estilos">
                  Explorar Estilos <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/cores">
                  Ver Paletas de Cores
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Styles */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Estilos em Destaque
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Conheça alguns dos estilos de casamento mais populares e encontre a inspiração perfeita para o seu grande dia.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredStyles.map((style, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={style.image} 
                    alt={style.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="text-xl font-bold mb-1">{style.title}</h3>
                    <p className="text-sm opacity-90">{style.description}</p>
                  </div>
                </div>
                <CardContent className="p-6">
                  <Button asChild variant="ghost" className="w-full group-hover:bg-rose-50 group-hover:text-rose-600">
                    <Link to={style.link}>
                      Saiba Mais <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Tudo para o Seu Casamento Perfeito
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Explore nosso conteúdo completo e encontre tudo o que precisa para planejar cada detalhe da sua celebração.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="flex justify-center mb-4">
                    <div className="p-3 bg-gradient-to-r from-rose-100 to-pink-100 rounded-full">
                      {feature.icon}
                    </div>
                  </div>
                  <CardTitle className="text-xl font-bold text-gray-900">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 mb-6">
                    {feature.description}
                  </CardDescription>
                  <Button asChild variant="outline" className="hover:bg-rose-50 hover:text-rose-600 hover:border-rose-300">
                    <Link to={feature.link}>
                      Explorar <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-rose-500 to-pink-500">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Pronto para Começar a Planejar?
          </h2>
          <p className="text-xl text-rose-100 mb-8">
            Explore todas as nossas seções e encontre a inspiração perfeita para o seu casamento dos sonhos.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="secondary">
              <Link to="/estilos">
                Ver Todos os Estilos
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-rose-600">
              <Link to="/tendencias">
                Descobrir Tendências
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home

