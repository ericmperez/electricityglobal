# Electricity Global - Global Electricity Platform

A comprehensive bilingual website providing information about electricity worldwide, starting in Puerto Rico and expanding globally. The first global electricity platform covering LUMA, solar panels, generators, and energy companies.

## 🌟 Features

- **Bilingual Support** (Spanish/English)
- **SEO Optimized** with proper meta tags and structured data
- **Interactive Calculator** for solar savings
- **Modern UI/UX** with smooth animations
- **Responsive Design** for all devices
- **Fast Performance** with Next.js 14
- **Scalable Architecture** ready for monetization

## 🚀 Tech Stack

- **Frontend**: Next.js 14 with App Router
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Database**: Supabase (PostgreSQL)
- **Deployment**: Vercel
- **Language**: TypeScript

## 📁 Project Structure

```
puerto-rico-electricity/
├── src/
│   ├── app/
│   │   ├── [locale]/          # Dynamic locale routing
│   │   │   ├── page.tsx       # Spanish homepage
│   │   │   ├── layout.tsx     # Layout with metadata
│   │   │   └── globals.css    # Global styles
│   │   ├── en/                # English routes
│   │   │   └── page.tsx       # English homepage
│   │   └── globals.css        # Original global styles
│   └── components/
│       ├── Navigation.tsx     # Main navigation
│       ├── HeroSection.tsx    # Hero section
│       ├── QuickCalculator.tsx # Solar calculator
│       ├── GlobalExpansion.tsx # Global expansion roadmap
│       └── Footer.tsx         # Footer component
├── middleware.ts              # Locale routing
├── next.config.ts            # Next.js configuration
└── package.json
```

## 🛠️ Setup Instructions

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd puerto-rico-electricity
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Environment Variables

Create a `.env.local` file in the root directory:

```env
# Supabase Configuration (for future features)
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Analytics (optional)
NEXT_PUBLIC_GA_ID=your_google_analytics_id

# Domain Configuration
NEXT_PUBLIC_DOMAIN=electricityglobal.net
```

## 🌐 Bilingual Support

The website supports both Spanish and English:

- **Spanish**: `/es` (default)
- **English**: `/en`
- **Auto-redirect**: Root `/` redirects to `/es`

### Adding New Content

1. Create pages in the appropriate locale folder
2. Use the `locale` prop in components for translations
3. Update metadata for each language

## 📊 SEO Features

- **Dynamic Meta Tags** for each page
- **Open Graph** and **Twitter Cards**
- **Structured Data** (JSON-LD)
- **Canonical URLs** and **Language Alternates**
- **Sitemap** generation (to be added)
- **Robots.txt** (to be added)

## 🌍 Global Expansion Strategy

### Phase 1: Puerto Rico (Current)
- Complete LUMA information and solar panel guides
- Local company directory and reviews
- Solar calculator with Puerto Rico-specific data

### Phase 2: United States (Next)
- Expand to all 50 states with localized content
- State-specific energy regulations and incentives
- Regional company directories

### Phase 3: Latin America
- Coverage of all Latin American countries
- Localized energy information and regulations
- Multi-language support for regional languages

### Phase 4: Global Platform
- Worldwide electricity information
- Multi-language platform
- Global company directory and reviews

## 💰 Monetization Ready

The website is designed for multiple revenue streams:

1. **Company Listings** - Featured company profiles
2. **Lead Generation** - Quote request forms
3. **Advertising** - Banner ads and sponsored content
4. **Premium Features** - Advanced calculators and tools
5. **Regional Partnerships** - Local energy companies
6. **Data Services** - Energy market insights

## 🚀 Deployment

### Vercel (Recommended)

1. **Connect your repository** to Vercel
2. **Set environment variables** in Vercel dashboard
3. **Deploy automatically** on push to main branch

### Manual Deployment

```bash
npm run build
npm start
```

## 📈 Performance

- **Lighthouse Score**: 95+ (target)
- **Core Web Vitals**: Optimized
- **Image Optimization**: Next.js Image component
- **Code Splitting**: Automatic with Next.js
- **Caching**: Built-in optimization

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript checks

### Code Style

- **ESLint** configuration included
- **Prettier** formatting (recommended)
- **TypeScript** for type safety

## 📝 Content Management

### Adding New Pages

1. Create new page in appropriate locale folder
2. Add navigation links in `Navigation.tsx`
3. Update footer links in `Footer.tsx`
4. Add proper metadata and SEO tags

### Calculator Logic

The solar calculator uses simplified calculations. For production:

1. Integrate real solar panel pricing data
2. Add location-based calculations
3. Include government incentives
4. Add more accurate ROI calculations

## 🔮 Future Features

- [ ] **Supabase Integration** for dynamic content
- [ ] **Company Directory** with reviews
- [ ] **Advanced Calculator** with real-time data
- [ ] **Blog System** for energy news
- [ ] **User Accounts** for saved calculations
- [ ] **Payment Integration** for monetization
- [ ] **Admin Dashboard** for content management
- [ ] **Email Marketing** integration
- [ ] **Analytics Dashboard** for insights

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 📞 Support

For questions or support, contact:
- Email: info@electricityglobal.net
- Website: https://electricityglobal.net

---

**Built with ❤️ for the World** 🌍⚡
