import Header from '../component/Header';
import Footer from '../component/Footer';
import React, { useState } from "react";
import { 
  Calendar, Users, MapPin, Wifi, Car, Coffee, Utensils, Tv, 
  Wind, Bath, Bed, Star, Check, X, Search, Filter, 
  ChevronDown, ChevronUp, Heart, Share, Camera, ArrowRight
} from "lucide-react";

const BookingPage = () => {
  const [selectedRoom, setSelectedRoom] = useState(null);

  const singleRoom = {
    id: 1,
    name: "Luxury Beachfront Suite",
    description: "Experience ultimate relaxation in our spacious suite with a stunning ocean view, private balcony, and a king-size bed.",
    price: 350,
    imageUrl: "https://images.unsplash.com/photo-1596394516084-2195f2d346fe",
    amenities: ["Wifi", "TV", "Air Conditioning", "Coffee Maker", "Minibar", "Bathtub"],
    rating: 4.9
  };

  const handleBookRoom = (room) => {
    setSelectedRoom(room);
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    alert("Booking confirmed for " + selectedRoom.name);
    setSelectedRoom(null);
  };

  return (
    <div className="min-h-screen bg-cyan-50">
      <Header />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Full-width Room Details */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="relative">
            <img 
              src={singleRoom.imageUrl} 
              alt={singleRoom.name} 
              className="w-full h-[500px] object-cover"
            />
            <div className="absolute inset-0 bg-black bg-opacity-40 flex items-end p-8">
              <div className="text-white">
                <h1 className="text-4xl font-bold">{singleRoom.name}</h1>
                <div className="flex items-center text-yellow-400 mt-2">
                  {[...Array(Math.floor(singleRoom.rating))].map((_, i) => (
                    <Star key={i} className="w-6 h-6 fill-current"/>
                  ))}
                  <span className="ml-2 text-sm text-gray-200">({singleRoom.rating} / 5)</span>
                </div>
              </div>
            </div>
          </div>

          <div className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Room Details</h2>
                <p className="text-gray-600 leading-relaxed">{singleRoom.description}</p>
                
                <h3 className="text-xl font-bold text-gray-800 mt-6 mb-2">Amenities</h3>
                <div className="flex flex-wrap gap-4 text-gray-500">
                  {singleRoom.amenities.map((amenity, i) => (
                    <span key={i} className="flex items-center gap-2 px-3 py-1 bg-gray-100 rounded-full text-sm font-medium">
                      {amenity === "Wifi" && <Wifi className="w-4 h-4 text-teal-500"/>}
                      {amenity === "TV" && <Tv className="w-4 h-4 text-teal-500"/>}
                      {amenity === "Air Conditioning" && <Wind className="w-4 h-4 text-teal-500"/>}
                      {amenity === "Coffee Maker" && <Coffee className="w-4 h-4 text-teal-500"/>}
                      {amenity === "Minibar" && <Utensils className="w-4 h-4 text-teal-500"/>}
                      {amenity === "Bathtub" && <Bath className="w-4 h-4 text-teal-500"/>}
                      {amenity}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="md:border-l md:pl-8 border-gray-200">
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <span className="text-4xl font-bold text-teal-600">${singleRoom.price}</span>
                    <span className="text-lg text-gray-500"> / night</span>
                  </div>
                </div>
                
                <button
                  onClick={() => handleBookRoom(singleRoom)}
                  className="w-full px-6 py-4 bg-gradient-to-r from-teal-500 to-cyan-600 text-white rounded-lg hover:from-teal-600 hover:to-cyan-700 transition-colors font-medium text-lg flex items-center justify-center"
                >
                  Book Now
                  <ArrowRight className="w-6 h-6 ml-2"/>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Booking Form Modal */}
        {selectedRoom && (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl shadow-lg w-full max-w-2xl overflow-hidden">
              <div className="flex justify-between items-center p-5 border-b border-gray-200">
                <h2 className="text-2xl font-bold text-gray-900">Book {selectedRoom.name}</h2>
                <button onClick={() => setSelectedRoom(null)} className="text-gray-400 hover:text-gray-600">
                  <X className="w-6 h-6"/>
                </button>
              </div>
              <div className="p-6">
                <form onSubmit={handleBookingSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                      <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg" required />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                      <input type="email" className="w-full px-3 py-2 border border-gray-300 rounded-lg" required />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Check-in Date</label>
                      <input type="date" className="w-full px-3 py-2 border border-gray-300 rounded-lg" required />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Check-out Date</label>
                      <input type="date" className="w-full px-3 py-2 border border-gray-300 rounded-lg" required />
                    </div>
                  </div>
                  <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">NIC Number</label>
                    <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg" required />
                  </div>
                  <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Special Requests</label>
                    <textarea rows="3" className="w-full px-3 py-2 border border-gray-300 rounded-lg"></textarea>
                  </div>
                  <div className="mt-6 text-right">
                    <button
                      type="submit"
                      className="px-6 py-3 bg-gradient-to-r from-teal-500 to-cyan-600 text-white rounded-lg hover:from-teal-600 hover:to-cyan-700 transition-colors font-medium"
                    >
                      Confirm Booking
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
         <Footer />
    </div>
  );
};

export default BookingPage;