import React, { useState } from 'react';
import { User, Mail, Lock, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from '../component/Header'; // Import Header component

const SignupPage = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');

  const handleSignup = (e) => {
    e.preventDefault();
    alert(`Account created!\nName: ${fullName}\nEmail: ${email}`);
    // Handle signup logic here
  };

  return (
    <>
      <Header /> {/* Use Header component */}

      {/* Signup Form */}
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-cyan-50 via-blue-50 to-teal-50">
        <div className="relative z-20 w-full max-w-md bg-white p-8 rounded-2xl shadow-2xl border border-teal-200">
          <div className="flex items-center mb-6">
            <User className="w-6 h-6 text-teal-600 mr-3" />
            <h2 className="text-2xl font-bold text-teal-800">Create Your Account</h2>
          </div>

          <form className="space-y-4" onSubmit={handleSignup}>
            <div>
              <label className="block text-sm font-semibold text-teal-700 mb-2 flex items-center">
                <User className="w-4 h-4 mr-2" />
                Full Name
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full px-4 py-3 border-2 border-teal-200 rounded-lg focus:outline-none focus:border-cyan-500 transition-colors bg-white"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-teal-700 mb-2 flex items-center">
                <Mail className="w-4 h-4 mr-2" />
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full px-4 py-3 border-2 border-teal-200 rounded-lg focus:outline-none focus:border-cyan-500 transition-colors bg-white"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-teal-700 mb-2 flex items-center">
                <Lock className="w-4 h-4 mr-2" />
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full px-4 py-3 border-2 border-teal-200 rounded-lg focus:outline-none focus:border-cyan-500 transition-colors bg-white"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-teal-700 mb-2 flex items-center">
                <Phone className="w-4 h-4 mr-2" />
                Phone Number
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Enter your phone number"
                className="w-full px-4 py-3 border-2 border-teal-200 rounded-lg focus:outline-none focus:border-cyan-500 transition-colors bg-white"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-teal-500 to-cyan-600 text-white py-3 rounded-lg hover:from-teal-600 hover:to-cyan-700 font-semibold shadow-lg transition-all"
            >
              Sign Up
            </button>
          </form>

          <div className="text-center mt-6 border-t border-teal-200 pt-4 text-teal-600">
            <p>
              Already have an account?{' '}
              <Link to="/login" className="text-cyan-600 hover:text-cyan-800 font-semibold">
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default SignupPage;
