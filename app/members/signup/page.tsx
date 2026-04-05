'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function MemberSignup() {
  const [selectedTier, setSelectedTier] = useState('vip');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    try {
      // Replace with your actual backend endpoint
      const response = await fetch('/api/members/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
          tier: selectedTier,
        }),
      });

      if (!response.ok) {
        throw new Error('Signup failed');
      }

      // Redirect to payment/checkout
      // window.location.href = '/members/checkout';
    } catch (err) {
      setError('An error occurred. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const tiers = [
    { id: 'insider', name: 'Insider', price: '$9.99' },
    { id: 'vip', name: 'VIP', price: '$24.99' },
    { id: 'elite', name: 'Elite', price: '$49.99' },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-dark-gray to-dark py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-5xl font-bold text-gold mb-4">Join Our Membership</h1>
          <p className="text-xl text-gray-300">Create your account and choose your membership tier.</p>
        </div>
      </section>

      {/* Signup Section */}
      <section className="py-24 px-4 bg-dark">
        <div className="max-w-2xl mx-auto">
          <div className="bg-dark-gray p-12 rounded-lg border border-gold/20">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Tier Selection */}
              <div>
                <label className="block text-gold font-bold mb-6">Select Your Membership Tier</label>
                <div className="grid grid-cols-3 gap-4">
                  {tiers.map(tier => (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setSelectedTier(tier.id)}
                      className={`p-4 rounded border-2 transition text-center ${
                        selectedTier === tier.id
                          ? 'border-gold bg-gold/10'
                          : 'border-gold/20 hover:border-gold/40'
                      }`}
                    >
                      <div className="font-semibold text-gold">{tier.name}</div>
                      <div className="text-gray-400 text-sm mt-2">{tier.price}/mo</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="p-4 bg-red-900/20 border border-red-500/30 rounded text-red-400">
                  {error}
                </div>
              )}

              {/* Email */}
              <div>
                <label className="block text-gold font-bold mb-2">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-dark border border-gold/30 text-gray-300 rounded px-4 py-3 focus:border-gold focus:outline-none transition"
                  placeholder="you@example.com"
                />
              </div>

              {/* Password */}
              <div>
                <label className="block text-gold font-bold mb-2">Password *</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="w-full bg-dark border border-gold/30 text-gray-300 rounded px-4 py-3 focus:border-gold focus:outline-none transition"
                  placeholder="Create a strong password"
                />
                <p className="text-gray-500 text-sm mt-2">At least 8 characters recommended</p>
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-gold font-bold mb-2">Confirm Password *</label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                  className="w-full bg-dark border border-gold/30 text-gray-300 rounded px-4 py-3 focus:border-gold focus:outline-none transition"
                  placeholder="Confirm your password"
                />
              </div>

              {/* Terms */}
              <div className="bg-dark p-4 rounded border border-gold/20">
                <p className="text-gray-400 text-sm">
                  By signing up, you agree to our membership terms. Your membership will automatically renew each month. 
                  <Link href="#" className="text-gold hover:text-accent ml-1">Learn more</Link>
                </p>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gold text-dark px-8 py-4 rounded font-bold hover:bg-accent transition disabled:opacity-50 text-lg"
              >
                {loading ? 'Creating Account...' : 'Continue to Payment'}
              </button>

              {/* Login Link */}
              <p className="text-center text-gray-400">
                Already have an account?{' '}
                <Link href="/members/login" className="text-gold hover:text-accent transition">
                  Log in here
                </Link>
              </p>
            </form>
          </div>

          {/* Security Info */}
          <div className="mt-12 text-center">
            <div className="text-gray-500 text-sm mb-4">🔒 Secured by Stripe</div>
            <p className="text-gray-400 text-sm max-w-md mx-auto">
              Your payment information is securely processed by Stripe. We never store your credit card details.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
