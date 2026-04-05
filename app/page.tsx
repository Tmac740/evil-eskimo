import Link from 'next/link';

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-dark-gray to-dark py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold text-gold mb-6">
                Precision Crafted.
                <span className="block text-white">Passion Driven.</span>
              </h1>
              <p className="text-xl text-gray-300 mb-8">
                Custom CNC machining and engraving for those who demand excellence. From custom gun slides to bespoke metal work, we deliver premium results.
              </p>
              <div className="flex gap-4">
                <Link href="/gallery" className="bg-gold text-dark px-8 py-3 rounded font-semibold hover:bg-accent transition inline-flex items-center gap-2">
                  View Gallery →
                </Link>
                <Link href="/contact" className="border border-gold text-gold px-8 py-3 rounded font-semibold hover:bg-gold/10 transition">
                  Get Started
                </Link>
              </div>
            </div>
            <div className="relative h-96 bg-dark-gray rounded-lg border border-gold/20">
              <div className="absolute inset-0 flex items-center justify-center text-gray-500">
                [Featured Work - Add Image Here]
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Works Section */}
      <section className="py-24 px-4 bg-dark">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-gold mb-4">Featured Works</h2>
          <p className="text-gray-400 mb-12">Explore a selection of our latest custom projects.</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((item) => (
              <div key={item} className="bg-dark-gray rounded-lg overflow-hidden border border-gold/20 hover:border-gold/50 transition group cursor-pointer">
                <div className="h-64 bg-gradient-to-br from-gold/20 to-dark flex items-center justify-center overflow-hidden">
                  <div className="text-gray-500 group-hover:text-gold transition">
                    [Gallery Item {item}]
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gold mb-2">Custom Project {item}</h3>
                  <p className="text-gray-400 mb-4">Premium custom work showcasing precision and attention to detail.</p>
                  <Link href="/gallery" className="text-gold hover:text-accent transition">
                    View Details →
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/gallery" className="inline-block bg-gold text-dark px-8 py-3 rounded font-semibold hover:bg-accent transition">
              View Full Gallery
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 px-4 bg-dark-gray">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-gold mb-4">Our Services</h2>
          <p className="text-gray-400 mb-12">We offer a comprehensive range of custom machining and engraving services.</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-dark p-8 rounded-lg border border-gold/20">
              <h3 className="text-2xl font-semibold text-gold mb-4">Custom Gun Slides</h3>
              <p className="text-gray-300 mb-4">Precision-engineered custom gun slides with personalized designs and finishes.</p>
              <Link href="/services" className="text-gold hover:text-accent transition">Learn more →</Link>
            </div>
            <div className="bg-dark p-8 rounded-lg border border-gold/20">
              <h3 className="text-2xl font-semibold text-gold mb-4">CNC Machining</h3>
              <p className="text-gray-300 mb-4">High-precision CNC machining for custom metal and material projects.</p>
              <Link href="/services" className="text-gold hover:text-accent transition">Learn more →</Link>
            </div>
            <div className="bg-dark p-8 rounded-lg border border-gold/20">
              <h3 className="text-2xl font-semibold text-gold mb-4">Custom Engraving</h3>
              <p className="text-gray-300 mb-4">Professional engraving services for personalization and branding.</p>
              <Link href="/services" className="text-gold hover:text-accent transition">Learn more →</Link>
            </div>
            <div className="bg-dark p-8 rounded-lg border border-gold/20">
              <h3 className="text-2xl font-semibold text-gold mb-4">Bespoke Projects</h3>
              <p className="text-gray-300 mb-4">Custom design and manufacturing for unique, one-of-a-kind creations.</p>
              <Link href="/services" className="text-gold hover:text-accent transition">Learn more →</Link>
            </div>
          </div>

          <div className="text-center">
            <Link href="/services" className="inline-block border border-gold text-gold px-8 py-3 rounded font-semibold hover:bg-gold/10 transition">
              Explore All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Membership CTA */}
      <section className="py-24 px-4 bg-gradient-to-r from-dark to-dark-gray">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gold mb-6">Exclusive Member Benefits</h2>
          <p className="text-xl text-gray-300 mb-8">
            Join our membership program for exclusive access to new products, special pricing, and early notifications of premium custom work.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="bg-dark-gray p-6 rounded-lg border border-gold/20">
              <div className="text-3xl mb-3">📧</div>
              <h3 className="text-lg font-semibold text-gold mb-2">Monthly Updates</h3>
              <p className="text-gray-400">Exclusive email updates on latest products and projects.</p>
            </div>
            <div className="bg-dark-gray p-6 rounded-lg border border-gold/20">
              <div className="text-3xl mb-3">🎁</div>
              <h3 className="text-lg font-semibold text-gold mb-2">Special Pricing</h3>
              <p className="text-gray-400">Member-exclusive discounts on all services.</p>
            </div>
            <div className="bg-dark-gray p-6 rounded-lg border border-gold/20">
              <div className="text-3xl mb-3">⚡</div>
              <h3 className="text-lg font-semibold text-gold mb-2">Early Access</h3>
              <p className="text-gray-400">First access to new custom designs and services.</p>
            </div>
          </div>
          <Link href="/members" className="inline-block bg-gold text-dark px-10 py-4 rounded font-semibold hover:bg-accent transition text-lg">
            Become a Member
          </Link>
        </div>
      </section>
    </div>
  );
}
