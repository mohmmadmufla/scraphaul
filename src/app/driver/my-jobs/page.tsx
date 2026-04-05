import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { formatCurrency, formatDate, getStatusColor, getScrapTypeLabel } from '@/lib/utils'
import type { Job } from '@/types'
import CompleteJobButton from './CompleteJobButton'

export default async function DriverMyJobsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: driver } = await supabase
    .from('drivers')
    .select('id')
    .eq('user_id', user.id)
    .single()

  const { data: jobs } = await supabase
    .from('jobs')
    .select('*, customer:profiles!jobs_customer_id_fkey(*)')
    .eq('driver_id', driver?.id)
    .order('created_at', { ascending: false })

  const activeJobs = (jobs ?? []).filter((j: Job) => ['accepted', 'in_progress'].includes(j.status))
  const doneJobs = (jobs ?? []).filter((j: Job) => j.status === 'completed')

  const totalEarned = doneJobs.reduce((sum: number, j: Job) => sum + (j.price ?? 0) * 0.85, 0)

  return (
    <div className="pb-24">
      <h1 className="text-2xl font-bold text-gray-900 mb-4">My Jobs</h1>

      {/* Earnings summary */}
      <div className="bg-orange-500 text-white rounded-xl p-5 mb-8">
        <p className="text-sm text-orange-100 mb-1">Total Earned</p>
        <p className="text-3xl font-bold">{formatCurrency(totalEarned)}</p>
        <p className="text-sm text-orange-200 mt-1">{doneJobs.length} completed jobs</p>
      </div>

      {/* Active jobs */}
      {activeJobs.length > 0 && (
        <section className="mb-8">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">Active</h2>
          <div className="space-y-4">
            {activeJobs.map((job: Job) => (
              <div key={job.id} className="bg-white rounded-xl border border-gray-100 p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-gray-900">{job.title}</h3>
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${getStatusColor(job.status)}`}>
                    {job.status.replace('_', ' ')}
                  </span>
                </div>
                <p className="text-sm text-gray-500 mb-1">{getScrapTypeLabel(job.scrap_type)}</p>
                <p className="text-sm text-gray-400 mb-3">{job.pickup_address}</p>
                <div className="flex items-center justify-between">
                  {job.price && (
                    <span className="text-orange-500 font-bold">{formatCurrency(job.price * 0.85)}</span>
                  )}
                  <CompleteJobButton jobId={job.id} />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Past jobs */}
      {doneJobs.length > 0 && (
        <section>
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">Completed</h2>
          <div className="space-y-3">
            {doneJobs.map((job: Job) => (
              <div key={job.id} className="bg-white rounded-xl border border-gray-100 p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-medium text-gray-800">{job.title}</h3>
                    <p className="text-xs text-gray-400 mt-1">{formatDate(job.completed_at ?? job.created_at)}</p>
                  </div>
                  {job.price && (
                    <span className="text-green-600 font-semibold">{formatCurrency(job.price * 0.85)}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {(jobs ?? []).length === 0 && (
        <div className="text-center py-20">
          <div className="text-5xl mb-4">🚛</div>
          <h2 className="text-xl font-semibold text-gray-700 mb-2">No jobs yet</h2>
          <p className="text-gray-400 mb-6">Browse available jobs and accept your first haul</p>
          <Link
            href="/driver"
            className="inline-block bg-orange-500 text-white font-semibold px-6 py-3 rounded-lg hover:bg-orange-600 transition-colors"
          >
            Find Jobs
          </Link>
        </div>
      )}
    </div>
  )
}
