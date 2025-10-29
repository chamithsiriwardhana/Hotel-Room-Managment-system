import Header from '../component/Header';
import Footer from '../component/Footer';
import React, { useState, useRef } from "react";
import { 
  Users, Calendar, MapPin, Phone, Mail, X, Edit3, 
  Camera, Plus, Download, Trash2, CheckCircle2, Clock,
  XCircle, Eye, MoreHorizontal
} from "lucide-react";

const ProfilePage = () => {
  const [user, setUser] = useState({
    name: "Chamith Siriwardena",
    email: "chamith@example.com",
    phone: "+94 77 123 4567",
    address: "123 Oceanfront Drive, White Manor, Unawatuna",
    profilePhoto: null,
    memberSince: "January 2024"
  });

  const [currentBookings, setCurrentBookings] = useState([
    {
      id: 1,
      room: "Ocean Breeze Room",
      checkIn: "2025-09-20",
      checkOut: "2025-09-22",
      guests: 2,
      status: "Confirmed",
      price: "$245",
      totalNights: 2,
      image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 2,
      room: "Sunset Suite",
      checkIn: "2025-10-05",
      checkOut: "2025-10-10",
      guests: 3,
      status: "Confirmed",
      price: "$520",
      totalNights: 5,
      image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80"
    }
  ]);

  const [bookingHistory, setBookingHistory] = useState([
    {
      id: 3,
      room: "Seaside Room",
      checkIn: "2025-08-10",
      checkOut: "2025-08-12",
      guests: 2,
      status: "Completed",
      price: "$180",
      totalNights: 2,
      image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 4,
      room: "Coral Reef Room",
      checkIn: "2025-07-05",
      checkOut: "2025-07-08",
      guests: 2,
      status: "Completed",
      price: "$320",
      totalNights: 3,
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 5,
      room: "Garden Villa",
      checkIn: "2025-06-15",
      checkOut: "2025-06-18",
      guests: 4,
      status: "Cancelled",
      price: "$450",
      totalNights: 3,
      image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80"
    }
  ]);

  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({ ...user });
  const [activeTab, setActiveTab] = useState('current');
  const fileInputRef = useRef(null);

  const handleCancelBooking = (bookingId) => {
    const bookingToCancel = currentBookings.find(booking => booking.id === bookingId);
    
    if (window.confirm(`Are you sure you want to cancel your booking for ${bookingToCancel.room}?`)) {
      const updatedBookings = currentBookings.filter(booking => booking.id !== bookingId);
      setCurrentBookings(updatedBookings);
      
      setBookingHistory(prev => [
        { ...bookingToCancel, status: "Cancelled" },
        ...prev
      ]);
      
      alert("Booking cancelled successfully.");
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
    setEditForm({ ...user });
  };

  const handleSave = () => {
    setUser({ ...editForm });
    setIsEditing(false);
    alert("Profile updated successfully.");
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditForm(prev => ({ ...prev, [name]: value }));
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setEditForm(prev => ({ ...prev, profilePhoto: event.target.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current.click();
  };

  const removeProfilePhoto = () => {
    setEditForm(prev => ({ ...prev, profilePhoto: null }));
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Confirmed':
        return <CheckCircle2 className="w-4 h-4 text-emerald-600" />;
      case 'Completed':
        return <CheckCircle2 className="w-4 h-4 text-blue-600" />;
      case 'Cancelled':
        return <XCircle className="w-4 h-4 text-red-600" />;
      default:
        return <Clock className="w-4 h-4 text-amber-600" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Confirmed':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Completed':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Cancelled':
        return 'bg-red-50 text-red-700 border-red-200';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-cyan-50">
      <Header />
     

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Profile Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              {/* Profile Header */}
              <div className="p-6 bg-gradient-to-br from-teal-500 to-cyan-600 text-white">
                <div className="flex flex-col items-center">
                  <div className="relative mb-4">
                    <div className="w-24 h-24 rounded-full bg-white/10 backdrop-blur-sm p-0.5">
                      {user.profilePhoto ? (
                        <img 
                          src={user.profilePhoto} 
                          alt="Profile" 
                          className="w-full h-full rounded-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full rounded-full bg-white/20 flex items-center justify-center">
                          <Users className="w-8 h-8 text-white" />
                        </div>
                      )}
                    </div>
                    {isEditing && (
                      <div className="absolute -bottom-1 -right-1 flex space-x-1">
                        <button 
                          onClick={triggerFileInput}
                          className="p-1.5 bg-cyan-500 text-white rounded-full shadow-lg hover:bg-cyan-600 transition-colors"
                        >
                          <Camera className="w-3 h-3" />
                        </button>
                        {editForm.profilePhoto && (
                          <button 
                            onClick={removeProfilePhoto}
                            className="p-1.5 bg-red-500 text-white rounded-full shadow-lg hover:bg-red-600 transition-colors"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    )}
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handlePhotoUpload}
                      accept="image/*"
                      className="hidden"
                    />
                  </div>
                  <h2 className="text-xl font-semibold text-white">{user.name}</h2>
                  <p className="text-cyan-100 text-sm">{user.email}</p>
                </div>
              </div>

              {/* Profile Details */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-medium text-gray-900">Personal Information</h3>
                  <button 
                    onClick={isEditing ? handleCancelEdit : handleEdit}
                    className="inline-flex items-center text-sm font-medium text-teal-600 hover:text-teal-700"
                  >
                    {isEditing ? (
                      <>
                        <X className="w-4 h-4 mr-1" />
                        Cancel
                      </>
                    ) : (
                      <>
                        <Edit3 className="w-4 h-4 mr-1" />
                        Edit
                      </>
                    )}
                  </button>
                </div>
                
                {isEditing ? (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                      <input
                        type="text"
                        name="name"
                        value={editForm.name}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                      <input
                        type="email"
                        name="email"
                        value={editForm.email}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                      <input
                        type="text"
                        name="phone"
                        value={editForm.phone}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                      <textarea
                        name="address"
                        value={editForm.address}
                        onChange={handleInputChange}
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-colors resize-none"
                      />
                    </div>
                    <button
                      onClick={handleSave}
                      className="w-full mt-6 px-4 py-2 bg-gradient-to-r from-teal-500 to-cyan-600 text-white rounded-lg font-semibold text-base shadow-md hover:from-teal-600 hover:to-cyan-700 transform hover:scale-105 transition-all duration-300"
                    >
                      Save Changes
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <Mail className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">{user.email}</p>
                        <p className="text-xs text-gray-500">Email</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <Phone className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">{user.phone}</p>
                        <p className="text-xs text-gray-500">Phone</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <MapPin className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">{user.address}</p>
                        <p className="text-xs text-gray-500">Address</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Quick Stats */}
              <div className="px-6 pb-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-teal-50 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-teal-600">{currentBookings.length}</div>
                    <div className="text-xs text-teal-600 font-medium">Active</div>
                  </div>
                  <div className="bg-green-50 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-green-600">{bookingHistory.filter(b => b.status === 'Completed').length}</div>
                    <div className="text-xs text-green-600 font-medium">Completed</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Tab Navigation */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-6">
              <div className="border-b border-gray-200">
                <nav className="-mb-px flex space-x-8 px-6" aria-label="Tabs">
                  <button
                    onClick={() => setActiveTab('current')}
                    className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                      activeTab === 'current'
                        ? 'border-teal-500 text-teal-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    Current Bookings
                    <span className={`ml-2 py-0.5 px-2 rounded-full text-xs font-medium ${
                      activeTab === 'current'
                        ? 'bg-teal-100 text-teal-600'
                        : 'bg-gray-100 text-gray-500'
                    }`}>
                      {currentBookings.length}
                    </span>
                  </button>
                  <button
                    onClick={() => setActiveTab('history')}
                    className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                      activeTab === 'history'
                        ? 'border-teal-500 text-teal-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    Booking History
                    <span className={`ml-2 py-0.5 px-2 rounded-full text-xs font-medium ${
                      activeTab === 'history'
                        ? 'bg-teal-100 text-teal-600'
                        : 'bg-gray-100 text-gray-500'
                    }`}>
                      {bookingHistory.length}
                    </span>
                  </button>
                </nav>
              </div>

              {/* Current Bookings Tab */}
              {activeTab === 'current' && (
                <div className="p-6">
                  {currentBookings.length === 0 ? (
                    <div className="text-center py-12">
                      <div className="mx-auto w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center mb-4">
                        <Calendar className="w-8 h-8 text-cyan-400" />
                      </div>
                      <h3 className="text-lg font-medium text-gray-900 mb-2">No current bookings</h3>
                      <p className="text-gray-500 mb-6">Start planning your next getaway</p>
                      <button className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-teal-500 to-cyan-600 text-white rounded-lg hover:from-teal-600 hover:to-cyan-700 transition-colors font-medium">
                        <Plus className="w-5 h-5 mr-2" />
                        Browse Rooms
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {currentBookings.map((booking) => (
                        <div key={booking.id} className="border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition-all">
                          <div className="flex">
                            <div className="relative w-48 h-32 flex-shrink-0">
                              <img 
                                src={booking.image} 
                                alt={booking.room} 
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="flex-1 p-6">
                              <div className="flex items-start justify-between mb-4">
                                <div>
                                  <h3 className="text-lg font-semibold text-gray-900 mb-1">{booking.room}</h3>
                                  <div className="flex items-center text-sm text-gray-500">
                                    <Calendar className="w-4 h-4 mr-1" />
                                    {booking.checkIn} - {booking.checkOut}
                                    <span className="mx-2">•</span>
                                    <Users className="w-4 h-4 mr-1" />
                                    {booking.guests} guests
                                    <span className="mx-2">•</span>
                                    {booking.totalNights} nights
                                  </div>
                                </div>
                                <div className="text-right">
                                  <div className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusColor(booking.status)}`}>
                                    {getStatusIcon(booking.status)}
                                    <span className="ml-1">{booking.status}</span>
                                  </div>
                                  <div className="text-xl font-bold text-gray-900 mt-1">{booking.price}</div>
                                </div>
                              </div>
                              <div className="flex items-center justify-between">
                                <div className="flex space-x-3">
                                  <button className="inline-flex items-center px-3 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
                                    <Eye className="w-4 h-4 mr-1" />
                                    View Details
                                  </button>
                                  <button
                                    onClick={() => handleCancelBooking(booking.id)}
                                    className="inline-flex items-center px-3 py-2 text-sm font-medium text-red-700 bg-red-50 rounded-lg hover:bg-red-100 transition-colors"
                                  >
                                    <X className="w-4 h-4 mr-1" />
                                    Cancel Booking
                                  </button>
                                </div>
                                <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                                  <MoreHorizontal className="w-5 h-5" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Booking History Tab */}
              {activeTab === 'history' && (
                <div className="p-6">
                  {bookingHistory.length === 0 ? (
                    <div className="text-center py-12">
                      <div className="mx-auto w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center mb-4">
                        <Download className="w-8 h-8 text-cyan-400" />
                      </div>
                      <h3 className="lg font-medium text-gray-900 mb-2">No booking history</h3>
                      <p className="text-gray-500">Your past bookings will appear here</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {bookingHistory.map((booking) => (
                        <div key={booking.id} className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-all">
                          <img 
                            src={booking.image} 
                            alt={booking.room} 
                            className="w-12 h-12 rounded-lg object-cover mr-4 flex-shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium text-gray-900 truncate">{booking.room}</h4>
                            <div className="flex items-center text-sm text-gray-500 mt-1">
                              <Calendar className="w-3 h-3 mr-1" />
                              {booking.checkIn} - {booking.checkOut}
                              <span className="mx-2">•</span>
                              <Users className="w-3 h-3 mr-1" />
                              {booking.guests} guests
                            </div>
                          </div>
                          <div className="flex items-center space-x-4">
                            <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(booking.status)}`}>
                              {getStatusIcon(booking.status)}
                              <span className="ml-1">{booking.status}</span>
                            </div>
                            <div className="text-right">
                              <div className="font-semibold text-gray-900">{booking.price}</div>
                              <div className="text-xs text-gray-500">{booking.totalNights} nights</div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
         <Footer />
    </div>
  );
};

export default ProfilePage;