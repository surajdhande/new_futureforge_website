export default function Footer() {
  return (
    <footer className="bg-gray-900 dark:bg-slate-950 border-t border-gray-800 dark:border-slate-800 py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12 mb-8">
          <div>
            <div className="text-white text-xl font-bold mb-4">Future Forge Labs</div>
            <p className="text-gray-400 text-sm sm:text-base">
              Building intelligent systems that endure.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 text-lg">Company</h3>
            <ul className="space-y-3">
              <li>
                <a href="#about" className="text-gray-400 hover:text-purple-400 transition-colors text-sm sm:text-base">
                  About
                </a>
              </li>
              <li>
                <a href="#services" className="text-gray-400 hover:text-purple-400 transition-colors text-sm sm:text-base">
                  Services
                </a>
              </li>
              <li>
                <a href="#industries" className="text-gray-400 hover:text-purple-400 transition-colors text-sm sm:text-base">
                  Industries
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 text-lg">Connect</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors text-sm sm:text-base">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors text-sm sm:text-base">
                  Twitter
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors text-sm sm:text-base">
                  GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 dark:border-slate-800 pt-8 text-center">
          <p className="text-gray-400 text-sm sm:text-base">
            © 2026 Future Forge Labs LLP. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

