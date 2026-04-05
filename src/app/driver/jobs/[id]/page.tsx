import { createClient } from '@/lib/supabase/server'
import { notFound, redirect } from 'next/navigation'
import { formatCurrency, getScrapTypeLabel } from '@/lib/utils'
import { MapPin, Phone } from 'lucide-react'
import AcceptJobButton from './AcceptJobButton'

export default async function DriverJobDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: driver } = await supabase
    .from('drivers')
    .select('*')
    .eq('user_id', user.id)
    .single()

  const { data: job } = await supabase
    .from('jobs')
    .select('*, customer:profiles!jobs_customer_id_fkey(*)')
    .eq('id', id)
    .single()

  if (!job) notFound()

  const canAccept = job.status === 'pending' && !job.driver_id && driver?.is_approved

  return (
    <div className="pb-24">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">{job.title}</h1>

      <div className="bg-white rounded-xl border border-gray-100 p-5 mb-4 space-y-4">
        <div>
          <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">Type</p>
          <p className="font-medium text-gray-800">{getScrapTypeLabel(job.scrap_type)}</p>
        </div>
        <div>
          <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">Description</p>
          <p className="text-gray-700">{job.description}</p>
        </div>
        <div className="flex items-start gap-2">
          <MapPin className="w-4 h-4 text-orange-400 mt-0.5 shrink-0" />
          <p className="text-gray-700">{job.pickup_address}</p>
        </div>
        {job.estimated_weight && (
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">Est. Amount</p>
            <p className="text-gray-700">{job.estimated_weight}</p>
          </div>
        )}
        {job.price && (
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">Payout (after platform fee)</p>
            <p className="text-2xl font-bold text-orange-500">
              {formatCurrency(job.price * 0.85)}
              <span className="text-sm text-gray-400 font-normal ml-1">CAD</span>
            </p>
          </div>
        )}
      </div>

      {/* Customer info */}
      <div className="bg-white rounded-xl border border-gray-100 p-5 mb-6">
        <p className="text-xs text-gray-400 uppercase tracking-wide mb-3">Posted by</p>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 font-bold">
            {job.customer?.full_name?.[0] ?? 'C'}
          </div>
          <p className="font-medium text-gray-800">{job.customer?.full_name}</p>
        </div>
      </div>

      {canAccept && <AcceptJobButton jobId={job.id} driverId={driver.id} />}

      {!canAccept && job.status !== 'pending' && (
        <div className="bg-gray-100 rounded-xl p-4 text-center text-gray-500 font-medium">
          This job is no longer available
        </div>
      )}
    </div>
  )
}
