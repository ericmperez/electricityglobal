'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Calculator, 
  DollarSign, 
  Zap, 
  Globe, 
  Smartphone,
  Eye,
  MousePointer
} from 'lucide-react'

interface AnalyticsData {
  pageViews: number
  uniqueVisitors: number
  calculatorUsage: number
  conversions: number
  averageSavings: number
  topLocations: Array<{ location: string; count: number }>
  deviceBreakdown: Array<{ device: string; percentage: number }>
  conversionRate: number
}

interface AnalyticsDashboardProps {
  locale: string
}

export default function AnalyticsDashboard({ locale }: AnalyticsDashboardProps) {
  const isSpanish = locale === 'es'
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData>({
    pageViews: 0,
    uniqueVisitors: 0,
    calculatorUsage: 0,
    conversions: 0,
    averageSavings: 0,
    topLocations: [],
    deviceBreakdown: [],
    conversionRate: 0
  })
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate loading analytics data
    const loadAnalytics = async () => {
      setIsLoading(true)
      
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Mock data - in real app, this would come from Google Analytics API
      setAnalyticsData({
        pageViews: 1247,
        uniqueVisitors: 892,
        calculatorUsage: 156,
        conversions: 23,
        averageSavings: 2847,
        topLocations: [
          { location: 'San Juan', count: 45 },
          { location: 'Ponce', count: 32 },
          { location: 'Mayagüez', count: 28 },
          { location: 'Arecibo', count: 19 }
        ],
        deviceBreakdown: [
          { device: 'Mobile', percentage: 68 },
          { device: 'Desktop', percentage: 28 },
          { device: 'Tablet', percentage: 4 }
        ],
        conversionRate: 14.7
      })
      
      setIsLoading(false)
    }

    loadAnalytics()
  }, [])

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('en-US').format(num)
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  if (isLoading) {
    return (
      <div className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
            <p className="text-gray-600">
              {isSpanish ? 'Cargando datos de analytics...' : 'Loading analytics data...'}
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-6">
            <BarChart3 className="w-8 h-8 text-green-600" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            {isSpanish ? 'Dashboard de Analytics' : 'Analytics Dashboard'}
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {isSpanish 
              ? 'Métricas en tiempo real de Electricity Global'
              : 'Real-time metrics for Electricity Global'
            }
          </p>
        </motion.div>

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  {isSpanish ? 'Vistas de Página' : 'Page Views'}
                </p>
                <p className="text-2xl font-bold text-gray-900">
                  {formatNumber(analyticsData.pageViews)}
                </p>
              </div>
              <Eye className="w-8 h-8 text-blue-600" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  {isSpanish ? 'Visitantes Únicos' : 'Unique Visitors'}
                </p>
                <p className="text-2xl font-bold text-gray-900">
                  {formatNumber(analyticsData.uniqueVisitors)}
                </p>
              </div>
              <Users className="w-8 h-8 text-green-600" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  {isSpanish ? 'Uso de Calculadora' : 'Calculator Usage'}
                </p>
                <p className="text-2xl font-bold text-gray-900">
                  {formatNumber(analyticsData.calculatorUsage)}
                </p>
              </div>
              <Calculator className="w-8 h-8 text-purple-600" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  {isSpanish ? 'Tasa de Conversión' : 'Conversion Rate'}
                </p>
                <p className="text-2xl font-bold text-gray-900">
                  {analyticsData.conversionRate}%
                </p>
              </div>
              <TrendingUp className="w-8 h-8 text-orange-600" />
            </div>
          </motion.div>
        </div>

        {/* Detailed Metrics */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Top Locations */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <Globe className="w-5 h-5 text-blue-600 mr-2" />
              {isSpanish ? 'Ubicaciones Principales' : 'Top Locations'}
            </h3>
            <div className="space-y-3">
              {analyticsData.topLocations.map((location, index) => (
                <div key={location.location} className="flex items-center justify-between">
                  <span className="text-gray-700">{location.location}</span>
                  <div className="flex items-center">
                    <div className="w-24 bg-gray-200 rounded-full h-2 mr-3">
                      <div 
                        className="bg-blue-600 h-2 rounded-full"
                        style={{ width: `${(location.count / analyticsData.topLocations[0].count) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium text-gray-900">{location.count}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Device Breakdown */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <Smartphone className="w-5 h-5 text-green-600 mr-2" />
              {isSpanish ? 'Dispositivos' : 'Device Breakdown'}
            </h3>
            <div className="space-y-3">
              {analyticsData.deviceBreakdown.map((device) => (
                <div key={device.device} className="flex items-center justify-between">
                  <span className="text-gray-700">{device.device}</span>
                  <div className="flex items-center">
                    <div className="w-24 bg-gray-200 rounded-full h-2 mr-3">
                      <div 
                        className="bg-green-600 h-2 rounded-full"
                        style={{ width: `${device.percentage}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium text-gray-900">{device.percentage}%</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Conversion Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-8 bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-8 border border-green-200"
        >
          <h3 className="text-xl font-semibold text-gray-900 mb-6 text-center">
            {isSpanish ? 'Métricas de Conversión' : 'Conversion Metrics'}
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">
                {formatNumber(analyticsData.conversions)}
              </div>
              <p className="text-gray-600">
                {isSpanish ? 'Conversiones Totales' : 'Total Conversions'}
              </p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">
                {formatCurrency(analyticsData.averageSavings)}
              </div>
              <p className="text-gray-600">
                {isSpanish ? 'Ahorro Promedio' : 'Average Savings'}
              </p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">
                {analyticsData.conversionRate}%
              </div>
              <p className="text-gray-600">
                {isSpanish ? 'Tasa de Conversión' : 'Conversion Rate'}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}



