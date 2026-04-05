'use client';

import Link from 'next/link';

interface MembershipCardProps {
  name: string;
  price: string;
  period: string;
  features: string[];
  highlighted?: boolean;
}

export default function MembershipCard({
  name,
  price,
  period,
  features,
  highlighted = false,
}: MembershipCardProps) {
  return (
    <div className={`rounded-lg overflow-hidden transition ${
      highlighted
        ? 'bg-gold/10 border-2 border-gold scale-105'
        : 'bg-dark-gray border border-gold/20'
    }`}>
      {highlighted && (
        <div className="bg-gold text-dark text-center py-2 font-bold text-sm">
          MOST POPULAR
        </div>
      )}
      <div className="p-8">
        <h3 className="text-2xl font-bold text-gold mb-4">{name}</h3>
        <div className="mb-6">
          <span className="text-4xl font-bold text-gold">${price}</span>
          <span className="text-gray-400 ml-2">/{period}</span>
        </div>
        
        <Link
          href="/members/signup"
          className={`block w-full text-center py-3 rounded font-semibold mb-8 transition ${
            highlighted
              ? 'bg-gold text-dark hover:bg-accent'
              : 'border border-gold text-gold hover:bg-gold/10'
          }`}
        >
          Get Started
        </Link>

        <div className="space-y-4">
          {features.map((feature, idx) => (
            <div key={idx} className="flex items-start">
              <span className="text-gold mr-3 font-bold">✓</span>
              <span className="text-gray-400 text-sm">{feature}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
