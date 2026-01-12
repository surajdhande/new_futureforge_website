export default function CTABanner() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-purple-600 via-purple-700 to-teal-600">
      <div className="container mx-auto max-w-5xl text-center">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6">
          Building Enterprise-Grade AI Products That Scale With Your Business
        </h2>
        <p className="text-lg sm:text-xl text-white/90 mb-8 sm:mb-10 max-w-3xl mx-auto">
          Partner with a team trusted to deliver AI at enterprise scale.
        </p>
        <button className="px-8 py-4 bg-white hover:bg-gray-100 text-purple-600 rounded-lg text-lg font-semibold transition-all transform hover:scale-105 flex items-center space-x-2 mx-auto">
          <span>Schedule a Strategic AI Consultation</span>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </button>
      </div>
    </section>
  )
}

