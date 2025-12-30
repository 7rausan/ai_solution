import logo from '../../assets/ai-icon.png';
// import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { AdminNavbar } from './AdminNavbar';
import { Dashboard } from '../../../pages/admin/Dashboard';
import { Inquiries } from '../../../pages/admin/Inquiries';
import { Write } from '../../../pages/admin/Write';
import { Posts } from '../../../pages/admin/Posts';
import { Settings } from '../../../pages/admin/Settings';
import { AdminGallery } from '../../../pages/admin/AdminGallery';


import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export const AdminLayout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const isAuthenticated = document.cookie.split('; ').find(row => row.startsWith('isAuthenticated='));
    const isAuthenticatedValue = isAuthenticated ? isAuthenticated.split('=')[1] : null;
    if (!isAuthenticatedValue) {
      navigate('/admin/login');
    }
  }, [navigate]);


  return (
    <>
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 relative overflow-hidden">
        {/* Plane Floater Background */}
        <div className="plane_floater" style={{ position: 'absolute', width: 245, height: 450, transform: 'translate(-50%, -50%)', top: '50%', left: '50%', pointerEvents: 'none', zIndex: 0 }}>
          <div className="plane_looper" style={{ position: 'absolute', width: 245, height: 450, transform: 'translate(-50%, -50%)', transformOrigin: '50% 0', top: 0, left: 0 }}>
            {/* Example SVG or gradient background */}
            <svg width="245" height="450" viewBox="0 0 245 450" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <radialGradient id="planeGradient" cx="50%" cy="50%" r="80%" fx="50%" fy="50%">
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.05" />
                </radialGradient>
              </defs>
              <ellipse cx="122.5" cy="225" rx="120" ry="220" fill="url(#planeGradient)" />
            </svg>
          </div>
        </div>
        <AdminNavbar />
        <div className="flex flex-col items-center mt-6 relative z-10">
          <img src={logo} alt="Logo" className="h-16 w-16 mb-2" />
          <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-4">Admin Panel</h1>
        </div>
        <div className="p-4 md:ml-64 md:p-8 relative z-10">
          <Routes>
            <Route index element={<Dashboard />} />
            <Route path="inquiries" element={<Inquiries />} />
            <Route path="write" element={<Write />} />
            <Route path="posts" element={<Posts />} />
            <Route path="gallery" element={<AdminGallery />} />
            <Route path="settings" element={<Settings />} />
          </Routes>
        </div>
      </div>
    </>
  );
};
