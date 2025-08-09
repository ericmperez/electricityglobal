import Link from 'next/link'
import { Zap, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react'

interface FooterProps {
  locale: string
}

export default function Footer({ locale }: FooterProps) {
  const isSpanish = locale === 'es'

  const navigation = {
    services: [
      { name: isSpanish ? 'LUMA' : 'LUMA', href: `/${locale}/luma` },
      { name: isSpanish ? 'Paneles Solares' : 'Solar Panels', href: `/${locale}/solar` },
      { name: isSpanish ? 'Generadores' : 'Generators', href: `/${locale}/generators` },
      { name: isSpanish ? 'Calculadora' : 'Calculator', href: `/${locale}/calculator` },
    ],
    company: [
      { name: isSpanish ? 'Empresas' : 'Companies', href: `/${locale}/companies` },
      { name: isSpanish ? 'Blog' : 'Blog', href: `/${locale}/blog` },
      { name: isSpanish ? 'Sobre Nosotros' : 'About Us', href: `/${locale}/about` },
      { name: isSpanish ? 'Contacto' : 'Contact', href: `/${locale}/contact` },
    ],
    legal: [
      { name: isSpanish ? 'Privacidad' : 'Privacy', href: `/${locale}/privacy` },
      { name: isSpanish ? 'Términos' : 'Terms', href: `/${locale}/terms` },
      { name: isSpanish ? 'Cookies' : 'Cookies', href: `/${locale}/cookies` },
    ],
  }

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href={`/${locale}`} className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-green-600 rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">
                {isSpanish ? 'Electricity Global' : 'Electricity Global'}
              </span>
            </Link>
                         <p className="text-gray-400 mb-6">
               {isSpanish
                 ? 'La primera plataforma global de electricidad. Empezando en Puerto Rico, expandiéndose al mundo. LUMA, paneles solares, generadores y más.'
                 : 'The first global electricity platform. Starting in Puerto Rico, expanding worldwide. LUMA, solar panels, generators and more.'
               }
             </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">
              {isSpanish ? 'Servicios' : 'Services'}
            </h3>
            <ul className="space-y-2">
              {navigation.services.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-gray-400 hover:text-white transition-colors duration-200"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-lg font-semibold mb-4">
              {isSpanish ? 'Empresa' : 'Company'}
            </h3>
            <ul className="space-y-2">
              {navigation.company.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-gray-400 hover:text-white transition-colors duration-200"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">
              {isSpanish ? 'Contacto' : 'Contact'}
            </h3>
            <div className="space-y-3">
                             <div className="flex items-center space-x-3">
                 <Mail className="w-5 h-5 text-gray-400" />
                 <span className="text-gray-400">info@electricityglobal.net</span>
               </div>
               <div className="flex items-center space-x-3">
                 <Phone className="w-5 h-5 text-gray-400" />
                 <span className="text-gray-400">+1 (787) 555-0123</span>
               </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-gray-400" />
                <span className="text-gray-400">
                  {isSpanish ? 'San Juan, Puerto Rico' : 'San Juan, Puerto Rico'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
                         <p className="text-gray-400 text-sm">
               © 2024 {isSpanish ? 'Electricity Global' : 'Electricity Global'}. 
               {isSpanish ? ' Todos los derechos reservados.' : ' All rights reserved.'}
             </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              {navigation.legal.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-gray-400 hover:text-white text-sm transition-colors duration-200"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
