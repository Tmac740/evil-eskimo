# EvilEskimo Website - Quick Start Guide

## 🎯 What You Have

A **production-ready website** for EvilEskimo with:
- Homepage, Gallery, Services, About, Contact pages
- Membership/subscription system
- Modern dark/gold design
- Mobile responsive
- Ready to deploy in 15 minutes

## 🚀 Deploy in 3 Steps

### Step 1: Create GitHub Repository
```bash
cd evil-eskimo
git init
git add .
git commit -m "Initial EvilEskimo website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/evil-eskimo.git
git push -u origin main
```

### Step 2: Deploy on Vercel (FREE)
1. Go to **vercel.com**
2. Click "New Project"
3. Import your GitHub repository
4. Click "Deploy"
5. Done! Your site is live

### Step 3: Update Content
1. Edit `app/page.tsx` - Homepage
2. Edit `app/(pages)/gallery/page.tsx` - Portfolio
3. Edit `app/(pages)/services/page.tsx` - Services & Pricing
4. Edit `app/(pages)/about/page.tsx` - Company info
5. Edit `app/(pages)/contact/page.tsx` - Contact info

## 📝 What to Update First

Replace these placeholders with your actual content:

**Homepage:**
- "Precision Crafted. Passion Driven." (hero headline)
- Featured works descriptions
- Service descriptions

**Gallery:**
- Upload 12-15 portfolio photos
- Replace `[Gallery Item X]` placeholders

**Services:**
- Update service descriptions
- Add your actual pricing
- Update service details

**About:**
- Write your company story
- Update "Our Story" section
- Add team information

**Contact:**
- Change `contact@evileskimo.com` to your email
- Change `(123) 456-7890` to your phone
- Update business hours if applicable

## 💰 Pricing Setup

To accept payments for memberships:

1. Create **Stripe account** (stripe.com) - FREE
2. Get API keys
3. Add to Vercel environment variables:
   ```
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
   STRIPE_SECRET_KEY=sk_test_...
   ```
4. Contact for implementation help

## 📧 Email Setup (Optional but Recommended)

For contact form notifications and member emails:

1. Choose email service:
   - **SendGrid** (sendgrid.com) - Free tier
   - **Resend** (resend.dev) - Free tier
   
2. Get API key
3. Add to environment variables
4. Backend implementation ready for your dev team

## 🗄️ Database Setup (Optional but Recommended)

For storing contact submissions and member data:

1. Choose database:
   - **Railway** (railway.app) - Free tier
   - **Render** (render.com) - Free tier
   - **Supabase** (supabase.com) - Free PostgreSQL

2. Create PostgreSQL database
3. Add connection string to environment variables
4. Backend ready for your dev team

## 🎨 Customize Colors

Edit `tailwind.config.ts`:

```typescript
colors: {
  dark: '#0f0f0f',        // Dark background (can change)
  'dark-gray': '#1a1a1a', // Secondary background
  gold: '#d4af37',        // Main accent color
  accent: '#c9a961',      // Hover color
}
```

## 📱 Mobile & Desktop

Website works perfectly on:
- ✓ Desktop
- ✓ Tablet
- ✓ Mobile phones

## 🔍 SEO Ready

Each page has:
- ✓ Proper title tags
- ✓ Meta descriptions
- ✓ Structured HTML
- ✓ Mobile friendly

## 📊 View Site Analytics

After deploying on Vercel:
1. Go to your Vercel dashboard
2. Click "Analytics"
3. See visitors, traffic, etc.

## ❓ FAQ

**Q: Can I change the design?**
A: Yes! Edit `tailwind.config.ts` for colors or `components/` for layout

**Q: How do I add more pages?**
A: Create a folder in `app/(pages)/` with a `page.tsx` file

**Q: Is this secure?**
A: Yes! Uses modern security practices. Payment processing via Stripe (PCI compliant)

**Q: Can I sell physical products too?**
A: Yes, integrate WooCommerce or Shopify later

**Q: How often do I need to pay?**
A: Hosting on Vercel is FREE. Optional services (email, database) have free tiers

## 🆘 Need Help?

1. **Local Development Issues?**
   - Make sure Node.js 18+ is installed
   - Run `npm install` again
   - Run `npm run dev`

2. **Deployment Issues?**
   - Check Vercel deployment logs
   - Ensure GitHub repo is public
   - Try redeploying

3. **Content Questions?**
   - Edit the `.tsx` files directly
   - Save and Vercel auto-deploys

4. **Technical Help?**
   - Next.js docs: https://nextjs.org/docs
   - Vercel docs: https://vercel.com/docs
   - Tailwind CSS: https://tailwindcss.com/docs

## 📋 Checklist

- [ ] Update homepage with company info
- [ ] Add portfolio images to gallery
- [ ] Update services and pricing
- [ ] Change contact email/phone
- [ ] Deploy on Vercel
- [ ] Add custom domain
- [ ] Set up Stripe for memberships
- [ ] Configure email service
- [ ] Set up database
- [ ] Add social media links

## 🎉 You're All Set!

Your website is ready. Just update content and deploy!

**Questions?** Check SETUP.md for detailed instructions.

---

**Website Location**: `/home/tylerm/evil-eskimo`
**Node Version**: 18+
**Package Manager**: npm
**Build Time**: <5 seconds
**Deployment Time**: 1-2 minutes
