import type { Metadata } from 'next'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { Calendar, Clock, User, ArrowRight, Search, Filter } from 'lucide-react'
import BlogImage from '@/components/BlogImage'

interface BlogPageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: BlogPageProps): Promise<Metadata> {
  const { locale } = await params
  const isSpanish = locale === 'es'
  
  return {
    title: isSpanish 
      ? 'Blog - Energía Solar y Eléctrica | Electricity Global'
      : 'Blog - Solar & Electrical Energy | Electricity Global',
    description: isSpanish
      ? 'Artículos informativos sobre energía solar, electricidad y ahorro energético en Puerto Rico.'
      : 'Informative articles about solar energy, electricity, and energy savings in Puerto Rico.',
    keywords: isSpanish
      ? 'blog energía solar, paneles solares Puerto Rico, ahorro energético, LUMA, electricidad'
      : 'solar energy blog, solar panels Puerto Rico, energy savings, LUMA, electricity',
    openGraph: {
      title: isSpanish 
        ? 'Blog - Energía Solar y Eléctrica | Electricity Global'
        : 'Blog - Solar & Electrical Energy | Electricity Global',
      description: isSpanish
        ? 'Descubre las últimas noticias sobre energía solar en Puerto Rico'
        : 'Discover the latest news about solar energy in Puerto Rico',
      url: `https://electricglobal.info/${locale}/blog`,
      siteName: 'Electricity Global',
      locale: locale,
      type: 'website',
    },
    alternates: {
      canonical: `https://electricglobal.info/${locale}/blog`,
      languages: {
        'es': 'https://electricglobal.info/es/blog',
        'en': 'https://electricglobal.info/en/blog',
      },
    },
  }
}

