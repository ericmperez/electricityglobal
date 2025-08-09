import type { Metadata } from 'next'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { Zap, Phone, Mail, MapPin, Clock, AlertTriangle, CheckCircle } from 'lucide-react'
import { trackLumaClick } from '@/lib/analytics'

interface LumaPageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: LumaPageProps): Promise<Metadata> {
  const { locale } = await params
  const isSpanish = locale === 'es'
  
  return {
    title: isSpanish 
      ? 'LUMA - Información Completa | Electricity Global'
      : 'LUMA - Complete Information | Electricity Global',
    description: isSpanish
      ? 'Información completa sobre LUMA en Puerto Rico. Contacto, servicios, reportar apagones, facturación y estado actual del sistema eléctrico.'
      : 'Complete information about LUMA in Puerto Rico. Contact, services, report outages, billing and current status of the electrical system.',
    keywords: isSpanish
      ? 'luma puerto rico, luma contacto, reportar apagón, factura luma, luma servicios, electricidad puerto rico'
      : 'luma puerto rico, luma contact, report outage, luma bill, luma services, electricity puerto rico',
    openGraph: {
      title: isSpanish 
        ? 'LUMA - Información Completa | Electricity Global'
        : 'LUMA - Complete Information | Electricity Global',
      description: isSpanish
        ? 'Información completa sobre LUMA en Puerto Rico'
        : 'Complete information about LUMA in Puerto Rico',
      type: 'website',
      locale: isSpanish ? 'es_ES' : 'en_US',
      url: `https://electricityglobal.net/${locale}/luma`,
      siteName: 'Electricity Global',
    },
  }
}

