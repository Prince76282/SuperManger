export default function Footer() {
  return (
    <footer className="relative w-full min-h-[600px] flex flex-col justify-center overflow-hidden pt-20 pb-0 bg-[#2D161B] text-white">
      <div className="max-w-[1400px] mx-auto w-full px-6 lg:px-12 relative z-10 flex flex-col lg:flex-row justify-between gap-12 lg:gap-20">
        {/* Left section */}
        <div className="flex flex-col justify-between min-h-[400px]">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-white text-[#2D161B] rounded-md p-1 w-8 h-8 flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  className="w-5 h-5"
                >
                  <path d="M12 2L2 22h20L12 2zm0 4l6 12H6l6-12z" />
                  <circle cx="12" cy="15" r="2" />
                </svg>
              </div>
              <span className="text-xl font-bold tracking-widest uppercase">
                Superhuman
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight max-w-md mt-8">
              Superpowers,
              <br />
              everywhere you work
            </h2>
          </div>

          <div className="mt-auto pb-8 lg:pb-0">
            <p className="text-sm text-gray-300 font-medium">
              Builders of Superhuman Platform® apps
            </p>
          </div>
        </div>

        {/* Right section */}
        <div className="flex-1 border border-white/20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/20 h-full">
            {/* Products */}
            <div className="p-8">
              <h3 className="font-bold text-lg mb-6">Products</h3>
              <ul className="space-y-4 text-gray-300 text-sm">
                <li>
                  <a href="#" className="hover:text-white">
                    Superhuman Go
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Grammarly
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Coda
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Superhuman Mail
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Agent Store
                  </a>
                </li>
              </ul>
            </div>

            {/* Company */}
            <div className="p-8">
              <h3 className="font-bold text-lg mb-6">Company</h3>
              <ul className="space-y-4 text-gray-300 text-sm">
                <li>
                  <a href="#" className="hover:text-white">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Help Center
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-white flex items-center gap-1"
                  >
                    Careers <span className="text-xs">↗</span>
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Partners
                  </a>
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div className="p-8">
              <h3 className="font-bold text-lg mb-6">Legal</h3>
              <ul className="space-y-4 text-gray-300 text-sm">
                <li>
                  <a href="#" className="hover:text-white">
                    Terms
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-white flex items-center gap-1"
                  >
                    Privacy Policy <span className="text-xs">↗</span>
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Trust
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Customer Business Agreement
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Cookies Preferences Center
                  </a>
                </li>
              </ul>
            </div>

            {/* Connect */}
            <div className="p-8">
              <h3 className="font-bold text-lg mb-6">Connect</h3>
              <ul className="space-y-4 text-gray-300 text-sm">
                <li>
                  <a
                    href="#"
                    className="hover:text-white flex items-center gap-3"
                  >
                    <i className="fa-brands fa-linkedin w-4" /> LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-white flex items-center gap-3"
                  >
                    <span className="font-bold w-4 text-center">𝕏</span> X
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-white flex items-center gap-3"
                  >
                    <i className="fa-brands fa-tiktok w-4" /> TikTok
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-white flex items-center gap-3"
                  >
                    <i className="fa-brands fa-instagram w-4" /> Instagram
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-white flex items-center gap-3"
                  >
                    <i className="fa-brands fa-threads w-4" /> Threads
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-white flex items-center gap-3"
                  >
                    <i className="fa-brands fa-facebook w-4" /> Facebook
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Background text */}
      <div className="absolute bottom-[-5%] left-1/2 -translate-x-1/2 w-full text-center pointer-events-none select-none">
        <h1 className="text-[12rem] lg:text-[16rem] font-bold text-white opacity-[0.03] leading-none tracking-widest uppercase truncate px-4">
          Superhuman
        </h1>
      </div>
    </footer>
  );
}
