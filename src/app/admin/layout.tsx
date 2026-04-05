import Link from 'next/link'
import { Truck, LayoutDashboard, Users, Briefcase, UserCheck } from 'lucide-react'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-56 bg-gray-900 text-white flex flex-col fixed top-0 left-0 h-full">
        <div className="flex items-center gap-2 px-5 py-5 border-b border-gray-700">
          <Truck className="w-6 h-6 text-orange-400" />
          <span className="font-bold">ScrapHaul Admin</span>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1">
          {[
            { href: '/admin', icon: LayoutDashboard, label: 'Overview' },
            { href: '/admin/jobs', icon: Briefcase, label: 'All Jobs' },
            { href: '/admin/drivers', icon: UserCheck, label: 'Drivers' },
            { href: '/admin/users', icon: Users, label: 'Users' },
          ].map(({ href, icon: Icon, label }) => (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-300 hover:bg-gray-800 hover:text-white text-sm font-medium transition-colors"
            >
              <Icon className="w-4 h-4" />
              {label}
            </Link>
          ))}
        </nav>
      </aside>

      {/* Main content */}
      <main className="ml-56 flex-1 p-8">
        {children}
      </main>
    </div>
  )
}
