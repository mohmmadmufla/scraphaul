import Link from 'next/link'
import { Truck, Plus, List, User } from 'lucide-react'

export default function CustomerLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Top nav */}
      <nav className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Truck className="w-6 h-6 text-orange-500" />
          <span className="font-bold text-gray-900">ScrapHaul</span>
        </div>
        <Link href="/customer/profile" className="text-sm text-gray-500 hover:text-gray-700">
          My Account
        </Link>
      </nav>

      {/* Content */}
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 py-8">
        {children}
      </main>

      {/* Bottom tab bar */}
      <nav className="bg-white border-t border-gray-100 fixed bottom-0 left-0 right-0">
        <div className="max-w-3xl mx-auto flex">
          <Link href="/customer" className="flex-1 flex flex-col items-center py-3 text-gray-500 hover:text-orange-500 text-xs gap-1">
            <List className="w-5 h-5" />
            My Jobs
          </Link>
          <Link href="/customer/post-job" className="flex-1 flex flex-col items-center py-3 text-gray-500 hover:text-orange-500 text-xs gap-1">
            <Plus className="w-5 h-5" />
            Post Job
          </Link>
          <Link href="/customer/profile" className="flex-1 flex flex-col items-center py-3 text-gray-500 hover:text-orange-500 text-xs gap-1">
            <User className="w-5 h-5" />
            Profile
          </Link>
        </div>
      </nav>
    </div>
  )
}
