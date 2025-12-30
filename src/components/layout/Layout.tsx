// import React from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { Chatbot } from '../Chatbot';

export const Layout = () => {
  return (
    <div className="relative min-h-screen bg-background">
      <div className="flex">
        <Navbar />
  <main className="flex-1 pl-8 min-h-screen dark:bg-gray-900 transition-colors flex flex-col">
          <div className="flex-1 flex flex-col">
            <Outlet />
          </div>
          <Chatbot />
        </main>
      </div>
      <Footer />
    </div>
  );
};