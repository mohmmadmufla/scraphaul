import { createClient } from '@/lib/supabase/server'
import { formatCurrency } from '@/lib/utils'
import { Briefcase, Users, Truck, DollarSign } from 'lucide-react'

export default async function AdminOverviewPage() {
  const supabase = await createClient()

  const [
    { count: totalJobs },
    { count: pendingJobs },
    { count: completedJobs },
    { count: totalUsers },
    { count: totalDrivers },
    { count: pendingDrivers },
    { data: payments },
  ] = await Promise.all([
    supabase.from('jobs').select('*', { count: 'exact', head: true }),
    supabase.from('jobs').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
    supabase.from('jobs').select('*', { count: 'exact', head: true }).eq('status', 'completed'),
    supabase.from('profiles').select('*', { count: 'exact', head: true }).eq('role', 'customer'),
    supabase.from('drivers').select('*', { count: 'exact', head: true }).eq('is_approved', true),
    supabase.from('drivers').select('*', { count: 'exact', head: true }).eq('is_approved', false),
    supabase.from('payments').select('platform_fee').eq('status', 'completed'),
  ])

  const totalRevenue = (payments ?? []).reduce((sum, p) => sum + (p.platform_fee ?? 0), 0)

  const stats = [
    { label: 'Total Jobs', value: totalJobs ?? 0, sub: `${pendingJobs ?? 0} pending`, icon: Briefcase, color: 'text-blue-500 bg-blue-50' },
    { label: 'Completed Jobs', value: completedJobs ?? 0, sub: 'all time', icon: Briefcase, color: 'text-green-500 bg-green-50' },
    { label: 'Customers', value: totalUsers ?? 0, sub: 'registered', icon: Users, color: 'text-purple-500 bg-purple-50' },
    { label: 'Active Drivers', value: totalDrivers ?? 0, sub: `${pendingDrivers ?? 0} awaiting approval`, icon: Truck, color: 'text-orange-500 bg-orange-50' },
    { label: 'Platform Revenue', value: formatCurrency(totalRevenue), sub: '15% commission', icon: DollarSign, color: 'text-emerald-500 bg-emerald-50' },
  ]

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-8">Dashboard Overview</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl border border-gray-100 p-5">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-4 ${stat.color}`}>
              <stat.icon className="w-5 h-5" />
            </div>
            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            <p className="text-sm font-medium text-gray-600">{stat.label}</p>
            <p className="text-xs text-gray-400 mt-1">{stat.sub}</p>
          </div>
        ))}
      </div>

      {/* Recent activity */}
      <RecentJobs />
    </div>
  )
}

async function RecentJobs() {
  const supabase = await createClient()

  const { data: jobs } = await supabase
    .from('jobs')
    .select('*, customer:profiles!jobs_customer_id_fkey(full_name)')
    .order('created_at', { ascending: false })
    .limit(10)

  return (
    <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-50">
        <h2 className="font-semibold text-gray-900">Recent Jobs</h2>
      </div>
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-gray-50 text-left">
            <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Job</th>
            <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Customer</th>
            <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Status</th>
            <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Price</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {(jobs ?? []).map((job) => (
            <tr key={job.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 font-medium text-gray-800">{job.title}</td>
              <td className="px-6 py-4 text-gray-500">{job.customer?.full_name}</td>
              <td className="px-6 py-4">
                <span className="capitalize text-xs bg-gray-100 px-2 py-1 rounded-full">
                  {job.status.replace('_', ' ')}
                </span>
              </td>
              <td className="px-6 py-4 text-gray-700">
                {job.price ? formatCurrency(job.price) : '—'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
