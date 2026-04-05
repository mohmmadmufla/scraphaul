import { NextRequest, NextResponse } from 'next/server'
import { getStripe, PLATFORM_FEE_PERCENT } from '@/lib/stripe'
import { createClient } from '@/lib/supabase/server'

export async function POST(request: NextRequest) {
  const { jobId } = await request.json()

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { data: job } = await supabase
    .from('jobs')
    .select('*')
    .eq('id', jobId)
    .eq('customer_id', user.id)
    .single()

  if (!job || !job.price) {
    return NextResponse.json({ error: 'Job not found or has no price' }, { status: 404 })
  }

  // Amount in cents
  const amountCents = Math.round(job.price * 100)
  const platformFeeCents = Math.round(amountCents * PLATFORM_FEE_PERCENT)

  const stripe = getStripe()
  const paymentIntent = await stripe.paymentIntents.create({
    amount: amountCents,
    currency: 'cad',
    metadata: {
      job_id: jobId,
      customer_id: user.id,
      platform_fee: platformFeeCents,
    },
  })

  return NextResponse.json({ clientSecret: paymentIntent.client_secret })
}