export default async function BlogPage({ params }: BlogPageProps) {
  const { locale } = await params
  const isSpanish = locale === 'es'

  // Sample blog posts - in a real app, this would come from a CMS or database
  const blogPosts = [
    {
      id: 1,
      title: isSpanish 
        ? 'Guía Completa: Cómo Ahorrar Dinero con Paneles Solares en Puerto Rico'
        : 'Complete Guide: How to Save Money with Solar Panels in Puerto Rico',
      excerpt: isSpanish
        ? 'Descubre todo lo que necesitas saber sobre la instalación de paneles solares, costos, ahorros y beneficios en Puerto Rico.'
        : 'Discover everything you need to know about solar panel installation, costs, savings, and benefits in Puerto Rico.',
      author: 'Electricity Global Team',
      date: '2024-08-08',
      readTime: '8 min',
      category: isSpanish ? 'Guías' : 'Guides',
      image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&h=400&fit=crop&crop=center',
      slug: 'guia-paneles-solares-puerto-rico'
    },
    {
      id: 2,
      title: isSpanish 
        ? 'LUMA vs Energía Solar: Comparación de Costos 2024'
        : 'LUMA vs Solar Energy: Cost Comparison 2024',
      excerpt: isSpanish
        ? 'Análisis detallado de los costos de LUMA versus la energía solar, incluyendo tarifas actuales y proyecciones futuras.'
        : 'Detailed analysis of LUMA costs versus solar energy, including current rates and future projections.',
      author: 'Electricity Global Team',
      date: '2024-08-07',
      readTime: '6 min',
      category: isSpanish ? 'Análisis' : 'Analysis',
      image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&h=400&fit=crop&crop=center',
      slug: 'luma-vs-solar-comparison'
    },
    {
      id: 3,
      title: isSpanish 
        ? 'Baterías Solares en Puerto Rico: Todo lo que Necesitas Saber'
        : 'Solar Batteries in Puerto Rico: Everything You Need to Know',
      excerpt: isSpanish
        ? 'Guía completa sobre baterías solares, tipos, costos y beneficios para Puerto Rico.'
        : 'Complete guide on solar batteries, types, costs, and benefits for Puerto Rico.',
      author: 'Electricity Global Team',
      date: '2024-08-06',
      readTime: '7 min',
      category: isSpanish ? 'Tecnología' : 'Technology',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=400&fit=crop&crop=center',
      slug: isSpanish ? 'baterias-solares-puerto-rico' : 'solar-batteries-puerto-rico'
    },
    {
      id: 4,
      title: isSpanish 
        ? 'Créditos Fiscales Solares 2024: Todo lo que Necesitas Saber'
        : 'Solar Tax Credits 2024: Everything You Need to Know',
      excerpt: isSpanish
        ? 'Información actualizada sobre créditos fiscales federales y locales para instalaciones solares en Puerto Rico.'
        : 'Updated information on federal and local tax credits for solar installations in Puerto Rico.',
      author: 'Electricity Global Team',
      date: '2024-08-05',
      readTime: '7 min',
      category: isSpanish ? 'Finanzas' : 'Finance',
      image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=400&fit=crop&crop=center',
      slug: 'creditos-fiscales-solares-2024'
    },
    {
      id: 5,
      title: isSpanish 
        ? 'Mantenimiento de Paneles Solares: Consejos para Maximizar su Vida Útil'
        : 'Solar Panel Maintenance: Tips to Maximize Their Lifespan',
      excerpt: isSpanish
        ? 'Guía práctica sobre cómo mantener tus paneles solares en óptimas condiciones para obtener el máximo rendimiento.'
        : 'Practical guide on how to maintain your solar panels in optimal condition for maximum performance.',
      author: 'Electricity Global Team',
      date: '2024-08-04',
      readTime: '5 min',
      category: isSpanish ? 'Mantenimiento' : 'Maintenance',
      image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&h=400&fit=crop&crop=center',
      slug: 'mantenimiento-paneles-solares'
    },
    {
      id: 6,
      title: isSpanish 
        ? 'Energía Solar y Huracanes: Preparación y Recuperación'
        : 'Solar Energy and Hurricanes: Preparation and Recovery',
      excerpt: isSpanish
        ? 'Cómo proteger tu sistema solar durante la temporada de huracanes y qué hacer después de una tormenta.'
        : 'How to protect your solar system during hurricane season and what to do after a storm.',
      author: 'Electricity Global Team',
      date: '2024-08-03',
      readTime: '9 min',
      category: isSpanish ? 'Seguridad' : 'Safety',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=400&fit=crop&crop=center',
      slug: 'solar-hurricane-preparation'
    }
  ]

  const categories = [
    { name: isSpanish ? 'Todos' : 'All', count: blogPosts.length },
    { name: isSpanish ? 'Guías' : 'Guides', count: 1 },
    { name: isSpanish ? 'Análisis' : 'Analysis', count: 1 },
    { name: isSpanish ? 'Tecnología' : 'Technology', count: 1 },
    { name: isSpanish ? 'Empresas' : 'Companies', count: 1 },
    { name: isSpanish ? 'Finanzas' : 'Finance', count: 1 },
    { name: isSpanish ? 'Mantenimiento' : 'Maintenance', count: 1 },
    { name: isSpanish ? 'Seguridad' : 'Safety', count: 1 }
  ]

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString(isSpanish ? 'es-ES' : 'en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <div className="min-h-screen">
      <Navigation locale={locale} />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-green-50 py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              {isSpanish ? 'Blog de Energía' : 'Energy Blog'}
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {isSpanish 
                ? 'Descubre las últimas noticias, guías y consejos sobre energía solar y electricidad en Puerto Rico'
                : 'Discover the latest news, guides, and tips about solar energy and electricity in Puerto Rico'
              }
            </p>
          </div>
        </div>
      </section>

      {/* Blog Content */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                {/* Search */}
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    {isSpanish ? 'Buscar' : 'Search'}
                  </h3>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      placeholder={isSpanish ? "Buscar artículos..." : "Search articles..."}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                </div>

                {/* Categories */}
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                    <Filter className="w-5 h-5 mr-2" />
                    {isSpanish ? 'Categorías' : 'Categories'}
                  </h3>
                  <div className="space-y-2">
                    {categories.map((category) => (
                      <button
                        key={category.name}
                        className="flex items-center justify-between w-full text-left px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                      >
                        <span className="text-gray-700">{category.name}</span>
                        <span className="text-sm text-gray-500 bg-gray-200 px-2 py-1 rounded-full">
                          {category.count}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Recent Posts */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    {isSpanish ? 'Artículos Recientes' : 'Recent Articles'}
                  </h3>
                  <div className="space-y-4">
                    {blogPosts.slice(0, 3).map((post) => (
                      <div key={post.id} className="border-b border-gray-200 pb-4">
                        <h4 className="font-medium text-gray-900 mb-2 line-clamp-2">
                          {post.title}
                        </h4>
                        <div className="flex items-center text-sm text-gray-500">
                          <Calendar className="w-4 h-4 mr-1" />
                          {formatDate(post.date)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3">
              <div className="grid md:grid-cols-2 gap-8">
                {blogPosts.map((post) => (
                  <article key={post.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-200">
                    <div className="aspect-video">
                      <BlogImage
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center text-sm text-gray-500 mb-3">
                        <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
                          {post.category}
                        </span>
                        <span className="mx-2">•</span>
                        <Calendar className="w-4 h-4 mr-1" />
                        {formatDate(post.date)}
                        <span className="mx-2">•</span>
                        <Clock className="w-4 h-4 mr-1" />
                        {post.readTime}
                      </div>
                      <h2 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                        {post.title}
                      </h2>
                      <p className="text-gray-600 mb-4 line-clamp-3">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-sm text-gray-500">
                          <User className="w-4 h-4 mr-1" />
                          {post.author}
                        </div>
                        <a
                          href={`/${locale}/blog/${post.slug}`}
                          className="inline-flex items-center text-green-600 hover:text-green-700 font-medium transition-colors duration-200"
                        >
                          {isSpanish ? 'Leer más' : 'Read more'}
                          <ArrowRight className="w-4 h-4 ml-1" />
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {/* Load More Button */}
              <div className="text-center mt-12">
                <button className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors duration-200">
                  {isSpanish ? 'Cargar Más Artículos' : 'Load More Articles'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer locale={locale} />
    </div>
  )
}
