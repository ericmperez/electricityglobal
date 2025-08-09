import type { Metadata } from 'next'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import BlogImage from '@/components/BlogImage'
import { Calendar, Clock, User, ArrowLeft, Share2, BookOpen } from 'lucide-react'
import Link from 'next/link'

interface BlogArticlePageProps {
  params: Promise<{ locale: string; slug: string }>
}

export async function generateMetadata({ params }: BlogArticlePageProps): Promise<Metadata> {
  const { locale, slug } = await params
  const isSpanish = locale === 'es'
  
  // Find the blog post based on slug
  const blogPost = getBlogPost(slug, isSpanish)
  
  if (!blogPost) {
    return {
      title: isSpanish ? 'Artículo no encontrado' : 'Article not found',
    }
  }
  
  return {
    title: `${blogPost.title} | Electricity Global`,
    description: blogPost.excerpt,
    keywords: blogPost.keywords,
    openGraph: {
      title: blogPost.title,
      description: blogPost.excerpt,
      url: `https://electricglobal.info/${locale}/blog/${slug}`,
      siteName: 'Electricity Global',
      locale: locale,
      type: 'article',
      images: [
        {
          url: blogPost.image,
          width: 800,
          height: 400,
          alt: blogPost.title,
        },
      ],
    },
    alternates: {
      canonical: `https://electricglobal.info/${locale}/blog/${slug}`,
      languages: {
        'es': `https://electricglobal.info/es/blog/${slug}`,
        'en': `https://electricglobal.info/en/blog/${slug}`,
      },
    },
  }
}

