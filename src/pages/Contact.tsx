
import React, { useState } from 'react';
import { useStore } from '../store/store';
import toast from 'react-hot-toast';
import { Sparkles, Mail, Users } from 'lucide-react';

export const Contact = () => {
  const { addContactForm } = useStore();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    country: '',
    jobTitle: '',
    jobDetails: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newContact = {
      id: Date.now().toString(),
      ...formData,
      date: new Date().toISOString()
    };
    addContactForm(newContact);
    setFormData({
      name: '',
      email: '',
      phone: '',
      company: '',
      country: '',
      jobTitle: '',
      jobDetails: '',
      message: ''
    });
    toast.success('Message sent successfully!');
  };

  return (
  <div className="min-h-screen relative py-12 overflow-hidden">
      {/* Animated, visible background image */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          width: '100vw',
          height: '100vh',
          zIndex: 0,
          pointerEvents: 'none',
          backgroundImage: 'url("/background-texture-2635740_1280.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          animation: 'contactBgFade 10s ease-in-out infinite alternate',
          transition: 'filter 0.5s',
        }}
      />
      {/* Overlay for readability, less opaque */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          width: '100vw',
          height: '100vh',
          zIndex: 1,
          background: 'rgba(255,255,255,0.70)',
        }}
      />
      <style>{`
        @keyframes contactBgFade {
          0% { filter: brightness(1) blur(0px); }
          50% { filter: brightness(1.08) blur(1.5px); }
          100% { filter: brightness(1) blur(0px); }
        }
      `}</style>
      <div className="max-w-4xl mx-auto px-4 relative" style={{ zIndex: 2 }}>
        {/* Engaging Illustration */}
        <div className="flex justify-center mb-8 animate-fade-in">
          <span className="bg-gradient-to-br from-blue-200 via-purple-200 to-pink-200 rounded-full p-6 shadow-lg flex items-center justify-center">
            <Sparkles className="h-14 w-14 text-blue-700 opacity-80" />
          </span>
        </div>
        {/* Visual Prompt: Subtle binary/neural network background, envelope/speech bubble with circuit pattern */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4 text-gray-900 dark:text-gray-100">Let's Start a Conversation About Your AI Future</h1>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-2">
            Tell us about your project or challenge. Our experts will get back to you within 24 hours.
          </p>
          <p className="text-blue-700 font-medium mb-4">Prefer to talk? <a href="#" className="underline hover:text-blue-900">Schedule a 30-minute introductory call with our solutions team using the link below.</a></p>
          {/* Designer: Add illustration of envelope/speech bubble with circuit pattern here */}
        </div>

  <div className="bg-white/80 dark:bg-gray-700/80 rounded-2xl shadow-2xl p-8 backdrop-blur-md border border-blue-100 dark:border-gray-600 transition-all duration-300 hover:scale-[1.015]">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Name
              </label>
              <input
                title='Name'
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Your full name"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-600 dark:text-gray-100"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Email Address
              </label>
              <input
                title='Email Address'
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="you@email.com"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-600 dark:text-gray-100"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Phone Number
              </label>
              <input
                title='Phone Number'
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="Optional: +44 123 456 7890"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-600 dark:text-gray-100"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Company Name
              </label>
              <input
                title='Company Name'
                type="text"
                required
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                placeholder="Your company or organization"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-600 dark:text-gray-100"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Country
              </label>
              <input
                title='Country'
                type="text"
                required
                value={formData.country}
                onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                placeholder="Where are you based?"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-600 dark:text-gray-100"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Job Title
              </label>
              <input
                title='Job Title'
                type="text"
                required
                value={formData.jobTitle}
                onChange={(e) => setFormData({ ...formData, jobTitle: e.target.value })}
                placeholder="Your role or position"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-600 dark:text-gray-100"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Job Details
              </label>
              <textarea
                title='Job Details'
                required
                value={formData.jobDetails}
                onChange={(e) => setFormData({ ...formData, jobDetails: e.target.value })}
                rows={4}
                placeholder="Describe your business needs or the challenge you'd like to solve with AI..."
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-600 dark:text-gray-100"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Message
              </label>
              <textarea
                title='Message'
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={4}
                placeholder="Anything else you'd like us to know?"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-600 dark:text-gray-100"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 via-purple-600 to-blue-700 text-white py-2 px-4 rounded-lg shadow-md hover:scale-105 hover:from-blue-700 hover:to-purple-700 transition-all duration-200 font-semibold flex items-center justify-center gap-2 group"
            >
              <Mail className="h-5 w-5 group-hover:animate-bounce" />
              Send Message
            </button>
          {/* Trust Badge / Testimonial */}
          <div className="mt-8 text-center">
            <div className="inline-block bg-white/90 dark:bg-gray-800/80 rounded-xl px-6 py-4 shadow border border-blue-100 dark:border-gray-700 animate-fade-in">
              <Users className="inline-block h-6 w-6 text-blue-600 mr-2 align-middle" />
              <span className="text-gray-700 dark:text-gray-200 font-medium">Trusted by 100+ businesses worldwide</span>
            </div>
            <div className="mt-4 text-sm text-gray-500 dark:text-gray-400 italic">“AI Solutions made our digital transformation seamless and impactful.” – Client CEO</div>
          </div>
        {/* Newsletter Signup CTA */}
        <div className="mt-12 text-center animate-fade-in">
          <div className="inline-block bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100 dark:from-gray-700 dark:via-gray-800 dark:to-gray-700 rounded-2xl px-8 py-6 shadow-md">
            <h3 className="text-lg font-bold mb-2 text-blue-800 dark:text-blue-200">Stay Ahead with AI Insights</h3>
            <p className="text-gray-700 dark:text-gray-200 mb-3">Subscribe to our newsletter for the latest in AI trends, case studies, and exclusive invites.</p>
            <form className="flex flex-col sm:flex-row gap-2 justify-center items-center">
              <input type="email" required placeholder="Your email address" className="px-4 py-2 rounded-lg border focus:ring-2 focus:ring-blue-400 dark:bg-gray-600 dark:text-gray-100" />
              <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-semibold">Subscribe</button>
            </form>
          </div>
        </div>
          </form>
        </div>

         <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 animate-fade-in">
           <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-md text-center">
            {/* Designer: Add map pin icon styled to match site aesthetic */}
            <div className="text-primary text-2xl mb-3">📍</div>
            <h3 className="font-semibold mb-2 text-gray-900 dark:text-gray-100">Location</h3>
            <p className="text-gray-600 dark:text-gray-300">Sunderland, UK</p>
          </div>

           <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-md text-center">
            <div className="text-primary text-2xl mb-3">📞</div>
            <h3 className="font-semibold mb-2 text-gray-900 dark:text-gray-100">Phone</h3>
            <p className="text-gray-600 dark:text-gray-300">+44 123 456 7890</p>
          </div>

           <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-md text-center">
            <div className="text-primary text-2xl mb-3">✉️</div>
            <h3 className="font-semibold mb-2 text-gray-900 dark:text-gray-100">Email</h3>
            <p className="text-gray-600 dark:text-gray-300">contact@ai-solutions.com</p>
            <p className="text-gray-600 dark:text-gray-300">info@aisolutions.com</p>
          </div>
        </div>

        {/* Map */}
  <div className="mt-16 rounded-lg overflow-hidden animate-fade-in">
          <iframe
            title="Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2249.2335733365404!2d-1.384359684031359!3d54.90605398040454!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487e6a4e1b4f9c3d%3A0x4d9b6f7c4c4b9c5!2sSunderland%20Software%20City!5e0!3m2!1sen!2suk!4v1632651985737!5m2!1sen!2suk"
            width="100%"
            height="450"
            className="iframe-style"
            allowFullScreen={true}
          ></iframe>
        </div>
      </div>
    </div>
  );
};