import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { MapPin, DollarSign } from 'lucide-react'
import { formatCurrency, getScrapTypeLabel } from '@/lib/utils'
import type { Job } from '@/types'

export default async function DriverDashboard() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  // Check driver approval status
  const { data: driver } = await supabase
    .from('drivers')
    .select('*')
    .eq('user_id', user.id)
    .single()

  if (!driver?.is_approved) {
    redirect('/driver/pending')
  }

  // Get available jobs in Calgary
  const { data: jobs } = await supabase
    .from('jobs')
    .select('*, customer:profiles!jobs_customer_id_fkey(*)')
    .eq('status', 'pending')
    .is('driver_id', null)
    .order('created_at', { ascending: false })

  return (
    <div className="pb-24">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Available Jobs</h1>
        <span className="text-sm text-gray-400">{(jobs ?? []).length} near you</span>
      </div>

      {(jobs ?? []).length === 0 ? (
        <div className="text-center py-20">
          <div className="text-5xl mb-4">🔍</div>
          <h2 className="text-xl font-semibold text-gray-700 mb-2">No jobs right now</h2>
          <p className="text-gray-400">Check back soon — new haul jobs are posted daily</p>
        </div>
      ) : (
        <div className="space-y-4">
          {(jobs ?? []).map((job: Job) => (
            <Link key={job.id} href={`/driver/jobs/${job.id}`}>
              <div className="bg-white rounded-xl border border-gray-100 p-4 hover:border-orange-200 transition-colors">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-gray-900">{job.title}</h3>
                  {job.price && (
                    <span className="flex items-center gap-1 text-orange-500 font-bold">
                      <DollarSign className="w-4 h-4" />
                      {formatCurrency(job.price)}
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-500 mb-3">{getScrapTypeLabel(job.scrap_type)}</p>
                <div className="flex items-center gap-1 text-sm text-gray-400">
                  <MapPin className="w-4 h-4" />
                  {job.pickup_address}
                </div>
                {job.estimated_weight && (
                  <p className="text-xs text-gray-400 mt-2">Est. amount: {job.estimated_weight}</p>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
