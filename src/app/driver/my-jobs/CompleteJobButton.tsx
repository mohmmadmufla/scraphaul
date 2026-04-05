'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

export default function CompleteJobButton({ jobId }: { jobId: string }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  async function complete() {
    setLoading(true)
    const supabase = createClient()

    await supabase
      .from('jobs')
      .update({ status: 'completed', completed_at: new Date().toISOString() })
      .eq('id', jobId)

    router.refresh()
  }

  return (
    <button
      onClick={complete}
      disabled={loading}
      className="bg-green-500 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-green-600 transition-colors disabled:opacity-60"
    >
      {loading ? 'Completing...' : 'Mark Complete'}
    </button>
  )
}
