// Header.jsx
import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Phone, Mail, User, LogOut, Menu, X } from "lucide-react";
import logo from "../assets/logo.png";

const Header = () => {
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const profileRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  // Close profile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileMenuOpen(false);
      }
    };

    if (profileMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [profileMenuOpen]);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  // Handle navigation to sections
  const scrollToSection = (sectionId) => {
    // Close mobile menu if open
    setMobileMenuOpen(false);

    if (location.pathname !== "/") {
      // If not on homepage, navigate to homepage with hash
      navigate("/#" + sectionId);
    } else {
      // If already on homepage, scroll directly
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  // Navigation links in correct order: Home → Services → About → Rooms
  const navLinks = [
    { label: "Home", sectionId: "home" },
    { label: "Services", sectionId: "services" },
    { label: "About", sectionId: "about" },
    { label: "Rooms", sectionId: "rooms" },
  ];

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2">
          <img src={logo} alt="Hotel Logo" className="h-10 w-auto" />
          <span className="text-xl font-bold text-gray-800 hidden sm:block">
            White Mannor Unawatuna
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex space-x-8">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => scrollToSection(link.sectionId)}
              className="text-gray-700 hover:text-blue-600 font-medium transition"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Contact & Profile */}
        <div className="flex items-center space-x-4">
          {/* Contact Info */}
          <div className="hidden lg:flex items-center space-x-4 text-sm text-gray-600">
            <a
              href="tel:+94771234567"
              className="flex items-center space-x-1 hover:text-blue-600 transition"
            >
              <Phone className="w-4 h-4 text-blue-600" />
              <span>+94 11 536 626 9</span>
            </a>
            <a
              href="mailto:info@hoteleasy.com"
              className="flex items-center space-x-1 hover:text-blue-600 transition"
            >
              <Mail className="w-4 h-4 text-blue-600" />
              <span>info@whitemanor.com</span>
            </a>
          </div>

          {/* Profile Dropdown */}
          <div className="relative" ref={profileRef}>
            <button
              onClick={() => setProfileMenuOpen(!profileMenuOpen)}
              className="flex items-center space-x-2 bg-gray-100 p-2 rounded-full hover:bg-gray-200 transition"
              aria-label="User menu"
              aria-expanded={profileMenuOpen}
            >
              <User className="w-5 h-5 text-gray-700" />
            </button>
            {profileMenuOpen && (
              <div className="absolute right-0 mt-2 w-40 bg-white rounded-lg shadow-lg border">
                <Link
                  to="/login"
                  className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-t-lg"
                  onClick={() => setProfileMenuOpen(false)}
                >
                  <User className="w-4 h-4 mr-2" /> Login
                </Link>
                <Link
                  to="/profile"
                  className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  onClick={() => setProfileMenuOpen(false)}
                >
                  <User className="w-4 h-4 mr-2" /> Profile
                </Link>
                <Link
                  to="/logout"
                  className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-b-lg"
                  onClick={() => setProfileMenuOpen(false)}
                >
                  <LogOut className="w-4 h-4 mr-2" /> Logout
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition"
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 text-gray-700" />
            ) : (
              <Menu className="w-6 h-6 text-gray-700" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <nav className="flex flex-col px-6 py-4 space-y-3">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollToSection(link.sectionId)}
                className="text-left text-gray-700 hover:text-blue-600 font-medium transition py-2"
              >
                {link.label}
              </button>
            ))}
            <div className="pt-3 border-t space-y-2 text-sm text-gray-600">
              <a
                href="tel:+94771234567"
                className="flex items-center space-x-2 py-2 hover:text-blue-600"
              >
                <Phone className="w-4 h-4 text-blue-600" />
                <span>+94 77 123 4567</span>
              </a>
              <a
                href="mailto:info@whitemanor.com"
                className="flex items-center space-x-2 py-2 hover:text-blue-600"
              >
                <Mail className="w-4 h-4 text-blue-600" />
                <span>info@whitemanor.com</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;