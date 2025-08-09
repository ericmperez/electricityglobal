import type { Metadata } from 'next'
import Navigation from '@/components/Navigation'
import HeroSection from '@/components/HeroSection'
import QuickCalculator from '@/components/QuickCalculator'
import GlobalExpansion from '@/components/GlobalExpansion'
import Footer from '@/components/Footer'

interface HomePageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: HomePageProps): Promise<Metadata> {
  const { locale } = await params
  const isSpanish = locale === 'es'
  
  return {
    title: isSpanish 
      ? 'Electricity Global - Plataforma Global de Electricidad | Empezando en Puerto Rico'
      : 'Electricity Global - Global Electricity Platform | Starting in Puerto Rico',
    description: isSpanish
      ? 'La primera plataforma global de electricidad. Empezando en Puerto Rico, expandiéndose al mundo. LUMA, paneles solares, generadores y las mejores empresas de energía.'
      : 'The first global electricity platform. Starting in Puerto Rico, expanding worldwide. LUMA, solar panels, generators and the best energy companies.',
    keywords: isSpanish
      ? 'electricity global, electricidad global, luma, paneles solares, generadores, energía solar, electricistas, plataforma global'
      : 'electricity global, luma, solar panels, generators, solar energy, electricians, global platform',
    openGraph: {
      title: isSpanish 
        ? 'Electricity Global - Plataforma Global de Electricidad | Empezando en Puerto Rico'
        : 'Electricity Global - Global Electricity Platform | Starting in Puerto Rico',
      description: isSpanish
        ? 'La primera plataforma global de electricidad. Empezando en Puerto Rico, expandiéndose al mundo.'
        : 'The first global electricity platform. Starting in Puerto Rico, expanding worldwide.',
      type: 'website',
      locale: isSpanish ? 'es_ES' : 'en_US',
      url: 'https://electricityglobal.net',
      siteName: isSpanish ? 'Electricity Global' : 'Electricity Global',
    },
    twitter: {
      card: 'summary_large_image',
      title: isSpanish 
        ? 'Electricity Global - Plataforma Global de Electricidad'
        : 'Electricity Global - Global Electricity Platform',
      description: isSpanish
        ? 'La primera plataforma global de electricidad'
        : 'The first global electricity platform',
    },
    alternates: {
      canonical: `https://electricityglobal.net/${locale}`,
      languages: {
        'es': 'https://electricityglobal.net/es',
        'en': 'https://electricityglobal.net/en',
      },
    },
  }
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params
  return (
    <div className="min-h-screen">
      <Navigation locale={locale} />
      <HeroSection locale={locale} />
      <QuickCalculator locale={locale} />
      <GlobalExpansion locale={locale} />
      <Footer locale={locale} />
    </div>
  )
}
