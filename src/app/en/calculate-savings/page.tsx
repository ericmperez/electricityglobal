import type { Metadata } from 'next'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import QuickCalculator from '@/components/QuickCalculator'
import { Calculator, Sun, DollarSign, TrendingUp, Zap, Shield, Leaf } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Calculate Solar Savings | Electricity Global',
  description: 'Calculate how much you can save with solar panels in Puerto Rico. Free calculator with accurate LUMA data and tax credits.',
  keywords: 'calculate solar savings, solar panels Puerto Rico, solar energy, electricity savings, LUMA, solar tax credit',
  openGraph: {
    title: 'Calculate Solar Savings | Electricity Global',
    description: 'Discover how much you can save with solar energy in Puerto Rico',
    url: 'https://electricglobal.info/en/calculate-savings',
    siteName: 'Electricity Global',
    locale: 'en',
    type: 'website',
  },
  alternates: {
    canonical: 'https://electricglobal.info/en/calculate-savings',
    languages: {
      'es': 'https://electricglobal.info/es/calcular-ahorros',
      'en': 'https://electricglobal.info/en/calculate-savings',
    },
  },
}

export default function CalculateSavingsPage() {
  const locale = 'en'
  const isSpanish = false

  const benefits = [
    {
      icon: DollarSign,
      title: 'Guaranteed Savings',
      description: 'Reduce your electric bill by up to 90%'
    },
    {
      icon: Shield,
      title: 'Protection from Rate Hikes',
      description: 'Protect your budget from future LUMA rate increases'
    },
    {
      icon: Leaf,
      title: 'Clean Energy',
      description: 'Reduce your carbon footprint and help the environment'
    },
    {
      icon: TrendingUp,
      title: 'Property Value',
      description: 'Increase your property value with solar panels'
    }
  ]

  const features = [
    {
      icon: Calculator,
      title: 'Accurate Calculations',
      description: 'Based on real LUMA data and current rates'
    },
    {
      icon: Sun,
      title: 'Local Solar Data',
      description: 'Puerto Rico and city-specific information'
    },
    {
      icon: Zap,
      title: 'Tax Credits',
      description: 'Includes the 30% federal tax credit'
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
              Calculate Solar Savings
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Discover exactly how much you can save with solar panels in Puerto Rico. Our free calculator uses accurate LUMA data and includes all available tax credits.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="flex items-center text-green-600 font-semibold">
                <Sun className="w-5 h-5 mr-2" />
                100% Free
              </div>
              <div className="flex items-center text-blue-600 font-semibold">
                <Zap className="w-5 h-5 mr-2" />
                LUMA Data
              </div>
              <div className="flex items-center text-purple-600 font-semibold">
                <DollarSign className="w-5 h-5 mr-2" />
                Tax Credits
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
              Why Solar Energy?
            </h2>
            <p className="text-lg text-gray-600">
              The benefits of solar energy go beyond financial savings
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
              Our Calculator Features
            </h2>
            <p className="text-lg text-gray-600">
              Designed specifically for Puerto Rico with accurate and up-to-date data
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
            Ready to Save?
          </h2>
          <p className="text-xl text-green-100 mb-8">
            Connect with certified solar installers in Puerto Rico
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200">
              Find Installers
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-green-600 transition-colors duration-200">
              Learn More
            </button>
          </div>
        </div>
      </section>

      <Footer locale={locale} />
    </div>
  )
}



