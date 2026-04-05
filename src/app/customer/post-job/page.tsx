'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Upload, MapPin } from 'lucide-react'
import type { ScrapType } from '@/types'

const SCRAP_TYPES: { value: ScrapType; label: string }[] = [
  { value: 'metal', label: 'Metal / Steel' },
  { value: 'electronics', label: 'Electronics' },
  { value: 'appliances', label: 'Appliances' },
  { value: 'construction', label: 'Construction Debris' },
  { value: 'furniture', label: 'Furniture' },
  { value: 'mixed', label: 'Mixed / General Junk' },
  { value: 'other', label: 'Other' },
]

export default function PostJobPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [scrapType, setScrapType] = useState<ScrapType>('mixed')
  const [address, setAddress] = useState('')
  const [estimatedWeight, setEstimatedWeight] = useState('')
  const [price, setPrice] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      router.push('/login')
      return
    }

    const { data, error: jobError } = await supabase
      .from('jobs')
      .insert({
        customer_id: user.id,
        title,
        description,
        scrap_type: scrapType,
        pickup_address: address,
        pickup_lat: 51.0447, // Calgary default — will be updated with real geocoding
        pickup_lng: -114.0719,
        estimated_weight: estimatedWeight,
        price: price ? parseFloat(price) : null,
        status: 'pending',
        photos: [],
      })
      .select()
      .single()

    if (jobError) {
      setError(jobError.message)
      setLoading(false)
      return
    }

    router.push(`/customer/jobs/${data.id}`)
  }

  return (
    <div className="pb-24">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">Post a Haul Job</h1>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg px-4 py-3 mb-6">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Title */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Job Title</label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400"
            placeholder="e.g. Old metal fencing removal"
          />
        </div>

        {/* Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Type of Scrap</label>
          <div className="grid grid-cols-2 gap-2">
            {SCRAP_TYPES.map((type) => (
              <button
                key={type.value}
                type="button"
                onClick={() => setScrapType(type.value)}
                className={`py-2 px-3 text-sm rounded-lg border transition-colors text-left ${
                  scrapType === type.value
                    ? 'border-orange-500 bg-orange-50 text-orange-700 font-medium'
                    : 'border-gray-200 text-gray-600 hover:border-orange-300'
                }`}
              >
                {type.label}
              </button>
            ))}
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <textarea
            required
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400"
            placeholder="Describe what needs to be hauled. Include size, quantity, and any special instructions for the driver."
          />
        </div>

        {/* Pickup address */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Pickup Address</label>
          <div className="relative">
            <MapPin className="absolute left-3 top-3.5 w-4 h-4 text-gray-400" />
            <input
              type="text"
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full border border-gray-200 rounded-lg pl-10 pr-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400"
              placeholder="Street address, Calgary, AB"
            />
          </div>
        </div>

        {/* Estimated weight */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Estimated Amount (optional)</label>
          <input
            type="text"
            value={estimatedWeight}
            onChange={(e) => setEstimatedWeight(e.target.value)}
            className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400"
            placeholder="e.g. 500 lbs, one truck load, 2 rooms worth"
          />
        </div>

        {/* Price offer */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Your Price Offer (CAD)</label>
          <div className="relative">
            <span className="absolute left-3 top-3.5 text-gray-400 text-sm">$</span>
            <input
              type="number"
              min="0"
              step="0.01"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full border border-gray-200 rounded-lg pl-7 pr-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400"
              placeholder="0.00"
            />
          </div>
          <p className="text-xs text-gray-400 mt-1">Leave blank and let drivers make offers</p>
        </div>

        {/* Photos placeholder */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Photos (optional)</label>
          <div className="border-2 border-dashed border-gray-200 rounded-lg p-6 text-center text-gray-400 hover:border-orange-300 transition-colors">
            <Upload className="w-8 h-8 mx-auto mb-2" />
            <p className="text-sm">Photo upload coming soon</p>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-orange-500 text-white font-semibold py-4 rounded-xl hover:bg-orange-600 transition-colors disabled:opacity-60 text-lg"
        >
          {loading ? 'Posting...' : 'Post Job'}
        </button>
      </form>
    </div>
  )
}
