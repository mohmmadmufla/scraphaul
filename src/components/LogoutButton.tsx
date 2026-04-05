'use client'

import { useRouter } from 'next/navigation'
import { LogOut } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'

export default function LogoutButton() {
  const router = useRouter()

  async function handleLogout() {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/')
  }

  return (
    <button
      onClick={handleLogout}
      className="w-full flex items-center justify-center gap-2 border border-red-200 text-red-500 font-medium py-3 rounded-xl hover:bg-red-50 transition-colors"
    >
      <LogOut className="w-4 h-4" />
      Log out
    </button>
  )
}
