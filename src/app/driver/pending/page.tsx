import { Truck, Clock } from 'lucide-react'
import Link from 'next/link'

export default function DriverPendingPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-2xl border border-gray-100 p-8 text-center">
        <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <Clock className="w-8 h-8 text-orange-500" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-3">Application Under Review</h1>
        <p className="text-gray-500 mb-6">
          Your driver application has been submitted. Our team will review and approve your account within 24 hours.
          You&apos;ll receive an email once approved.
        </p>
        <div className="bg-orange-50 rounded-xl p-4 text-sm text-orange-700 mb-6">
          <strong>What happens next?</strong><br />
          We verify your driver&apos;s license and vehicle details. Once approved, you can start accepting haul jobs right away.
        </div>
        <Link href="/" className="text-orange-500 font-medium hover:underline text-sm">
          Back to home
        </Link>
      </div>
    </div>
  )
}
