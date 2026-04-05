'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

export default function ApproveDriverButton({ driverId }: { driverId: string }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  async function approve() {
    setLoading(true)
    const supabase = createClient()
    await supabase.from('drivers').update({ is_approved: true }).eq('id', driverId)
    router.refresh()
  }

  return (
    <button
      onClick={approve}
      disabled={loading}
      className="bg-green-500 text-white text-sm font-semibold px-4 py-1.5 rounded-lg hover:bg-green-600 transition-colors disabled:opacity-60"
    >
      {loading ? 'Approving...' : 'Approve'}
    </button>
  )
}
