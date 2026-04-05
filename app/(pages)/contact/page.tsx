'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      // Replace with your actual backend endpoint
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitted(true);
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
        setTimeout(() => setSubmitted(false), 5000);
      }
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-dark-gray to-dark py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-5xl font-bold text-gold mb-4">Contact Us</h1>
          <p className="text-xl text-gray-300">Get in touch with our team about your custom project.</p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 px-4 bg-dark">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="md:col-span-1">
              <div className="bg-dark-gray p-8 rounded-lg border border-gold/20 mb-8">
                <h3 className="text-2xl font-semibold text-gold mb-6">Contact Information</h3>
                
                <div className="mb-8">
                  <h4 className="text-lg font-semibold text-gold mb-2">Email</h4>
                  <a href="mailto:contact@evileskimo.com" className="text-gray-300 hover:text-gold transition">
                    contact@evileskimo.com
                  </a>
                </div>

                <div className="mb-8">
                  <h4 className="text-lg font-semibold text-gold mb-2">Phone</h4>
                  <a href="tel:+1234567890" className="text-gray-300 hover:text-gold transition">
                    (123) 456-7890
                  </a>
                </div>

                <div className="mb-8">
                  <h4 className="text-lg font-semibold text-gold mb-2">Response Time</h4>
                  <p className="text-gray-400">
                    We typically respond within 24 hours on business days.
                  </p>
                </div>

                <div className="pt-8 border-t border-gold/20">
                  <h4 className="text-lg font-semibold text-gold mb-4">Follow Us</h4>
                  <div className="space-y-2">
                    <a href="#" className="block text-gold hover:text-accent transition">→ Instagram</a>
                    <a href="#" className="block text-gold hover:text-accent transition">→ Facebook</a>
                    <a href="#" className="block text-gold hover:text-accent transition">→ YouTube</a>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="md:col-span-2">
              <div className="bg-dark-gray p-8 rounded-lg border border-gold/20">
                <h3 className="text-2xl font-semibold text-gold mb-6">Send us a Message</h3>
                
                {submitted && (
                  <div className="mb-6 p-4 bg-green-900/20 border border-green-500/30 rounded text-green-400">
                    Thank you! We've received your message and will get back to you soon.
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gold font-semibold mb-2">Name *</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full bg-dark border border-gold/30 text-gray-300 rounded px-4 py-3 focus:border-gold focus:outline-none transition"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="block text-gold font-semibold mb-2">Email *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full bg-dark border border-gold/30 text-gray-300 rounded px-4 py-3 focus:border-gold focus:outline-none transition"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-gold font-semibold mb-2">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full bg-dark border border-gold/30 text-gray-300 rounded px-4 py-3 focus:border-gold focus:outline-none transition"
                      placeholder="(123) 456-7890"
                    />
                  </div>

                  <div>
                    <label className="block text-gold font-semibold mb-2">Subject *</label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full bg-dark border border-gold/30 text-gray-300 rounded px-4 py-3 focus:border-gold focus:outline-none transition"
                    >
                      <option value="">Select a subject</option>
                      <option value="custom-gun-slide">Custom Gun Slide</option>
                      <option value="cnc-machining">CNC Machining</option>
                      <option value="engraving">Custom Engraving</option>
                      <option value="bespoke-project">Bespoke Project</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-gold font-semibold mb-2">Message *</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full bg-dark border border-gold/30 text-gray-300 rounded px-4 py-3 focus:border-gold focus:outline-none transition resize-none"
                      placeholder="Tell us about your project..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-gold text-dark px-8 py-3 rounded font-semibold hover:bg-accent transition disabled:opacity-50"
                  >
                    {loading ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Contact */}
      <section className="py-16 px-4 bg-dark-gray border-t border-gold/20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="text-center">
              <div className="text-4xl text-gold mb-3">📧</div>
              <h3 className="text-xl font-semibold text-gold mb-2">Email</h3>
              <a href="mailto:contact@evileskimo.com" className="text-gray-300 hover:text-gold transition">
                contact@evileskimo.com
              </a>
            </div>
            <div className="text-center">
              <div className="text-4xl text-gold mb-3">📞</div>
              <h3 className="text-xl font-semibold text-gold mb-2">Phone</h3>
              <a href="tel:+1234567890" className="text-gray-300 hover:text-gold transition">
                (123) 456-7890
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
