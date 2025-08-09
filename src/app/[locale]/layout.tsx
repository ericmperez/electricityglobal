import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import GoogleAnalytics from '@/components/GoogleAnalytics'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Electricity Global - Plataforma Global de Electricidad | Empezando en Puerto Rico',
  description: 'La primera plataforma global de electricidad. Empezando en Puerto Rico, expandiéndose al mundo. LUMA, paneles solares, generadores y las mejores empresas de energía.',
  keywords: 'electricity global, electricidad global, luma, paneles solares, generadores, energía solar, electricistas, plataforma global',
  openGraph: {
    title: 'Electricity Global - Plataforma Global de Electricidad | Empezando en Puerto Rico',
    description: 'La primera plataforma global de electricidad. Empezando en Puerto Rico, expandiéndose al mundo.',
    type: 'website',
    locale: 'es_ES',
  },
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  return (
    <html lang={locale}>
      <body className={inter.className}>
        <GoogleAnalytics GA_MEASUREMENT_ID={process.env.NEXT_PUBLIC_GA_ID || 'G-XXXXXXXXXX'} />
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
          {children}
        </div>
      </body>
    </html>
  )
}
