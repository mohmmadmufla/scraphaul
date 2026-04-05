import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { formatCurrency, formatDate, getStatusColor, getScrapTypeLabel } from '@/lib/utils'
import { MapPin, Phone, Star, Truck } from 'lucide-react'

export default async function JobDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()

  const { data: job } = await supabase
    .from('jobs')
    .select('*, customer:profiles!jobs_customer_id_fkey(*), driver:drivers(*, profile:profiles(*))')
    .eq('id', id)
    .single()

  if (!job) notFound()

  return (
    <div className="pb-24">
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">{job.title}</h1>
        <span className={`text-sm font-medium px-3 py-1 rounded-full ${getStatusColor(job.status)}`}>
          {job.status.replace('_', ' ')}
        </span>
      </div>

      {/* Details card */}
      <div className="bg-white rounded-xl border border-gray-100 p-5 mb-4 space-y-4">
        <div>
          <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">Type</p>
          <p className="text-gray-800 font-medium">{getScrapTypeLabel(job.scrap_type)}</p>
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
            <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">Estimated Amount</p>
            <p className="text-gray-700">{job.estimated_weight}</p>
          </div>
        )}
        {job.price && (
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">Price</p>
            <p className="text-orange-500 font-bold text-lg">{formatCurrency(job.price)}</p>
          </div>
        )}
        <div>
          <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">Posted</p>
          <p className="text-gray-500 text-sm">{formatDate(job.created_at)}</p>
        </div>
      </div>

      {/* Driver card */}
      {job.driver ? (
        <div className="bg-white rounded-xl border border-gray-100 p-5 mb-4">
          <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Truck className="w-4 h-4 text-orange-500" /> Your Driver
          </h2>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 font-bold text-lg">
              {job.driver.profile?.full_name?.[0] ?? 'D'}
            </div>
            <div>
              <p className="font-semibold text-gray-900">{job.driver.profile?.full_name}</p>
              <div className="flex items-center gap-1 text-sm text-gray-500">
                <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                {job.driver.rating?.toFixed(1) ?? 'New'} &bull; {job.driver.total_jobs} jobs
              </div>
            </div>
            {job.driver.profile?.phone && (
              <a
                href={`tel:${job.driver.profile.phone}`}
                className="ml-auto flex items-center gap-1 text-sm text-orange-500 font-medium"
              >
                <Phone className="w-4 h-4" /> Call
              </a>
            )}
          </div>
        </div>
      ) : (
        job.status === 'pending' && (
          <div className="bg-orange-50 border border-orange-100 rounded-xl p-5 text-center text-orange-600">
            <Truck className="w-8 h-8 mx-auto mb-2 opacity-60" />
            <p className="font-medium">Waiting for a driver to accept your job...</p>
            <p className="text-sm mt-1 text-orange-400">You&apos;ll be notified when a driver picks it up</p>
          </div>
        )
      )}
    </div>
  )
}
