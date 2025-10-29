import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Calendar, Users, Wifi, Car, Utensils, Waves, Star, MapPin, Phone, Mail, Anchor, Fish, Shell, Maximize2, Bed, CheckCircle, Dumbbell, Stamp } from 'lucide-react';
import videoBg from '../assets/hotel.mp4'
import teaImage from '../assets/tea.jpg';
import logo from '../assets/logo.png';
import { Link } from 'react-router-dom';
import Header from '../component/Header'; 
import Footer from '../component/Footer';

const HotelBookingSystem = () => {
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(2);
  const [showBookingForm, setShowBookingForm] = useState(false);
  
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const element = document.getElementById(location.hash.substring(1));
      if (element) {
        // Use a slight delay to ensure the component is rendered
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    } else {
      // Scroll to the top on initial load or if no hash is present
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [location]);

  const rooms = [
    {
      id: 1,
      name: "Ocean Breeze room ",
      price: 250,
      image: "/src/assets/ac.jpg", 
      features: ["Ocean View", " Air Conditioner", "Private Balcony", "Mini Bar"],
      size: "45 sqm",
      guests: 2
    },
    {
      id: 2,
      name: "Coral Reef Room",
      price: 199,
      image: "/src/assets/nonac.jpg", 
      features: ["Sea View", "Normal condition", "Work Desk", "Coffee Machine"],
      size: "32 sqm",
      guests: 2
    },
    {
      id: 3,
      name: "Seaside Room",
      price: 350,
      image: "/src/assets/lux.jpg", 
      features: ["Luxury Room","Private Beach", "Butler Service", " Air Conditioner","Mini Bar"],
      size: "120 sqm",
      guests: 4
    },
  
  ];
   
  const amenities = [
    { icon: Wifi, name: "Free WiFi", color: "text-teal-500" },
    { icon: Car, name: "Valet Parking", color: "text-emerald-500" },
    { icon: Fish, name: "Fish Therapy", color: "text-emerald-500" },
    { icon: Dumbbell, name: "Fitness Center / Gym", color: "text-emerald-500" },
    { icon: Stamp, name: "Conference Hall", color: "text-emerald-500" },
    { icon: Utensils, name: "Seafood Restaurant", color: "text-orange-500" },
    { icon: Waves, name: "Private Beach", color: "text-cyan-500" },
    { icon: Car, name: "Shuttle Service", color: "text-purple-500" } // A new subtle service
  ];

  const handleBookRoom = (room) => {
    setSelectedRoom(room);
    setShowBookingForm(true);
  };

  // Utility function to get the correct icon for a feature
  const getFeatureIcon = (feature) => {
    switch(feature.toLowerCase()) {
      case 'ocean view':
      case 'sea view':
      case 'private beach':
        return <Waves className="w-4 h-4 mr-2 text-teal-500" />;
      case 'air conditioner':
        return <Waves className="w-4 h-4 mr-2 text-teal-500" />; // Re-using Waves for simplicity as it's not a common icon
      case 'private balcony':
        return <Maximize2 className="w-4 h-4 mr-2 text-teal-500" />;
      case 'mini bar':
        return <Utensils className="w-4 h-4 mr-2 text-teal-500" />;
      case 'luxury room':
        return <Star className="w-4 h-4 mr-2 text-teal-500" />;
      case 'butler service':
        return <Users className="w-4 h-4 mr-2 text-teal-500" />;
      case 'work desk':
        return <Car className="w-4 h-4 mr-2 text-teal-500" />; // Re-using Car for simplicity
      case 'coffee machine':
        return <Utensils className="w-4 h-4 mr-2 text-teal-500" />;
      default:
        return <CheckCircle className="w-4 h-4 mr-2 text-teal-500" />;
    }
  };


  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-blue-50 to-teal-50">
      <Header /> {/* Use Header component */}

      {/* Hero Section with Video Background */}
      <section id="home" className="relative h-screen overflow-hidden">
        {/* Video Background - FIXED */}
        <video 
          className="absolute top-0 left-0 w-full h-full object-cover z-0"
          autoPlay
          loop
          muted
          playsInline
          poster=""
        >
          <source src={videoBg} type="video/mp4" />
          <source src={videoBg.replace('.mp4', '.webm')} type="video/webm" />
          Your browser does not support the video tag.
        </video>
        
        {/* Video Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/20 via-teal-900/10 to-cyan-900/30 z-10"></div>
        
        {/* Hero Content */}
        <div className="container mx-auto px-6 relative z-20 text-center flex flex-col justify-center h-full">
          <h2 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-cyan-200 to-blue-200 bg-clip-text text-transparent animate-pulse">
            Ocean Paradise Awaits
          </h2>
          <p className="text-xl md:text-1xl mb-8 max-w-3xl mx-auto text-cyan-100 font-light">
            Where the sea meets luxury - Experience breathtaking ocean views and world-class hospitality
          </p>
          <br></br>
          <div className="flex items-center justify-center space-x-2 text-yellow-400 mb-8">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-6 h-6 fill-current animate-pulse" style={{animationDelay: `${i * 0.2}s`}} />
            ))}
            <span className="ml-2 text-white text-lg">4.9/5 Seaside Excellence</span>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce z-20">
          <div className="flex flex-col items-center">
            <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
              <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
            </div>
          </div>
        </div>
      </section>

      
      {/* Amenities Section */}
      <section id="services" className="py-16 bg-gradient-to-r from-cyan-50 to-teal-50">
        <div className="container mx-auto px-6">
          <h3 className="text-4xl font-bold text-center mb-4 text-teal-800">
            Seaside Amenities
          </h3>
          <p className="text-center text-teal-600 mb-12 text-lg">Experience the best of coastal luxury</p>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {amenities.map((amenity, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-white to-cyan-50 p-8 rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-3 transition-all duration-300 border border-cyan-100"
              >
                <div className="flex flex-col items-center text-center">
                  <div className="bg-gradient-to-r from-cyan-100 to-teal-100 p-4 rounded-full mb-4">
                    <amenity.icon className={`w-8 h-8 ${amenity.color}`} />
                  </div>
                  <h4 className="font-semibold text-lg text-teal-700">{amenity.name}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 bg-gradient-to-r from-white to-cyan-50">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* About Text */}
            <div className="space-y-6">
              <h3 className="text-4xl font-bold text-teal-800 mb-6">About</h3>
              <p className="text-lg text-gray-700 leading-relaxed">
                A precious jewel strung along the Indian Ocean overlooking the historic 
                Galle Face Green, White Manor Unawatuna celebrates the best of coastal beauty. 
                Find sanctuary in our expansive rooms that blend modern sophistication with 
                stunning ocean views, indulge in world-class cuisine at our award-winning 
                restaurants, discover a shopper's paradise at local markets or host a 
                picture-perfect event in Sri Lanka's most enchanting seaside location.
              </p>
              
              {/* Features List */}
              <div className="space-y-4 mt-8">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-teal-500 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-gray-700">341 rooms, suites and serviced apartments with uninterrupted ocean views</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-teal-500 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-gray-700">3 restaurants & bars, including the renowned Seaside Palace</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-teal-500 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-gray-700">Direct access to pristine Unawatuna Beach</p>
                </div>
              </div>
              
              {/* Learn More Button */}
              <div className="mt-8">
              
              </div>
            </div>
            
            {/* About Image */}
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img 
      src={teaImage} 
      alt="Luxury pool overlooking the ocean with modern hotel architecture" 
      className="w-full h-[500px] object-cover"
    />
                {/* Overlay for better text visibility if needed */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
                
                {/* Floating elements for visual appeal */}
                <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm rounded-full p-3 shadow-lg">
                  <Waves className="w-6 h-6 text-teal-600" />
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-gradient-to-br from-cyan-200 to-teal-200 rounded-full opacity-70"></div>
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-br from-teal-300 to-cyan-300 rounded-full opacity-60"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Rooms Section */}
      <section id="rooms" className="py-16 bg-gradient-to-br from-white via-blue-50 to-cyan-50">
        <div className="container mx-auto px-6">
          <h3 className="text-4xl font-bold text-center mb-4 text-teal-800">
            Ocean View Accommodations
          </h3>
          <p className="text-center text-teal-600 mb-12 text-lg">Wake up to stunning sea views every morning</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rooms.map((room) => (
              <div
                key={room.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl hover:scale-105"
              >
                <div className="relative">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute bottom-3 left-4 text-white">
                    <h4 className="text-2xl font-bold">{room.name}</h4>
                    <span className="text-md font-light">${room.price}/night</span>
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex justify-between items-center mb-4 text-sm text-gray-700">
                    <div className="flex items-center space-x-2">
                      <Bed className="w-4 h-4 text-cyan-600" />
                      <span>{room.size}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="w-4 h-4 text-cyan-600" />
                      <span>{room.guests} Guests</span>
                    </div>
                  </div>
                  <ul className="space-y-2 mb-4">
                    {room.features.map((feature, index) => (
                      <li key={index} className="flex items-center text-gray-600 text-sm">
                        {getFeatureIcon(feature)}
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={() => handleBookRoom(room)}
                    className="w-full bg-gradient-to-r from-teal-500 to-cyan-600 text-white py-3 px-6 rounded-lg font-semibold text-base shadow-md hover:from-teal-600 hover:to-cyan-700 transform hover:scale-105 transition-all duration-300"
                  >
                    Book This Room
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
     
    </div>
  );
};

export default HotelBookingSystem;