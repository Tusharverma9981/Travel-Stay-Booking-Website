import { Search, Globe, Menu, User, MapPin, Phone, Mail} from 'lucide-react';
import { Facebook, Twitter, Instagram } from 'lucide-react';

 function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 py-12">
          {/* About */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-4">About</h3>
            <ul className="space-y-3">
              <li>
                <a href="/about" className="text-sm text-gray-700 hover:underline">
                  How Airbnb works
                </a>
              </li>
              <li>
                <a href="/newsroom" className="text-sm text-gray-700 hover:underline">
                  Newsroom
                </a>
              </li>
              <li>
                <a href="/careers" className="text-sm text-gray-700 hover:underline">
                  Careers
                </a>
              </li>
              <li>
                <a href="/investors" className="text-sm text-gray-700 hover:underline">
                  Investors
                </a>
              </li>
            </ul>
          </div>

          {/* Community */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Community</h3>
            <ul className="space-y-3">
              <li>
                <a href="/diversity" className="text-sm text-gray-700 hover:underline">
                  Diversity & Belonging
                </a>
              </li>
              <li>
                <a href="/accessibility" className="text-sm text-gray-700 hover:underline">
                  Accessibility
                </a>
              </li>
              <li>
                <a href="/associates" className="text-sm text-gray-700 hover:underline">
                  Airbnb Associates
                </a>
              </li>
              <li>
                <a href="/referrals" className="text-sm text-gray-700 hover:underline">
                  Invite friends
                </a>
              </li>
            </ul>
          </div>

          {/* Host */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Host</h3>
            <ul className="space-y-3">
              <li>
                <a href="/host" className="text-sm text-gray-700 hover:underline">
                  Try hosting
                </a>
              </li>
              <li>
                <a href="/aircover" className="text-sm text-gray-700 hover:underline">
                  AirCover for Hosts
                </a>
              </li>
              <li>
                <a href="/resources" className="text-sm text-gray-700 hover:underline">
                  Hosting resources
                </a>
              </li>
              <li>
                <a href="/forum" className="text-sm text-gray-700 hover:underline">
                  Community forum
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Support</h3>
            <ul className="space-y-3">
              <li>
                <a href="/help" className="text-sm text-gray-700 hover:underline">
                  Help Center
                </a>
              </li>
              <li>
                <a href="/safety" className="text-sm text-gray-700 hover:underline">
                  Safety information
                </a>
              </li>
              <li>
                <a href="/cancellation" className="text-sm text-gray-700 hover:underline">
                  Cancellation options
                </a>
              </li>
              <li>
                <a href="/contact" className="text-sm text-gray-700 hover:underline">
                  Contact us
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-200 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Left Side */}
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-700">
              <span>© 2026 Airbnb, Inc.</span>
              <span className="hidden md:inline">·</span>
              <a href="/privacy" className="hover:underline">Privacy</a>
              <span>·</span>
              <a href="/terms" className="hover:underline">Terms</a>
              <span>·</span>
              <a href="/sitemap" className="hover:underline">Sitemap</a>
            </div>

            {/* Right Side */}
            <div className="flex items-center gap-6">
              <button className="flex items-center gap-2 text-sm font-semibold text-gray-900 hover:underline">
                <Globe size={16} />
                <span>English (IN)</span>
              </button>
              <button className="text-sm font-semibold text-gray-900 hover:underline">
                ₹ INR
              </button>
              <div className="flex items-center gap-4">
                <a href="https://facebook.com" className="text-gray-700 hover:text-gray-900">
                  <Facebook size={18} />
                </a>
                <a href="https://twitter.com" className="text-gray-700 hover:text-gray-900">
                  <Twitter size={18} />
                </a>
                <a href="https://instagram.com" className="text-gray-700 hover:text-gray-900">
                  <Instagram size={18} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

