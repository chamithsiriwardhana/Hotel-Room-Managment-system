import React from "react";
import { Anchor, Star, Shell, Utensils, Waves, Fish, MapPin, Phone, Mail } from "lucide-react";
import logo from "../assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-slate-800 via-teal-900 to-cyan-900 text-white py-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo & About */}
          <div>
            <div className="flex items-center mb-4">
              {/* Logo with Ocean-Themed Background Layer */}
              <div className="relative mr-3">
                {/* Outer glow layer */}
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 to-teal-500 rounded-xl blur-md opacity-60"></div>
                
                {/* Main background layer */}
                <div className="relative bg-gradient-to-br from-cyan-50 via-blue-50 to-teal-50 p-2 rounded-xl shadow-lg border-2 border-cyan-300">
                  {/* Wave pattern overlay */}
                  <div className="absolute inset-0 rounded-xl overflow-hidden opacity-20">
                    <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-cyan-400 to-transparent"></div>
                    <Waves className="absolute bottom-1 right-1 w-6 h-6 text-teal-600 opacity-30" />
                  </div>
                  
                  {/* Logo image */}
                  <img 
                    src={logo} 
                    alt="White Manor Hotel Logo" 
                    className="h-12 w-12 object-contain relative z-10" 
                  />
                </div>
              </div>
              
              <div>
                <h4 className="text-2xl font-bold bg-gradient-to-r from-cyan-200 to-white bg-clip-text text-transparent">
                  White Manor Hotel
                </h4>
                <div className="flex items-center space-x-1 mt-1">
                  <Anchor className="w-4 h-4 text-cyan-400" />
                  <span className="text-xs text-cyan-300">Unawatuna</span>
                </div>
              </div>
            </div>
            
            <p className="text-cyan-200 mb-4 leading-relaxed">
              Nestled by the pristine coastline, experience the perfect blend of ocean serenity and luxury hospitality.
            </p>
            
            <div className="flex items-center space-x-2">
              <div className="flex space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current text-yellow-400" />
                ))}
              </div>
              <span className="text-cyan-300 text-sm ml-2">4.9/5</span>
            </div>
          </div>

          {/* Services */}
          <div>
            <h5 className="text-lg font-semibold mb-4 text-cyan-300 flex items-center">
              <Waves className="w-5 h-5 mr-2" />
              Seaside Services
            </h5>
            <ul className="space-y-2 text-cyan-200">
              <li className="flex items-center hover:text-cyan-400 transition-colors cursor-pointer">
                <Shell className="w-4 h-4 mr-2 text-cyan-400" />
                <a href="#rooms">Ocean View Rooms</a>
              </li>
              <li className="flex items-center hover:text-cyan-400 transition-colors cursor-pointer">
                <Utensils className="w-4 h-4 mr-2 text-cyan-400" />
                <a href="#services">Seafood Restaurant</a>
              </li>
              <li className="flex items-center hover:text-cyan-400 transition-colors cursor-pointer">
                <Waves className="w-4 h-4 mr-2 text-cyan-400" />
                <a href="#services">Private Beach</a>
              </li>
              <li className="flex items-center hover:text-cyan-400 transition-colors cursor-pointer">
                <Fish className="w-4 h-4 mr-2 text-cyan-400" />
                <a href="#services">Water Sports</a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h5 className="text-lg font-semibold mb-4 text-cyan-300 flex items-center">
              <MapPin className="w-5 h-5 mr-2" />
              Contact & Location
            </h5>
            <div className="space-y-3 text-cyan-200">
              <div className="flex items-start hover:text-cyan-400 transition-colors">
                <MapPin className="w-5 h-5 mr-3 text-cyan-400 flex-shrink-0 mt-0.5" />
                <span>123 Oceanfront Drive, White Manor, Unawatuna, Sri Lanka</span>
              </div>
              <div className="flex items-center hover:text-cyan-400 transition-colors">
                <Phone className="w-5 h-5 mr-3 text-cyan-400 flex-shrink-0" />
                <a href="tel:+94115366269">+94 11 536 626 9</a>
              </div>
              <div className="flex items-center hover:text-cyan-400 transition-colors">
                <Mail className="w-5 h-5 mr-3 text-cyan-400 flex-shrink-0" />
                <a href="mailto:info@whitemanor.com">info@whitemanor.com</a>
              </div>
            </div>
            
            {/* Social Media Icons (Optional) */}
            <div className="mt-6 flex space-x-3">
              <a 
                href="#" 
                className="w-10 h-10 bg-cyan-800 hover:bg-cyan-700 rounded-full flex items-center justify-center transition-all transform hover:scale-110"
                aria-label="Facebook"
              >
                <span className="text-lg font-bold">f</span>
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-cyan-800 hover:bg-cyan-700 rounded-full flex items-center justify-center transition-all transform hover:scale-110"
                aria-label="Instagram"
              >
                <span className="text-lg font-bold">📷</span>
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-cyan-800 hover:bg-cyan-700 rounded-full flex items-center justify-center transition-all transform hover:scale-110"
                aria-label="Twitter"
              >
                <span className="text-lg font-bold">𝕏</span>
              </a>
            </div>
          </div>
        </div>

        {/* Copyright & Wave Design */}
        <div className="relative border-t border-teal-700 mt-8 pt-8">
          {/* Decorative wave pattern */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-50"></div>
          
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <Anchor className="w-5 h-5 text-cyan-400" />
              <p className="text-cyan-300">
                &copy; 2025 White Manor Hotel. Where Ocean Dreams Come True.
              </p>
              <Anchor className="w-5 h-5 text-cyan-400" />
            </div>
            <p className="text-cyan-400 text-sm">
              Designed with 💙 for unforgettable coastal experiences
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;