export default function About() {
  return (
    <section id="about" className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-slate-950">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            About Us
          </h2>
          <p className="text-lg sm:text-xl text-gray-700 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Future Forge Labs is an AI-first software company helping enterprises build intelligent systems that scale reliably in real-world environments. We combine deep AI expertise with enterprise delivery rigor.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-12">
          <div className="bg-white dark:bg-slate-800/50 border border-gray-200 dark:border-slate-700 rounded-xl p-6 sm:p-8">
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-600/20 rounded-full flex items-center justify-center text-purple-600 dark:text-purple-400 mb-4">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-3">Our Vision</h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              To become a globally trusted partner for organizations building the next generation of AI-driven products and platforms.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-800/50 border border-gray-200 dark:border-slate-700 rounded-xl p-6 sm:p-8">
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-600/20 rounded-lg flex items-center justify-center text-purple-600 dark:text-purple-400 mb-4">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-3">Our Mission</h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              To enable enterprises to adopt AI responsibly by delivering secure, scalable, and production-ready AI solutions.
            </p>
          </div>
        </div>

        <div className="text-center">
          <div className="flex flex-wrap items-center justify-center gap-4 text-sm sm:text-base text-gray-600 dark:text-gray-400">
            <span className="text-teal-600 dark:text-teal-400 font-medium">Enterprise</span>
            <span className="text-gray-400 dark:text-gray-600">•</span>
            <span className="text-teal-600 dark:text-teal-400 font-medium">SaaS</span>
            <span className="text-gray-400 dark:text-gray-600">•</span>
            <span className="text-teal-600 dark:text-teal-400 font-medium">FinTech</span>
            <span className="text-gray-400 dark:text-gray-600">•</span>
            <span className="text-gray-900 dark:text-white">Healthcare</span>
            <span className="text-gray-400 dark:text-gray-600">•</span>
            <span className="text-gray-900 dark:text-white">Retail & E-commerce</span>
            <span className="text-gray-400 dark:text-gray-600">•</span>
            <span className="text-gray-900 dark:text-white">Logistics & Manufacturing</span>
          </div>
        </div>
      </div>
    </section>
  )
}

