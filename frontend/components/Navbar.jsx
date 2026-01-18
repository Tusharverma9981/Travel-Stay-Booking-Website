import React, { useState } from 'react';
import { Search, Globe, Menu, User, MapPin, Phone, Mail} from 'lucide-react';

// Navbar Component
 function Navbar() {
  const [searchFocus, setSearchFocus] = useState(false);

  return (
    <nav className="border-b border-gray-200 bg-white sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="/" className="flex items-center">
              <span className="text-2xl font-semibold text-red-500">Wanderlust</span>
            </a>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-2xl mx-8">
            <div 
              className={`flex items-center w-full border rounded-full transition-all duration-200 ${
                searchFocus ? 'shadow-lg border-gray-800' : 'shadow-md border-gray-300 hover:shadow-lg'
              }`}
            >
              <div className="flex-1 px-6 py-3 border-r border-gray-300">
                <div className="text-xs font-semibold text-gray-900">Anywhere</div>
              </div>
              <div className="flex-1 px-6 py-3 border-r border-gray-300">
                <div className="text-xs font-semibold text-gray-900">Any week</div>
              </div>
              <div className="flex-1 px-6 py-3">
                <input
                  type="text"
                  placeholder="Add guests"
                  className="text-sm text-gray-600 outline-none w-full bg-transparent placeholder-gray-600"
                  onFocus={() => setSearchFocus(true)}
                  onBlur={() => setSearchFocus(false)}
                />
              </div>
              <button className="bg-red-500 text-white rounded-full p-3 mr-2 hover:bg-red-600 transition-colors">
                <Search size={16} />
              </button>
            </div>
          </div>

          {/* Right Menu */}
          <div className="flex items-center gap-4">
            <a href="/become-host" className="hidden lg:block text-sm font-semibold text-gray-900 hover:bg-gray-50 px-4 py-2 rounded-full transition-colors">
              Airbnb your home
            </a>
            
            <button className="p-3 hover:bg-gray-50 rounded-full transition-colors">
              <Globe size={18} className="text-gray-700" />
            </button>

            <button className="flex items-center gap-3 border border-gray-300 rounded-full py-2 px-3 hover:shadow-md transition-shadow">
              <Menu size={18} className="text-gray-700" />
              <div className="bg-gray-700 text-white rounded-full p-1">
                <User size={18} />
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden pb-4">
          <div className="flex items-center border border-gray-300 rounded-full shadow-md px-4 py-3 gap-3">
            <Search size={18} className="text-gray-700" />
            <div className="flex-1">
              <div className="text-sm font-semibold text-gray-900">Where to?</div>
              <div className="text-xs text-gray-600">Anywhere · Any week · Add guests</div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
export default Navbar;