// Blog post data
function getBlogPost(slug: string, isSpanish: boolean) {
  const blogPosts = [
    {
      slug: isSpanish ? 'guia-paneles-solares-puerto-rico' : 'complete-guide-solar-panels-puerto-rico',
      title: isSpanish 
        ? 'Guía Completa: Cómo Ahorrar Dinero con Paneles Solares en Puerto Rico'
        : 'Complete Guide: How to Save Money with Solar Panels in Puerto Rico',
      excerpt: isSpanish
        ? 'Descubre todo lo que necesitas saber sobre la instalación de paneles solares, costos, ahorros y beneficios en Puerto Rico.'
        : 'Discover everything you need to know about solar panel installation, costs, savings, and benefits in Puerto Rico.',
      author: 'Electricity Global Team',
      date: '2024-08-08',
      readTime: '8 min',
      category: isSpanish ? 'Guías' : 'Guides',
      image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&h=400&fit=crop&crop=center',
      keywords: isSpanish 
        ? 'paneles solares, energía solar, Puerto Rico, ahorro dinero, instalación solar'
        : 'solar panels, solar energy, Puerto Rico, money savings, solar installation',
      content: isSpanish ? `
        <h2>¿Por qué Instalar Paneles Solares en Puerto Rico?</h2>
        <p>Puerto Rico es uno de los mejores lugares del mundo para la energía solar. Con más de 300 días de sol al año y tarifas eléctricas entre las más altas de Estados Unidos, la instalación de paneles solares puede ser una de las mejores inversiones que hagas para tu hogar o negocio.</p>
        
        <h3>Beneficios Financieros</h3>
        <ul>
          <li><strong>Ahorro Mensual:</strong> Reduce tu factura eléctrica hasta en un 90%</li>
          <li><strong>Crédito Fiscal Federal:</strong> Recupera el 30% del costo total</li>
          <li><strong>Valor de Propiedad:</strong> Aumenta el valor de tu casa</li>
          <li><strong>Protección contra Aumentos:</strong> Protege tu presupuesto de futuros aumentos de LUMA</li>
        </ul>
        
        <h3>Beneficios Ambientales</h3>
        <p>Al instalar paneles solares, no solo ahorras dinero, sino que también:</p>
        <ul>
          <li>Reduces tu huella de carbono</li>
          <li>Ayudas a combatir el cambio climático</li>
          <li>Contribuyes a un futuro más sostenible</li>
          <li>Mejoras la calidad del aire en Puerto Rico</li>
        </ul>
        
        <h2>¿Cuánto Cuesta Instalar Paneles Solares?</h2>
        <p>El costo de instalación varía según el tamaño del sistema, pero en promedio:</p>
        <ul>
          <li><strong>Sistema Residencial:</strong> $15,000 - $25,000</li>
          <li><strong>Después del Crédito Fiscal:</strong> $10,500 - $17,500</li>
          <li><strong>Ahorro Anual:</strong> $2,000 - $4,000</li>
          <li><strong>Período de Recuperación:</strong> 3-7 años</li>
        </ul>
        
        <h3>Factores que Afectan el Costo</h3>
        <ul>
          <li>Tamaño del sistema (kWh de consumo)</li>
          <li>Calidad de los paneles</li>
          <li>Complejidad de la instalación</li>
          <li>Ubicación en Puerto Rico</li>
        </ul>
        
        <h2>Proceso de Instalación</h2>
        <h3>Paso 1: Evaluación Inicial</h3>
        <p>Un instalador certificado evaluará tu consumo eléctrico, el espacio disponible en tu techo y las condiciones específicas de tu propiedad.</p>
        
        <h3>Paso 2: Diseño del Sistema</h3>
        <p>Se diseña un sistema personalizado que maximice la producción de energía y se adapte a tu presupuesto.</p>
        
        <h3>Paso 3: Permisos y Trámites</h3>
        <p>El instalador se encarga de todos los permisos necesarios con LUMA y el municipio.</p>
        
        <h3>Paso 4: Instalación</h3>
        <p>La instalación típicamente toma 1-3 días, dependiendo del tamaño del sistema.</p>
        
        <h3>Paso 5: Activación</h3>
        <p>LUMA aprueba la conexión y tu sistema comienza a generar energía.</p>
        
        <h2>Mantenimiento y Garantías</h2>
        <p>Los paneles solares requieren muy poco mantenimiento:</p>
        <ul>
          <li><strong>Limpieza:</strong> 2-4 veces al año</li>
          <li><strong>Inspección:</strong> Anual</li>
          <li><strong>Garantía de Paneles:</strong> 25 años</li>
          <li><strong>Garantía de Inversor:</strong> 10-15 años</li>
        </ul>
        
        <h2>Conclusión</h2>
        <p>Instalar paneles solares en Puerto Rico es una inversión inteligente que te permitirá ahorrar dinero, proteger el medio ambiente y aumentar el valor de tu propiedad. Con los incentivos fiscales disponibles y los altos costos de electricidad, el período de recuperación es más corto que nunca.</p>
        
        <p>¿Estás listo para comenzar tu transición a la energía solar? Contacta con instaladores certificados en tu área para obtener una evaluación gratuita.</p>
      ` : `
        <h2>Why Install Solar Panels in Puerto Rico?</h2>
        <p>Puerto Rico is one of the best places in the world for solar energy. With more than 300 sunny days per year and some of the highest electricity rates in the United States, installing solar panels can be one of the best investments you make for your home or business.</p>
        
        <h3>Financial Benefits</h3>
        <ul>
          <li><strong>Monthly Savings:</strong> Reduce your electric bill by up to 90%</li>
          <li><strong>Federal Tax Credit:</strong> Recover 30% of the total cost</li>
          <li><strong>Property Value:</strong> Increase your home's value</li>
          <li><strong>Protection from Rate Hikes:</strong> Protect your budget from future LUMA increases</li>
        </ul>
        
        <h3>Environmental Benefits</h3>
        <p>By installing solar panels, you not only save money but also:</p>
        <ul>
          <li>Reduce your carbon footprint</li>
          <li>Help combat climate change</li>
          <li>Contribute to a more sustainable future</li>
          <li>Improve air quality in Puerto Rico</li>
        </ul>
        
        <h2>How Much Does Solar Panel Installation Cost?</h2>
        <p>Installation costs vary depending on system size, but on average:</p>
        <ul>
          <li><strong>Residential System:</strong> $15,000 - $25,000</li>
          <li><strong>After Tax Credit:</strong> $10,500 - $17,500</li>
          <li><strong>Annual Savings:</strong> $2,000 - $4,000</li>
          <li><strong>Payback Period:</strong> 3-7 years</li>
        </ul>
        
        <h3>Factors Affecting Cost</h3>
        <ul>
          <li>System size (kWh consumption)</li>
          <li>Panel quality</li>
          <li>Installation complexity</li>
          <li>Location in Puerto Rico</li>
        </ul>
        
        <h2>Installation Process</h2>
        <h3>Step 1: Initial Assessment</h3>
        <p>A certified installer will evaluate your electricity consumption, available roof space, and specific property conditions.</p>
        
        <h3>Step 2: System Design</h3>
        <p>A personalized system is designed to maximize energy production and fit your budget.</p>
        
        <h3>Step 3: Permits and Paperwork</h3>
        <p>The installer handles all necessary permits with LUMA and the municipality.</p>
        
        <h3>Step 4: Installation</h3>
        <p>Installation typically takes 1-3 days, depending on system size.</p>
        
        <h3>Step 5: Activation</h3>
        <p>LUMA approves the connection and your system begins generating energy.</p>
        
        <h2>Maintenance and Warranties</h2>
        <p>Solar panels require very little maintenance:</p>
        <ul>
          <li><strong>Cleaning:</strong> 2-4 times per year</li>
          <li><strong>Inspection:</strong> Annual</li>
          <li><strong>Panel Warranty:</strong> 25 years</li>
          <li><strong>Inverter Warranty:</strong> 10-15 years</li>
        </ul>
        
        <h2>Conclusion</h2>
        <p>Installing solar panels in Puerto Rico is a smart investment that will save you money, protect the environment, and increase your property value. With available tax incentives and high electricity costs, the payback period is shorter than ever.</p>
        
        <p>Ready to start your transition to solar energy? Contact certified installers in your area for a free assessment.</p>
      `
    },
    {
      slug: isSpanish ? 'luma-vs-solar-comparison' : 'luma-vs-solar-comparison',
      title: isSpanish 
        ? 'LUMA vs Energía Solar: Comparación de Costos 2024'
        : 'LUMA vs Solar Energy: Cost Comparison 2024',
      excerpt: isSpanish
        ? 'Análisis detallado de los costos de LUMA versus la energía solar, incluyendo tarifas actuales y proyecciones futuras.'
        : 'Detailed analysis of LUMA costs versus solar energy, including current rates and future projections.',
      author: 'Electricity Global Team',
      date: '2024-08-07',
      readTime: '6 min',
      category: isSpanish ? 'Análisis' : 'Analysis',
      image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&h=400&fit=crop&crop=center',
      keywords: isSpanish 
        ? 'LUMA, energía solar, comparación costos, tarifas eléctricas, Puerto Rico'
        : 'LUMA, solar energy, cost comparison, electricity rates, Puerto Rico',
      content: isSpanish ? `
        <h2>LUMA vs Energía Solar: ¿Cuál es Más Económica?</h2>
        <p>En Puerto Rico, la decisión entre continuar con LUMA o instalar paneles solares es cada vez más clara. Con tarifas eléctricas que siguen aumentando y la tecnología solar más accesible que nunca, analicemos los números reales.</p>
        
        <h3>Costos Actuales de LUMA</h3>
        <p>Las tarifas de LUMA en 2024:</p>
        <ul>
          <li><strong>Tarifa Residencial:</strong> $0.28 por kWh</li>
          <li><strong>Cargo por Demanda:</strong> $8.50 por kW</li>
          <li><strong>Cargos Adicionales:</strong> $15-25 por mes</li>
          <li><strong>Total Promedio:</strong> $150-300 por mes</li>
        </ul>
        
        <h3>Proyecciones Futuras</h3>
        <p>Se espera que las tarifas de LUMA continúen aumentando:</p>
        <ul>
          <li><strong>2024:</strong> $0.28/kWh</li>
          <li><strong>2025:</strong> $0.32/kWh (proyección)</li>
          <li><strong>2026:</strong> $0.36/kWh (proyección)</li>
          <li><strong>2027:</strong> $0.40/kWh (proyección)</li>
        </ul>
        
        <h2>Costos de Energía Solar</h2>
        <h3>Inversión Inicial</h3>
        <ul>
          <li><strong>Sistema 5kW:</strong> $17,500</li>
          <li><strong>Crédito Fiscal (30%):</strong> -$5,250</li>
          <li><strong>Costo Neto:</strong> $12,250</li>
        </ul>
        
        <h3>Costos Operativos</h3>
        <ul>
          <li><strong>Mantenimiento:</strong> $200/año</li>
          <li><strong>Seguro:</strong> $100/año</li>
          <li><strong>Total Anual:</strong> $300</li>
        </ul>
        
        <h2>Comparación Financiera</h2>
        <h3>Escenario: Hogar con Consumo de 800 kWh/mes</h3>
        
        <h4>Con LUMA (25 años)</h4>
        <ul>
          <li><strong>Año 1:</strong> $2,688</li>
          <li><strong>Año 10:</strong> $3,840</li>
          <li><strong>Año 25:</strong> $5,760</li>
          <li><strong>Total 25 años:</strong> $107,520</li>
        </ul>
        
        <h4>Con Energía Solar (25 años)</h4>
        <ul>
          <li><strong>Inversión Inicial:</strong> $12,250</li>
          <li><strong>Costos Operativos:</strong> $7,500</li>
          <li><strong>Total 25 años:</strong> $19,750</li>
          <li><strong>Ahorro Total:</strong> $87,770</li>
        </ul>
        
        <h2>Factores Adicionales</h2>
        <h3>Ventajas de la Energía Solar</h3>
        <ul>
          <li><strong>Independencia Energética:</strong> No dependes de la red</li>
          <li><strong>Protección contra Apagones:</strong> Con baterías</li>
          <li><strong>Valor de Propiedad:</strong> Aumenta 3-4%</li>
          <li><strong>Beneficios Ambientales:</strong> Cero emisiones</li>
        </ul>
        
        <h3>Desventajas de LUMA</h3>
        <ul>
          <li><strong>Apagones Frecuentes:</strong> Vulnerabilidad del sistema</li>
          <li><strong>Aumentos Constantes:</strong> Sin control sobre tarifas</li>
          <li><strong>Dependencia:</strong> Total dependencia de la red</li>
          <li><strong>Impacto Ambiental:</strong> Combustibles fósiles</li>
        </ul>
        
        <h2>Conclusión</h2>
        <p>La energía solar es claramente la opción más económica a largo plazo. Con un ahorro potencial de más de $87,000 en 25 años, la inversión inicial se paga por sí misma en menos de 5 años.</p>
        
                 <p>Además de los beneficios financieros, la energía solar te proporciona independencia energética y contribuye a un futuro más sostenible para Puerto Rico.</p>
       ` : `
         <h2>LUMA vs Solar Energy: Which is More Economical?</h2>
         <p>In Puerto Rico, the decision between continuing with LUMA or installing solar panels is becoming increasingly clear. With electricity rates continuing to rise and solar technology more accessible than ever, let's analyze the real numbers.</p>
         
         <h3>Current LUMA Costs</h3>
         <p>LUMA rates in 2024:</p>
         <ul>
           <li><strong>Residential Rate:</strong> $0.28 per kWh</li>
           <li><strong>Demand Charge:</strong> $8.50 per kW</li>
           <li><strong>Additional Charges:</strong> $15-25 per month</li>
           <li><strong>Average Total:</strong> $150-300 per month</li>
         </ul>
         
         <h3>Future Projections</h3>
         <p>LUMA rates are expected to continue increasing:</p>
         <ul>
           <li><strong>2024:</strong> $0.28/kWh</li>
           <li><strong>2025:</strong> $0.32/kWh (projected)</li>
           <li><strong>2026:</strong> $0.36/kWh (projected)</li>
           <li><strong>2027:</strong> $0.40/kWh (projected)</li>
         </ul>
         
         <h2>Solar Energy Costs</h2>
         <h3>Initial Investment</h3>
         <ul>
           <li><strong>5kW System:</strong> $17,500</li>
           <li><strong>Tax Credit (30%):</strong> -$5,250</li>
           <li><strong>Net Cost:</strong> $12,250</li>
         </ul>
         
         <h3>Operating Costs</h3>
         <ul>
           <li><strong>Maintenance:</strong> $200/year</li>
           <li><strong>Insurance:</strong> $100/year</li>
           <li><strong>Annual Total:</strong> $300</li>
         </ul>
         
         <h2>Financial Comparison</h2>
         <h3>Scenario: Home with 800 kWh/month consumption</h3>
         
         <h4>With LUMA (25 years)</h4>
         <ul>
           <li><strong>Year 1:</strong> $2,688</li>
           <li><strong>Year 10:</strong> $3,840</li>
           <li><strong>Year 25:</strong> $5,760</li>
           <li><strong>25-year Total:</strong> $107,520</li>
         </ul>
         
         <h4>With Solar Energy (25 years)</h4>
         <ul>
           <li><strong>Initial Investment:</strong> $12,250</li>
           <li><strong>Operating Costs:</strong> $7,500</li>
           <li><strong>25-year Total:</strong> $19,750</li>
           <li><strong>Total Savings:</strong> $87,770</li>
         </ul>
         
         <h2>Additional Factors</h2>
         <h3>Solar Energy Advantages</h3>
         <ul>
           <li><strong>Energy Independence:</strong> No grid dependency</li>
           <li><strong>Blackout Protection:</strong> With batteries</li>
           <li><strong>Property Value:</strong> Increases 3-4%</li>
           <li><strong>Environmental Benefits:</strong> Zero emissions</li>
         </ul>
         
         <h3>LUMA Disadvantages</h3>
         <ul>
           <li><strong>Frequent Blackouts:</strong> System vulnerability</li>
           <li><strong>Constant Increases:</strong> No control over rates</li>
           <li><strong>Dependency:</strong> Total grid dependency</li>
           <li><strong>Environmental Impact:</strong> Fossil fuels</li>
         </ul>
         
         <h2>Conclusion</h2>
         <p>Solar energy is clearly the more economical option in the long term. With potential savings of over $87,000 in 25 years, the initial investment pays for itself in less than 5 years.</p>
         
         <p>Beyond financial benefits, solar energy provides energy independence and contributes to a more sustainable future for Puerto Rico.</p>
       `
     },
     {
       slug: isSpanish ? 'baterias-solares-puerto-rico' : 'solar-batteries-puerto-rico',
       title: isSpanish 
         ? 'Baterías Solares en Puerto Rico: Todo lo que Necesitas Saber'
         : 'Solar Batteries in Puerto Rico: Everything You Need to Know',
       excerpt: isSpanish
         ? 'Guía completa sobre baterías solares, tipos, costos y beneficios para Puerto Rico.'
         : 'Complete guide on solar batteries, types, costs, and benefits for Puerto Rico.',
       author: 'Electricity Global Team',
       date: '2024-08-06',
       readTime: '7 min',
       category: isSpanish ? 'Tecnología' : 'Technology',
       image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=400&fit=crop&crop=center',
       keywords: isSpanish 
         ? 'baterías solares, energía solar, Puerto Rico, respaldo eléctrico, Tesla Powerwall'
         : 'solar batteries, solar energy, Puerto Rico, backup power, Tesla Powerwall',
       content: isSpanish ? `
         <h2>¿Por qué Necesitas Baterías Solares en Puerto Rico?</h2>
         <p>En Puerto Rico, donde los apagones son frecuentes y pueden durar días o semanas, las baterías solares no son solo una opción de lujo, sino una necesidad para mantener tu hogar funcionando durante emergencias.</p>
         
         <h3>Beneficios Principales</h3>
         <ul>
           <li><strong>Respaldo durante Apagones:</strong> Mantén las luces encendidas y los electrodomésticos funcionando</li>
           <li><strong>Independencia Energética:</strong> No dependas de la red eléctrica de LUMA</li>
           <li><strong>Ahorro de Dinero:</strong> Almacena energía durante el día y úsala por la noche</li>
           <li><strong>Protección de Equipos:</strong> Evita daños por cortes de energía</li>
         </ul>
         
         <h2>Tipos de Baterías Solares</h2>
         <h3>Baterías de Litio (LiFePO4)</h3>
         <p>Las más populares y eficientes:</p>
         <ul>
           <li><strong>Vida Útil:</strong> 10-15 años</li>
           <li><strong>Eficiencia:</strong> 95-98%</li>
           <li><strong>Mantenimiento:</strong> Mínimo</li>
           <li><strong>Costo:</strong> $8,000 - $15,000</li>
         </ul>
         
         <h3>Baterías de Plomo-Ácido</h3>
         <p>Opción más económica pero menos eficiente:</p>
         <ul>
           <li><strong>Vida Útil:</strong> 5-8 años</li>
           <li><strong>Eficiencia:</strong> 80-85%</li>
           <li><strong>Mantenimiento:</strong> Requiere mantenimiento regular</li>
           <li><strong>Costo:</strong> $3,000 - $8,000</li>
         </ul>
         
         <h2>Marcas Populares en Puerto Rico</h2>
         <h3>Tesla Powerwall</h3>
         <ul>
           <li><strong>Capacidad:</strong> 13.5 kWh</li>
           <li><strong>Potencia:</strong> 5 kW continua, 7 kW pico</li>
           <li><strong>Garantía:</strong> 10 años</li>
           <li><strong>Costo:</strong> $12,000 - $15,000</li>
         </ul>
         
         <h3>Enphase IQ Battery</h3>
         <ul>
           <li><strong>Capacidad:</strong> 10.08 kWh</li>
           <li><strong>Potencia:</strong> 3.84 kW</li>
           <li><strong>Garantía:</strong> 10 años</li>
           <li><strong>Costo:</strong> $10,000 - $12,000</li>
         </ul>
         
         <h3>LG Chem RESU</h3>
         <ul>
           <li><strong>Capacidad:</strong> 9.8 kWh</li>
           <li><strong>Potencia:</strong> 5 kW</li>
           <li><strong>Garantía:</strong> 10 años</li>
           <li><strong>Costo:</strong> $8,000 - $11,000</li>
         </ul>
         
         <h2>¿Cuánta Capacidad Necesitas?</h2>
         <h3>Cálculo Básico</h3>
         <p>Para calcular la capacidad necesaria:</p>
         <ol>
           <li><strong>Suma el consumo diario:</strong> Revisa tu factura de LUMA</li>
           <li><strong>Identifica cargas críticas:</strong> Refrigerador, luces, ventiladores</li>
           <li><strong>Calcula horas de respaldo:</strong> ¿Cuántas horas quieres de autonomía?</li>
         </ol>
         
         <h3>Ejemplo Práctico</h3>
         <p>Hogar con consumo de 30 kWh/día:</p>
         <ul>
           <li><strong>Cargas Críticas:</strong> 15 kWh/día</li>
           <li><strong>Autonomía Deseada:</strong> 24 horas</li>
           <li><strong>Capacidad Necesaria:</strong> 15 kWh</li>
           <li><strong>Recomendación:</strong> Tesla Powerwall (13.5 kWh)</li>
         </ul>
         
         <h2>Instalación y Configuración</h2>
         <h3>Requisitos Técnicos</h3>
         <ul>
           <li><strong>Espacio:</strong> Interior o exterior (protegido)</li>
           <li><strong>Temperatura:</strong> 0-40°C (32-104°F)</li>
           <li><strong>Ventilación:</strong> Adecuada para disipar calor</li>
           <li><strong>Acceso:</strong> Para mantenimiento y monitoreo</li>
         </ul>
         
         <h3>Proceso de Instalación</h3>
         <ol>
           <li><strong>Evaluación del Sitio:</strong> Determinar ubicación óptima</li>
           <li><strong>Preparación:</strong> Instalar soportes y cableado</li>
           <li><strong>Instalación:</strong> Montar batería y conectar</li>
           <li><strong>Configuración:</strong> Programar parámetros</li>
           <li><strong>Pruebas:</strong> Verificar funcionamiento</li>
         </ol>
         
         <h2>Mantenimiento y Monitoreo</h2>
         <h3>Mantenimiento Preventivo</h3>
         <ul>
           <li><strong>Inspección Visual:</strong> Mensual</li>
           <li><strong>Limpieza:</strong> Cada 6 meses</li>
           <li><strong>Verificación de Conexiones:</strong> Anual</li>
           <li><strong>Actualizaciones de Software:</strong> Según recomendación</li>
         </ul>
         
         <h3>Monitoreo Remoto</h3>
         <p>La mayoría de baterías modernas incluyen:</p>
         <ul>
           <li><strong>App Móvil:</strong> Monitoreo en tiempo real</li>
           <li><strong>Alertas:</strong> Notificaciones de problemas</li>
           <li><strong>Historial:</strong> Datos de rendimiento</li>
           <li><strong>Diagnóstico:</strong> Detección automática de fallas</li>
         </ul>
         
         <h2>Incentivos y Financiamiento</h2>
         <h3>Crédito Fiscal Federal</h3>
         <p>Las baterías solares califican para el crédito fiscal del 30% si se instalan junto con paneles solares.</p>
         
         <h3>Financiamiento Disponible</h3>
         <ul>
           <li><strong>Préstamos Solares:</strong> Términos de 10-20 años</li>
           <li><strong>Leasing:</strong> Pagos mensuales sin inversión inicial</li>
           <li><strong>PPA:</strong> Acuerdos de compra de energía</li>
         </ul>
         
         <h2>Conclusión</h2>
         <p>Las baterías solares son una inversión esencial en Puerto Rico, proporcionando seguridad energética y ahorros significativos. Con la tecnología actual y los incentivos disponibles, nunca ha sido mejor momento para instalar un sistema de respaldo solar.</p>
         
         <p>¿Estás listo para proteger tu hogar con energía solar? Contacta con instaladores certificados para una evaluación personalizada.</p>
       ` : `
         <h2>Why You Need Solar Batteries in Puerto Rico</h2>
         <p>In Puerto Rico, where blackouts are frequent and can last days or weeks, solar batteries are not just a luxury option, but a necessity to keep your home running during emergencies.</p>
         
         <h3>Main Benefits</h3>
         <ul>
           <li><strong>Backup During Blackouts:</strong> Keep lights on and appliances running</li>
           <li><strong>Energy Independence:</strong> Don't depend on LUMA's electrical grid</li>
           <li><strong>Money Savings:</strong> Store energy during the day and use it at night</li>
           <li><strong>Equipment Protection:</strong> Avoid damage from power outages</li>
         </ul>
         
         <h2>Types of Solar Batteries</h2>
         <h3>Lithium Batteries (LiFePO4)</h3>
         <p>The most popular and efficient:</p>
         <ul>
           <li><strong>Lifespan:</strong> 10-15 years</li>
           <li><strong>Efficiency:</strong> 95-98%</li>
           <li><strong>Maintenance:</strong> Minimal</li>
           <li><strong>Cost:</strong> $8,000 - $15,000</li>
         </ul>
         
         <h3>Lead-Acid Batteries</h3>
         <p>More economical but less efficient option:</p>
         <ul>
           <li><strong>Lifespan:</strong> 5-8 years</li>
           <li><strong>Efficiency:</strong> 80-85%</li>
           <li><strong>Maintenance:</strong> Requires regular maintenance</li>
           <li><strong>Cost:</strong> $3,000 - $8,000</li>
         </ul>
         
         <h2>Popular Brands in Puerto Rico</h2>
         <h3>Tesla Powerwall</h3>
         <ul>
           <li><strong>Capacity:</strong> 13.5 kWh</li>
           <li><strong>Power:</strong> 5 kW continuous, 7 kW peak</li>
           <li><strong>Warranty:</strong> 10 years</li>
           <li><strong>Cost:</strong> $12,000 - $15,000</li>
         </ul>
         
         <h3>Enphase IQ Battery</h3>
         <ul>
           <li><strong>Capacity:</strong> 10.08 kWh</li>
           <li><strong>Power:</strong> 3.84 kW</li>
           <li><strong>Warranty:</strong> 10 years</li>
           <li><strong>Cost:</strong> $10,000 - $12,000</li>
         </ul>
         
         <h3>LG Chem RESU</h3>
         <ul>
           <li><strong>Capacity:</strong> 9.8 kWh</li>
           <li><strong>Power:</strong> 5 kW</li>
           <li><strong>Warranty:</strong> 10 years</li>
           <li><strong>Cost:</strong> $8,000 - $11,000</li>
         </ul>
         
         <h2>How Much Capacity Do You Need?</h2>
         <h3>Basic Calculation</h3>
         <p>To calculate required capacity:</p>
         <ol>
           <li><strong>Add daily consumption:</strong> Check your LUMA bill</li>
           <li><strong>Identify critical loads:</strong> Refrigerator, lights, fans</li>
           <li><strong>Calculate backup hours:</strong> How many hours of autonomy do you want?</li>
         </ol>
         
         <h3>Practical Example</h3>
         <p>Home with 30 kWh/day consumption:</p>
         <ul>
           <li><strong>Critical Loads:</strong> 15 kWh/day</li>
           <li><strong>Desired Autonomy:</strong> 24 hours</li>
           <li><strong>Required Capacity:</strong> 15 kWh</li>
           <li><strong>Recommendation:</strong> Tesla Powerwall (13.5 kWh)</li>
         </ul>
         
         <h2>Installation and Configuration</h2>
         <h3>Technical Requirements</h3>
         <ul>
           <li><strong>Space:</strong> Indoor or outdoor (protected)</li>
           <li><strong>Temperature:</strong> 0-40°C (32-104°F)</li>
           <li><strong>Ventilation:</strong> Adequate for heat dissipation</li>
           <li><strong>Access:</strong> For maintenance and monitoring</li>
         </ul>
         
         <h3>Installation Process</h3>
         <ol>
           <li><strong>Site Assessment:</strong> Determine optimal location</li>
           <li><strong>Preparation:</strong> Install supports and wiring</li>
           <li><strong>Installation:</strong> Mount battery and connect</li>
           <li><strong>Configuration:</strong> Program parameters</li>
           <li><strong>Testing:</strong> Verify operation</li>
         </ol>
         
         <h2>Maintenance and Monitoring</h2>
         <h3>Preventive Maintenance</h3>
         <ul>
           <li><strong>Visual Inspection:</strong> Monthly</li>
           <li><strong>Cleaning:</strong> Every 6 months</li>
           <li><strong>Connection Verification:</strong> Annual</li>
           <li><strong>Software Updates:</strong> As recommended</li>
         </ul>
         
         <h3>Remote Monitoring</h3>
         <p>Most modern batteries include:</p>
         <ul>
           <li><strong>Mobile App:</strong> Real-time monitoring</li>
           <li><strong>Alerts:</strong> Problem notifications</li>
           <li><strong>History:</strong> Performance data</li>
           <li><strong>Diagnostics:</strong> Automatic fault detection</li>
         </ul>
         
         <h2>Incentives and Financing</h2>
         <h3>Federal Tax Credit</h3>
         <p>Solar batteries qualify for the 30% tax credit if installed with solar panels.</p>
         
         <h3>Available Financing</h3>
         <ul>
           <li><strong>Solar Loans:</strong> 10-20 year terms</li>
           <li><strong>Leasing:</strong> Monthly payments without upfront investment</li>
           <li><strong>PPA:</strong> Power purchase agreements</li>
         </ul>
         
         <h2>Conclusion</h2>
         <p>Solar batteries are an essential investment in Puerto Rico, providing energy security and significant savings. With current technology and available incentives, there's never been a better time to install a solar backup system.</p>
         
         <p>Ready to protect your home with solar energy? Contact certified installers for a personalized assessment.</p>
       `
     }
   ]
  
  return blogPosts.find(post => post.slug === slug)
}

