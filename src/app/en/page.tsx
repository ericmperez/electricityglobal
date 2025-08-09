import type { Metadata } from 'next'
import Navigation from '@/components/Navigation'
import HeroSection from '@/components/HeroSection'
import QuickCalculator from '@/components/QuickCalculator'
import GlobalExpansion from '@/components/GlobalExpansion'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Electricity Global - Global Electricity Platform | Starting in Puerto Rico',
  description: 'The first global electricity platform. Starting in Puerto Rico, expanding worldwide. LUMA, solar panels, generators and the best energy companies.',
  keywords: 'electricity global, luma, solar panels, generators, solar energy, electricians, global platform',
  openGraph: {
    title: 'Electricity Global - Global Electricity Platform | Starting in Puerto Rico',
    description: 'The first global electricity platform. Starting in Puerto Rico, expanding worldwide.',
    type: 'website',
    locale: 'en_US',
    url: 'https://electricityglobal.net/en',
    siteName: 'Electricity Global',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Electricity Global - Global Electricity Platform',
    description: 'The first global electricity platform',
  },
  alternates: {
    canonical: 'https://electricityglobal.net/en',
    languages: {
      'es': 'https://electricityglobal.net/es',
      'en': 'https://electricityglobal.net/en',
    },
  },
}

export default function EnglishHomePage() {
  return (
    <div className="min-h-screen">
      <Navigation locale="en" />
      <HeroSection locale="en" />
      <QuickCalculator locale="en" />
      <GlobalExpansion locale="en" />
      <Footer locale="en" />
    </div>
  )
}
