'use client'

import { motion } from 'framer-motion'
import { Globe, MapPin, TrendingUp, Users } from 'lucide-react'

interface GlobalExpansionProps {
  locale: string
}

export default function GlobalExpansion({ locale }: GlobalExpansionProps) {
  const isSpanish = locale === 'es'

  const expansionPhases = [
    {
      phase: isSpanish ? 'Fase 1' : 'Phase 1',
      title: isSpanish ? 'Puerto Rico' : 'Puerto Rico',
      description: isSpanish 
        ? 'Lanzamiento inicial con información completa sobre LUMA, paneles solares y generadores'
        : 'Initial launch with complete information about LUMA, solar panels and generators',
      status: isSpanish ? 'En Progreso' : 'In Progress',
      icon: MapPin,
      color: 'bg-green-500'
    },
    {
      phase: isSpanish ? 'Fase 2' : 'Phase 2',
      title: isSpanish ? 'Estados Unidos' : 'United States',
      description: isSpanish 
        ? 'Expansión a los 50 estados con información localizada de energía'
        : 'Expansion to all 50 states with localized energy information',
      status: isSpanish ? 'Próximamente' : 'Coming Soon',
      icon: TrendingUp,
      color: 'bg-blue-500'
    },
    {
      phase: isSpanish ? 'Fase 3' : 'Phase 3',
      title: isSpanish ? 'América Latina' : 'Latin America',
      description: isSpanish 
        ? 'Cobertura completa de países latinoamericanos y sus sistemas de energía'
        : 'Complete coverage of Latin American countries and their energy systems',
      status: isSpanish ? 'Planificado' : 'Planned',
      icon: Globe,
      color: 'bg-purple-500'
    },
    {
      phase: isSpanish ? 'Fase 4' : 'Phase 4',
      title: isSpanish ? 'Global' : 'Global',
      description: isSpanish 
        ? 'Plataforma mundial con información de energía de todos los países'
        : 'Worldwide platform with energy information from all countries',
      status: isSpanish ? 'Visión' : 'Vision',
      icon: Users,
      color: 'bg-orange-500'
    }
  ]

  return (
    <section className="py-16 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-4"
          >
            <Globe className="w-4 h-4 mr-2" />
            {isSpanish ? 'Expansión Global' : 'Global Expansion'}
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
          >
            {isSpanish 
              ? 'Nuestra Visión Global'
              : 'Our Global Vision'
            }
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            {isSpanish
              ? 'Empezando en Puerto Rico, nos expandiremos para convertirnos en la plataforma de electricidad más completa del mundo'
              : 'Starting in Puerto Rico, we will expand to become the world\'s most comprehensive electricity platform'
            }
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {expansionPhases.map((phase, index) => {
            const Icon = phase.icon
            return (
              <motion.div
                key={phase.phase}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                className="relative"
              >
                <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 hover:shadow-xl transition-shadow duration-300">
                  {/* Phase Number */}
                  <div className="absolute -top-3 -left-3 w-8 h-8 bg-gray-900 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    {index + 1}
                  </div>
                  
                  {/* Icon */}
                  <div className={`w-12 h-12 ${phase.color} rounded-lg flex items-center justify-center mb-4`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  
                  {/* Content */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-500">
                        {phase.phase}
                      </span>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        phase.status === (isSpanish ? 'En Progreso' : 'In Progress') 
                          ? 'bg-green-100 text-green-700'
                          : phase.status === (isSpanish ? 'Próximamente' : 'Coming Soon')
                          ? 'bg-blue-100 text-blue-700'
                          : phase.status === (isSpanish ? 'Planificado' : 'Planned')
                          ? 'bg-purple-100 text-purple-700'
                          : 'bg-orange-100 text-orange-700'
                      }`}>
                        {phase.status}
                      </span>
                    </div>
                    
                    <h3 className="text-lg font-semibold text-gray-900">
                      {phase.title}
                    </h3>
                    
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {phase.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Global Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-16 bg-white rounded-2xl shadow-lg border border-gray-200 p-8"
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              {isSpanish ? 'Impacto Global Esperado' : 'Expected Global Impact'}
            </h3>
            <p className="text-gray-600">
              {isSpanish 
                ? 'Nuestros objetivos para los próximos años'
                : 'Our goals for the coming years'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">50+</div>
              <div className="text-sm text-gray-600">
                {isSpanish ? 'Estados' : 'States'}
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">100+</div>
              <div className="text-sm text-gray-600">
                {isSpanish ? 'Países' : 'Countries'}
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">1M+</div>
              <div className="text-sm text-gray-600">
                {isSpanish ? 'Usuarios' : 'Users'}
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600 mb-2">24/7</div>
              <div className="text-sm text-gray-600">
                {isSpanish ? 'Soporte' : 'Support'}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
