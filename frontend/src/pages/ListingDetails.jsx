import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import { 
  Star, 
  MapPin, 
  Share2, 
  Heart, 
  Wifi,
  Tv,
  Wind,
  CarFront,
  Users,
  BedDouble,
  Bath
} from 'lucide-react';

export default function ListingDetails() {
  const { id } = useParams();
  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchListing = async () => {
      try {
        const res = await api.get(`/listings/${id}`);
        setListing(res.data.data);
      } catch (err) {
        console.log("Listing details error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchListing();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-lg text-gray-600">Loading...</div>
      </div>
    );
  }

  if (!listing) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-lg text-gray-600">Listing not found</div>
      </div>
    );
  }

  const totalReviews = listing.reviews?.length || 0;
  const averageRating = totalReviews > 0 
    ? (listing.reviews.reduce((sum, review) => sum + (review.rating || 0), 0) / totalReviews).toFixed(2)
    : 0;

  // Use actual listing image or placeholders
  const images = [
    listing.image?.url || 'https://via.placeholder.com/800x600/E5E7EB/6B7280?text=Property+Photo+1',
    'https://via.placeholder.com/800x600/E5E7EB/6B7280?text=Property+Photo+2',
    'https://via.placeholder.com/800x600/E5E7EB/6B7280?text=Property+Photo+3',
    'https://via.placeholder.com/800x600/E5E7EB/6B7280?text=Property+Photo+4',
    'https://via.placeholder.com/800x600/E5E7EB/6B7280?text=Property+Photo+5'
  ];

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {/* Title Section */}
        <div className="mb-4">
          <h1 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-2">
            {listing.title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-sm">
            <div className="flex items-center gap-1">
              <Star size={14} className="fill-current" />
              <span className="font-semibold">{averageRating}</span>
              <span className="text-gray-600">· {totalReviews} reviews</span>
            </div>
            <div className="flex items-center gap-1 text-gray-600">
              <MapPin size={14} />
              <span className="underline font-semibold">{listing.location}, {listing.country}</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-3 mb-6">
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
            <Share2 size={16} />
            <span className="text-sm font-semibold underline">Share</span>
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
            <Heart size={16} />
            <span className="text-sm font-semibold underline">Save</span>
          </button>
        </div>

        {/* Image Gallery */}
        <div className="mb-12 relative">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-2 rounded-xl overflow-hidden">
            {/* Main Image */}
            <div className="md:col-span-4 md:row-span-4 relative group h-46 md:h-156">
              <img 
                src={images[0]} 
                alt={listing.title}
                className="w-full h-full object-cover cursor-pointer"
              />
            </div>
            
           
            
          </div>
          
          <button className="absolute bottom-4 right-4 bg-white border border-gray-900 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-gray-50 transition-colors hidden md:block">
            Show all photos
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left Column - Main Info */}
          <div className="lg:col-span-2">
            
            {/* Host Info */}
            <div className="pb-8 border-b border-gray-200">
              <h2 className="text-xl font-semibold mb-2">
                Entire place hosted by {listing.owner || 'Host'}
              </h2>
              <div className="flex items-center gap-2 text-gray-700">
                <Users size={16} />
                <span>4 guests</span>
                <span>·</span>
                <BedDouble size={16} />
                <span>2 bedrooms</span>
                <span>·</span>
                <Bath size={16} />
                <span>2 baths</span>
              </div>
            </div>

            {/* Features */}
            <div className="py-8 border-b border-gray-200 space-y-6">
              <div className="flex gap-4">
                <MapPin size={24} className="text-gray-700 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold mb-1">Great location</h3>
                  <p className="text-gray-600 text-sm">
                    90% of recent guests gave the location a 5-star rating
                  </p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <Heart size={24} className="text-gray-700 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold mb-1">Great check-in experience</h3>
                  <p className="text-gray-600 text-sm">
                    100% of recent guests gave the check-in process a 5-star rating
                  </p>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="py-8 border-b border-gray-200">
              <p className="text-gray-700 leading-relaxed">
                {listing.description || 'Welcome to this beautiful property! Experience comfort and luxury in this stunning space that offers everything you need for a perfect stay. Located in a prime area with easy access to local attractions and amenities.'}
              </p>
            </div>

            {/* Amenities */}
            <div className="py-8 border-b border-gray-200">
              <h2 className="text-xl font-semibold mb-6">What this place offers</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center gap-4">
                  <Wifi size={24} className="text-gray-700" />
                  <span className="text-gray-700">Wifi</span>
                </div>
                <div className="flex items-center gap-4">
                  <Tv size={24} className="text-gray-700" />
                  <span className="text-gray-700">TV</span>
                </div>
                <div className="flex items-center gap-4">
                  <Wind size={24} className="text-gray-700" />
                  <span className="text-gray-700">Air conditioning</span>
                </div>
                <div className="flex items-center gap-4">
                  <CarFront size={24} className="text-gray-700" />
                  <span className="text-gray-700">Free parking</span>
                </div>
              </div>
            </div>

            {/* Reviews */}
            <div className="py-8">
              <div className="flex items-center gap-2 mb-8">
                <Star size={20} className="fill-current" />
                <h2 className="text-xl font-semibold">
                  {averageRating} · {totalReviews} reviews
                </h2>
              </div>

              {totalReviews > 0 ? (
                <div className="space-y-6">
                  {listing.reviews.map((review) => (
                    <div key={review._id} className="border-b border-gray-200 pb-6 last:border-0">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-full bg-gray-700 text-white flex items-center justify-center font-semibold">
                          {review.author?.charAt(0).toUpperCase() || 'U'}
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900">
                            {review.author || 'Guest'}
                          </h4>
                          <p className="text-sm text-gray-600">
                            {new Date(review.createdAt).toLocaleDateString('en-US', { 
                              month: 'long', 
                              year: 'numeric' 
                            })}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            size={14} 
                            className={i < review.rating ? "fill-current" : "text-gray-300"}
                          />
                        ))}
                      </div>
                      <p className="text-gray-700">{review.comment}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-600">No reviews yet. Be the first to review!</p>
              )}
            </div>
          </div>

          {/* Right Column - Booking Card */}
          <div className="lg:col-span-1">
            <div className="border border-gray-300 rounded-xl p-6 shadow-xl sticky top-6">
              <div className="flex items-baseline justify-between mb-6">
                <div>
                  <span className="text-2xl font-semibold">₹{listing.price?.toLocaleString()}</span>
                  <span className="text-gray-600"> night</span>
                </div>
                <div className="flex items-center gap-1 text-sm">
                  <Star size={14} className="fill-current" />
                  <span className="font-semibold">{averageRating}</span>
                  <span className="text-gray-600">· {totalReviews} reviews</span>
                </div>
              </div>

              {/* Date Selection */}
              <div className="border border-gray-400 rounded-lg mb-4 overflow-hidden">
                <div className="grid grid-cols-2">
                  <div className="p-3 border-r border-gray-400">
                    <div className="text-xs font-semibold uppercase">Check-in</div>
                    <div className="text-sm text-gray-600">Add date</div>
                  </div>
                  <div className="p-3">
                    <div className="text-xs font-semibold uppercase">Checkout</div>
                    <div className="text-sm text-gray-600">Add date</div>
                  </div>
                </div>
                <div className="p-3 border-t border-gray-400">
                  <div className="text-xs font-semibold uppercase">Guests</div>
                  <div className="text-sm text-gray-600">1 guest</div>
                </div>
              </div>

              <button className="w-full bg-red-500 text-white font-semibold py-3 rounded-lg hover:bg-red-600 transition-colors mb-4">
                Reserve
              </button>

              <p className="text-center text-sm text-gray-600 mb-6">
                You won't be charged yet
              </p>

              {/* Price Breakdown */}
              <div className="space-y-3 pb-6 border-b border-gray-200">
                <div className="flex justify-between text-gray-700">
                  <span className="underline">₹{listing.price?.toLocaleString()} x 5 nights</span>
                  <span>₹{(listing.price * 5)?.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span className="underline">Cleaning fee</span>
                  <span>₹1,200</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span className="underline">Service fee</span>
                  <span>₹2,500</span>
                </div>
              </div>

              <div className="flex justify-between font-semibold text-gray-900 mt-4">
                <span>Total</span>
                <span>₹{(listing.price * 5 + 1200 + 2500)?.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Map Section */}
        <div className="mt-12 py-12 border-t border-gray-200">
          <h2 className="text-xl font-semibold mb-6">Where you'll be</h2>
          <div className="bg-gray-200 rounded-xl h-96 flex items-center justify-center">
            <div className="text-center">
              <MapPin size={48} className="text-gray-400 mx-auto mb-2" />
              <p className="text-gray-600">{listing.location}, {listing.country}</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}