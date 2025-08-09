import type { Metadata } from 'next'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import QuickCalculator from '@/components/QuickCalculator'
import { Calculator, Sun, DollarSign, TrendingUp, Zap, Shield, Leaf } from 'lucide-react'

interface CalcularAhorrosPageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: CalcularAhorrosPageProps): Promise<Metadata> {
  const { locale } = await params
  const isSpanish = locale === 'es'
  
  return {
    title: isSpanish 
      ? 'Calcular Ahorros Solares | Electricity Global'
      : 'Calculate Solar Savings | Electricity Global',
    description: isSpanish
      ? 'Calcula cuánto puedes ahorrar con paneles solares en Puerto Rico. Calculadora gratuita con datos precisos de LUMA y créditos fiscales.'
      : 'Calculate how much you can save with solar panels in Puerto Rico. Free calculator with accurate LUMA data and tax credits.',
    keywords: isSpanish
      ? 'calcular ahorros solares, paneles solares Puerto Rico, energía solar, ahorro electricidad, LUMA, crédito fiscal solar'
      : 'calculate solar savings, solar panels Puerto Rico, solar energy, electricity savings, LUMA, solar tax credit',
    openGraph: {
      title: isSpanish 
        ? 'Calcular Ahorros Solares | Electricity Global'
        : 'Calculate Solar Savings | Electricity Global',
      description: isSpanish
        ? 'Descubre cuánto puedes ahorrar con energía solar en Puerto Rico'
        : 'Discover how much you can save with solar energy in Puerto Rico',
      url: `https://electricglobal.info/${locale}/calcular-ahorros`,
      siteName: 'Electricity Global',
      locale: locale,
      type: 'website',
    },
    alternates: {
      canonical: `https://electricglobal.info/${locale}/calcular-ahorros`,
      languages: {
        'es': 'https://electricglobal.info/es/calcular-ahorros',
        'en': 'https://electricglobal.info/en/calculate-savings',
      },
    },
  }
}

export default async function CalcularAhorrosPage({ params }: CalcularAhorrosPageProps) {
  const { locale } = await params
  const isSpanish = locale === 'es'

  const benefits = [
    {
      icon: DollarSign,
      title: isSpanish ? 'Ahorro Garantizado' : 'Guaranteed Savings',
      description: isSpanish 
        ? 'Reduce tu factura eléctrica hasta en un 90%'
        : 'Reduce your electric bill by up to 90%'
    },
    {
      icon: Shield,
      title: isSpanish ? 'Protección contra Aumentos' : 'Protection from Rate Hikes',
      description: isSpanish 
        ? 'Protege tu presupuesto de futuros aumentos de LUMA'
        : 'Protect your budget from future LUMA rate increases'
    },
    {
      icon: Leaf,
      title: isSpanish ? 'Energía Limpia' : 'Clean Energy',
      description: isSpanish 
        ? 'Reduce tu huella de carbono y ayuda al medio ambiente'
        : 'Reduce your carbon footprint and help the environment'
    },
    {
      icon: TrendingUp,
      title: isSpanish ? 'Valor de Propiedad' : 'Property Value',
      description: isSpanish 
        ? 'Aumenta el valor de tu propiedad con paneles solares'
        : 'Increase your property value with solar panels'
    }
  ]

  const features = [
    {
      icon: Calculator,
      title: isSpanish ? 'Cálculos Precisos' : 'Accurate Calculations',
      description: isSpanish 
        ? 'Basados en datos reales de LUMA y tarifas actuales'
        : 'Based on real LUMA data and current rates'
    },
    {
      icon: Sun,
      title: isSpanish ? 'Datos Solares Locales' : 'Local Solar Data',
      description: isSpanish 
        ? 'Información específica de Puerto Rico y tu ciudad'
        : 'Puerto Rico and city-specific information'
    },
    {
      icon: Zap,
      title: isSpanish ? 'Créditos Fiscales' : 'Tax Credits',
      description: isSpanish 
        ? 'Incluye el crédito fiscal federal del 30%'
        : 'Includes the 30% federal tax credit'
    }
  ]

  return (
    <div className="min-h-screen">
      <Navigation locale={locale} />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-50 to-blue-50 py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
              <Calculator className="w-10 h-10 text-green-600" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              {isSpanish ? 'Calcular Ahorros Solares' : 'Calculate Solar Savings'}
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              {isSpanish 
                ? 'Descubre exactamente cuánto puedes ahorrar con paneles solares en Puerto Rico. Nuestra calculadora gratuita usa datos precisos de LUMA y incluye todos los créditos fiscales disponibles.'
                : 'Discover exactly how much you can save with solar panels in Puerto Rico. Our free calculator uses accurate LUMA data and includes all available tax credits.'
              }
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="flex items-center text-green-600 font-semibold">
                <Sun className="w-5 h-5 mr-2" />
                {isSpanish ? '100% Gratis' : '100% Free'}
              </div>
              <div className="flex items-center text-blue-600 font-semibold">
                <Zap className="w-5 h-5 mr-2" />
                {isSpanish ? 'Datos de LUMA' : 'LUMA Data'}
              </div>
              <div className="flex items-center text-purple-600 font-semibold">
                <DollarSign className="w-5 h-5 mr-2" />
                {isSpanish ? 'Créditos Fiscales' : 'Tax Credits'}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {isSpanish ? '¿Por qué Energía Solar?' : 'Why Solar Energy?'}
            </h2>
            <p className="text-lg text-gray-600">
              {isSpanish 
                ? 'Los beneficios de la energía solar van más allá del ahorro económico'
                : 'The benefits of solar energy go beyond financial savings'
              }
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center p-6 bg-gray-50 rounded-xl">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 rounded-full mb-4">
                  <benefit.icon className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {benefit.title}
                </h3>
                <p className="text-gray-600">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Calculator Section */}
      <QuickCalculator locale={locale} />

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {isSpanish ? 'Características de Nuestra Calculadora' : 'Our Calculator Features'}
            </h2>
            <p className="text-lg text-gray-600">
              {isSpanish 
                ? 'Diseñada específicamente para Puerto Rico con datos precisos y actualizados'
                : 'Designed specifically for Puerto Rico with accurate and up-to-date data'
              }
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-full mb-4">
                  <feature.icon className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-green-600 to-blue-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            {isSpanish ? '¿Listo para Ahorrar?' : 'Ready to Save?'}
          </h2>
          <p className="text-xl text-green-100 mb-8">
            {isSpanish 
              ? 'Conecta con instaladores solares certificados en Puerto Rico'
              : 'Connect with certified solar installers in Puerto Rico'
            }
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200">
              {isSpanish ? 'Encontrar Instaladores' : 'Find Installers'}
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-green-600 transition-colors duration-200">
              {isSpanish ? 'Más Información' : 'Learn More'}
            </button>
          </div>
        </div>
      </section>

      <Footer locale={locale} />
    </div>
  )
}