export default async function BlogArticlePage({ params }: BlogArticlePageProps) {
  const { locale, slug } = await params
  const isSpanish = locale === 'es'
  
  const blogPost = getBlogPost(slug, isSpanish)
  
  if (!blogPost) {
    return (
      <div className="min-h-screen">
        <Navigation locale={locale} />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            {isSpanish ? 'Artículo no encontrado' : 'Article not found'}
          </h1>
          <p className="text-gray-600 mb-8">
            {isSpanish 
              ? 'El artículo que buscas no existe o ha sido movido.'
              : 'The article you are looking for does not exist or has been moved.'
            }
          </p>
          <Link
            href={`/${locale}/blog`}
            className="inline-flex items-center text-green-600 hover:text-green-700 font-medium"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            {isSpanish ? 'Volver al blog' : 'Back to blog'}
          </Link>
        </div>
        <Footer locale={locale} />
      </div>
    )
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString(isSpanish ? 'es-ES' : 'en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <div className="min-h-screen">
      <Navigation locale={locale} />
      
      {/* Article Header */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <Link
            href={`/${locale}/blog`}
            className="inline-flex items-center text-green-600 hover:text-green-700 font-medium"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            {isSpanish ? 'Volver al blog' : 'Back to blog'}
          </Link>
        </nav>

        {/* Article Meta */}
        <div className="mb-8">
          <div className="flex items-center text-sm text-gray-500 mb-4">
            <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-medium">
              {blogPost.category}
            </span>
            <span className="mx-3">•</span>
            <Calendar className="w-4 h-4 mr-1" />
            {formatDate(blogPost.date)}
            <span className="mx-3">•</span>
            <Clock className="w-4 h-4 mr-1" />
            {blogPost.readTime}
            <span className="mx-3">•</span>
            <User className="w-4 h-4 mr-1" />
            {blogPost.author}
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            {blogPost.title}
          </h1>
          
          <p className="text-xl text-gray-600 mb-8">
            {blogPost.excerpt}
          </p>
        </div>

        {/* Featured Image */}
        <div className="mb-12">
          <BlogImage
            src={blogPost.image}
            alt={blogPost.title}
            className="w-full aspect-video"
            priority={true}
          />
        </div>

        {/* Article Content */}
        <div className="prose prose-lg max-w-none">
          <div dangerouslySetInnerHTML={{ __html: blogPost.content }} />
        </div>

        {/* Article Footer */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-500">
                {isSpanish ? 'Compartir:' : 'Share:'}
              </span>
              <button className="text-gray-400 hover:text-gray-600 transition-colors duration-200">
                <Share2 className="w-5 h-5" />
              </button>
            </div>
            
            <div className="flex items-center text-sm text-gray-500">
              <BookOpen className="w-4 h-4 mr-1" />
              {isSpanish ? 'Tiempo de lectura:' : 'Reading time:'} {blogPost.readTime}
            </div>
          </div>
        </div>
      </article>

      <Footer locale={locale} />
    </div>
  )
}
