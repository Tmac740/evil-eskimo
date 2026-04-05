# EvilEskimo Website - Setup & Deployment Guide

## Project Overview
A modern, high-ticket business website for EvilEskimo - a custom CNC machining and engraving service. Features include:
- Homepage with hero section and featured works
- Portfolio/Gallery page
- Services page with detailed offerings
- About page
- Contact form
- Exclusive membership program with Stripe integration
- Member signup page

## Tech Stack
- **Framework**: Next.js 16 with TypeScript
- **Styling**: Tailwind CSS 4
- **Payment**: Stripe (for subscriptions)
- **Hosting**: Vercel (recommended for free tier)
- **Database**: PostgreSQL (Railway or Render - free tier)
- **Email**: SendGrid or Resend (for transactional emails)

## Project Structure
```
evil-eskimo/
├── app/
│   ├── (pages)/           # Public pages
│   │   ├── gallery/       # Portfolio gallery
│   │   ├── services/      # Services/offerings
│   │   ├── about/         # About page
│   │   └── contact/       # Contact form
│   ├── members/           # Member pages
│   │   └── signup/        # Membership signup
│   ├── api/               # Backend routes
│   │   ├── contact/       # Contact form handler
│   │   └── members/       # Membership APIs
│   ├── layout.tsx         # Root layout with nav/footer
│   └── page.tsx           # Homepage
├── components/            # Reusable components
│   ├── Navigation.tsx     # Header/navbar
│   ├── Footer.tsx         # Footer
│   └── MembershipCard.tsx # Membership tier card
├── public/                # Static assets
└── package.json           # Dependencies
```

## Quick Start (Local Development)

### Prerequisites
- Node.js 18+ installed
- npm or yarn

### Installation
```bash
cd evil-eskimo
npm install
npm run dev
```

Visit `http://localhost:3000` in your browser.

## Deployment to Vercel

### Step 1: Push to GitHub
```bash
cd evil-eskimo
git init
git add .
git commit -m "Initial EvilEskimo website setup"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/evil-eskimo.git
git push -u origin main
```

### Step 2: Deploy on Vercel
1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repository
4. Keep default settings
5. Click "Deploy"

Vercel will automatically:
- Build the Next.js app
- Optimize for production
- Deploy to a live URL
- Set up CI/CD for future pushes

## Next Steps for Client

### 1. Content & Images
The client needs to provide:
- Business description/company info
- Portfolio images/gallery photos (recommended: 2000x1500px minimum)
- Service descriptions and pricing
- Team photos (optional)
- Logo or branding assets

### 2. Update Placeholder Content
Replace placeholders in:
- `app/page.tsx` - Homepage featured works section
- `app/(pages)/gallery/page.tsx` - Gallery images
- `app/(pages)/about/page.tsx` - Company description
- `app/(pages)/services/page.tsx` - Service descriptions and pricing

### 3. Configure Contact Form
Update in `app/(pages)/contact/page.tsx`:
- Email address: `contact@evileskimo.com`
- Phone number: `(123) 456-7890`

Update in `app/api/contact/route.ts`:
- Add database storage for submissions
- Set up email notifications using SendGrid/Resend

### 4. Set Up Membership/Stripe Integration
1. Create Stripe account at [stripe.com](https://stripe.com)
2. Get API keys (Publishable and Secret)
3. Add to environment variables:
   ```
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
   STRIPE_SECRET_KEY=sk_test_...
   ```
4. Update `app/api/members/signup/route.ts` to integrate Stripe
5. Create database schema for members
6. Set up Stripe webhooks for subscription events

### 5. Database Setup (Optional but Recommended)
Options:
- **Railway**: `railway.app` (free tier available)
- **Render**: `render.com` (free tier available)
- **Supabase**: PostgreSQL + Auth + API

Create tables for:
- `users` - Member accounts
- `subscriptions` - Stripe subscription tracking
- `contact_submissions` - Contact form messages
- `gallery_items` - Portfolio images (optional if using CDN)

### 6. Image Hosting (Optional but Recommended)
Use **Cloudinary** for gallery images:
1. Create account at [cloudinary.com](https://cloudinary.com) (free tier)
2. Upload gallery images
3. Update gallery page with Cloudinary URLs
4. Benefits: CDN delivery, automatic optimization, free storage

### 7. Email Setup
Choose one:
- **SendGrid**: Transactional + marketing emails
- **Resend**: Modern email API for developers
- **Mailgun**: Simple email sending

Set up sending for:
- Contact form notifications
- Membership welcome emails
- Monthly member newsletters

## Customization Guide

### Colors & Branding
Update in `tailwind.config.ts`:
```typescript
colors: {
  dark: '#0f0f0f',        // Main background
  'dark-gray': '#1a1a1a', // Secondary background
  gold: '#d4af37',        // Primary accent
  accent: '#c9a961',      // Hover state
}
```

### Fonts
Currently using default system fonts. To add custom fonts:
```typescript
// app/layout.tsx
import { Playfair_Display } from 'next/font/google';

const playfair = Playfair_Display({ subsets: ['latin'] });
```

### Add More Pages
Create new folder in `app/(pages)/` and add `page.tsx`:
```typescript
export const metadata = { title: 'Page Title' };

export default function PageName() {
  return <div>Your content</div>;
}
```

Pages automatically added to navigation in `components/Navigation.tsx`.

## Environment Variables

Create `.env.local` in root directory:
```
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_key
STRIPE_SECRET_KEY=your_key
DATABASE_URL=your_postgres_url
SENDGRID_API_KEY=your_key
```

## API Endpoints

### POST /api/contact
Contact form submissions
- Body: `{ name, email, phone, subject, message }`
- Returns: Success/error message

### POST /api/members/signup
Membership signup
- Body: `{ email, password, tier: 'insider|vip|elite' }`
- Returns: Account creation status + checkout redirect

## Maintenance & Support

### Regular Tasks
- Monitor contact form submissions
- Review member signups
- Update gallery with new work
- Monthly newsletter sends
- Check Stripe transactions

### Performance Tips
- Use Vercel Analytics (free)
- Compress images (Cloudinary handles this)
- Monitor Core Web Vitals
- Review Vercel deployment logs

## Support Resources
- **Next.js Docs**: https://nextjs.org/docs
- **Tailwind CSS**: https://tailwindcss.com/docs
- **Stripe Integration**: https://stripe.com/docs
- **Vercel Deployment**: https://vercel.com/docs

## License
All code copyright © EvilEskimo. Rights reserved.
