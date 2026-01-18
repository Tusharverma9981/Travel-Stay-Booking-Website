import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { MapPin, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

function Home() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchListings = async () => {
      try {
        const res = await api.get("/listings");
        setListings(res.data.data);
      } catch (error) {
        console.error("Error fetching listings:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchListings();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-lg text-gray-600">Loading amazing places...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Title Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-semibold text-gray-900 mb-2">
            Stays around the world
          </h2>
          <p className="text-gray-600">{listings.length} places to stay</p>
        </div>

        {/* Listings Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {listings.map((item) => (
            <Link to={`/listings/${item._id}`}
              key={item._id}
              className="group cursor-pointer"
            >
              {/* Image Placeholder */}
              <div className="relative aspect-square rounded-xl overflow-hidden mb-3 bg-gray-200">
                <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                  <img src={item.image.url} alt="" />
                </div>
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-5 transition-opacity duration-200"></div>
              </div>

              {/* Listing Details */}
              <div className="flex flex-col">
                {/* Location and Rating */}
                <div className="flex items-start justify-between mb-1">
                  <h3 className="font-semibold text-gray-900 truncate pr-2">
                    {item.location}, {item.country}
                  </h3>
                  <div className="flex items-center gap-1 flex-shrink-0">
                    <Star size={12} className="fill-current" />
                    <span className="text-sm">New</span>
                  </div>
                </div>

                {/* Title */}
                <p className="text-gray-600 text-sm mb-1 truncate">
                  {item.title}
                </p>

                {/* Additional Info */}
                <p className="text-gray-500 text-sm mb-1">
                  5 nights · Dec 20-25
                </p>

                {/* Price */}
                <div className="mt-1">
                  <span className="font-semibold text-gray-900">
                    ₹{item.price.toLocaleString()}
                  </span>
                  <span className="text-gray-600 text-sm"> night</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Empty State */}
        {listings.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-500 text-lg">No listings available at the moment</p>
          </div>
        )}
      </main>

    
    </div>
  );
}

export default Home;