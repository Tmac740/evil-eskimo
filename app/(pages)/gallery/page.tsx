import Link from 'next/link';

export const metadata = {
  title: 'Gallery | EvilEskimo',
  description: 'Browse our portfolio of custom CNC and engraving work.',
};

export default function Gallery() {
  const galleryItems = Array.from({ length: 12 }, (_, i) => i + 1);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-dark-gray to-dark py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-5xl font-bold text-gold mb-4">Our Gallery</h1>
          <p className="text-xl text-gray-300">Showcase of our finest custom work and completed projects.</p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 px-4 bg-dark border-b border-gold/20">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-4">
            <button className="px-6 py-2 bg-gold text-dark rounded font-semibold hover:bg-accent transition">
              All Projects
            </button>
            <button className="px-6 py-2 border border-gold text-gold rounded font-semibold hover:bg-gold/10 transition">
              Gun Slides
            </button>
            <button className="px-6 py-2 border border-gold text-gold rounded font-semibold hover:bg-gold/10 transition">
              CNC Work
            </button>
            <button className="px-6 py-2 border border-gold text-gold rounded font-semibold hover:bg-gold/10 transition">
              Engraving
            </button>
            <button className="px-6 py-2 border border-gold text-gold rounded font-semibold hover:bg-gold/10 transition">
              Custom Builds
            </button>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-24 px-4 bg-dark">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {galleryItems.map((item) => (
              <div key={item} className="group cursor-pointer">
                <div className="relative h-64 bg-dark-gray rounded-lg border border-gold/20 overflow-hidden mb-4 hover:border-gold/50 transition">
                  <div className="absolute inset-0 flex items-center justify-center text-gray-500 group-hover:text-gold transition">
                    <div className="text-center">
                      <div className="text-4xl mb-2">🔧</div>
                      <div>Project {item}</div>
                    </div>
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-gold mb-2">Custom Project {item}</h3>
                <p className="text-gray-400 text-sm mb-4">Premium custom work - Click for details</p>
                <span className="text-gold text-sm hover:text-accent transition">View Project →</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-dark-gray border-t border-gold/20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gold mb-4">Ready for Your Custom Project?</h2>
          <p className="text-gray-300 mb-8">Contact us to discuss your vision and get a custom quote.</p>
          <Link href="/contact" className="inline-block bg-gold text-dark px-8 py-3 rounded font-semibold hover:bg-accent transition">
            Start Your Project
          </Link>
        </div>
      </section>
    </div>
  );
}
