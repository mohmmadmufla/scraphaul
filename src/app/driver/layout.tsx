import Link from 'next/link'
import { Truck, Map, List, User } from 'lucide-react'

export default function DriverLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <nav className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Truck className="w-6 h-6 text-orange-500" />
          <span className="font-bold text-gray-900">ScrapHaul Driver</span>
        </div>
      </nav>

      <main className="flex-1 max-w-3xl w-full mx-auto px-4 py-8">
        {children}
      </main>

      <nav className="bg-white border-t border-gray-100 fixed bottom-0 left-0 right-0">
        <div className="max-w-3xl mx-auto flex">
          <Link href="/driver" className="flex-1 flex flex-col items-center py-3 text-gray-500 hover:text-orange-500 text-xs gap-1">
            <Map className="w-5 h-5" />
            Find Jobs
          </Link>
          <Link href="/driver/my-jobs" className="flex-1 flex flex-col items-center py-3 text-gray-500 hover:text-orange-500 text-xs gap-1">
            <List className="w-5 h-5" />
            My Jobs
          </Link>
          <Link href="/driver/profile" className="flex-1 flex flex-col items-center py-3 text-gray-500 hover:text-orange-500 text-xs gap-1">
            <User className="w-5 h-5" />
            Profile
          </Link>
        </div>
      </nav>
    </div>
  )
}
