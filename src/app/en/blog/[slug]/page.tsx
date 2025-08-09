import type { Metadata } from 'next'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import BlogImage from '@/components/BlogImage'
import { Calendar, Clock, User, ArrowLeft, Share2, BookOpen } from 'lucide-react'
import Link from 'next/link'

interface BlogArticlePageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: BlogArticlePageProps): Promise<Metadata> {
  const { slug } = await params
  const locale = 'en'
  
  // Find the blog post based on slug
  const blogPost = getBlogPost(slug)
  
  if (!blogPost) {
    return {
      title: 'Article not found',
    }
  }
  
  return {
    title: `${blogPost.title} | Electricity Global`,
    description: blogPost.excerpt,
    keywords: blogPost.keywords,
    openGraph: {
      title: blogPost.title,
      description: blogPost.excerpt,
      url: `https://electricglobal.info/en/blog/${slug}`,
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
      canonical: `https://electricglobal.info/en/blog/${slug}`,
      languages: {
        'es': `https://electricglobal.info/es/blog/${slug}`,
        'en': `https://electricglobal.info/en/blog/${slug}`,
      },
    },
  }
}

// Blog post data
function getBlogPost(slug: string) {
  const blogPosts = [
    {
      slug: 'complete-guide-solar-panels-puerto-rico',
      title: 'Complete Guide: How to Save Money with Solar Panels in Puerto Rico',
      excerpt: 'Discover everything you need to know about solar panel installation, costs, savings, and benefits in Puerto Rico.',
      author: 'Electricity Global Team',
      date: '2024-08-08',
      readTime: '8 min',
      category: 'Guides',
      image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&h=400&fit=crop&crop=center',
      keywords: 'solar panels, solar energy, Puerto Rico, money savings, solar installation',
      content: `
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
      slug: 'luma-vs-solar-comparison',
      title: 'LUMA vs Solar Energy: Cost Comparison 2024',
      excerpt: 'Detailed analysis of LUMA costs versus solar energy, including current rates and future projections.',
      author: 'Electricity Global Team',
      date: '2024-08-07',
      readTime: '6 min',
      category: 'Analysis',
      image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&h=400&fit=crop&crop=center',
      keywords: 'LUMA, solar energy, cost comparison, electricity rates, Puerto Rico',
      content: `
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
       slug: 'solar-batteries-puerto-rico',
       title: 'Solar Batteries in Puerto Rico: Everything You Need to Know',
       excerpt: 'Complete guide on solar batteries, types, costs, and benefits for Puerto Rico.',
       author: 'Electricity Global Team',
       date: '2024-08-06',
       readTime: '7 min',
       category: 'Technology',
       image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=400&fit=crop&crop=center',
       keywords: 'solar batteries, solar energy, Puerto Rico, backup power, Tesla Powerwall',
       content: `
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
  const { slug } = await params
  const locale = 'en'
  
  const blogPost = getBlogPost(slug)
  
  if (!blogPost) {
    return (
      <div className="min-h-screen">
        <Navigation locale={locale} />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Article not found
          </h1>
          <p className="text-gray-600 mb-8">
            The article you are looking for does not exist or has been moved.
          </p>
          <Link
            href={`/${locale}/blog`}
            className="inline-flex items-center text-green-600 hover:text-green-700 font-medium"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to blog
          </Link>
        </div>
        <Footer locale={locale} />
      </div>
    )
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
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
            Back to blog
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
                Share:
              </span>
              <button className="text-gray-400 hover:text-gray-600 transition-colors duration-200">
                <Share2 className="w-5 h-5" />
              </button>
            </div>
            
            <div className="flex items-center text-sm text-gray-500">
              <BookOpen className="w-4 h-4 mr-1" />
              Reading time: {blogPost.readTime}
            </div>
          </div>
        </div>
      </article>

      <Footer locale={locale} />
    </div>
  )
}
