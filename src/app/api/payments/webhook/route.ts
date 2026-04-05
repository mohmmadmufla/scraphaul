import { NextRequest, NextResponse } from 'next/server'
import { getStripe, PLATFORM_FEE_PERCENT } from '@/lib/stripe'
import { createClient } from '@supabase/supabase-js'

// Use service role for webhook (bypasses RLS)
function createServiceClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )
}

export async function POST(request: NextRequest) {
  const body = await request.text()
  const sig = request.headers.get('stripe-signature')!

  const stripe = getStripe()
  let event
  try {
    event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET!)
  } catch {
    return NextResponse.json({ error: 'Webhook signature invalid' }, { status: 400 })
  }

  if (event.type === 'payment_intent.succeeded') {
    const intent = event.data.object
    const { job_id, customer_id, platform_fee } = intent.metadata

    const supabase = createServiceClient()

    // Get job to find driver
    const { data: job } = await supabase
      .from('jobs')
      .select('driver_id, price')
      .eq('id', job_id)
      .single()

    if (job) {
      const amount = intent.amount / 100
      const platformFee = parseFloat(platform_fee) / 100
      const driverPayout = amount - platformFee

      // Record payment
      await supabase.from('payments').insert({
        job_id,
        customer_id,
        driver_id: job.driver_id,
        amount,
        platform_fee: platformFee,
        driver_payout: driverPayout,
        stripe_payment_intent_id: intent.id,
        status: 'completed',
      })

      // Update job status
      await supabase
        .from('jobs')
        .update({ status: 'completed', completed_at: new Date().toISOString() })
        .eq('id', job_id)

      // Increment driver job count
      if (job.driver_id) {
        await supabase.rpc('increment_driver_jobs', { driver_id: job.driver_id })
      }
    }
  }

  return NextResponse.json({ received: true })
}
