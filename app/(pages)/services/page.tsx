import Link from 'next/link';

export const metadata = {
  title: 'Services | EvilEskimo',
  description: 'Explore our custom CNC machining and engraving services.',
};

export default function Services() {
  const services = [
    {
      id: 1,
      title: 'Custom Gun Slides',
      description: 'Precision-engineered custom gun slides with your choice of designs, finishes, and personalization.',
      features: ['Full customization', 'Premium finishes', 'Fast turnaround', 'Quality guaranteed'],
    },
    {
      id: 2,
      title: 'CNC Machining',
      description: 'High-precision CNC machining services for custom metal and material projects.',
      features: ['Tolerances up to 0.001"', 'Multiple materials', 'Rapid prototyping', 'Production runs'],
    },
    {
      id: 3,
      title: 'Custom Engraving',
      description: 'Professional engraving services for personalization, branding, and artistic work.',
      features: ['Deep engraving', 'Logo work', 'Fine detail', 'Multiple surfaces'],
    },
    {
      id: 4,
      title: 'Bespoke Projects',
      description: 'Custom design and manufacturing for unique, one-of-a-kind creations.',
      features: ['Full design service', 'Custom solutions', 'Project consultation', 'Premium quality'],
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-dark-gray to-dark py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-5xl font-bold text-gold mb-4">Our Services</h1>
          <p className="text-xl text-gray-300">Premium custom CNC and engraving solutions for discerning clients.</p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 px-4 bg-dark">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {services.map((service) => (
              <div key={service.id} className="bg-dark-gray p-8 rounded-lg border border-gold/20 hover:border-gold/50 transition">
                <h3 className="text-2xl font-semibold text-gold mb-4">{service.title}</h3>
                <p className="text-gray-300 mb-6">{service.description}</p>
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gold mb-3">Key Features:</h4>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="text-gray-400 flex items-start">
                        <span className="text-gold mr-3">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link href="/contact" className="text-gold hover:text-accent transition font-semibold">
                  Get Quote →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 px-4 bg-dark-gray">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-gold mb-12 text-center">Our Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '1', title: 'Consultation', desc: 'Discuss your vision and requirements' },
              { step: '2', title: 'Design', desc: 'Create custom design and specifications' },
              { step: '3', title: 'Production', desc: 'Precision manufacturing using latest tech' },
              { step: '4', title: 'Quality Check', desc: 'Rigorous testing and final inspection' },
            ].map((item, idx) => (
              <div key={idx} className="bg-dark p-6 rounded-lg border border-gold/20 text-center">
                <div className="text-4xl font-bold text-gold mb-4">{item.step}</div>
                <h3 className="text-lg font-semibold text-gold mb-2">{item.title}</h3>
                <p className="text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Info */}
      <section className="py-24 px-4 bg-dark border-t border-gold/20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-gold mb-8 text-center">Pricing</h2>
          <div className="bg-dark-gray p-8 rounded-lg border border-gold/20">
            <p className="text-gray-300 mb-6">
              Pricing varies based on project complexity, materials, and customization level. We provide competitive quotes for all projects.
            </p>
            <ul className="space-y-4 mb-8">
              <li className="flex items-start text-gray-300">
                <span className="text-gold mr-3">•</span>
                <span>Custom quotes provided after initial consultation</span>
              </li>
              <li className="flex items-start text-gray-300">
                <span className="text-gold mr-3">•</span>
                <span>Volume discounts available for production runs</span>
              </li>
              <li className="flex items-start text-gray-300">
                <span className="text-gold mr-3">•</span>
                <span>Rush services available with premium pricing</span>
              </li>
              <li className="flex items-start text-gray-300">
                <span className="text-gold mr-3">•</span>
                <span>Payment plans available for larger projects</span>
              </li>
            </ul>
            <Link href="/contact" className="inline-block bg-gold text-dark px-8 py-3 rounded font-semibold hover:bg-accent transition">
              Request a Quote
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
