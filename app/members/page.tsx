import Link from 'next/link';
import MembershipCard from '@/components/MembershipCard';

export const metadata = {
  title: 'Members | EvilEskimo',
  description: 'Join our exclusive membership program for premium benefits.',
};

export default function Members() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-dark-gray to-dark py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-5xl font-bold text-gold mb-4">Exclusive Membership</h1>
          <p className="text-xl text-gray-300">Join our elite community for premium benefits and early access.</p>
        </div>
      </section>

      {/* Membership Tiers */}
      <section className="py-24 px-4 bg-dark">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-gold mb-4 text-center">Choose Your Membership</h2>
          <p className="text-gray-400 text-center mb-12">Unlock exclusive benefits and premium access.</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {/* Basic Tier */}
            <MembershipCard
              name="Insider"
              price="9.99"
              period="month"
              features={[
                'Monthly product updates',
                'Exclusive email alerts',
                'Member-only discounts (5%)',
                'Early access to new designs',
              ]}
              highlighted={false}
            />

            {/* Pro Tier */}
            <MembershipCard
              name="VIP"
              price="24.99"
              period="month"
              features={[
                'Everything in Insider, plus:',
                'Priority customer support',
                'Member-only discounts (15%)',
                'Exclusive VIP events',
                'Custom design consultation',
              ]}
              highlighted={true}
            />

            {/* Premium Tier */}
            <MembershipCard
              name="Elite"
              price="49.99"
              period="month"
              features={[
                'Everything in VIP, plus:',
                'Premium custom designs',
                'Member-only discounts (25%)',
                'Dedicated account manager',
                'Priority production slots',
              ]}
              highlighted={false}
            />
          </div>

          <div className="bg-dark-gray p-12 rounded-lg border border-gold/20 mb-12">
            <h3 className="text-2xl font-bold text-gold mb-6">All Memberships Include</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                'Exclusive monthly newsletter',
                'Members-only product gallery',
                'Special member pricing',
                'Email support priority',
                'Early notification of new work',
                'Cancellation anytime, no fees',
              ].map((feature, idx) => (
                <div key={idx} className="flex items-start">
                  <span className="text-gold mr-3 font-bold">✓</span>
                  <span className="text-gray-300">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 px-4 bg-dark-gray">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-gold mb-12 text-center">How It Works</h2>
          <div className="space-y-8">
            {[
              {
                step: '1',
                title: 'Choose Your Tier',
                desc: 'Select the membership level that fits your needs.',
              },
              {
                step: '2',
                title: 'Create Your Account',
                desc: 'Sign up with your email and set up secure payment via Stripe.',
              },
              {
                step: '3',
                title: 'Get Instant Access',
                desc: 'Immediately access all member-exclusive content and benefits.',
              },
              {
                step: '4',
                title: 'Enjoy Premium Benefits',
                desc: 'Start receiving monthly updates and enjoy exclusive perks.',
              },
            ].map((item, idx) => (
              <div key={idx} className="flex gap-6 items-start">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-gold text-dark font-bold text-lg">
                    {item.step}
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gold mb-2">{item.title}</h3>
                  <p className="text-gray-400">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 px-4 bg-dark">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-gold mb-12 text-center">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {[
              {
                q: 'Can I upgrade or downgrade my membership?',
                a: 'Yes! You can change your tier at any time. Changes take effect at the next billing cycle.',
              },
              {
                q: 'How often do you send member updates?',
                a: 'Monthly email updates featuring new products, exclusive offers, and industry insights.',
              },
              {
                q: 'Is there a cancellation fee?',
                a: 'No! Cancel anytime with no penalties or additional fees. Your membership continues through the current billing period.',
              },
              {
                q: 'What payment methods do you accept?',
                a: 'We use Stripe for secure processing. Most major credit and debit cards are accepted.',
              },
            ].map((item, idx) => (
              <div key={idx} className="bg-dark-gray p-6 rounded-lg border border-gold/20">
                <h3 className="text-lg font-semibold text-gold mb-3">{item.q}</h3>
                <p className="text-gray-400">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-dark-gray border-t border-gold/20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gold mb-4">Ready to Join?</h2>
          <p className="text-gray-300 mb-8">Start your membership journey today and unlock exclusive benefits.</p>
          <Link href="/members/signup" className="inline-block bg-gold text-dark px-10 py-4 rounded font-semibold hover:bg-accent transition text-lg">
            Get Started Now
          </Link>
        </div>
      </section>
    </div>
  );
}
