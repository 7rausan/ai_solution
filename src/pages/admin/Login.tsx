import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import logo from '../../components/assets/ai-icon.png';
import toast from 'react-hot-toast';
export const Login = () => {
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [isHuman, setIsHuman] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isHuman) {
      toast.error('Please verify you are human!');
      return;
    }
    if (login(credentials.username, credentials.password)) {
      document.cookie = "isAuthenticated=true; path=/";
      toast.success('Login successful!');
      navigate('/admin/');
    } else {
      toast.error('Invalid credentials!');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center relative overflow-hidden">
      {/* Decorative Background - AVIF image */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          width: '100vw',
          height: '100vh',
          zIndex: 0,
          pointerEvents: 'none',
          overflow: 'hidden',
          backgroundImage: 'url("/9172f1ba-55c7-48e3-89b2-9657912dfd68.avif")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          opacity: 0.85,
        }}
      />
      <div className="max-w-md w-full mx-4 relative z-10">
        <div className="backdrop-blur-md bg-white/70 border border-blue-100 rounded-2xl shadow-2xl p-10 flex flex-col items-center relative" style={{ minHeight: 500, background: 'linear-gradient(135deg, rgba(232,246,255,0.92) 60%, rgba(186,230,253,0.85) 100%)' }}>
          {/* AI-themed design */}
          <img src={logo} alt="AI Logo" className="h-16 w-16 mb-2 drop-shadow-lg" />
          <div className="flex flex-col items-center mb-3">
            <div className="bg-blue-100 rounded-full p-3 mb-2 shadow-md">
              {/* AI chip SVG */}
              <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-blue-400">
                <rect x="8" y="8" width="20" height="20" rx="5" fill="#38bdf8" fillOpacity="0.18" />
                <rect x="13" y="13" width="10" height="10" rx="2" fill="#0ea5e9" fillOpacity="0.25" />
                <circle cx="18" cy="18" r="2.5" fill="#0ea5e9" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-1 tracking-tight">Admin Login</h2>
          </div>
          {/* Motivational AI quote */}
          <div className="mb-6 text-center px-4">
            <p className="italic text-blue-700 text-base font-medium leading-snug">
              "Empowering innovation with every login. <span className='text-blue-500 font-semibold'>AI Solutions</span> for a smarter tomorrow."
            </p>
          </div>
          <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Username
              </label>
              <input
                title='Username'
                type="text"
                required
                value={credentials.username}
                onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                title='Password'
                type="password"
                required
                value={credentials.password}
                onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex items-center mb-2">
              <input
                id="human-check"
                type="checkbox"
                checked={isHuman}
                onChange={e => setIsHuman(e.target.checked)}
                className="accent-blue-600 w-4 h-4 mr-2"
                required
              />
              <label htmlFor="human-check" className="text-sm text-gray-700 select-none cursor-pointer">
                I am not a robot
              </label>
            </div>
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-sky-400/90 to-blue-700/90 hover:from-sky-500/95 hover:to-blue-800/95 text-white font-semibold py-2 rounded-lg shadow-lg transition duration-200 tracking-wide text-lg"
              disabled={!isHuman}
              style={{ opacity: isHuman ? 1 : 0.7, cursor: isHuman ? 'pointer' : 'not-allowed' }}
            >
              Login
            </button>
          </form>
          {/* Subtle AI circuit design bottom right */}
          <svg width="80" height="80" viewBox="0 0 80 80" fill="none" className="absolute bottom-4 right-4 opacity-30 pointer-events-none">
            <rect x="10" y="10" width="60" height="60" rx="12" fill="#38bdf8" fillOpacity="0.12" />
            <rect x="25" y="25" width="30" height="30" rx="6" fill="#0ea5e9" fillOpacity="0.10" />
            <circle cx="40" cy="40" r="5" fill="#0ea5e9" fillOpacity="0.18" />
            <path d="M40 15V25M40 55V65M15 40H25M55 40H65" stroke="#0ea5e9" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
      </div>
    </div>
  );
};