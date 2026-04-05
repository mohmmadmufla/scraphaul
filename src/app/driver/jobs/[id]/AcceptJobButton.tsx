'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

export default function AcceptJobButton({ jobId, driverId }: { jobId: string; driverId: string }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  async function accept() {
    setLoading(true)
    const supabase = createClient()

    await supabase
      .from('jobs')
      .update({ driver_id: driverId, status: 'accepted' })
      .eq('id', jobId)

    router.push('/driver/my-jobs')
  }

  return (
    <button
      onClick={accept}
      disabled={loading}
      className="w-full bg-orange-500 text-white font-semibold py-4 rounded-xl hover:bg-orange-600 transition-colors disabled:opacity-60 text-lg"
    >
      {loading ? 'Accepting...' : 'Accept This Job'}
    </button>
  )
}
