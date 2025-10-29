import React, { useState } from 'react';
import { LogIn, Mail, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';
import Header from '../component/Header'; // Import Header component

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    alert(`Welcome back! Email: ${email}`);
    // Handle authentication here
  };

  return (
    <>
      <Header /> {/* Use Header component */}

      {/* Login Form */}
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-cyan-50 via-blue-50 to-teal-50">
        <div className="relative z-20 w-full max-w-md bg-white p-8 rounded-2xl shadow-2xl border border-teal-200">
          <div className="flex items-center mb-6">
            <LogIn className="w-6 h-6 text-teal-600 mr-3" />
            <h2 className="text-2xl font-bold text-teal-800">Login to White Manor</h2>
          </div>

          <form className="space-y-4" onSubmit={handleLogin}>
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

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center text-teal-600">
                <input type="checkbox" className="mr-2" />
                Remember me
              </label>
              <Link to="#" className="text-cyan-600 hover:text-cyan-800">Forgot password?</Link>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-teal-500 to-cyan-600 text-white py-3 rounded-lg hover:from-teal-600 hover:to-cyan-700 font-semibold shadow-lg transition-all"
            >
              Sign In
            </button>
          </form>

          <div className="text-center mt-6 border-t border-teal-200 pt-4 text-teal-600">
            <p>
              Don't have an account?{' '}
              <Link to="/signup" className="text-cyan-600 hover:text-cyan-800 font-semibold">
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default LoginPage;
