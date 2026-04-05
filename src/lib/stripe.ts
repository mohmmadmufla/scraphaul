import Stripe from 'stripe'

export function getStripe() {
  return new Stripe(process.env.STRIPE_SECRET_KEY!, {
    apiVersion: '2025-02-24.acacia',
  })
}

// Platform takes 15% fee
export const PLATFORM_FEE_PERCENT = 0.15
