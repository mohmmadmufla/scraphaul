import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { Plus } from 'lucide-react'
import { formatCurrency, formatDate, getStatusColor, getScrapTypeLabel } from '@/lib/utils'
import type { Job } from '@/types'

export default async function CustomerDashboard() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: jobs } = await supabase
    .from('jobs')
    .select('*, driver:drivers(*, profile:profiles(*))')
    .eq('customer_id', user?.id)
    .order('created_at', { ascending: false })

  const activeJobs = (jobs ?? []).filter((j: Job) =>
    ['pending', 'accepted', 'in_progress'].includes(j.status)
  )
  const pastJobs = (jobs ?? []).filter((j: Job) =>
    ['completed', 'cancelled'].includes(j.status)
  )

  return (
    <div className="pb-24">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-gray-900">My Jobs</h1>
        <Link
          href="/customer/post-job"
          className="flex items-center gap-2 bg-orange-500 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors"
        >
          <Plus className="w-4 h-4" /> Post Job
        </Link>
      </div>

      {/* Active jobs */}
      {activeJobs.length > 0 && (
        <section className="mb-8">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">Active</h2>
          <div className="space-y-3">
            {activeJobs.map((job: Job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        </section>
      )}

      {/* Past jobs */}
      {pastJobs.length > 0 && (
        <section>
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">Past Jobs</h2>
          <div className="space-y-3">
            {pastJobs.map((job: Job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        </section>
      )}

      {/* Empty state */}
      {(jobs ?? []).length === 0 && (
        <div className="text-center py-20">
          <div className="text-5xl mb-4">🚛</div>
          <h2 className="text-xl font-semibold text-gray-700 mb-2">No jobs yet</h2>
          <p className="text-gray-400 mb-6">Post your first haul job and get matched with a driver</p>
          <Link
            href="/customer/post-job"
            className="inline-flex items-center gap-2 bg-orange-500 text-white font-semibold px-6 py-3 rounded-lg hover:bg-orange-600 transition-colors"
          >
            <Plus className="w-4 h-4" /> Post a Job
          </Link>
        </div>
      )}
    </div>
  )
}

function JobCard({ job }: { job: Job }) {
  return (
    <Link href={`/customer/jobs/${job.id}`}>
      <div className="bg-white rounded-xl border border-gray-100 p-4 hover:border-orange-200 transition-colors">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-semibold text-gray-900">{job.title}</h3>
          <span className={`text-xs font-medium px-2 py-1 rounded-full ${getStatusColor(job.status)}`}>
            {job.status.replace('_', ' ')}
          </span>
        </div>
        <p className="text-sm text-gray-500 mb-2">{getScrapTypeLabel(job.scrap_type)}</p>
        <p className="text-sm text-gray-400">{job.pickup_address}</p>
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-50">
          <span className="text-xs text-gray-400">{formatDate(job.created_at)}</span>
          {job.price && (
            <span className="text-sm font-semibold text-orange-500">{formatCurrency(job.price)}</span>
          )}
        </div>
      </div>
    </Link>
  )
}
