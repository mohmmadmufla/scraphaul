import { createClient } from '@/lib/supabase/server'
import { formatCurrency, formatDate, getStatusColor } from '@/lib/utils'

export default async function AdminJobsPage() {
  const supabase = await createClient()

  const { data: jobs } = await supabase
    .from('jobs')
    .select('*, customer:profiles!jobs_customer_id_fkey(full_name), driver:drivers(profile:profiles(full_name))')
    .order('created_at', { ascending: false })

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-8">All Jobs</h1>

      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 text-left">
              <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Job</th>
              <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Customer</th>
              <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Driver</th>
              <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Price</th>
              <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {(jobs ?? []).map((job) => (
              <tr key={job.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-800 max-w-xs truncate">{job.title}</td>
                <td className="px-6 py-4 text-gray-500">{job.customer?.full_name ?? '—'}</td>
                <td className="px-6 py-4 text-gray-500">{job.driver?.profile?.full_name ?? 'Unassigned'}</td>
                <td className="px-6 py-4">
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${getStatusColor(job.status)}`}>
                    {job.status.replace('_', ' ')}
                  </span>
                </td>
                <td className="px-6 py-4 text-gray-700">{job.price ? formatCurrency(job.price) : '—'}</td>
                <td className="px-6 py-4 text-gray-400 text-xs">{formatDate(job.created_at)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
