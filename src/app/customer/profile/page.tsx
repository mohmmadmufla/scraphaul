import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { User, Mail, Phone, LogOut } from 'lucide-react'
import LogoutButton from '@/components/LogoutButton'

export default async function CustomerProfilePage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  const { count: totalJobs } = await supabase
    .from('jobs')
    .select('*', { count: 'exact', head: true })
    .eq('customer_id', user.id)

  const { count: completedJobs } = await supabase
    .from('jobs')
    .select('*', { count: 'exact', head: true })
    .eq('customer_id', user.id)
    .eq('status', 'completed')

  return (
    <div className="pb-24">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">My Profile</h1>

      {/* Avatar */}
      <div className="flex flex-col items-center mb-8">
        <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 font-bold text-3xl mb-3">
          {profile?.full_name?.[0] ?? 'U'}
        </div>
        <h2 className="text-xl font-semibold text-gray-900">{profile?.full_name}</h2>
        <p className="text-sm text-gray-400 capitalize">{profile?.role}</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-white rounded-xl border border-gray-100 p-4 text-center">
          <p className="text-2xl font-bold text-orange-500">{totalJobs ?? 0}</p>
          <p className="text-sm text-gray-500">Total Jobs</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-100 p-4 text-center">
          <p className="text-2xl font-bold text-green-500">{completedJobs ?? 0}</p>
          <p className="text-sm text-gray-500">Completed</p>
        </div>
      </div>

      {/* Info */}
      <div className="bg-white rounded-xl border border-gray-100 divide-y divide-gray-50 mb-6">
        <div className="flex items-center gap-3 p-4">
          <User className="w-5 h-5 text-gray-400" />
          <div>
            <p className="text-xs text-gray-400">Full Name</p>
            <p className="text-gray-800">{profile?.full_name}</p>
          </div>
        </div>
        <div className="flex items-center gap-3 p-4">
          <Mail className="w-5 h-5 text-gray-400" />
          <div>
            <p className="text-xs text-gray-400">Email</p>
            <p className="text-gray-800">{profile?.email}</p>
          </div>
        </div>
        <div className="flex items-center gap-3 p-4">
          <Phone className="w-5 h-5 text-gray-400" />
          <div>
            <p className="text-xs text-gray-400">Phone</p>
            <p className="text-gray-800">{profile?.phone}</p>
          </div>
        </div>
      </div>

      <LogoutButton />
    </div>
  )
}
