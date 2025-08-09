// Analytics utility functions
declare global {
  interface Window {
    gtag: (...args: unknown[]) => void
  }
}

export const GA_TRACKING_ID = process.env.NEXT_PUBLIC_GA_ID || 'G-XXXXXXXXXX'

// Track page views
export const pageview = (url: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('config', GA_TRACKING_ID, {
      page_location: url,
    })
  }
}

// Track custom events
export const event = ({ action, category, label, value }: {
  action: string
  category: string
  label?: string
  value?: number
}) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', action, {
      event_category: category,
      event_label: label,
      value: value,
    })
  }
}

// Enhanced calculator tracking
export const trackCalculatorUsage = (monthlyBill: number, roofSize: number) => {
  event({
    action: 'calculator_used',
    category: 'engagement',
    label: `bill_${monthlyBill}_roof_${roofSize}`,
    value: 1
  })
}

// Track calculator form interactions
export const trackCalculatorFormInteraction = (field: string, value: string) => {
  event({
    action: 'calculator_form_interaction',
    category: 'engagement',
    label: `${field}_${value}`,
    value: 1
  })
}

// Track calculator results with detailed metrics
export const trackSolarResults = (savings: number, paybackYears: number, systemSize: number, netCost: number) => {
  event({
    action: 'solar_calculation_completed',
    category: 'conversion',
    label: `savings_${savings}_payback_${paybackYears}_system_${systemSize}`,
    value: savings
  })
  
  // Track high-value calculations
  if (savings > 2000) {
    event({
      action: 'high_value_calculation',
      category: 'conversion',
      label: `high_savings_${savings}`,
      value: savings
    })
  }
  
  // Track quick payback periods
  if (paybackYears < 7) {
    event({
      action: 'quick_payback_calculation',
      category: 'conversion',
      label: `quick_payback_${paybackYears}`,
      value: paybackYears
    })
  }
}

// Track calculator step completion
export const trackCalculatorStep = (step: string) => {
  event({
    action: 'calculator_step_completed',
    category: 'engagement',
    label: step,
    value: 1
  })
}

// Track location selection
export const trackLocationSelection = (location: string, sunlightHours: number) => {
  event({
    action: 'location_selected',
    category: 'engagement',
    label: `${location}_${sunlightHours}hours`,
    value: sunlightHours
  })
}

// Track electricity rate input
export const trackElectricityRate = (rate: number) => {
  event({
    action: 'electricity_rate_entered',
    category: 'engagement',
    label: `rate_${rate}`,
    value: rate
  })
}

// Track LUMA portal clicks
export const trackLumaClick = () => {
  event({
    action: 'luma_portal_click',
    category: 'engagement',
    label: 'luma_portal'
  })
}

// Track language switches
export const trackLanguageSwitch = (language: string) => {
  event({
    action: 'language_switch',
    category: 'engagement',
    label: language
  })
}

// Track company inquiries
export const trackCompanyInquiry = (companyName: string) => {
  event({
    action: 'company_inquiry',
    category: 'lead_generation',
    label: companyName
  })
}

// Track installer finder clicks
export const trackInstallerFinderClick = () => {
  event({
    action: 'installer_finder_click',
    category: 'lead_generation',
    label: 'calculator_installer_finder'
  })
}

// Track page engagement
export const trackPageEngagement = (page: string, timeSpent: number) => {
  event({
    action: 'page_engagement',
    category: 'engagement',
    label: page,
    value: timeSpent
  })
}

// Track scroll depth
export const trackScrollDepth = (depth: number) => {
  event({
    action: 'scroll_depth',
    category: 'engagement',
    label: `${depth}%`,
    value: depth
  })
}

// Track form abandonment
export const trackFormAbandonment = (formType: string, step: string) => {
  event({
    action: 'form_abandonment',
    category: 'engagement',
    label: `${formType}_${step}`,
    value: 1
  })
}

// Track conversion funnel
export const trackConversionFunnel = (step: string, value?: number) => {
  event({
    action: 'conversion_funnel',
    category: 'conversion',
    label: step,
    value: value || 1
  })
}

// Track user demographics (if available)
export const trackUserDemographics = (location: string, device: string) => {
  event({
    action: 'user_demographics',
    category: 'user',
    label: `${location}_${device}`,
    value: 1
  })
}

// Track performance metrics
export const trackPerformance = (metric: string, value: number) => {
  event({
    action: 'performance_metric',
    category: 'performance',
    label: metric,
    value: value
  })
}

// Track error events
export const trackError = (errorType: string, errorMessage: string) => {
  event({
    action: 'error_occurred',
    category: 'error',
    label: `${errorType}_${errorMessage}`,
    value: 1
  })
}

// Track social sharing
export const trackSocialShare = (platform: string, content: string) => {
  event({
    action: 'social_share',
    category: 'engagement',
    label: `${platform}_${content}`,
    value: 1
  })
}

// Track email signups
export const trackEmailSignup = (source: string) => {
  event({
    action: 'email_signup',
    category: 'lead_generation',
    label: source,
    value: 1
  })
}

// Track phone number clicks
export const trackPhoneClick = (phoneNumber: string) => {
  event({
    action: 'phone_click',
    category: 'lead_generation',
    label: phoneNumber,
    value: 1
  })
}

// Track external link clicks
export const trackExternalLink = (url: string, linkText: string) => {
  event({
    action: 'external_link_click',
    category: 'engagement',
    label: `${linkText}_${url}`,
    value: 1
  })
}
