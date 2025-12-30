import React from 'react';
import { useStore } from '../store/store';
import { Play } from 'lucide-react';

export const Gallery = () => {
  const { gallery } = useStore();

  // Filter system state
  const [industry, setIndustry] = React.useState('All');
  const [technology, setTechnology] = React.useState('All');

  // Example filter options
  const industryOptions = ['All', 'Healthcare', 'Finance', 'Retail', 'Manufacturing'];
  const technologyOptions = ['All', 'Computer Vision', 'NLP', 'Predictive Analytics'];

  // Filtering logic
  const filteredGallery = gallery.filter(item => {
    const industryMatch = industry === 'All' || item.industry === industry;
    const techMatch = technology === 'All' || item.technology === technology;
    return industryMatch && techMatch;
  });

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold mb-8 dark:text-white">Gallery / Portfolio</h1>

        {/* Filter System */}
        <div className="flex flex-wrap gap-4 mb-8">
          <div>
            <label className="font-semibold mr-2">By Industry:</label>
            <select value={industry} onChange={e => setIndustry(e.target.value)} className="rounded border px-2 py-1">
              {industryOptions.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="font-semibold mr-2">By Technology:</label>
            <select value={technology} onChange={e => setTechnology(e.target.value)} className="rounded border px-2 py-1">
              {technologyOptions.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Visual Prompt: Masonry grid for images/videos/text, dashboard mockup, video thumbnail concept */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Example portfolio item with description */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=600&q=80"
              alt="Quality Control Computer Vision"
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="text-lg font-semibold mb-2 dark:text-white">
                Computer Vision for Quality Control
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-2">
                We developed a computer vision system for a quality control line that automatically detects defects with 99.8% accuracy, reducing waste by half.
              </p>
              <div className="flex justify-between items-center text-sm text-gray-500 dark:text-gray-400">
                <span>2024-03-15</span>
                <span>Manufacturing</span>
              </div>
            </div>
          </div>

          {/* Example dashboard image with caption */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=600&q=80"
              alt="AI Dashboard"
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="text-lg font-semibold mb-2 dark:text-white">
                Real-Time Analytics Dashboard
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-2">
                Our real-time analytics dashboard provides clients with actionable insights, not just raw data.
              </p>
              <div className="flex justify-between items-center text-sm text-gray-500 dark:text-gray-400">
                <span>2025-01-10</span>
                <span>Finance</span>
              </div>
            </div>
          </div>

          {/* Example video thumbnail with caption */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
            <div className="relative">
              <video
                src="https://www.w3schools.com/html/mov_bbb.mp4"
                className="w-full h-48 object-cover"
                poster="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50">
                <Play className="h-12 w-12 text-white" />
              </div>
            </div>
            <div className="p-4">
              <h3 className="text-lg font-semibold mb-2 dark:text-white">
                AI Model Explainer Video
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-2">
                See how our AI model processes information in this brief, animated explainer.
              </p>
              <div className="flex justify-between items-center text-sm text-gray-500 dark:text-gray-400">
                <span>2025-04-01</span>
                <span>Computer Vision</span>
              </div>
            </div>
          </div>

          {/* Render filtered gallery items */}
          {filteredGallery.map((item) => (
            <div
              key={item.id}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden"
            >
              {item.type === 'image' ? (
                <img
                  src={item.url}
                  alt={item.title}
                  className="w-full h-48 object-cover"
                />
              ) : (
                <div className="relative">
                  <video
                    src={item.url}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50">
                    <Play className="h-12 w-12 text-white" />
                  </div>
                </div>
              )}
              <div className="p-4">
                <h3 className="text-lg font-semibold mb-2 dark:text-white">
                  {item.title}
                </h3>
                {item.description && (
                  <p className="text-gray-600 dark:text-gray-400 mb-2">
                    {item.description}
                  </p>
                )}
                <div className="flex justify-between items-center text-sm text-gray-500 dark:text-gray-400">
                  <span>{new Date(item.date).toLocaleDateString()}</span>
                  <span className="capitalize">{item.category}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};