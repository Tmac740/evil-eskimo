import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    const { email, password, tier } = data;

    // Validation
    if (!email || !password || !tier) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    if (password.length < 8) {
      return NextResponse.json(
        { error: 'Password must be at least 8 characters' },
        { status: 400 }
      );
    }

    // TODO: Create user in database
    // TODO: Hash password
    // TODO: Create Stripe customer
    // TODO: Set up subscription

    console.log('New membership signup:', { email, tier });

    return NextResponse.json(
      { 
        message: 'Account created successfully',
        redirectUrl: '/members/checkout'
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Signup error:', error);
    return NextResponse.json(
      { error: 'Failed to create account' },
      { status: 500 }
    );
  }
}
