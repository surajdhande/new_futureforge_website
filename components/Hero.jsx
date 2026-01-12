export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gray-50 dark:bg-slate-900">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-50/50 dark:from-purple-900/20 via-white dark:via-slate-900 to-teal-50/50 dark:to-teal-900/20"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(139,92,246,0.05),transparent_50%)] dark:bg-[radial-gradient(circle_at_50%_50%,rgba(139,92,246,0.1),transparent_50%)]"></div>
      
      <div className="relative z-10 container mx-auto max-w-5xl text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
          <span className="text-gray-900 dark:text-white">Enterprise AI Solutions</span>
          <br />
          <span className="bg-gradient-to-r from-purple-600 via-purple-500 to-teal-600 dark:from-purple-400 dark:via-purple-500 dark:to-teal-400 bg-clip-text text-transparent">
            Built to Scale, Secure, and Deliver Results
          </span>
        </h1>
        
        <p className="text-lg sm:text-xl md:text-2xl text-gray-700 dark:text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
          We help global enterprises and high-growth companies design, build, and scale AI-powered software products that drive measurable business outcomes.
        </p>
        
        <button className="px-8 py-4 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-lg font-semibold transition-all transform hover:scale-105 flex items-center space-x-2 mx-auto mb-6">
          <span>Talk to Us</span>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </button>
        
        <p className="text-gray-600 dark:text-gray-400 text-base sm:text-lg">
          We don't just build for clients — we build and scale our own AI products.
        </p>
      </div>
    </section>
  )
}

