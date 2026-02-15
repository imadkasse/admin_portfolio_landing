# AdminPortfolio Landing Page

A modern, responsive landing page for AdminPortfolio - the ultimate portfolio management solution for developers, designers, and creators.

## 🎨 Three Design Versions

### Version 1: Modern Minimal (`/1/*`)
- Clean, professional design with white/gray/blue palette
- Subtle shadows and smooth transitions
- Perfect for enterprise and professional audiences

### Version 2: Dark Premium (`/2/*`)
- Sleek dark mode with deep navy/black backgrounds
- Cyan gradient accents and glassmorphism effects
- Ideal for tech-savvy developers and modern agencies

### Version 3: Vibrant Creative (`/3/*`)
- Bold purple/coral gradients and energetic animations
- Playful design elements with floating effects
- Great for creative professionals and agencies

## 📁 Project Structure

```
landing/
├── src/
│   ├── components/
│   │   ├── Navbar.tsx          # Responsive navigation
│   │   ├── Footer.tsx          # Site footer
│   │   ├── FeatureCard.tsx     # Feature display cards
│   │   ├── PricingCard.tsx     # Pricing tier cards
│   │   └── ScreenshotGallery.tsx # Image carousel
│   ├── pages/
│   │   ├── Home.tsx            # Landing page
│   │   ├── Pricing.tsx         # Pricing plans
│   │   └── Features.tsx        # Feature details
│   ├── lib/
│   │   └── utils.ts            # Utility functions
│   ├── App.tsx                 # Main app with routing
│   └── index.css               # Global styles
├── public/
│   └── screenshots/            # App screenshots
│       ├── dashboard.png
│       ├── projects.png
│       ├── skills.png
│       ├── testimonials.png
│       ├── messages.png
│       ├── blogs.png
│       └── login.png
└── dist/                       # Production build
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Navigate to the landing directory:
```bash
cd landing
```

2. Install dependencies:
```bash
npm install
```

3. Run development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

## 🌐 Routes

All routes support three design versions:

- `/` → Redirects to `/1`
- `/1` → Modern Minimal Home
- `/1/pricing` → Modern Minimal Pricing
- `/1/features` → Modern Minimal Features
- `/2` → Dark Premium Home
- `/2/pricing` → Dark Premium Pricing
- `/2/features` → Dark Premium Features
- `/3` → Vibrant Creative Home
- `/3/pricing` → Vibrant Creative Pricing
- `/3/features` → Vibrant Creative Features

## 💰 Pricing Plans

### Developer - $149 (one-time)
- Complete source code
- Full documentation
- Self-hosted solution
- REST API access
- Email support
- Lifetime updates
- Single license

### Creator - $299 (one-time) ⭐ Most Popular
- Everything in Developer
- Custom domain setup
- API integration service
- Portfolio templates
- Image gallery features
- Client testimonial system
- Priority support
- 3 licenses included

### Professional - $49/month
- Everything in Creator
- Managed hosting
- Automatic backups
- SSL certificate
- CDN included
- 24/7 monitoring
- Priority support
- Unlimited licenses

## 🛠 Tech Stack

- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Routing**: React Router DOM
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Utilities**: clsx, tailwind-merge

## 📱 Features

### Home Page
- Hero section with animated text
- Statistics showcase
- Screenshot gallery with lightbox
- Feature cards with hover effects
- How it works section
- Client testimonials
- Call-to-action sections

### Pricing Page
- 3-tier pricing cards
- Feature comparison table
- FAQ accordion
- Contact CTA

### Features Page
- Detailed feature breakdowns
- Screenshot showcases
- Tech stack display
- API documentation preview
- Code examples

## 🎨 Customization

### Changing Colors
Each version has its own color scheme defined in the components:

**Version 1 (Modern Minimal)**:
- Primary: Blue (#2563eb)
- Background: White (#ffffff)
- Text: Gray (#111827)

**Version 2 (Dark Premium)**:
- Primary: Cyan (#22d3ee)
- Background: Slate 950 (#020617)
- Text: White (#ffffff)

**Version 3 (Vibrant Creative)**:
- Primary: Pink/Purple gradient
- Background: Purple 950 (#3b0764)
- Text: White (#ffffff)

### Adding New Pages
1. Create a new component in `src/pages/`
2. Add routes in `src/App.tsx` for each version
3. Wrap with Navbar and Footer components

## 📦 Deployment

The `dist` folder contains the production build. You can deploy it to:
- Vercel
- Netlify
- GitHub Pages
- Any static hosting provider

## 📝 License

This project is part of the AdminPortfolio suite.

## 🤝 Support

For support, email support@adminportfolio.com or create an issue in the repository.

---

Built with ❤️ for creators and developers