export default async function LumaPage({ params }: LumaPageProps) {
  const { locale } = await params
  const isSpanish = locale === 'es'

  const lumaInfo = {
    contact: {
      phone: '1-844-888-5862',
      email: 'info@lumaenergy.com',
      website: 'https://www.lumaenergy.com',
      customerPortal: 'https://miluma.lumapr.com/login',
      address: isSpanish 
        ? 'San Juan, Puerto Rico'
        : 'San Juan, Puerto Rico'
    },
    services: [
      {
        title: isSpanish ? 'Reportar Apagones' : 'Report Outages',
        description: isSpanish 
          ? 'Reporta interrupciones de servicio las 24 horas'
          : 'Report service interruptions 24/7',
        icon: AlertTriangle,
        color: 'text-red-600',
        bgColor: 'bg-red-50'
      },
      {
        title: isSpanish ? 'Facturación' : 'Billing',
        description: isSpanish 
          ? 'Consulta y paga tu factura de electricidad'
          : 'Check and pay your electricity bill',
        icon: Zap,
        color: 'text-blue-600',
        bgColor: 'bg-blue-50'
      },
      {
        title: isSpanish ? 'Servicio al Cliente' : 'Customer Service',
        description: isSpanish 
          ? 'Atención personalizada para clientes'
          : 'Personalized customer service',
        icon: Phone,
        color: 'text-green-600',
        bgColor: 'bg-green-50'
      },
      {
        title: isSpanish ? 'Estado del Sistema' : 'System Status',
        description: isSpanish 
          ? 'Información en tiempo real del sistema'
          : 'Real-time system information',
        icon: CheckCircle,
        color: 'text-purple-600',
        bgColor: 'bg-purple-50'
      }
    ],
    currentStatus: {
      status: isSpanish ? 'Operativo' : 'Operational',
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      description: isSpanish 
        ? 'El sistema eléctrico está funcionando normalmente'
        : 'The electrical system is operating normally'
    }
  }

  return (
    <div className="min-h-screen">
      <Navigation locale={locale} />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium mb-6">
              <Zap className="w-4 h-4 mr-2" />
              {isSpanish ? 'Compañía de Electricidad' : 'Electricity Company'}
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              {isSpanish ? 'LUMA Energy' : 'LUMA Energy'}
            </h1>
            
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              {isSpanish 
                ? 'La empresa responsable de la transmisión y distribución de electricidad en Puerto Rico'
                : 'The company responsible for electricity transmission and distribution in Puerto Rico'
              }
            </p>
          </div>
        </div>
      </section>

      {/* Current Status */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                {isSpanish ? 'Estado Actual del Sistema' : 'Current System Status'}
              </h2>
              <div className={`px-4 py-2 rounded-full ${lumaInfo.currentStatus.bgColor} ${lumaInfo.currentStatus.color} font-medium`}>
                {lumaInfo.currentStatus.status}
              </div>
            </div>
            
            <p className="text-gray-600 mb-6">
              {lumaInfo.currentStatus.description}
            </p>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">99.8%</div>
                <div className="text-sm text-gray-600">
                  {isSpanish ? 'Disponibilidad' : 'Availability'}
                </div>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">24/7</div>
                <div className="text-sm text-gray-600">
                  {isSpanish ? 'Monitoreo' : 'Monitoring'}
                </div>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-purple-600">1.5M+</div>
                <div className="text-sm text-gray-600">
                  {isSpanish ? 'Clientes' : 'Customers'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {isSpanish ? 'Servicios Principales' : 'Main Services'}
            </h2>
            <p className="text-xl text-gray-600">
              {isSpanish 
                ? 'Todo lo que necesitas saber sobre los servicios de LUMA'
                : 'Everything you need to know about LUMA services'
              }
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {lumaInfo.services.map((service, index) => {
              const Icon = service.icon
              return (
                <div key={index} className={`${service.bgColor} p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow duration-300`}>
                  <div className={`w-12 h-12 ${service.color} rounded-lg flex items-center justify-center mb-4`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {service.title}
                  </h3>
                  
                  <p className="text-gray-600 text-sm">
                    {service.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {isSpanish ? 'Información de Contacto' : 'Contact Information'}
            </h2>
            <p className="text-xl text-gray-600">
              {isSpanish 
                ? 'Cómo contactar a LUMA para cualquier consulta o emergencia'
                : 'How to contact LUMA for any inquiry or emergency'
              }
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {isSpanish ? 'Teléfono' : 'Phone'}
              </h3>
              <p className="text-blue-600 font-medium">
                {lumaInfo.contact.phone}
              </p>
              <p className="text-sm text-gray-600 mt-1">
                {isSpanish ? '24/7' : '24/7'}
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {isSpanish ? 'Email' : 'Email'}
              </h3>
              <p className="text-green-600 font-medium">
                {lumaInfo.contact.email}
              </p>
              <p className="text-sm text-gray-600 mt-1">
                {isSpanish ? 'Respuesta en 24h' : 'Response in 24h'}
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {isSpanish ? 'Ubicación' : 'Location'}
              </h3>
              <p className="text-purple-600 font-medium">
                {lumaInfo.contact.address}
              </p>
              <p className="text-sm text-gray-600 mt-1">
                {isSpanish ? 'Oficina Principal' : 'Main Office'}
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {isSpanish ? 'Horarios' : 'Hours'}
              </h3>
              <p className="text-orange-600 font-medium">
                {isSpanish ? 'Lun-Vie: 8AM-5PM' : 'Mon-Fri: 8AM-5PM'}
              </p>
              <p className="text-sm text-gray-600 mt-1">
                {isSpanish ? 'Emergencias 24/7' : 'Emergencies 24/7'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MiLUMA Portal */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-green-500 to-blue-600 rounded-2xl p-8 text-white text-center">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl font-bold mb-4">
                {isSpanish ? 'Portal MiLUMA' : 'MiLUMA Portal'}
              </h2>
              <p className="text-xl mb-6 opacity-90">
                {isSpanish 
                  ? 'Accede a tu cuenta de LUMA para pagar facturas, ver historial de consumo y gestionar tu servicio'
                  : 'Access your LUMA account to pay bills, view consumption history and manage your service'
                }
              </p>
                          <a 
              href={lumaInfo.contact.customerPortal}
              target="_blank"
              rel="noopener noreferrer"
              onClick={trackLumaClick}
              className="inline-flex items-center px-8 py-4 bg-white text-green-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors duration-200 shadow-lg"
            >
              <Zap className="w-5 h-5 mr-2" />
              {isSpanish ? 'Acceder a MiLUMA' : 'Access MiLUMA'}
            </a>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {isSpanish ? 'Acciones Rápidas' : 'Quick Actions'}
            </h2>
            <p className="text-xl text-gray-600">
              {isSpanish 
                ? 'Acceso directo a los servicios más utilizados'
                : 'Direct access to the most used services'
              }
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <a 
              href={`tel:${lumaInfo.contact.phone}`}
              className="bg-red-600 text-white p-6 rounded-xl hover:bg-red-700 transition-colors duration-200 text-center"
            >
              <AlertTriangle className="w-8 h-8 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">
                {isSpanish ? 'Reportar Apagón' : 'Report Outage'}
              </h3>
              <p className="text-red-100">
                {isSpanish ? 'Emergencia 24/7' : 'Emergency 24/7'}
              </p>
            </a>
            
            <a 
              href={lumaInfo.contact.customerPortal}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-600 text-white p-6 rounded-xl hover:bg-blue-700 transition-colors duration-200 text-center"
            >
              <Zap className="w-8 h-8 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">
                {isSpanish ? 'MiLUMA - Pagar Factura' : 'MiLUMA - Pay Bill'}
              </h3>
              <p className="text-blue-100">
                {isSpanish ? 'Portal oficial de clientes' : 'Official customer portal'}
              </p>
            </a>
            
            <a 
              href={`mailto:${lumaInfo.contact.email}`}
              className="bg-green-600 text-white p-6 rounded-xl hover:bg-green-700 transition-colors duration-200 text-center"
            >
              <Mail className="w-8 h-8 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">
                {isSpanish ? 'Contactar Soporte' : 'Contact Support'}
              </h3>
              <p className="text-green-100">
                {isSpanish ? 'Email directo' : 'Direct email'}
              </p>
            </a>
          </div>
        </div>
      </section>

      <Footer locale={locale} />
    </div>
  )
}
