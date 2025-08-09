'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Calculator, Sun, DollarSign, TrendingUp, Zap, Home, Calendar, Battery } from 'lucide-react'
import { 
  trackCalculatorUsage, 
  trackSolarResults, 
  trackCalculatorFormInteraction,
  trackLocationSelection,
  trackElectricityRate,
  trackInstallerFinderClick,
  trackCalculatorStep
} from '@/lib/analytics'

interface QuickCalculatorProps {
  locale: string
}

interface CalculatorResults {
  systemSize: number
  solarCost: number
  monthlySavings: number
  annualSavings: number
  paybackYears: number
  energyProduction: number
  carbonOffset: number
  federalTaxCredit: number
  netCost: number
  roi: number
}

export default function QuickCalculator({ locale }: QuickCalculatorProps) {
  const isSpanish = locale === 'es'
  
  const [monthlyBill, setMonthlyBill] = useState('')
  const [roofSize, setRoofSize] = useState('')
  const [sunlightHours, setSunlightHours] = useState('5.5') // Puerto Rico average
  const [electricityRate, setElectricityRate] = useState('0.28') // Puerto Rico average rate
  const [results, setResults] = useState<CalculatorResults | null>(null)
  const [isCalculating, setIsCalculating] = useState(false)

  const calculateSavings = () => {
    const bill = parseFloat(monthlyBill)
    const roof = parseFloat(roofSize)
    const sunlight = parseFloat(sunlightHours)
    const rate = parseFloat(electricityRate)
    
    if (bill && roof && sunlight && rate) {
      setIsCalculating(true)
      
      // Simulate calculation delay for better UX
      setTimeout(() => {
        // More accurate solar calculations
        const monthlyKwh = bill / rate // Monthly kWh usage
        const annualKwh = monthlyKwh * 12 // Annual kWh usage
        
        // System sizing (typically 80-90% of current usage)
        const systemSize = Math.min(roof * 0.15, annualKwh * 0.85 / (sunlight * 365 * 0.75))
        
        // Energy production (kWh per year)
        const energyProduction = systemSize * sunlight * 365 * 0.75 // 75% efficiency
        
        // System cost ($3.50 per watt average in Puerto Rico)
        const solarCost = systemSize * 1000 * 3.5
        
        // Federal tax credit (30%)
        const federalTaxCredit = solarCost * 0.30
        
        // Net cost after tax credit
        const netCost = solarCost - federalTaxCredit
        
        // Monthly savings (based on energy production)
        const monthlySavings = (energyProduction / 12) * rate
        
        // Annual savings
        const annualSavings = monthlySavings * 12
        
        // Payback period
        const paybackYears = netCost / annualSavings
        
        // ROI percentage
        const roi = ((annualSavings * 25) - netCost) / netCost * 100 // 25-year lifetime
        
        // Carbon offset (lbs CO2 per year)
        const carbonOffset = energyProduction * 0.92 // 0.92 lbs CO2 per kWh

        setResults({
          systemSize,
          solarCost,
          monthlySavings,
          annualSavings,
          paybackYears,
          energyProduction,
          carbonOffset,
          federalTaxCredit,
          netCost,
          roi
        })
        
        setIsCalculating(false)
        
        // Track analytics
        trackCalculatorUsage(bill, roof)
        trackSolarResults(annualSavings, paybackYears, systemSize, netCost)
      }, 1500)
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatNumber = (num: number, decimals = 1) => {
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 0,
      maximumFractionDigits: decimals
    }).format(num)
  }

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-6">
            <Calculator className="w-8 h-8 text-green-600" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            {isSpanish ? 'Calculadora de Ahorro Solar' : 'Solar Savings Calculator'}
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {isSpanish 
              ? 'Descubre cuánto puedes ahorrar con energía solar en Puerto Rico'
              : 'Discover how much you can save with solar energy in Puerto Rico'
            }
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Calculator Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-gray-50 rounded-2xl p-8"
          >
            <h3 className="text-xl font-semibold text-gray-900 mb-6">
              {isSpanish ? 'Información de tu Hogar' : 'Your Home Information'}
            </h3>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {isSpanish ? 'Factura Eléctrica Mensual' : 'Monthly Electric Bill'}
                </label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="number"
                    value={monthlyBill}
                    onChange={(e) => {
                      setMonthlyBill(e.target.value)
                      if (e.target.value) {
                        trackCalculatorFormInteraction('monthly_bill', e.target.value)
                      }
                    }}
                    placeholder={isSpanish ? "Ej: 150" : "e.g., 150"}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {isSpanish ? 'Tamaño del Techo (pies²)' : 'Roof Size (sq ft)'}
                </label>
                <div className="relative">
                  <Home className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="number"
                    value={roofSize}
                    onChange={(e) => {
                      setRoofSize(e.target.value)
                      if (e.target.value) {
                        trackCalculatorFormInteraction('roof_size', e.target.value)
                      }
                    }}
                    placeholder={isSpanish ? "Ej: 1000" : "e.g., 1000"}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {isSpanish ? 'Horas de Sol Promedio' : 'Average Sunlight Hours'}
                </label>
                <div className="relative">
                  <Sun className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <select
                    value={sunlightHours}
                    onChange={(e) => {
                      setSunlightHours(e.target.value)
                      const location = e.target.options[e.target.selectedIndex].text
                      trackLocationSelection(location, parseFloat(e.target.value))
                    }}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    <option value="5.5">{isSpanish ? 'San Juan (5.5 horas)' : 'San Juan (5.5 hours)'}</option>
                    <option value="5.8">{isSpanish ? 'Ponce (5.8 horas)' : 'Ponce (5.8 hours)'}</option>
                    <option value="5.2">{isSpanish ? 'Mayagüez (5.2 horas)' : 'Mayagüez (5.2 hours)'}</option>
                    <option value="5.0">{isSpanish ? 'Arecibo (5.0 horas)' : 'Arecibo (5.0 hours)'}</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {isSpanish ? 'Tarifa Eléctrica (por kWh)' : 'Electricity Rate (per kWh)'}
                </label>
                <div className="relative">
                  <Zap className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="number"
                    step="0.01"
                    value={electricityRate}
                    onChange={(e) => {
                      setElectricityRate(e.target.value)
                      if (e.target.value) {
                        trackElectricityRate(parseFloat(e.target.value))
                      }
                    }}
                    placeholder="0.28"
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
              </div>

              <button
                onClick={() => {
                  trackCalculatorStep('calculation_started')
                  calculateSavings()
                }}
                disabled={!monthlyBill || !roofSize || isCalculating}
                className="w-full bg-green-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors duration-200 flex items-center justify-center"
              >
                {isCalculating ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    {isSpanish ? 'Calculando...' : 'Calculating...'}
                  </>
                ) : (
                  <>
                    <Calculator className="w-5 h-5 mr-2" />
                    {isSpanish ? 'Calcular Ahorros' : 'Calculate Savings'}
                  </>
                )}
              </button>
            </div>
          </motion.div>

          {/* Results */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            {results ? (
              <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-lg">
                <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                  <TrendingUp className="w-6 h-6 text-green-600 mr-2" />
                  {isSpanish ? 'Resultados de tu Sistema Solar' : 'Your Solar System Results'}
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* System Size */}
                  <div className="bg-blue-50 rounded-lg p-4">
                    <div className="flex items-center mb-2">
                      <Battery className="w-5 h-5 text-blue-600 mr-2" />
                      <span className="text-sm font-medium text-blue-800">
                        {isSpanish ? 'Tamaño del Sistema' : 'System Size'}
                      </span>
                    </div>
                    <p className="text-2xl font-bold text-blue-900">
                      {formatNumber(results.systemSize)} kW
                    </p>
                  </div>

                  {/* Net Cost */}
                  <div className="bg-green-50 rounded-lg p-4">
                    <div className="flex items-center mb-2">
                      <DollarSign className="w-5 h-5 text-green-600 mr-2" />
                      <span className="text-sm font-medium text-green-800">
                        {isSpanish ? 'Costo Neto' : 'Net Cost'}
                      </span>
                    </div>
                    <p className="text-2xl font-bold text-green-900">
                      {formatCurrency(results.netCost)}
                    </p>
                    <p className="text-xs text-green-700">
                      {isSpanish ? 'Después del crédito fiscal' : 'After tax credit'}
                    </p>
                  </div>

                  {/* Monthly Savings */}
                  <div className="bg-yellow-50 rounded-lg p-4">
                    <div className="flex items-center mb-2">
                      <TrendingUp className="w-5 h-5 text-yellow-600 mr-2" />
                      <span className="text-sm font-medium text-yellow-800">
                        {isSpanish ? 'Ahorro Mensual' : 'Monthly Savings'}
                      </span>
                    </div>
                    <p className="text-2xl font-bold text-yellow-900">
                      {formatCurrency(results.monthlySavings)}
                    </p>
                  </div>

                  {/* Annual Savings */}
                  <div className="bg-purple-50 rounded-lg p-4">
                    <div className="flex items-center mb-2">
                      <Calendar className="w-5 h-5 text-purple-600 mr-2" />
                      <span className="text-sm font-medium text-purple-800">
                        {isSpanish ? 'Ahorro Anual' : 'Annual Savings'}
                      </span>
                    </div>
                    <p className="text-2xl font-bold text-purple-900">
                      {formatCurrency(results.annualSavings)}
                    </p>
                  </div>
                </div>

                {/* Key Metrics */}
                <div className="mt-6 space-y-4">
                  <div className="flex justify-between items-center py-3 border-b border-gray-200">
                    <span className="text-gray-600">
                      {isSpanish ? 'Período de Recuperación' : 'Payback Period'}
                    </span>
                    <span className="font-semibold text-gray-900">
                      {formatNumber(results.paybackYears)} {isSpanish ? 'años' : 'years'}
                    </span>
                  </div>
                  
                  <div className="flex justify-between items-center py-3 border-b border-gray-200">
                    <span className="text-gray-600">
                      {isSpanish ? 'Producción Anual' : 'Annual Production'}
                    </span>
                    <span className="font-semibold text-gray-900">
                      {formatNumber(results.energyProduction)} kWh
                    </span>
                  </div>
                  
                  <div className="flex justify-between items-center py-3 border-b border-gray-200">
                    <span className="text-gray-600">
                      {isSpanish ? 'Reducción de CO₂' : 'CO₂ Reduction'}
                    </span>
                    <span className="font-semibold text-gray-900">
                      {formatNumber(results.carbonOffset)} lbs/año
                    </span>
                  </div>
                  
                  <div className="flex justify-between items-center py-3">
                    <span className="text-gray-600">
                      {isSpanish ? 'ROI (25 años)' : 'ROI (25 years)'}
                    </span>
                    <span className="font-semibold text-green-600">
                      {formatNumber(results.roi)}%
                    </span>
                  </div>
                </div>

                {/* Call to Action */}
                <div className="mt-6 p-4 bg-green-50 rounded-lg">
                  <p className="text-sm text-green-800 text-center">
                    {isSpanish 
                      ? '¿Listo para ahorrar? Conecta con instaladores solares certificados.'
                      : 'Ready to save? Connect with certified solar installers.'
                    }
                  </p>
                  <button 
                    onClick={trackInstallerFinderClick}
                    className="w-full mt-3 bg-green-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-green-700 transition-colors duration-200"
                  >
                    {isSpanish ? 'Encontrar Instaladores' : 'Find Installers'}
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-gray-50 rounded-2xl p-8 text-center">
                <Sun className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  {isSpanish ? 'Calcula tus Ahorros Solares' : 'Calculate Your Solar Savings'}
                </h3>
                <p className="text-gray-600">
                  {isSpanish 
                    ? 'Ingresa tu información para ver cuánto puedes ahorrar con energía solar.'
                    : 'Enter your information to see how much you can save with solar energy.'
                  }
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
