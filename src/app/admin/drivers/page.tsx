import { createClient } from '@/lib/supabase/server'
import { Star, CheckCircle, Clock } from 'lucide-react'
import ApproveDriverButton from './ApproveDriverButton'

export default async function AdminDriversPage() {
  const supabase = await createClient()

  const { data: drivers } = await supabase
    .from('drivers')
    .select('*, profile:profiles(*)')
    .order('created_at', { ascending: false })

  const pending = (drivers ?? []).filter((d) => !d.is_approved)
  const approved = (drivers ?? []).filter((d) => d.is_approved)

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-8">Drivers</h1>

      {/* Pending approval */}
      {pending.length > 0 && (
        <section className="mb-10">
          <h2 className="font-semibold text-gray-700 mb-4 flex items-center gap-2">
            <Clock className="w-4 h-4 text-yellow-500" />
            Awaiting Approval ({pending.length})
          </h2>
          <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 text-left">
                  <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Name</th>
                  <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Email</th>
                  <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Phone</th>
                  <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {pending.map((driver) => (
                  <tr key={driver.id}>
                    <td className="px-6 py-4 font-medium text-gray-800">{driver.profile?.full_name}</td>
                    <td className="px-6 py-4 text-gray-500">{driver.profile?.email}</td>
                    <td className="px-6 py-4 text-gray-500">{driver.profile?.phone}</td>
                    <td className="px-6 py-4">
                      <ApproveDriverButton driverId={driver.id} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Approved drivers */}
      <section>
        <h2 className="font-semibold text-gray-700 mb-4 flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-green-500" />
          Active Drivers ({approved.length})
        </h2>
        <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 text-left">
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Name</th>
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Email</th>
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Jobs</th>
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Rating</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {approved.map((driver) => (
                <tr key={driver.id}>
                  <td className="px-6 py-4 font-medium text-gray-800">{driver.profile?.full_name}</td>
                  <td className="px-6 py-4 text-gray-500">{driver.profile?.email}</td>
                  <td className="px-6 py-4 text-gray-700">{driver.total_jobs ?? 0}</td>
                  <td className="px-6 py-4">
                    <span className="flex items-center gap-1 text-gray-700">
                      <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                      {driver.rating?.toFixed(1) ?? 'New'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
