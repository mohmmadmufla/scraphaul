import Link from 'next/link'
import { Truck, MapPin, Shield, DollarSign, Star, ArrowRight } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <Truck className="w-7 h-7 text-orange-500" />
          <span className="text-xl font-bold text-gray-900">ScrapHaul</span>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/login" className="text-sm font-medium text-gray-600 hover:text-gray-900">
            Log in
          </Link>
          <Link
            href="/signup"
            className="text-sm font-medium bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors"
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 pt-20 pb-16 text-center">
        <div className="inline-flex items-center gap-2 bg-orange-50 text-orange-600 text-sm font-medium px-3 py-1 rounded-full mb-6">
          <MapPin className="w-4 h-4" />
          Serving Calgary & surrounding areas
        </div>
        <h1 className="text-5xl font-extrabold text-gray-900 leading-tight mb-6">
          Haul your scrap &amp; junk<br />
          <span className="text-orange-500">in minutes, not days</span>
        </h1>
        <p className="text-xl text-gray-500 max-w-2xl mx-auto mb-10">
          Post your haul job, get matched with a local driver, track them live,
          and pay securely — all in one place.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/signup?role=customer"
            className="flex items-center justify-center gap-2 bg-orange-500 text-white text-lg font-semibold px-8 py-4 rounded-xl hover:bg-orange-600 transition-colors"
          >
            Book a Haul <ArrowRight className="w-5 h-5" />
          </Link>
          <Link
            href="/signup?role=driver"
            className="flex items-center justify-center gap-2 border-2 border-gray-200 text-gray-700 text-lg font-semibold px-8 py-4 rounded-xl hover:border-orange-300 hover:text-orange-600 transition-colors"
          >
            Become a Driver
          </Link>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">How it works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: '1', title: 'Post your job', desc: 'Describe what needs hauling, add photos, and set your pickup location in Calgary.' },
              { step: '2', title: 'Driver accepts', desc: 'A nearby verified driver picks up your job and heads to your location.' },
              { step: '3', title: 'Done & paid', desc: 'Job complete? Pay securely through the app and rate your driver.' },
            ].map((item) => (
              <div key={item.step} className="bg-white rounded-2xl p-6 shadow-sm">
                <div className="w-10 h-10 bg-orange-500 text-white rounded-full flex items-center justify-center font-bold text-lg mb-4">
                  {item.step}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What we haul */}
      <section className="py-20 max-w-5xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">What we haul</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {[
            'Metal & Steel', 'Electronics', 'Appliances',
            'Construction Debris', 'Furniture', 'Mixed / General Junk',
          ].map((item) => (
            <div key={item} className="border border-gray-200 rounded-xl p-4 text-center text-gray-700 font-medium hover:border-orange-300 hover:bg-orange-50 transition-colors">
              {item}
            </div>
          ))}
        </div>
      </section>

      {/* Trust badges */}
      <section className="bg-orange-500 py-16">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-white text-center">
          <div className="flex flex-col items-center gap-2">
            <Shield className="w-8 h-8" />
            <h3 className="font-semibold text-lg">Verified Drivers</h3>
            <p className="text-orange-100 text-sm">All drivers are vetted and approved before taking jobs</p>
          </div>
          <div className="flex flex-col items-center gap-2">
            <DollarSign className="w-8 h-8" />
            <h3 className="font-semibold text-lg">Secure Payments</h3>
            <p className="text-orange-100 text-sm">Pay safely via Stripe — no cash needed</p>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Star className="w-8 h-8" />
            <h3 className="font-semibold text-lg">Rated & Reviewed</h3>
            <p className="text-orange-100 text-sm">See driver ratings before you book</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-8 text-center text-sm text-gray-400">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Truck className="w-5 h-5 text-orange-400" />
          <span className="font-semibold text-gray-600">ScrapHaul</span>
        </div>
        <p>Calgary, Alberta, Canada &mdash; &copy; {new Date().getFullYear()} ScrapHaul. All rights reserved.</p>
      </footer>
    </div>
  )
}
