import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { Star, Truck, CheckCircle } from 'lucide-react'
import LogoutButton from '@/components/LogoutButton'

export default async function DriverProfilePage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  const { data: driver } = await supabase
    .from('drivers')
    .select('*')
    .eq('user_id', user.id)
    .single()

  return (
    <div className="pb-24">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">Driver Profile</h1>

      {/* Avatar & status */}
      <div className="flex flex-col items-center mb-8">
        <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 font-bold text-3xl mb-3">
          {profile?.full_name?.[0] ?? 'D'}
        </div>
        <h2 className="text-xl font-semibold text-gray-900">{profile?.full_name}</h2>
        <div className="flex items-center gap-2 mt-1">
          {driver?.is_approved ? (
            <span className="flex items-center gap-1 text-green-600 text-sm font-medium">
              <CheckCircle className="w-4 h-4" /> Approved Driver
            </span>
          ) : (
            <span className="text-yellow-600 text-sm font-medium">Pending Approval</span>
          )}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="bg-white rounded-xl border border-gray-100 p-4 text-center">
          <p className="text-2xl font-bold text-orange-500">{driver?.total_jobs ?? 0}</p>
          <p className="text-xs text-gray-500">Jobs Done</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-100 p-4 text-center">
          <div className="flex items-center justify-center gap-1">
            <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
            <p className="text-2xl font-bold text-gray-800">{driver?.rating?.toFixed(1) ?? '--'}</p>
          </div>
          <p className="text-xs text-gray-500">Rating</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-100 p-4 text-center">
          <div className="flex items-center justify-center">
            <div className={`w-3 h-3 rounded-full ${driver?.is_available ? 'bg-green-400' : 'bg-gray-300'}`} />
          </div>
          <p className="text-xs text-gray-500 mt-1">{driver?.is_available ? 'Online' : 'Offline'}</p>
        </div>
      </div>

      {/* Vehicle info */}
      {driver?.vehicle_type && (
        <div className="bg-white rounded-xl border border-gray-100 p-5 mb-6">
          <h3 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
            <Truck className="w-4 h-4 text-orange-400" /> Vehicle
          </h3>
          <p className="text-gray-700">{driver.vehicle_type}</p>
          {driver.vehicle_plate && (
            <p className="text-sm text-gray-400 mt-1">Plate: {driver.vehicle_plate}</p>
          )}
        </div>
      )}

      <LogoutButton />
    </div>
  )
}
