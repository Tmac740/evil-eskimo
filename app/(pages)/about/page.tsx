import Link from 'next/link';

export const metadata = {
  title: 'About | EvilEskimo',
  description: 'Learn about EvilEskimo and our commitment to premium custom work.',
};

export default function About() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-dark-gray to-dark py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-5xl font-bold text-gold mb-4">About EvilEskimo</h1>
          <p className="text-xl text-gray-300">Precision, passion, and craftsmanship in every project.</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 px-4 bg-dark">
        <div className="max-w-4xl mx-auto">
          <div className="bg-dark-gray p-12 rounded-lg border border-gold/20 mb-12">
            <h2 className="text-4xl font-bold text-gold mb-6">Our Story</h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              EvilEskimo was founded with a simple mission: to provide premium custom CNC machining and engraving services for clients who demand the highest quality and attention to detail.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              With years of experience in precision manufacturing, our team combines technical expertise with artistic vision to create custom pieces that exceed expectations.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              From custom gun slides to bespoke metal work, we take pride in delivering exceptional results on every project.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="bg-dark-gray p-8 rounded-lg border border-gold/20 text-center">
              <div className="text-5xl text-gold mb-4">🎯</div>
              <h3 className="text-xl font-semibold text-gold mb-4">Our Mission</h3>
              <p className="text-gray-400">
                Deliver premium custom manufacturing solutions that exceed expectations and stand the test of time.
              </p>
            </div>
            <div className="bg-dark-gray p-8 rounded-lg border border-gold/20 text-center">
              <div className="text-5xl text-gold mb-4">⭐</div>
              <h3 className="text-xl font-semibold text-gold mb-4">Our Values</h3>
              <p className="text-gray-400">
                Quality craftsmanship, customer satisfaction, precision, and innovation in every project.
              </p>
            </div>
            <div className="bg-dark-gray p-8 rounded-lg border border-gold/20 text-center">
              <div className="text-5xl text-gold mb-4">🔧</div>
              <h3 className="text-xl font-semibold text-gold mb-4">Our Expertise</h3>
              <p className="text-gray-400">
                Advanced CNC machinery, master craftsmen, and cutting-edge design technology.
              </p>
            </div>
          </div>

          <div className="bg-dark-gray p-12 rounded-lg border border-gold/20">
            <h2 className="text-3xl font-bold text-gold mb-6">Why Choose Us</h2>
            <ul className="space-y-4">
              {[
                'Precision tolerances and quality control',
                'Custom design consultation services',
                'Fast turnaround times',
                'Premium materials and finishes',
                'Years of industry experience',
                'Customer satisfaction guarantee',
              ].map((reason, idx) => (
                <li key={idx} className="text-gray-300 flex items-start">
                  <span className="text-gold mr-4 font-bold">✓</span>
                  {reason}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-dark-gray border-t border-gold/20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gold mb-4">Ready to Work With Us?</h2>
          <p className="text-gray-300 mb-8">Contact us to discuss your project and see what we can create for you.</p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/contact" className="inline-block bg-gold text-dark px-8 py-3 rounded font-semibold hover:bg-accent transition">
              Get in Touch
            </Link>
            <Link href="/gallery" className="inline-block border border-gold text-gold px-8 py-3 rounded font-semibold hover:bg-gold/10 transition">
              View Gallery
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
