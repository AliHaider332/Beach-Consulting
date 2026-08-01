import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-white text-gray-900 w-full shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Footer */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <h2 className="text-2xl font-bold text-secondary mb-3">YOUR LOGO</h2>
            <p className="text-gray-600 text-sm">
              Helping people get healthy is one of the best things you can do.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-semibold mb-3 text-gray-900">Company</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-gray-600 hover:text-secondary text-sm transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-gray-600 hover:text-secondary text-sm transition-colors"
                >
                  Our Mission
                </Link>
              </li>
              <li>
                <Link
                  href="/apply"
                  className="text-gray-600 hover:text-secondary text-sm transition-colors"
                >
                  Apply Now
                </Link>
              </li>
              <li>
                <Link
                  href="/training"
                  className="text-gray-600 hover:text-secondary text-sm transition-colors"
                >
                  Training
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-3 text-gray-900">Resources</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/store"
                  className="text-gray-600 hover:text-secondary text-sm transition-colors"
                >
                  Store
                </Link>
              </li>
              <li>
                <Link
                  href="/instalink"
                  className="text-gray-600 hover:text-secondary text-sm transition-colors"
                >
                  InstaLink
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="text-gray-600 hover:text-secondary text-sm transition-colors"
                >
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-3 text-gray-900">Connect</h3>
            <ul className="space-y-2">
              <li className="text-gray-600 text-sm flex items-center gap-2">
                <svg
                  className="w-4 h-4 text-secondary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                info@beachconsulting.com
              </li>
              <li className="text-gray-600 text-sm flex items-center gap-2">
                <svg
                  className="w-4 h-4 text-secondary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                0000000
              </li>
              <li className="text-gray-600 text-sm flex items-center gap-2">
                <svg
                  className="w-4 h-4 text-secondary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                Location
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-200 mt-8 pt-6 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Beach Consulting. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
